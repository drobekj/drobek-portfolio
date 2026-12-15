import { NextResponse } from "next/server";
import { readState } from "../storage";
import { spin,wheel } from "../model";
export const runtime="nodejs";
export const dynamic="force-dynamic";
const headers={"Cache-Control":"no-store, private"};
function unavailable() {return NextResponse.json({error:"Ruleta čeká na inicializaci privátního úložiště."},{status:503,headers});}
export async function GET(){
  try {
    const {state,etag}=await readState();
    if(!etag)return unavailable();
    return NextResponse.json(wheel(state),{headers});
  }catch{return unavailable();}
}
export async function POST(){
  try {
    const {state,etag}=await readState();
    if(!etag)return unavailable();
    return NextResponse.json({...spin(state),...wheel(state)},{headers});
  }catch{return unavailable();}
}
