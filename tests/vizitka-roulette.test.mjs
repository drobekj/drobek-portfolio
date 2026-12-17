import test from "node:test";
import assert from "node:assert/strict";
import {emptyState,reconcile,spin,wheel,decodeState,applyOperation,europeanOrder,countSpin,contentRevision,SPIN_MS} from "../src/app/vizitka/ruleta/model.ts";
const posts=n=>Array.from({length:n},(_,i)=>({id:String(i+1),title:"Test "+(i+1),text:"Synthetic "+(i+1)}));
test("37 unique authentic wheel pockets",()=>{assert.equal(europeanOrder.length,37);assert.equal(new Set(europeanOrder).size,37);assert.equal(europeanOrder[1],32);});
test("A: 15 occupied, zero, all empty and occupied results, stable assignments",()=>{
 const a=reconcile(emptyState(),posts(15),()=>0);
 assert.equal(wheel(a).mode,"A");assert.equal(wheel(a).colors.filter(c=>c==="red").length,15);
 assert.equal(spin(a,()=>0).text,"Bůh je s tebou!");
 for(let n=1;n<=36;n++){const r=spin(a,()=>n);assert.equal(r.number,n);assert.equal(r.kind,n<=15?"thought":"empty");}
 assert.deepEqual(decodeState(JSON.parse(JSON.stringify(a))),a);
 assert.deepEqual(reconcile(a,a.posts,()=>0).assignments,a.assignments);
 const b=reconcile(a,posts(16),()=>0);for(const p of a.posts)assert.equal(b.assignments[p.id],a.assignments[p.id]);
 const c=applyOperation(b,{action:"delete",ids:["3"]});assert.equal(c.assignments["3"],undefined);assert.equal(Object.keys(c.assignments).length,15);
});
test("B: standard colors, independent selection of every post, zero and restoration",()=>{
 const a=reconcile(emptyState(),posts(36),()=>0),b=reconcile(a,posts(50),()=>0);
 assert.equal(wheel(b).mode,"B");assert.equal(wheel(b).colors.filter(c=>c==="red").length,18);
 assert.equal(spin(b,()=>0).kind,"zero");
 for(let i=0;i<50;i++){let calls=0;const r=spin(b,max=>calls++===0?(assert.equal(max,37),32):(assert.equal(max,50),i));assert.equal(r.title,"Test "+(i+1));}
 const c=reconcile(b,posts(20),()=>0);assert.equal(wheel(c).mode,"A");for(const p of c.posts)assert.equal(c.assignments[p.id],a.assignments[p.id]);
});
test("invalid state rejected, duplicate IDs and assignment collisions rejected",()=>{
 assert.throws(()=>decodeState({version:1,posts:posts(2),assignments:{"1":1,"2":1}}));
 assert.throws(()=>applyOperation(emptyState(),{action:"import",posts:[...posts(1),...posts(1)]}));
});
test("36 to 37 and back with new surviving ID",()=>{
 const a=reconcile(emptyState(),posts(36),()=>0);
 const b=reconcile(a,posts(37),()=>0);
 const c=reconcile(b,b.posts.filter(p=>p.id!=="1"),()=>0);
 assert.equal(c.assignments["37"],1);assert.equal(c.assignments["2"],2);
});

test("legacy state, aggregate time, content revision independent of spins, preserves counter on edit",()=>{
 const a=decodeState({version:1,posts:posts(1),assignments:{"1":6}});
 assert.equal(a.spinMs,0);
 const b=countSpin(countSpin(a));assert.equal(b.spinMs,2*SPIN_MS);assert.equal(wheel(b).spinMs,2*SPIN_MS);
 assert.equal(contentRevision(a),contentRevision(b));
 const c=applyOperation(b,{action:"edit",id:"1",post:{title:"Changed"}});
 assert.equal(c.spinMs,b.spinMs);assert.equal(c.assignments["1"],6);assert.notEqual(contentRevision(c),contentRevision(b));
 const d=applyOperation(c,{action:"add",post:{title:"New",text:"Synthetic"}});
 assert.equal(d.spinMs,b.spinMs);assert.equal(d.assignments["1"],6);assert.notEqual(d.assignments[d.posts[1].id],6);
 assert.deepEqual(decodeState(JSON.parse(JSON.stringify(d))),d);
 assert.throws(()=>decodeState({...d,spinMs:-1}));
});

test("delete frees selected slots only, retains surviving assignments and aggregate",()=>{
 const a=countSpin(reconcile(emptyState(),posts(16),()=>0));
 assert.equal(SPIN_MS,9000);
 const b=applyOperation(a,{action:"delete",ids:["16","5"]});
 assert.equal(b.posts.length,14);assert.equal(b.assignments["5"],undefined);assert.equal(b.assignments["16"],undefined);
 for(const p of b.posts)assert.equal(b.assignments[p.id],a.assignments[p.id]);
 assert.equal(b.spinMs,a.spinMs);assert.equal(wheel(b).colors[5],"black");
 const c=applyOperation(b,{action:"add",post:{title:"Synthetic",text:"Synthetic"}});
 assert.equal(c.posts.length,15);assert.equal(c.spinMs,b.spinMs);
});

test("English translations are source-bound, private-state additions with stable assignments and spin count",()=>{
 const a=countSpin(reconcile(emptyState(),posts(2),()=>0));
 const row={...a.posts[0],english:{title:"English 1",text:"English body"}};
 const b=applyOperation(a,{action:"translate",translations:[row]});
 assert.equal(b.posts[0].title,a.posts[0].title);assert.equal(b.posts[0].text,a.posts[0].text);assert.deepEqual(b.assignments,a.assignments);assert.equal(b.spinMs,a.spinMs);assert.notEqual(contentRevision(a),contentRevision(b));
 assert.deepEqual(spin(b,()=>1).english,row.english);assert.equal(spin(b,()=>2).english,undefined);assert.deepEqual(decodeState(JSON.parse(JSON.stringify(b))),b);
 assert.throws(()=>applyOperation(b,{action:"translate",translations:[{...row,text:"stale"}]}));
 assert.throws(()=>applyOperation(b,{action:"translate",translations:[row,row]}));
 const c=applyOperation(b,{action:"edit",id:"1",post:{text:"changed"}});assert.equal(c.posts[0].english,undefined);assert.equal(c.spinMs,b.spinMs);assert.deepEqual(c.assignments,b.assignments);
 const d=applyOperation(c,{action:"edit",id:"1",post:{english:{title:"New translation",text:"New body"}}});assert.equal(d.posts[0].english.title,"New translation");
});
