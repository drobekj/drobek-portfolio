import "server-only";
import { createHash, createHmac, createPublicKey, randomBytes, timingSafeEqual, verify, type JsonWebKey } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

const TX = "vz_oauth_tx", SESSION = "vz_admin";
const COOKIE = { httpOnly:true, secure:true, sameSite:"lax" as const, path:"/vizitka" };
const MAX_SESSION = 3600;
type Config = { clientId:string; clientSecret:string; secret:string; adminSub:string; origin:string };
export function authConfig(): Config | null {
  const { VIZITKA_GOOGLE_CLIENT_ID:clientId, VIZITKA_GOOGLE_CLIENT_SECRET:clientSecret,
    VIZITKA_SESSION_SECRET:secret, VIZITKA_ADMIN_GOOGLE_SUB:adminSub, VIZITKA_AUTH_ORIGIN:rawOrigin } = process.env;
  if (!clientId || !clientSecret || !secret || secret.length<32 || !adminSub || !rawOrigin) return null;
  try {
    const url = new URL(rawOrigin);
    if (url.protocol!=="https:" || url.origin!==rawOrigin || url.username || url.password) return null;
    return { clientId, clientSecret, secret, adminSub, origin:url.origin };
  } catch { return null; }
}
const random = () => randomBytes(32).toString("base64url");
function sign(value: object, secret: string) {
  const payload = Buffer.from(JSON.stringify(value)).toString("base64url");
  return payload + "." + createHmac("sha256",secret).update(payload).digest("base64url");
}
function readSigned(value: string | undefined, secret: string): Record<string,unknown> | null {
  if (!value || value.length>4096) return null;
  const [payload,mac,...rest] = value.split(".");
  if (!payload || !mac || rest.length) return null;
  try {
    const expected = createHmac("sha256",secret).update(payload).digest();
    const supplied = Buffer.from(mac,"base64url");
    if (expected.length !== supplied.length || !timingSafeEqual(expected,supplied)) return null;
    const parsed = JSON.parse(Buffer.from(payload,"base64url").toString("utf8"));
    return parsed && typeof parsed==="object" && typeof parsed.exp==="number" && parsed.exp > Date.now()/1000 ? parsed : null;
  } catch { return null; }
}
export function isAdmin(req: NextRequest) {
  const c = authConfig();
  if (!c) return false;
  const session = readSigned(req.cookies.get(SESSION)?.value,c.secret);
  return session?.kind==="session" && session.sub===c.adminSub;
}
export function isSameOrigin(req: NextRequest) {
  const c = authConfig();
  return !!c && req.headers.get("origin")===c.origin;
}
export const noStore = { "Cache-Control":"no-store, private", "Vary":"Cookie" };
export function startAuth(req: NextRequest) {
  const c=authConfig();
  if (!c) return NextResponse.json({error:"OAuth dosud není nakonfigurováno."},{status:503,headers:noStore});
  if (req.nextUrl.origin!==c.origin) return NextResponse.redirect(c.origin+"/vizitka/ruleta?admin=1");
  const state=random(), verifier=random(), nonce=random();
  const url = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  url.search = new URLSearchParams({client_id:c.clientId,redirect_uri:c.origin+"/vizitka/ruleta/auth/callback",
    response_type:"code",scope:"openid email",state,nonce,prompt:"select_account",
    code_challenge:createHash("sha256").update(verifier).digest("base64url"),code_challenge_method:"S256"}).toString();
  const response=NextResponse.redirect(url);
  response.cookies.set(TX,sign({kind:"tx",state,verifier,nonce,exp:Math.floor(Date.now()/1000)+600},c.secret),{...COOKIE,maxAge:600});
  response.headers.set("Cache-Control","no-store");
  return response;
}
async function verifyGoogleIdToken(token: string, c: Config, nonce: string) {
  const [header,payload,signature,...extra] = token.split(".");
  if (!header || !payload || !signature || extra.length) throw Error("Invalid token");
  const h=JSON.parse(Buffer.from(header,"base64url").toString("utf8"));
  if (h.alg!=="RS256" || typeof h.kid!=="string") throw Error("Invalid signing algorithm");
  const response=await fetch("https://www.googleapis.com/oauth2/v3/certs",{cache:"no-store",signal:AbortSignal.timeout(10000)});
  if (!response.ok) throw Error("Google keys unavailable");
  const keys=(await response.json()).keys as (JsonWebKey & {kid?:string;alg?:string})[];
  const jwk=keys.find(k=>k.kid===h.kid && k.kty==="RSA" && (!k.alg || k.alg==="RS256"));
  if (!jwk || !verify("RSA-SHA256",Buffer.from(header+"."+payload),createPublicKey({key:jwk,format:"jwk"}),Buffer.from(signature,"base64url"))) throw Error("Invalid signature");
  const p=JSON.parse(Buffer.from(payload,"base64url").toString("utf8"));
  const now=Math.floor(Date.now()/1000);
  if (!["https://accounts.google.com","accounts.google.com"].includes(p.iss) || p.aud!==c.clientId ||
      (p.azp && p.azp!==c.clientId) || typeof p.exp!=="number" || p.exp<=now ||
      typeof p.iat!=="number" || p.iat>now+60 || p.nonce!==nonce ||
      p.email_verified!==true || typeof p.sub!=="string" || p.sub!==c.adminSub) throw Error("Account not authorized");
  return p.sub as string;
}
export async function finishAuth(req: NextRequest) {
  const c=authConfig();
  if (!c) return NextResponse.json({error:"OAuth dosud není nakonfigurováno."},{status:503,headers:noStore});
  const failed=()=>NextResponse.redirect(c.origin+"/vizitka/ruleta?admin=denied");
  let response=failed();
  try {
    const tx=readSigned(req.cookies.get(TX)?.value,c.secret);
    const code=req.nextUrl.searchParams.get("code"), state=req.nextUrl.searchParams.get("state");
    if (req.nextUrl.origin!==c.origin || !tx || tx.kind!=="tx" || typeof tx.state!=="string" ||
        state!==tx.state || !code || typeof tx.verifier!=="string" || typeof tx.nonce!=="string") throw Error("Invalid transaction");
    const exchange=await fetch("https://oauth2.googleapis.com/token",{
      method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},cache:"no-store",signal:AbortSignal.timeout(15000),
      body:new URLSearchParams({code,client_id:c.clientId,client_secret:c.clientSecret,
        redirect_uri:c.origin+"/vizitka/ruleta/auth/callback",grant_type:"authorization_code",code_verifier:tx.verifier})
    });
    if (!exchange.ok) throw Error("Exchange failed");
    const token=await exchange.json();
    if (typeof token.id_token!=="string") throw Error("No identity");
    const sub=await verifyGoogleIdToken(token.id_token,c,tx.nonce);
    response=NextResponse.redirect(c.origin+"/vizitka/ruleta?admin=1");
    response.cookies.set(SESSION,sign({kind:"session",sub,exp:Math.floor(Date.now()/1000)+MAX_SESSION},c.secret),{...COOKIE,maxAge:MAX_SESSION});
  } catch { /* Fail closed. Never expose token, keys or provider error. */ }
  response.cookies.set(TX,"",{...COOKIE,maxAge:0});
  response.headers.set("Cache-Control","no-store");
  return response;
}
export function endAuth(req: NextRequest) {
  if (!isAdmin(req) || !isSameOrigin(req)) return NextResponse.json({error:"Zakázáno."},{status:403,headers:noStore});
  const response=NextResponse.json({ok:true},{headers:noStore});
  response.cookies.set(SESSION,"",{...COOKIE,maxAge:0});
  return response;
}
