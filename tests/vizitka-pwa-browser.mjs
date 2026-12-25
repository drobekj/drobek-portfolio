import assert from "node:assert/strict";

export async function verifyPwa(browser, base, screenshots, canonicalPage) {
  const path = "/vizitka-app/index.html";
  const target = "https://drobek-portfolio.vercel.app/vizitka";
  const ctx = await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1,permissions:["clipboard-read","clipboard-write"]});
  try {
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    await page.goto(base+path);
    await page.locator("#qr").waitFor();
    await page.waitForFunction(() => !!navigator.serviceWorker.controller && document.getElementById("status").textContent === "Připraveno offline");
    assert.equal(await page.locator("#open").getAttribute("href"), target);
    assert.equal(await page.locator("#open").getAttribute("target"), "_blank");
    if (canonicalPage) {
      assert.equal(await page.locator("#qr path").getAttribute("d"), await canonicalPage.locator(".vz-qr-graphic path").first().getAttribute("d"));
      assert.equal(await page.locator("#qr").getAttribute("viewBox"), await canonicalPage.locator(".vz-qr-graphic").first().getAttribute("viewBox"));
      assert.equal(await canonicalPage.locator(".vz-qr-url").getAttribute("href"), target);
    }
    const manifest = await page.evaluate(async () => (await fetch(document.querySelector('link[rel="manifest"]').href)).json());
    assert.equal(manifest.display,"standalone"); assert.equal(manifest.scope,"./"); assert.equal(manifest.start_url,"./index.html");
    assert.ok(manifest.icons.some(i=>i.sizes==="192x192"&&i.purpose==="any"));
    assert.ok(manifest.icons.some(i=>i.sizes==="512x512"&&i.purpose==="maskable"));
    for (const i of manifest.icons) {
      const file = await ctx.request.get(new URL(i.src,base+path).href);
      assert.ok(file.ok());
      const b = await file.body();
      assert.equal(b.subarray(0,8).toString("hex"),"89504e470d0a1a0a");
      const [width,height] = i.sizes.split("x").map(Number);
      assert.deepEqual([b.readUInt32BE(16),b.readUInt32BE(20)],[width,height]);
    }
    const cdp = await ctx.newCDPSession(page);
    const installability = await cdp.send("Page.getInstallabilityErrors");
    assert.deepEqual(installability.installabilityErrors, [], JSON.stringify(installability));
    await cdp.detach();
    const cachesState = await page.evaluate(async () => {
      const registration = await navigator.serviceWorker.ready;
      const keys = await caches.keys();
      const names = keys.filter(k=>k.startsWith("jd-vizitka-app-"));
      const urls = (await (await caches.open(names[0])).keys()).map(r=>new URL(r.url).pathname).sort();
      return {scope:new URL(registration.scope).pathname,names,urls};
    });
    assert.equal(cachesState.scope,"/vizitka-app/");
    assert.equal(cachesState.names.length,1);
    assert.deepEqual(cachesState.urls,["/vizitka-app/icon-192.png","/vizitka-app/icon-512.png","/vizitka-app/icon-maskable-512.png","/vizitka-app/index.html","/vizitka-app/manifest.webmanifest"]);
    for (const [width,height] of [[320,568],[360,640],[390,844],[844,390]]) {
      await page.setViewportSize({width,height});
      const layout = await page.evaluate(() => {
        const rect = id=>document.getElementById(id).getBoundingClientRect();
        return {height:document.documentElement.scrollHeight,width:document.documentElement.scrollWidth,qr:rect("qr").width,copyBottom:rect("copy").bottom,qrTop:rect("qr").top,buttonBottom:rect("open").bottom};
      });
      assert.ok(layout.height<=height+1&&layout.width<=width+1&&layout.copyBottom<layout.qrTop&&layout.buttonBottom<=height,JSON.stringify({width,height,layout}));
      assert.ok(layout.qr>=150);
    }
    await page.setViewportSize({width:390,height:844});
    await page.screenshot({path:screenshots+"/vizitka-pwa-online.png"});
    await page.locator("#copy").click();
    await page.waitForFunction(()=>document.getElementById("status").textContent==="Odkaz zkopírován");
    assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),target);
    // Verify opening the same canonical card in a new tab; avoid external network dependency in CI.
    await ctx.route(target, route=>route.fulfill({status:200,body:"Vizitka"}));
    const [popup] = await Promise.all([page.waitForEvent("popup"),page.locator("#open").click()]);
    await popup.waitForURL(target);
    await popup.close();
    assert.equal(page.url(),base+path);
    await ctx.unroute(target);
    await page.close();
    // Simulate fresh launch after network loss, not merely an already opened page.
    await ctx.setOffline(true);
    const offline = await ctx.newPage();
    offline.on("pageerror",e=>errors.push(e.message));
    const response = await offline.goto(base+path);
    assert.ok(response?.fromServiceWorker(),"Offline launch must be served by service worker");
    await offline.locator("#qr").waitFor({state:"visible"});
    assert.equal(await offline.locator("#open").getAttribute("href"),target);
    await offline.locator("#copy").click();
    await offline.waitForFunction(()=>document.getElementById("status").textContent==="Odkaz zkopírován");
    assert.equal(await offline.evaluate(()=>navigator.clipboard.readText()),target);
    await offline.reload();
    await offline.locator("#qr").waitFor({state:"visible"});
    await offline.waitForFunction(()=>document.getElementById("status").textContent==="Připraveno offline");
    await offline.screenshot({path:screenshots+"/vizitka-pwa-offline.png"});
    assert.deepEqual(errors,[]);
    console.log("PWA: manifest, installability, scope, viewport, QR, copy, new tab, offline fresh launch and reload verified");
  } finally { await ctx.close(); }
}
