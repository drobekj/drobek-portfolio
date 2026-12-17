import assert from "node:assert/strict";
export async function verifyFingering(page,screenshots){
  const host=page.locator(".vz-fingering");
  const A=host.locator("#A"), B=host.locator("#B");
  const tab=i=>host.locator('[data-step="'+i+'"]');
  await A.waitFor();
  assert.equal(await host.locator("iframe").count(),0);
  assert.equal(await host.locator(".bubble").count(),28);
  assert.equal(await host.locator("#sound").getAttribute("aria-pressed"),"false");
  for(const [w,h] of [[360,640],[390,844],[412,915],[430,932],[720,844],[721,844],[1024,600],[1280,600],[1920,900]]){
    await page.setViewportSize({width:w,height:h});
    for(let i=0;i<6;i++){
      await tab(i).click();
      await host.locator("#b img").evaluateAll(els=>Promise.all(els.map(e=>e.decode().catch(()=>{}))));
      assert.equal(await A.getAttribute("data-scene"),String(i));
      assert.equal(await B.getAttribute("data-scene"),String(i));
      assert.equal(await tab(i).getAttribute("aria-current"),"step");
      const g=await host.evaluate(e=>{
        const r=e.shadowRoot;const rect=el=>{const x=el.getBoundingClientRect();return {x:x.x,y:x.y,w:x.width,h:x.height}};
        const a=r.querySelector("#A"),b=r.querySelector("#B"),title=r.querySelector("#ahead");
        const ar=[r.querySelector("#a"),r.querySelector("#b")].map(x=>({w:x.clientWidth,sw:x.scrollWidth,h:x.clientHeight,sh:x.scrollHeight}));
        return {a:rect(a),b:rect(b),ar,docW:document.documentElement.scrollWidth,docH:document.documentElement.scrollHeight,fontA:getComputedStyle(title).fontSize,fontB:getComputedStyle(r.querySelector("#bhead")).fontSize,headW:title.clientWidth,headScroll:title.scrollWidth,broken:[...r.querySelectorAll("#a img,#b img")].filter(x=>x.complete&&!x.naturalWidth).length};
      });
      const expectedW=w<=720?w-20:Math.min((w-28)/2,(h-32)*370/402);
      const expectedH=w<=720?(h-40)/2:expectedW*402/370;
      for(const p of [g.a,g.b])assert.ok(Math.abs(p.w-expectedW)<=1&&Math.abs(p.h-expectedH)<=1,JSON.stringify({w,h,i,g,expectedW,expectedH}));
      assert.ok(g.docW<=w+1&&g.docH<=h+2,JSON.stringify({w,h,i,g}));
      assert.ok(g.fontA===g.fontB&&g.headScroll<=g.headW+1,JSON.stringify({w,h,i,g}));
      assert.equal(g.broken,0,JSON.stringify({w,h,i,g}));
      if(w<=720&&(i===1||i===5)){
        const media=await host.evaluate((e,scene)=>{
          const r=e.shadowRoot,art=r.querySelector("#b"),im=r.querySelector(scene===1?".mini-score":".finalmedia img"),svg=r.querySelector("#b .diagram");
          const ratio=im.naturalWidth/im.naturalHeight,box=im.getBoundingClientRect();
          return {width:art.clientWidth,imageWidth:Math.min(box.width,box.height*ratio),diagramHeight:svg?.getBoundingClientRect().height};
        },i);
        if(h>=800&&w<=430){
          assert.ok(media.imageWidth>=media.width*.94,JSON.stringify({w,h,i,media}));
          if(i===1)assert.ok(media.diagramHeight>=70,JSON.stringify({w,h,i,media}));
        }
        if(w===360&&h===640&&i===1)assert.ok(media.diagramHeight>=45,JSON.stringify(media));
        console.log("mobile score layout",w,h,i,JSON.stringify(media));
      }
      if([360,390,1024,1280,1920].includes(w))assert.ok(g.ar.every(x=>x.sw<=x.w+2&&x.sh<=x.h+2),JSON.stringify({w,h,i,g}));
      if(w<=720)assert.ok(Math.abs(g.a.x-g.b.x)<=1&&Math.abs(g.a.y+g.a.h+8-g.b.y)<=1);
      else assert.ok(Math.abs(g.a.y-g.b.y)<=1&&Math.abs(g.a.x+g.a.w+8-g.b.x)<=1);
      if([360,390,1280].includes(w))await page.screenshot({path:screenshots+"/prstoklady-"+w+"-"+(i+1)+".png"});
    }
  }
  await page.setViewportSize({width:1280,height:600});
  await tab(0).click();
  assert.deepEqual(await host.locator(".paperstack img").evaluateAll(els=>els.map(e=>e.getAttribute("src").split("/").pop())),["EK108-003_annotated.webp","EK249-001_annotated.webp","EK260-001_annotated.webp"]);
  await host.locator("#papers").click();
  assert.deepEqual(await host.locator(".paperstack img").evaluateAll(els=>els.map(e=>e.getAttribute("src").split("/").pop())),["EK36B-001_annotated.webp","EK544-001_annotated.webp","EK8-006_annotated.webp"]);
  await host.locator("#paperdetail").click();assert.ok(await host.locator("#modal").isVisible());await page.keyboard.press("Tab");
  assert.equal(await host.evaluate(e=>e.shadowRoot.activeElement.id),"close");
  await page.keyboard.press("Escape");assert.equal(await host.locator("#modal").isVisible(),false);
  assert.equal(await host.evaluate(e=>e.shadowRoot.activeElement.id),"paperdetail");
  await tab(1).click();await host.locator("#layerdetail").click();assert.ok((await host.locator("#modalimg").getAttribute("src")).endsWith("web_2.webp"));await page.keyboard.press("Escape");
  const artWidth=await host.locator("#b").evaluate(e=>e.clientWidth), scoreWidth=await host.locator("#b .mini-score").evaluate(e=>e.clientWidth);
  assert.ok(scoreWidth>=artWidth-3,"Score should fit B width on desktop");
  await tab(2).click();for(const n of ["429 561","19 003","95,58 %","155 392 / 5 119"])assert.ok((await B.innerText()).includes(n));
  await tab(3).click();
  for(const [i,label] of ["Funkcionál","Optimalizace","Prstoklad","HUMAN validace"].entries()){assert.equal(await host.locator(".cycle .lit").innerText(),label);assert.ok((await host.locator("#bfoot").innerText()).includes((i+1)+"/4"));await host.locator("#cycle").click()}
  await tab(4).click();
  await page.evaluate(()=>{window.__slotCues=[];const original=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){if(this.src.includes("/slot-"))window.__slotCues.push({src:this.src.split("/").pop(),heading:document.querySelector(".vz-fingering").shadowRoot.querySelector("#b h2")?.textContent});return original.call(this)}});
  await host.locator("#sound").click();
  assert.equal(await host.locator("#gen .reels").getAttribute("aria-label"),"Skóre 414");
  for(const n of [234,216,270,72]){
    await host.locator("#scorestep").click();
    assert.equal(await host.locator("#gen .reels").getAttribute("aria-label"),"Skóre "+n);
    assert.equal(await host.locator("#hum .reels").getAttribute("aria-label"),"Skóre 90");
    assert.ok(!(await B.innerText()).includes("Generátor vítězí!"));
    assert.equal(await host.locator("#scorestep").isDisabled(),true);
    if(n===72){await host.locator("#gen[data-settled=true]").waitFor();await host.locator("#b h2").filter({hasText:"Generátor vítězí!"}).waitFor();}
    else await host.locator("#scorestep:enabled").waitFor();
    assert.equal(await host.locator("#gen .strip").evaluateAll(els=>els.every(e=>e.children.length===1&&(!e.style.transform||e.style.transform==="none"))),true);
  }
  assert.ok((await B.innerText()).includes("Generátor vítězí!"));
  assert.deepEqual(await page.evaluate(()=>window.__slotCues.map(c=>c.src)),["slot-loss.wav","slot-loss.wav","slot-loss.wav","slot-win.wav"]);
  assert.equal(await page.evaluate(()=>window.__slotCues.at(-1).heading),"Generátor vítězí!");
  await host.locator("#sound").click();
  await host.locator("#scorereset").click();assert.equal(await host.locator("#gen .reels").getAttribute("aria-label"),"Skóre 414");
  await tab(5).click();
  assert.ok((await B.innerText()).includes("Hudební ukázka bude doplněna."));
  assert.equal(await host.locator("#bfoot a").getAttribute("href"),"https://drobekj.tode.cz/score-fingering-lab/");
  const finaleStart=Date.now();await host.locator("#finale").click();
  await host.locator('#b img[src*="editor_3_na_4_slow.gif"]').waitFor();assert.ok((await A.innerText()).includes("Fungující hudební opora."));
  await host.locator('#b img[src$="score_5.webp"]').waitFor({timeout:10000});assert.ok(Date.now()-finaleStart>=6200);assert.ok((await A.innerText()).includes("Fungující hudební opora."));
  await host.locator("#b h2").filter({hasText:"Člověk vítězí!"}).waitFor({timeout:5000});
  assert.ok((await A.innerText()).includes("Fungující hudební opora."));
  await host.locator("#a h2").filter({hasText:"Nepřípustná pětice"}).waitFor({timeout:5000});
  assert.equal(await host.locator("#hum .reels").getAttribute("aria-label"),"Skóre 71");
  assert.ok((await B.innerText()).includes("071 je fiktivní"));
  assert.equal(await host.locator("#a a").getAttribute("href"),"https://www.youtube.com/watch?v=QpEfHVFilRc&t=235s");
  await page.screenshot({path:screenshots+"/prstoklady-finale-desktop.png"});
  await host.locator("#finale").click();await tab(0).click();assert.equal(await A.getAttribute("data-scene"),"0");
  await page.emulateMedia({reducedMotion:"reduce"});await page.waitForTimeout(100);
  assert.equal(await host.locator("#motion").getAttribute("aria-pressed"),"true");
  await tab(5).click();await host.locator("#finale").click();
  assert.ok((await host.locator("#a img").getAttribute("src")).endsWith("leva_ruka_malicek_poster.webp"));
  assert.equal(await host.locator("#sound svg").count(),1);assert.equal(await host.locator("#sound").innerText(),"");
  await host.locator("#sound").click();assert.equal(await host.locator("#sound").getAttribute("aria-pressed"),"true");assert.equal(await host.locator("#sound").getAttribute("aria-label"),"Vypnout zvuk");
  await host.locator("#sound").click();assert.equal(await host.locator("#sound").getAttribute("aria-pressed"),"false");
  await page.emulateMedia({reducedMotion:"no-preference"});await page.waitForTimeout(100);
  assert.equal(await host.locator("#motion").getAttribute("aria-pressed"),"false");
  await host.locator("#motion").click();assert.equal(await host.locator("#motion").getAttribute("aria-pressed"),"true");
  await host.locator("#next").click();assert.equal(await A.getAttribute("data-scene"),"0");
  console.log("B16 Prstoklady: all 6 scenes, 9 viewport sizes, geometry, modal focus, cycle, scores, finale, motion and sound state passed");
}
