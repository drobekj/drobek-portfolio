import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { evaluateGeometry, nodes } from "../src/app/vizitka/stromek/model.mjs";

test("Stromek: exact approved assets", () => {
  for (const [file, hash] of [
    ["puvodni_nacrt.webp","93278dcfaa079c9cb99fb1f62a5cc0305aaac1b0bc548b09a282a5eac86c76e2"],
    ["stromek_final.webp","a252f6758bea955eadea435336c8f24344366b51b43b84400b4221c3c44ce598"],
  ]) {
    assert.equal(createHash("sha256").update(readFileSync(new URL("../public/vizitka-assets/stromek/"+file,import.meta.url))).digest("hex"),hash);
  }
});
test("Stromek: inequalities, blank, decimal, and insertion range", () => {
  for (const [l,f,ok,min,max] of [
    [150,20,true,15,19],[150,14,false,15,null],[151,15,true,15,15],
    [152,15,false,16,null],[152,16,true,16,16],[155,19,true,19,19],
    [155,18,false,19,null],[156,40,false,20,null],[140,50,true,15,19],
    [140,141,false,15,null],[14,14,false,15,null],[151.5,15.5,true,15.5,15.5],
    [150,-1,false,15,null],[NaN,15,false,NaN,null],[150,NaN,false,15,null]
  ]) {
    const r=evaluateGeometry(l,f);
    assert.deepEqual([r.ok,r.m,r.d],[ok,min,max],String([l,f]));
  }
  assert.equal(evaluateGeometry(NaN,15).reason,"Zadejte dva rozměry.");
});
test("Stromek: all six table points and every connecting segment remain feasible", () => {
  assert.deepEqual(nodes,[[135,15],[143,15],[151,15],[153,17],[155,19],[155,25]]);
  assert.deepEqual(nodes.map(n=>evaluateGeometry(...n).d),[15,15,15,17,19,19]);
  for(let i=1;i<nodes.length;i++)for(let j=0;j<=100;j++){
    const q=j/100,a=nodes[i-1],b=nodes[i];
    assert.equal(evaluateGeometry(a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q).ok,true);
  }
});
