import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { verifyFingering } from "./vizitka-fingering-browser.mjs";
import { verifyStromek } from "./vizitka-stromek-browser.mjs";
import { verifyPwa } from "./vizitka-pwa-browser.mjs";
const { chromium }=createRequire(import.meta.url)(process.env.VZ_PLAYWRIGHT_MODULE??"playwright");

const base="http://127.0.0.1:3137";
const screenshots="/tmp/vizitka-browser";
mkdirSync(screenshots,{recursive:true});
const server=spawn(process.execPath,["node_modules/next/dist/bin/next","start","-p","3137","-H","127.0.0.1"],{stdio:"inherit"});
let browser;
async function ready(){
  for(let i=0;i<60;i++){try{if((await fetch(base+"/vizitka")).ok)return;}catch{}await new Promise(r=>setTimeout(r,500));}
  throw Error("Next server failed to start");
}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
async function loaded(page,selector){
  await page.locator(selector).first().waitFor({state:"visible"});
  await page.waitForFunction(()=>[...document.querySelectorAll(".vz img")].every(i=>!i.complete||i.naturalWidth>0));
  await page.waitForTimeout(300);
}
async function fit(page,w,h,front=false){
  await page.setViewportSize({width:w,height:h});
  await page.waitForTimeout(100);
  const x=await page.evaluate(()=>{
    const motto=document.querySelector(".vz-motto h2");
    const content=document.querySelector(".vz-flip-front");
    const bounds=[...document.querySelectorAll(".vz-card,.vz-rub-panel,.vz-dim-card,.vz-track")].filter(e=>!e.closest("[aria-hidden=true]")).map(e=>e.getBoundingClientRect());
    return {width:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,contentBottom:content?.getBoundingClientRect().bottom,mottoHeight:motto?.getBoundingClientRect().height,lineHeight:motto?parseFloat(getComputedStyle(motto).lineHeight):null,left:Math.min(...bounds.map(b=>b.left)),right:Math.max(...bounds.map(b=>b.right))};
  });
  assert.ok(x.width<=w+1&&x.left>=-1&&x.right<=w+1,JSON.stringify({w,h,x}));
  if(front){assert.ok(x.contentBottom<=h+1&&x.height<=h+2,JSON.stringify({w,h,x}));assert.ok(x.mottoHeight<=x.lineHeight+1,JSON.stringify(x));}
  console.log("viewport pass",w,h,front?"front":"detail");
}
try{
  await ready();
  browser=await chromium.launch({headless:true});
  const context=await browser.newContext({viewport:{width:1280,height:1000}});
  const page=await context.newPage();page.setDefaultTimeout(7000);
  const errors=[];page.on("pageerror",e=>errors.push(e.message));
  await page.goto(base+"/vizitka");await loaded(page,".vz-flip-front");
  // Messaging thumbnail: the served metadata must reference a real, small, square PNG.
  assert.equal(await page.locator('meta[property="og:image:width"]').getAttribute("content"),"600");
  assert.equal(await page.locator('meta[property="og:image:height"]').getAttribute("content"),"600");
  assert.equal(await page.locator('meta[property="og:image:alt"]').getAttribute("content"),"J.D. – Jaroslav Drobek");
  const socialImage=new URL(await page.locator('meta[property="og:image"]').getAttribute("content"),base);
  const socialResponse=await fetch(base+socialImage.pathname+socialImage.search);
  assert.ok(socialResponse.ok);
  assert.match(socialResponse.headers.get("content-type")??"",/^image\/png/);
  const socialBytes=Buffer.from(await socialResponse.arrayBuffer());
  assert.equal(socialBytes.subarray(0,8).toString("hex"),"89504e470d0a1a0a");
  assert.deepEqual([socialBytes.readUInt32BE(16),socialBytes.readUInt32BE(20)],[600,600]);
  assert.ok(socialBytes.length<=300*1024,"Messaging thumbnail is too large: "+socialBytes.length);
  writeFileSync(screenshots+"/vizitka-share-thumbnail.png",socialBytes);
  console.log("Share thumbnail verified",socialBytes.length,"bytes");
  // A deliberately separate discreet share URL: the familiar front remains functional.
  const compact = await context.newPage();
  await compact.goto(base+"/vizitka/jd"); await loaded(compact,".vz-flip-front");
  assert.equal(await compact.locator(".vz-card").count(),4);
  assert.equal(await compact.locator('meta[property="og:title"]').getAttribute("content"),"J.D.");
  assert.equal(await compact.locator('meta[property="og:url"]').getAttribute("content"),"https://drobek-portfolio.vercel.app/vizitka/jd");
  const compactDesc=compact.locator('meta[property="og:description"]');
  assert.ok(await compactDesc.count()===0||!(await compactDesc.getAttribute("content")));
  const compactMetaDesc=compact.locator('meta[name="description"]');
  assert.ok(await compactMetaDesc.count()===0||!(await compactMetaDesc.getAttribute("content")));
  assert.equal(await compact.locator('meta[property="og:image:width"]').getAttribute("content"),"256");
  assert.equal(await compact.locator('meta[property="og:image:height"]').getAttribute("content"),"256");
  const compactImage=new URL(await compact.locator('meta[property="og:image"]').getAttribute("content"),base);
  const compactResponse=await fetch(base+compactImage.pathname+compactImage.search);
  assert.ok(compactResponse.ok);
  const compactBytes=Buffer.from(await compactResponse.arrayBuffer());
  assert.equal(compactBytes.subarray(0,8).toString("hex"),"89504e470d0a1a0a");
  assert.deepEqual([compactBytes.readUInt32BE(16),compactBytes.readUInt32BE(20)],[256,256]);
  assert.ok(compactBytes.length<50*1024);
  writeFileSync(screenshots+"/vizitka-share-compact.png",compactBytes);
  await compact.close();
  console.log("Compact share thumbnail verified",compactBytes.length,"bytes");
  await verifyPwa(browser, base, screenshots, page);

  assert.equal(await page.locator(".vz-card").count(),4);
  assert.equal(await page.locator('img[src="/vizitka-assets/kostel.webp"]').count(),1);
  assert.equal(await page.locator(".vz-credit").count(),0);
  for(const [w,h] of [[360,640],[375,667],[390,844],[412,915],[430,932]])await fit(page,w,h,true);
  await page.locator(".vz-language").click();assert.ok((await page.locator(".vz-motto h2").innerText()).includes("Who I am"));
  await fit(page,360,640,true);await page.locator(".vz-language").click();
  assert.equal(await page.locator(".vz").getAttribute("lang"),"cs");
  // English has a separate browser context: verify the entire route tree without altering Czech fixtures.
  const englishContext=await browser.newContext({viewport:{width:390,height:844},reducedMotion:"reduce"});
  try{
    const en=await englishContext.newPage();en.on("pageerror",e=>errors.push(e.message));
    await en.goto(base+"/vizitka?lang=en");await en.locator('.vz[lang="en"]').waitFor();await loaded(en,".vz-flip-front");
    assert.equal(await en.locator(".vz-card h3").first().innerText(),"Mathematics calculates fingering");
    assert.equal(await en.locator(".vz-grid").getAttribute("aria-label"),"Projects");
    await en.locator(".vz-qr-trigger").click();assert.equal(await en.locator(".vz-qr-header h2").innerText(),"Business card QR code");await en.keyboard.press("Escape");
    await en.getByRole("link",{name:"Milestones",exact:true}).click();
    await loaded(en,".vz-story-rotor");assert.equal(await en.locator(".vz-story-front h2").innerText(),"Milestones");
    await en.locator(".vz-story-front .vz-story-toggle").click();assert.equal(await en.locator(".vz-story-rear h2").innerText(),"Credo");assert.equal(await en.locator(".vz-credo h3").first().innerText(),"What has happened to me?");
    assert.deepEqual(await en.locator(".vz-credo h3").allTextContents(),["What has happened to me?","How do I work?"]);
    assert.deepEqual(await en.locator(".vz-credo li").allTextContents(),["After years of academic work, I entered the commercial world.","I immersed myself in life insurance and the development and implementation of mathematical models.","After my position was eliminated, I did not find an equivalent role.","To broaden my professional potential, I spent 2026 studying data science, machine learning and AI.","My brain makes its full working memory available in production mode, not in test mode.","I do not choose problems based on the tools I know. I acquire tools according to the nature of the problem.","I can transform a vaguely expressed need into a precise specification and a mathematically tractable problem.","My professional ambitions are focused on expertise, not hierarchy. I am an athlete at heart – optimising my performance requires the right environment.","Teamwork is not an inclination that has come naturally to me. I take decisions and responsibility primarily upon myself.","Yet I put my heart into the team whose jersey I wear. I repay trust with loyalty."]);
    assert.deepEqual(await en.locator(".vz-credo section").evaluateAll(els=>els.map(e=>e.querySelectorAll("ul>li").length)),[4,6]);
    assert.equal(await en.locator(".vz-credo li").first().evaluate(e=>getComputedStyle(e,"::before").backgroundColor),"rgb(217, 180, 119)");
    await en.screenshot({path:screenshots+"/english-credo-mobile.png"});
    await en.goto(base+"/vizitka/kredo?lang=en");await loaded(en,".vz-story-rotor");assert.equal(await en.locator(".vz-story-rear").getAttribute("aria-hidden"),"false");assert.equal(await en.locator(".vz-story-rear h2").innerText(),"Credo");
    await en.goto(base+"/vizitka/jukebox?lang=en");await loaded(en,".vz-juke-grid");assert.equal(await en.locator(".vz-track-label strong").nth(1).innerText(),"Party");
    await en.route("**/vizitka/ruleta/api",route=>route.fulfill({json:{mode:"A",colors:Array.from({length:37},(_,i)=>i===0?"green":"black"),spinMs:0}}));
    await en.route("**/vizitka/ruleta/admin",route=>route.fulfill({status:401,json:{error:"Přihlaste se jako správce."}}));
    await en.goto(base+"/vizitka/ruleta?admin=1&lang=en");await en.getByRole("button",{name:"Sign in with Google"}).waitFor();assert.equal(await en.locator(".vz-admin-panel h3").innerText(),"Manage thoughts");assert.equal(await en.locator(".vz-admin-panel [role=status]").innerText(),"Sign in as administrator.");
    await en.goto(base+"/vizitka/prstoklady?lang=en");const exhibit=en.locator(".vz-fingering");await exhibit.locator("#A").waitFor();
    await exhibit.locator("#ahead").getByText("Math serves up fingering / Score Fingering Lab").waitFor();
    for(let i=0;i<6;i++){await exhibit.locator('[data-step="'+i+'"]').click();assert.ok(!/[áčďéěíňřšťúůýž]/i.test(await exhibit.locator("#a").innerText()));assert.ok(!/[áčďéěíňřšťúůýž]/i.test(await exhibit.locator("#b").innerText()));await exhibit.locator("#b img").evaluateAll(els=>Promise.all(els.map(e=>e.decode().catch(()=>{}))));await en.screenshot({path:screenshots+"/english-fingering-mobile-"+i+".png"});}
    for(const viewport of [{width:360,height:640},{width:390,height:844},{width:1280,height:800}]){
      await en.setViewportSize(viewport);
      for(let i=0;i<6;i++){
        await exhibit.locator('[data-step="'+i+'"]').click();
        await exhibit.locator("#b img").evaluateAll(els=>Promise.all(els.map(e=>e.decode().catch(()=>{}))));
        const g=await exhibit.evaluate(el=>{const r=el.shadowRoot, a=r.querySelector("#A"),b=r.querySelector("#B");return {a:a.getBoundingClientRect().width,b:b.getBoundingClientRect().width,docW:document.documentElement.scrollWidth,docH:document.documentElement.scrollHeight,content:[r.querySelector("#a"),r.querySelector("#b")].map(x=>({w:x.clientWidth,sw:x.scrollWidth,h:x.clientHeight,sh:x.scrollHeight})),broken:[...r.querySelectorAll("#a img,#b img")].filter(x=>x.complete&&!x.naturalWidth).length}});
        assert.ok(Math.abs(g.a-g.b)<=1&&g.docW<=viewport.width+1&&g.docH<=viewport.height+2,JSON.stringify({viewport,i,g}));
        assert.equal(g.broken,0);
        if(viewport.width===390&&i===1)assert.ok(g.content[0].sh<=g.content[0].h+2,JSON.stringify({viewport,i,g}));
        if(viewport.width===1280)await en.screenshot({path:screenshots+"/english-fingering-desktop-"+i+".png"});
      }
    }
    await exhibit.locator("#finale").click();assert.equal(await exhibit.locator("#b h2").innerText(),"Human wins!");
    await exhibit.locator("#language").click();await exhibit.locator("#ahead").getByText("Prstoklady servíruje matematika / Score fingering lab").waitFor();
    await exhibit.locator("#back").click();await loaded(en,".vz-flip-front");assert.equal(await en.locator(".vz").getAttribute("lang"),"cs");
    console.log("English route-wide localization and all six exhibit scenes passed");
  }finally{await englishContext.close();}
  // Touch must release the primary action back to gold in either language.
  const touch=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:"reduce"});
  try{
    const mobile=await touch.newPage();
    for(const lang of ["cs","en"]){
      await mobile.goto(base+"/vizitka/prstoklady?lang="+lang);
      const next=mobile.locator(".vz-fingering #next");await next.waitFor();
      await mobile.locator('.vz[lang="'+lang+'"]').waitFor();
      for(let i=0;i<6;i++){
        assert.equal(await next.isEnabled(),true);
        await next.tap();
        assert.equal(await mobile.locator(".vz-fingering #A").getAttribute("data-scene"),String((i+1)%6));
        assert.equal(await next.getAttribute("data-touch-pressed"),null);
        await mobile.waitForFunction(()=>getComputedStyle(document.querySelector(".vz-fingering").shadowRoot.querySelector("#next")).backgroundColor==="rgb(232, 196, 126)");
      }
    }
  }finally{await touch.close();}
  // Both desktop entertainment layers fit without page scrolling, in both languages.
  const entertainment=await browser.newContext({viewport:{width:1280,height:720},reducedMotion:"reduce"});
  try{
    const ep=await entertainment.newPage();
    await ep.route("**/vizitka/ruleta/api",route=>route.fulfill({json:route.request().method()==="POST"?{mode:"A",colors:Array.from({length:37},(_,i)=>i===0?"green":"black"),spinMs:9000,number:1,color:"black",kind:"thought",title:"Test",text:"Dlouhá myšlenka. ".repeat(120),english:{title:"Test",text:"Long thought. ".repeat(120)}}:{mode:"A",colors:Array.from({length:37},(_,i)=>i===0?"green":"black"),spinMs:0}}));
    for(const lang of ["cs","en"]){
      for(const path of ["jukebox","ruleta"]){
        await ep.goto(base+"/vizitka/"+path+"?lang="+lang);
        await ep.locator('.vz[lang="'+lang+'"]').waitFor();
        await loaded(ep,path==="jukebox"?".vz-jukebox":".vz-wheel-stage");
        if(path==="ruleta"){await ep.locator(".vz-roulette .vz-spin:enabled").click();await ep.locator(".vz-result-number").waitFor();}
        for(const [w,h] of [[1024,600],[1280,720],[1366,650],[1920,900],[1024,500]]){
          await ep.setViewportSize({width:w,height:h});
          const geometry=await ep.evaluate(()=>({h:document.documentElement.scrollHeight,w:document.documentElement.scrollWidth,bottom:document.querySelector(".vz-shell").getBoundingClientRect().bottom}));
          assert.ok(geometry.h<=h+2&&geometry.w<=w+1&&geometry.bottom<=h+2,JSON.stringify({lang,path,w,h,geometry}));
          if(w===1280)await ep.screenshot({path:screenshots+"/compact-"+path+"-"+lang+".png"});
        }
      }
    }
  }finally{await entertainment.close();}
  // Default desktop compactness: viewport dimensions exclude browser chrome.
  for(const [w,h] of [[1024,600],[1280,600],[1366,650],[1440,760],[1920,900]]){
    await fit(page,w,h,true);
    const geometry=await page.locator(".vz-shell").evaluate(e=>({zoom:Number(getComputedStyle(e).zoom),width:e.getBoundingClientRect().width,height:e.getBoundingClientRect().height}));
    assert.equal(geometry.zoom,.5);
    assert.ok(geometry.width<=521,JSON.stringify({w,h,geometry}));
    console.log("desktop card compact",w,h,JSON.stringify(geometry));
    if(w===1280)await page.screenshot({path:screenshots+"/front-desktop-compact.png"});
  }
  await page.setViewportSize({width:1280,height:1000});
  await page.screenshot({path:screenshots+"/front-desktop.png",fullPage:true});
  const frontGeometry=await page.evaluate(()=>Object.fromEntries([".vz-grid",".vz-handshake",".vz-promise",".vz-qr-trigger"].map(sel=>{const r=document.querySelector(sel).getBoundingClientRect();return [sel,{top:r.top,bottom:r.bottom,x:r.x+r.width/2}]})));
  await page.locator(".vz-qr-trigger").click();assert.equal(await page.locator(".vz-qr-dialog").evaluate(e=>e.open),true);
  assert.equal(await page.locator(".vz-qr-url").getAttribute("href"),"https://drobek-portfolio.vercel.app/vizitka");
  await page.keyboard.press("Escape");assert.equal(await page.locator(".vz-qr-dialog").evaluate(e=>e.open),false);
  // A shared Krédo link opens the rear panel on a fresh visit and reload.
  const deepLink=await page.context().newPage();
  try {
    for(const viewport of [{width:1280,height:800},{width:390,height:844}]){
      await deepLink.setViewportSize(viewport);
      await deepLink.goto(base+"/vizitka/kredo");
      await deepLink.waitForURL("**/vizitka/rub?from=story&panel=kredo");
      await loaded(deepLink,".vz-story-rotor");
      assert.equal(await deepLink.locator(".vz-story-rear").getAttribute("aria-hidden"),"false");
      assert.equal(await deepLink.locator(".vz-story-front").evaluate(e=>e.inert),true);
      await deepLink.reload();
      await loaded(deepLink,".vz-story-rotor");
      assert.equal(await deepLink.locator(".vz-story-rear").getAttribute("aria-hidden"),"false");
      await deepLink.locator(".vz-story-rear .vz-story-toggle").click();
      assert.equal(await deepLink.locator(".vz-story-front").getAttribute("aria-hidden"),"false");
      await deepLink.goto(base+"/vizitka/rub?from=story");
      await loaded(deepLink,".vz-story-rotor");
      assert.equal(await deepLink.locator(".vz-story-front").getAttribute("aria-hidden"),"false");
      await deepLink.goto(base+"/vizitka/pribeh");
      await loaded(deepLink,".vz-story-rotor");
      assert.equal(await deepLink.locator(".vz-story-front").getAttribute("aria-hidden"),"false");
    }
  } finally {await deepLink.close();}
  console.log("Krédo direct link, reload, normal milestones and manual flip passed on mobile and desktop");
  await page.getByRole("link",{name:"Milníky",exact:true}).click();
  await page.waitForURL("**/vizitka/rub?from=story");await loaded(page,".vz-story-rotor");await page.waitForTimeout(400);
  assert.equal(await page.locator(".vz-story-front h2").innerText(),"Milníky");
  const before=await page.locator(".vz-rub-contact").boundingBox();
  assert.equal(await page.locator(".vz-portrait-main img").count(),5);
  assert.equal(await page.locator(".vz-milestones a").count(),3);
  assert.equal(await page.locator(".vz-profiles a").count(),3);
  assert.equal(await page.locator(".vz-dim-card").count(),3);
  assert.equal(await page.locator(".vz-dim-reveal").isVisible(),false);
  assert.equal(await page.getByRole("link",{name:"Zpět",exact:true}).count(),0);
  assert.equal(await page.locator(".vz-portrait-main img").nth(2).evaluate(e=>e.style.transform),"scaleX(-1)");
  const rubGeometry=await page.evaluate(()=>Object.fromEntries([".vz-rub-grid",".vz-handshake",".vz-promise",".vz-dimension-toggle"].map(sel=>{const r=document.querySelector(sel).getBoundingClientRect();return [sel,{top:r.top,bottom:r.bottom,x:r.x+r.width/2}]})));
  for(const [a,b,key] of [[".vz-grid",".vz-rub-grid","bottom"],[".vz-handshake",".vz-handshake","top"],[".vz-promise",".vz-promise","top"],[".vz-qr-trigger",".vz-dimension-toggle","top"],[".vz-qr-trigger",".vz-dimension-toggle","x"]]) assert.ok(Math.abs(frontGeometry[a][key]-rubGeometry[b][key])<=2,JSON.stringify({a,b,key,frontGeometry,rubGeometry}));
  assert.ok((await page.locator(".vz-bible").innerText()).includes("„… čas boření a čas stavení …“"));
  await page.screenshot({path:screenshots+"/rub-desktop.png",fullPage:true});
  for(const [w,h] of [[1024,600],[1280,600],[1366,650],[1440,760],[1920,900]]){
    await fit(page,w,h);
    const geom=await page.locator(".vz-flip-back").boundingBox();
    assert.ok(geom.y>=0&&geom.y+geom.height<=h+1,JSON.stringify({w,h,geom}));
    assert.ok(await page.evaluate(()=>document.documentElement.scrollHeight<=innerHeight+2));
    if(w===1280)await page.screenshot({path:screenshots+"/rub-desktop-compact.png"});
  }
  await page.setViewportSize({width:1280,height:1000});
  await page.waitForTimeout(100);
  await page.locator(".vz-story-front .vz-story-toggle").click();await page.waitForTimeout(600);
  assert.equal(await page.locator(".vz-story-rear").getAttribute("aria-hidden"),"false");
  assert.equal(await page.locator(".vz-story-front").evaluate(e=>e.inert),true);
  assert.deepEqual((await page.locator(".vz-credo h3").allTextContents()).map(t=>t.replaceAll("\u00a0"," ")),["Co mě potkalo?","Jak funguji?"]);
  assert.deepEqual((await page.locator(".vz-credo li").allTextContents()).map(t=>t.replaceAll("\u00a0"," ")),["Po letech akademické práce jsem vstoupil do komerčního světa.","Vstřebal jsem problematiku životního pojištění, vývoj a implementaci matematických modelů.","Po zrušení mé pozice jsem nenašel odpovídající náhradu.","Pro rozšíření svého pracovního potenciálu jsem strávil rok 2026 vzděláváním v oblastech DS, ML a AI.","Můj mozek uvolňuje plnou operační paměť v ostrém, nikoliv v testovacím režimu.","Nevybírám si problémy podle nástrojů, které ovládám. Nástroje si osvojuji podle povahy problému.","Dokážu neurčitě formulovanou potřebu transformovat na exaktní zadání a matematicky uchopitelný problém.","Mé profesní ambice cílí na odbornost, nikoliv hierarchii. Jsem sporťák – optimalizace mého výkonu vyžaduje odpovídající zázemí.","Týmová práce není mou probuzenou dispozicí. Rozhodnutí a zodpovědnost beru především na sebe.","Přesto jsem srdcařem týmu, jehož dres obléknu. Za důvěru odevzdávám loajalitu."]);
  for(const t of await page.locator(".vz-credo h3,.vz-credo li").allTextContents()){
    assert.ok(!/(?<![\p{L}\p{N}])[aikosuvz] (?=\S)/iu.test(t),"Unbound Czech single-letter word: "+t);
  }
  assert.ok((await page.locator(".vz-credo li").allTextContents()).some(t=>t.includes("v\u00a0ostrém")&&t.includes("v\u00a0testovacím")));
  assert.equal(await page.locator(".vz-story-rear h2").innerText(),"Krédo");
  const after=await page.locator(".vz-rub-contact").boundingBox();
  for(const k of ["x","y","width","height"])assert.ok(Math.abs(before[k]-after[k])<1.1,"Contact shifted: "+k);
  await page.screenshot({path:screenshots+"/story-reverse.png",fullPage:true});
  await page.locator(".vz-story-rear .vz-story-toggle").click();await page.waitForTimeout(600);
  const slider=page.locator(".vz-timeline input");
  await slider.focus();await slider.press("Home");assert.equal(await page.locator(".vz-year-labels strong").innerText(),"1990");
  await slider.press("ArrowRight");assert.equal(await page.locator(".vz-year-labels strong").innerText(),"1991");
  const opacities=await page.locator(".vz-portrait-main img").evaluateAll(els=>els.map(e=>Number(e.style.opacity)));
  assert.ok(opacities.some(v=>v>0&&v<1),"Adjacent ages must blend");
  await slider.press("End");assert.equal(await page.locator(".vz-year-labels strong").innerText(),"2050");
  for(let i=0;i<27;i++)await slider.press("ArrowLeft");
  assert.equal(await page.locator(".vz-year-labels strong").innerText(),"2023");
  const toggle=page.locator(".vz-dimension-toggle");
  await toggle.scrollIntoViewIfNeeded();
  const anchorBefore=await toggle.boundingBox();
  await toggle.click();assert.equal(await toggle.getAttribute("aria-expanded"),"true");
  await page.locator(".vz-dim-card").first().waitFor({state:"visible"});await page.waitForTimeout(300);
  const anchorOpen=await toggle.boundingBox();
  assert.ok(Math.abs(anchorOpen.y-anchorBefore.y)<=2&&Math.abs(anchorOpen.x-anchorBefore.x)<=2,JSON.stringify({anchorBefore,anchorOpen}));
  await page.screenshot({path:screenshots+"/rub-desktop-expanded.png",fullPage:true});
  await toggle.click();assert.equal(await toggle.getAttribute("aria-expanded"),"false");
  assert.equal(await page.locator(".vz-dim-reveal").isVisible(),false);
  const anchorClosed=await toggle.boundingBox();assert.ok(Math.abs(anchorClosed.y-anchorBefore.y)<=2);
  assert.equal(await page.locator(".vz-timeline > p").count(),0);
  for(const w of [360,375,390,412,430,600,720]){
    await fit(page,w,844);
    const storyBox=await page.locator(".vz-story-panel").boundingBox(),contactBox=await page.locator(".vz-rub-contact").boundingBox();
    assert.ok(Math.abs(storyBox.y-contactBox.y)<=2&&Math.abs(storyBox.height-contactBox.height)<=2&&storyBox.x+storyBox.width<=contactBox.x+1,JSON.stringify({w,storyBox,contactBox}));
    const overflow=await page.locator(".vz-story-front,.vz-rub-contact").evaluateAll(els=>els.map(e=>({width:e.clientWidth,scroll:e.scrollWidth})));
    assert.ok(overflow.every(e=>e.scroll<=e.width+1),JSON.stringify({w,overflow}));
    if([360,390,430].includes(w))await page.screenshot({path:screenshots+"/rub-mobile-"+w+".png",fullPage:true});
  }
  await page.setViewportSize({width:430,height:844});
  await page.locator(".vz-story-front .vz-story-toggle").click();await page.waitForTimeout(600);
  assert.equal(await page.locator(".vz-story-rear").getAttribute("aria-hidden"),"false");
  await page.screenshot({path:screenshots+"/rub-mobile-story.png",fullPage:true});
  await page.locator(".vz-story-rear .vz-story-toggle").click();await page.waitForTimeout(600);
  await toggle.scrollIntoViewIfNeeded();const mobileAnchor=await toggle.boundingBox();
  await toggle.click();await page.waitForTimeout(300);
  assert.ok(Math.abs((await toggle.boundingBox()).y-mobileAnchor.y)<=2,"Mobile toggle moved");
  await page.screenshot({path:screenshots+"/rub-mobile-expanded.png",fullPage:true});
  await toggle.click();await page.screenshot({path:screenshots+"/rub-mobile.png",fullPage:true});
  await page.setViewportSize({width:1280,height:1000});
  await page.getByRole("link",{name:"Jaroslav",exact:true}).click();await page.waitForURL("**/vizitka?flip=left");await loaded(page,".vz-flip-front");
  await page.getByRole("link",{name:"Kontakt",exact:true}).click();await page.waitForURL("**/vizitka/rub?from=contact");await loaded(page,".vz-story-rotor");
  await page.getByRole("link",{name:"Kdo jsem",exact:true}).click();await page.waitForURL("**/vizitka?flip=right");await loaded(page,".vz-flip-front");
  // Approved B16 details and two provisional external links.
  await page.goto(base+"/vizitka");await loaded(page,".vz-flip-front");
  const links=await page.locator(".vz-card").evaluateAll(els=>els.map(e=>({href:e.getAttribute("href"),target:e.getAttribute("target")})));
  assert.deepEqual(links,[{href:"/vizitka/prstoklady",target:null},{href:"/vizitka/stromek",target:null},{href:"https://organy-app-demo.vercel.app/",target:"_blank"},{href:"https://drobek-portfolio.vercel.app/ml-ds/life_insurance_lapse_rate_modelling",target:"_blank"}]);
  await page.locator('.vz-card[href="/vizitka/prstoklady"]').click();
  await page.waitForURL("**/vizitka/prstoklady");
  await verifyFingering(page,screenshots);
  await verifyStromek(browser,base,screenshots);
  await page.locator(".vz-fingering #back").click();await page.waitForURL("**/vizitka");await loaded(page,".vz-flip-front");
  await page.setViewportSize({width:1280,height:1000});
  await page.goto(base+"/vizitka/jukebox");await loaded(page,".vz-track");assert.equal(await page.locator(".vz-track").count(),6);
  assert.deepEqual(await page.locator(".vz-track").evaluateAll(a=>a.map(e=>e.href)),["https://youtu.be/YwDlGuGtJlY","https://youtu.be/8EJQtiJqF8s","https://youtu.be/7WXydBfsdKo","https://youtu.be/thCQGH5dhZM","https://youtu.be/mC0xJ-rPA0c","https://youtu.be/bNSLO-eiLIM"]);
  await page.screenshot({path:screenshots+"/jukebox-desktop.png",fullPage:true});
  for(const w of [360,390,430])await fit(page,w,844);
  await page.screenshot({path:screenshots+"/jukebox-mobile.png",fullPage:true});

  // Synthetic response only in the isolated test browser. No real credentials, posts,
  // or auth bypass are injected in application code. Real Preview API is tested separately.
  let spinMs=0;
  const colors=Array.from({length:37},(_,n)=>n===0?"green":n<=15?"red":"black");
  await page.route("**/vizitka/ruleta/api",async route=>{
    const post=route.request().method()==="POST";
    if(post)spinMs+=9000;
    await route.fulfill({json:{mode:"A",colors,spinMs,...(post?{number:0,color:"green",kind:"zero",text:"Bůh je s tebou!"}:{})}});
  });
  await page.setViewportSize({width:1280,height:1000});await page.goto(base+"/vizitka/ruleta");await loaded(page,".vz-wheel-svg");
  const start=Date.now();await page.getByRole("button",{name:"Zatočit",exact:true}).click();
  await page.locator(".vz-result-number").waitFor({timeout:15000});
  const duration=Date.now()-start;assert.ok(duration>=8000&&duration<=11000,"Spin duration: "+duration);
  assert.equal(await page.locator(".vz-result-number").innerText(),"0");
  assert.ok((await page.locator(".vz-result").innerText()).includes("Bůh je s tebou!"));
  console.log("simulated roulette spin elapsed",duration);
  await page.screenshot({path:screenshots+"/roulette-desktop.png",fullPage:true});
  await fit(page,390,844);await page.screenshot({path:screenshots+"/roulette-mobile.png",fullPage:true});
  await page.emulateMedia({reducedMotion:"reduce"});const reduced=Date.now();await page.getByRole("button",{name:"Zatočit",exact:true}).click();
  await page.locator(".vz-result-number").waitFor();assert.ok(Date.now()-reduced<2000,"Reduced motion must be immediate");

  // Test mic icon and final-only continuous speech with a synthetic browser recognition object.
  await page.addInitScript(()=>{
    class FakeRecognition {
      start(){window.__recognition=this;}
      stop(){this.onend?.();}
      abort(){this.onend?.();}
    }
    window.SpeechRecognition=FakeRecognition;
  });
  let state={version:1,posts:[{id:"synthetic",title:"Synthetic",text:"Test only"}],assignments:{synthetic:1},spinMs:0};
  let revision=0,failNextDelete=false;
  const mutations=[];
  await page.route("**/vizitka/ruleta/admin",async route=>{
    if(route.request().method()==="POST"){
      const request=route.request().postDataJSON();
      assert.equal(request.etag,"test-revision-"+revision);
      const op=request.operation;mutations.push(op);
      if(op.action==="add"){
        state={...state,posts:[...state.posts,{id:"added",...op.post}],assignments:{...state.assignments,added:2}};
      }else if(op.action==="edit"){
        state={...state,posts:state.posts.map(p=>p.id===op.id?{...p,...op.post}:p)};
      }else if(op.action==="delete"){
        if(failNextDelete){failNextDelete=false;return route.fulfill({status:409,json:{error:"Test konfliktu"}});}
        state={...state,posts:state.posts.filter(p=>!op.ids.includes(p.id)),assignments:Object.fromEntries(Object.entries(state.assignments).filter(([id])=>!op.ids.includes(id)))};
      }else throw Error("Unexpected admin mutation "+op.action);
      revision++;
    }
    await route.fulfill({json:{state,etag:"test-revision-"+revision}});
  });
  await page.goto(base+"/vizitka/ruleta?admin=1");
  const mic=page.locator(".vz-mic");await mic.waitFor();await mic.click();
  assert.equal(await mic.getAttribute("aria-pressed"),"true");
  assert.equal(await mic.getAttribute("aria-label"),"Ukončit diktování");
  await page.evaluate(()=>window.__recognition.onresult({resultIndex:0,results:[Object.assign([{transcript:"První věta."}],{isFinal:true})]}));
  await page.waitForFunction(()=>document.querySelector(".vz-admin-form textarea").value==="První věta.");
  await page.evaluate(()=>window.__recognition.onresult({resultIndex:1,results:[Object.assign([{transcript:"První věta."}],{isFinal:true}),Object.assign([{transcript:"Druhá věta."}],{isFinal:true})]}));
  await page.waitForFunction(()=>document.querySelector(".vz-admin-form textarea").value==="První věta. Druhá věta.");
  assert.equal(await page.locator(".vz-admin-form textarea").inputValue(),"První věta. Druhá věta.");
  await mic.click();await page.waitForFunction(()=>document.querySelector(".vz-mic").getAttribute("aria-pressed")==="false");

  // Exercise the real admin UI with an isolated stateful HTTP fixture; no live Blob writes.
  const form=page.locator(".vz-admin-form");
  const list=page.locator(".vz-admin-list");
  await form.getByLabel("Nadpis").fill("Nový test");
  await form.getByRole("button",{name:"Uložit",exact:true}).click();
  await list.getByText("Nový test",{exact:true}).waitFor();
  assert.equal(mutations.at(-1).action,"add");
  assert.equal(mutations.at(-1).post.text,"První věta. Druhá věta.");
  const added=list.locator(".vz-admin-item").filter({hasText:"Nový test"});
  await added.getByRole("button",{name:"Upravit"}).click();
  await form.getByLabel("Nadpis").fill("Upravený test");
  await form.getByLabel("Text",{exact:true}).fill("Upravený obsah");
  await form.getByRole("button",{name:"Uložit",exact:true}).click();
  await list.getByText("Upravený test",{exact:true}).waitFor();
  assert.equal(mutations.at(-1).id,"added");
  assert.equal(mutations.at(-1).post.text,"Upravený obsah");
  await form.getByLabel("Nadpis").fill("Rozpracováno");
  await form.getByLabel("Text",{exact:true}).fill("Nezahodit při mazání");
  await list.getByRole("checkbox",{name:"Upravený test"}).check();
  await page.getByRole("button",{name:"Smazat vybrané (1)",exact:true}).click();
  await page.getByRole("button",{name:"Zrušit",exact:true}).click();
  assert.equal(mutations.length,2,"Cancel must not mutate");
  await page.getByRole("button",{name:"Smazat vybrané (1)",exact:true}).click();
  failNextDelete=true;
  await page.getByRole("button",{name:"Potvrdit smazání",exact:true}).click();
  await page.getByText("Test konfliktu",{exact:true}).waitFor();
  assert.equal(await list.getByText("Upravený test",{exact:true}).count(),1);
  assert.equal(await form.getByLabel("Text",{exact:true}).inputValue(),"Nezahodit při mazání");
  await page.getByRole("button",{name:"Potvrdit smazání",exact:true}).click();
  await page.getByText("Smazáno: 1 příspěvků.",{exact:true}).waitFor();
  assert.equal(await list.getByText("Upravený test",{exact:true}).count(),0);
  assert.equal(await list.getByText("Synthetic",{exact:true}).count(),1);
  assert.deepEqual(mutations.at(-1),{action:"delete",ids:["added"]});
  assert.equal(await form.getByLabel("Nadpis").inputValue(),"Rozpracováno");
  assert.equal(await form.getByLabel("Text",{exact:true}).inputValue(),"Nezahodit při mazání");
  console.log("Admin browser CRUD, cancel, conflict and draft preservation passed");
  assert.equal(errors.length,0,errors.join("\n"));
  console.log("All Chromium functional and responsive checks passed");
}finally{
  await browser?.close();
  server.kill("SIGTERM");
  await sleep(100);
}
