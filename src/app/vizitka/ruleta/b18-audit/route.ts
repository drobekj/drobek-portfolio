import { NextRequest, NextResponse } from "next/server";
import { createHash, randomUUID } from "node:crypto";
import { del } from "@vercel/blob";
import { auditStorage, Conflict } from "../audit-storage";
import { emptyState, reconcile, countSpin, applyOperation, contentRevision, SPIN_MS } from "../model";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export const maxDuration=60;
const reply=(body:object,status=200)=>NextResponse.json(body,{status,headers:{"Cache-Control":"no-store, private"}});
export async function GET(req:NextRequest){
  if(process.env.VERCEL_ENV!=="preview" || Date.now()>Date.parse("2026-12-17T15:00:00Z") || createHash("sha256").update(req.nextUrl.searchParams.get("challenge")??"").digest("hex")!=="94723cb8733f349245f705a154d0e0042035d3582f04e31586a677951c65413d")return reply({error:"not found"},404);
  const path="vizitka/b18-audit-"+randomUUID()+".json";
  const {readState,writeState}=auditStorage(path);
  const token=process.env.VIZITKA_BLOB_READ_WRITE_TOKEN||process.env.BLOB_READ_WRITE_TOKEN;
  const checks:Record<string,boolean>={};
  let created=false,cleaned=false;
  try{
    const initial=reconcile(emptyState(),[{id:"p1",title:"A",text:"Synthetic only"},{id:"p2",title:"B",text:"Synthetic only"}],()=>0);
    await writeState(initial,null);created=true;
    const a=await readState(),b=await readState();
    await writeState(countSpin(a.state),a.etag);
    try{await writeState(countSpin(b.state),b.etag);checks.staleRejected=false}catch(e){checks.staleRejected=e instanceof Conflict}
    const before=(await readState()).state;
    const revision=contentRevision(before);
    async function mutate(kind:"spin"|"edit",rev?:string,id?:string,value?:string){
      for(let i=0;i<8;i++){
        let snapshot;
        try{snapshot=await readState()}catch(e){if(e instanceof Conflict)continue;throw e}
        if(kind==="edit"&&contentRevision(snapshot.state)!==rev)return 409;
        const next=kind==="spin"?countSpin(snapshot.state):applyOperation(snapshot.state,{action:"edit",id,post:{text:value}});
        try{await writeState(next,snapshot.etag);return 200}catch(e){if(!(e instanceof Conflict))throw e}
      }
      return 503;
    }
    const statuses=await Promise.all([mutate("spin"),mutate("spin"),mutate("edit",revision,"p1","Edited")]);
    const after=(await readState()).state;
    checks.concurrentAccepted=statuses.every(s=>s===200);
    checks.counterPreserved=after.spinMs===before.spinMs+2*SPIN_MS;
    checks.editPreserved=after.posts[0].text==="Edited";
    checks.assignmentsPreserved=JSON.stringify(after.assignments)===JSON.stringify(initial.assignments);
    const rev=contentRevision(after);
    const edits=await Promise.all([mutate("edit",rev,"p1","First"),mutate("edit",rev,"p2","Second")]);
    checks.editConflict=edits.slice().sort().join(",")==="200,409";
    const latest=(await readState()).state;
    const rejected=edits[0]===409?["p1","First"]:["p2","Second"];
    checks.retryAccepted=await mutate("edit",contentRevision(latest),...rejected as [string,string])===200;
    const final=(await readState()).state;
    checks.finalContent=final.posts.map(p=>p.text).join(",")==="First,Second";
    checks.finalCounter=final.spinMs===after.spinMs;
    checks.finalAssignments=JSON.stringify(final.assignments)===JSON.stringify(initial.assignments);
  }catch{checks.execution=false}
  finally{
    if(created){try{await del(path,token?{token}:{});cleaned=(await readState()).etag===null}catch{cleaned=false}}
  }
  checks.cleanup=cleaned;
  const ok=Object.values(checks).every(Boolean)&&Object.keys(checks).length===11;
  return reply({ok,checks,scope:"isolated synthetic Blob; authentic state untouched"},ok?200:500);
}
