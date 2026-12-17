import { NextRequest, NextResponse } from "next/server";
import { authConfig,isAdmin,isSameOrigin,noStore } from "../auth";
import { readState,writeState,Conflict } from "../storage";
import { applyOperation,contentRevision } from "../model";
export const runtime="nodejs";
export const dynamic="force-dynamic";
const reply=(body:object,status=200)=>NextResponse.json(body,{status,headers:noStore});
export async function GET(req:NextRequest){
  if(!authConfig())return reply({error:"OAuth dosud není nakonfigurováno."},503);
  if(!isAdmin(req))return reply({error:"Přihlaste se jako správce."},401);
  try{const {state,etag}=await readState();return reply({state,etag:etag===null?null:contentRevision(state)});}
  catch{return reply({error:"Privátní úložiště není dostupné."},503);}
}
export async function POST(req:NextRequest){
  if(!authConfig())return reply({error:"OAuth dosud není nakonfigurováno."},503);
  if(!isAdmin(req)||!isSameOrigin(req))return reply({error:"Zakázáno."},403);
  let body: Record<string,unknown>;
  try {
    if(!req.headers.get("content-type")?.startsWith("application/json"))return reply({error:"JSON vyžadován."},415);
    const raw=await req.text();
    if(raw.length>2_500_000)return reply({error:"Příliš velký požadavek."},413);
    body=JSON.parse(raw);
    if(!body || typeof body!=="object" || (body.etag!==null&&typeof body.etag!=="string"))throw Error();
  }catch{return reply({error:"Neplatná data."},400);}
  try{
    // A public spin only changes spinMs, not the editor's content revision.
    // Re-read and retry a bounded number of times, but reject actual content changes.
    for(let attempt=0;attempt<4;attempt++){
      const {state,etag}=await readState();
      const revision=etag===null?null:contentRevision(state);
      if(body.etag!==revision)return reply({error:"Data byla změněna. Obnovte seznam."},409);
      if(etag===null && (body.operation as {action?:string})?.action!=="import")return reply({error:"Nejprve importujte originální JSON."},409);
      if(etag!==null && (body.operation as {action?:string})?.action==="import")return reply({error:"Úložiště je již inicializováno."},409);
      let next;
      try{next=applyOperation(state,body.operation);}catch(error){return reply({error:error instanceof Error&&error.message==="Zdroj překladu se neshoduje."?"Zdroj překladu se neshoduje. Zkontrolujte aktuální zálohu.":"Neplatná operace nebo příspěvek."},400);}
      try{
        await writeState(next,etag);
        return reply({state:next,etag:contentRevision(next)});
      }catch(error){if(!(error instanceof Conflict))throw error;}
    }
    return reply({error:"Souběžná změna. Obnovte seznam."},409);
  }catch(error){if(error instanceof Conflict)return reply({error:"Souběžná změna. Obnovte seznam."},409);console.warn("[vizitka-blob] admin write failed");return reply({error:"Zápis do privátního úložiště selhal."},503);}
}
