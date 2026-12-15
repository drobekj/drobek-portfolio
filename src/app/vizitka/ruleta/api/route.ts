import { NextResponse } from "next/server";
import { readState,writeState,Conflict } from "../storage";
import { spin,wheel,countSpin } from "../model";
export const runtime="nodejs";
export const dynamic="force-dynamic";
const headers={"Cache-Control":"no-store, private"};
function unavailable() {return NextResponse.json({error:"Ruleta čeká na dostupné privátní úložiště."},{status:503,headers});}
export async function GET(){
  try{
    const {state,etag}=await readState();
    if(!etag)return unavailable();
    return NextResponse.json(wheel(state),{headers});
  }catch{return unavailable();}
}
export async function POST(){
  try{
    for(let attempt=0;attempt<4;attempt++){
      const {state,etag}=await readState();
      if(!etag)return unavailable();
      const next=countSpin(state);
      try{await writeState(next,etag);}
      catch(error){if(error instanceof Conflict)continue;throw error;}
      // Draw only after the aggregate increment was committed, once per accepted request.
      return NextResponse.json({...spin(next),...wheel(next)},{headers});
    }
    return NextResponse.json({error:"Ruleta je zaneprázdněna. Zkuste to znovu."},{status:503,headers});
  }catch{return unavailable();}
}
