import assert from "node:assert/strict";

export async function verifyStromek(browser,base,screenshots) {
  const sizes=[[360,640],[390,844],[430,932],[1024,600],[1280,600],[1920,900]];
  const errors=[];
  for(const lang of ["cs","en"])for(const [width,height] of sizes){
    const small=width<=720;
    const context=await browser.newContext({viewport:{width,height},hasTouch:small,isMobile:small});
    const page=await context.newPage();
    page.on("pageerror",e=>errors.push(`${lang} ${width}x${height}: ${e.message}`));
    const host=page.locator(".vz-stromek");
    const s=sel=>host.locator(sel);
    const prefix=`stromek-${lang}-${width}x${height}`;
    const captures=[360,390,1280].includes(width);
    try{
      await page.goto(base+"/vizitka?lang="+lang);
      await page.locator('.vz[lang="'+lang+'"]').waitFor();
      const card=page.locator('.vz-card[href^="/vizitka/stromek"]');
      await card.waitFor();
      assert.equal(await card.getAttribute("target"),null);
      await card.click();
      await s("#left .quote").waitFor();
      await page.waitForFunction(lang=>document.querySelector(".vz-stromek")?.getAttribute("lang")===lang,lang);
      const geometry=()=>host.evaluate(e=>{
        const r=e.shadowRoot;
        return {docW:document.documentElement.scrollWidth,docH:document.documentElement.scrollHeight,
          panels:[...r.querySelectorAll(".panel")].map(el=>{const b=el.getBoundingClientRect();return [b.x,b.y,b.width,b.height]}),
          body:[...r.querySelectorAll(".body")].map(el=>[el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight]),
          broken:[...r.querySelectorAll("img")].filter(x=>!x.complete||!x.naturalWidth).length};
      });
      const bounds=(await geometry()).panels;
      assert.ok(Math.abs(bounds[0][2]-bounds[1][2])<=1&&Math.abs(bounds[0][3]-bounds[1][3])<=1);
      assert.ok(small?bounds[0][1]+bounds[0][3]<=bounds[1][1]+1:bounds[0][0]+bounds[0][2]<=bounds[1][0]+1);
      async function inspect(name){
        await s("img").evaluateAll(els=>Promise.all(els.map(e=>e.decode())));
        const g=await geometry();
        if(captures)await page.screenshot({path:screenshots+"/"+prefix+"-"+name+".png"});
        assert.deepEqual(g.panels,bounds,`${prefix} ${name} panels shifted`);
        assert.ok(g.docW<=width+1&&g.docH<=height+1&&g.body.every(([x,y])=>x<=1&&y<=1)&&g.broken===0,JSON.stringify({prefix,name,g}));
      }
      assert.equal(await s("#right-title").innerText(),lang==="en"?"Original sketch":"Původní náčrt");
      assert.equal(await s(".kpi").count(),4);
      assert.equal(await s("#prev").isDisabled(),true);
      await inspect("01");
      await s('[data-scene="1"]').click();
      assert.equal(await s("#rangeL").isDisabled(),true);
      await page.waitForFunction(()=>document.querySelector(".vz-stromek")?.shadowRoot.querySelectorAll("#tablebody .new").length>=2);
      await inspect("02-printing");
      await s("#rangeL:enabled").waitFor();
      assert.equal(await s("#tablebody .new").count(),6);
      assert.deepEqual([await s("#numL").inputValue(),await s("#numF").inputValue()],["155","25"]);
      await inspect("02-complete");
      await s("#numL").fill("160");
      assert.equal(await s("#verdict").innerText(),lang==="en"?"✕ Does not fit":"✕ Nevyhovuje");
      assert.equal(await s("#tip-overshoot").count(),1);
      await inspect("02-invalid");
      await s("#numL").fill("155");await s("#numF").fill("19");
      assert.equal(await s("#tip-overshoot").count(),0);
      assert.equal(await s("#verdict").innerText(),lang==="en"?"✓ Fits":"✓ Vyhovuje");
      await s("#hit").focus();await page.keyboard.press("ArrowDown");
      assert.equal(await s("#numF").inputValue(),"19");
      // Project pointer into the feasible region, using SVG coordinate matrices.
      if(width===1280){
        const [from,to]=await s("#graph").evaluate(g=>{
          const dot=g.querySelector("#dot"),m=g.getScreenCTM();
          return [[Number(dot.getAttribute("cx")),Number(dot.getAttribute("cy"))],[22,155]].map(([x,y])=>{const p=new DOMPoint(x,y).matrixTransform(m);return {x:p.x,y:p.y}});
        });
        await page.mouse.move(from.x,from.y);await page.mouse.down();await page.mouse.move(to.x,to.y,{steps:5});await page.mouse.up();
        assert.deepEqual([await s("#numL").inputValue(),await s("#numF").inputValue()],["120","15"]);
      }
      await s("#numL").fill("140");await s("#numF").fill("50");
      assert.equal(await s("#verdict").innerText(),lang==="en"?"✓ Fits":"✓ Vyhovuje");
      assert.equal(await s("#dot").evaluate(e=>e.style.visibility),"hidden");
      await s("#numL").fill("");
      assert.equal(await s("#reason").innerText(),lang==="en"?"Enter both dimensions.":"Zadejte dva rozměry.");
      assert.equal(await s("#tablebody .new").count(),6);
      await s("#replay").click();
      await s('[data-scene="2"]').click();
      await page.waitForTimeout(100);
      assert.equal(await s("input[type=range]").count(),0);
      assert.match(await s("#right").innerText(),lang==="en"?/hypothetical agent-based service/:/Hypotetická agentická služba/);
      await inspect("03");
      await s('[data-scene="3"]').click();
      assert.equal(await s("#next").isDisabled(),true);
      assert.equal(await s(".point span").count(),2);
      assert.equal(await s(".links a").first().getAttribute("href"),"https://adventni-vibe-coding.vercel.app/");
      assert.equal(await s(".links a").last().getAttribute("target"),"_blank");
      await inspect("04");
      await s("#home").click();
      await page.locator(".vz-flip-front").waitFor();
      assert.equal(await page.locator(".vz").getAttribute("lang"),lang);
      console.log("Stromek integrated Chromium PASS",lang,width,height);
    }finally{await context.close();}
  }
  // With reduced motion all table rows are immediately present and keyboard controls unlocked.
  const context=await browser.newContext({viewport:{width:390,height:844},reducedMotion:"reduce",hasTouch:true,isMobile:true});
  try{
    const p=await context.newPage();p.on("pageerror",e=>errors.push(e.message));
    await p.goto(base+"/vizitka/stromek");
    const s=sel=>p.locator(".vz-stromek").locator(sel);
    await s('[data-scene="1"]').tap();
    assert.equal(await s("#tablebody .new").count(),6);
    assert.equal(await s("#rangeL").isEnabled(),true);
    // Browser language event must switch labels in place, not reset this scene, values or rows.
    await s("#numL").fill("151.5");await s("#numF").fill("15.5");
    await p.evaluate(()=>{const u=new URL(location.href);u.searchParams.set("lang","en");history.replaceState(history.state,"",u);window.dispatchEvent(new Event("vizitka-language"));});
    await s("#right-title").getByText("Graph and reference table").waitFor();
    assert.equal(await s("#numL").inputValue(),"151.5");
    assert.equal(await s("#tablebody .new").count(),6);
    assert.equal(await s("#verdict").innerText(),"✓ Fits");
    assert.equal(await s("#minF").innerText(),"15.5 cm");
    await p.screenshot({path:screenshots+"/stromek-reduced-motion.png"});
  }finally{await context.close();}
  assert.deepEqual(errors,[]);
}
