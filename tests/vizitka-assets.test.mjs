import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
const entries=[["portrait-display-1990.webp","b576d524a86c3345be4d3924647094d2e45c496b"],["portrait-display-2005.webp","094efbb5fb482ed0ad64073239cff8199f4e4f29"],["portrait-display-2023.webp","da0af4ed1d44260c8d8172e3646ad88cecfbdaef"],["portrait-display-2035.webp","da93e6a835418c6a0780589550883e25d3b40ec9"],["portrait-display-2050.webp","1abd249e78b211e6d0a08d36a57db16634f1d932"],
  [
    "12_2026_plain_cv.pdf",
    "54a10033363fd3c44118db80c343fb419033f4a0"
  ],
  [
    "12_2026_sidebar_dark_cv.pdf",
    "3d9e90fb3eb92f91f05bb467a53be2564c3c481e"
  ],
  [
    "cv_crossing_hurdles_mathematics_specialist_remote_2_2026_plain.pdf",
    "ae9e09d6a49e7be0edd0c2513386cb828e9ba3c1"
  ],
  [
    "diplom_mgr.pdf",
    "6a005e79066898365f6a0e19a9662a264d5537c5"
  ],
  [
    "diplom_phd.pdf",
    "bc018dda307c0d5873bf0c201d9a37a9f19b84cf"
  ],
  [
    "jukebox/cylindr.webp",
    "3d9f5b0e36b1611d872acc41e8ed167ba08dc887"
  ],
  [
    "jukebox/maja.webp",
    "c52f64e4e1cbab97be9c3304a4aecec529867554"
  ],
  [
    "jukebox/mejdan.webp",
    "6a8322dcea3f0c6f0ed0c0138b41015c56d93986"
  ],
  [
    "jukebox/plny-kram.webp",
    "c0666cbf4a8feb2235371a29565449536c18e527"
  ],
  [
    "jukebox/stock-n-roll.webp",
    "f153cb50f80e555c9225976b6c6440fa21580b13"
  ],
  [
    "jukebox/tecem.webp",
    "8fc8a2e40228c384d3ee657063da33b971ac8def"
  ],
  [
    "jukebox-panel.webp",
    "61151af8477a9d56b9fd016765a9b7ab6f0ae879"
  ],
  [
    "kostel.webp",
    "32ce36cb2b8a8bbe7129b71af29fffd3c0e26ddc"
  ],
  [
    "kulturistika-panel.webp",
    "2c00413dbf4b46fa27e35e262acb8cb6f2f334a5"
  ],
  [
    "mcr.jpg",
    "1150421c0661c503979eb20bba14aeb3e921b54b"
  ],
  [
    "milnik-mcr.webp",
    "c05800bcf2254e3e5e0ecf294edc503e8e72390a"
  ],
  [
    "milnik-mgr.webp",
    "94156233eef965065121a8c6a99b0e3e9aaf34be"
  ],
  [
    "milnik-phd.webp",
    "6bbd4e7e96206c4d797c195e05f4268487344b27"
  ],
  [
    "portrait-1990.webp",
    "3e2b22304473aedc909192b1b194eda45d34a246"
  ],
  [
    "portrait-2005.webp",
    "67585224c496ed798937a459f555a09231f65d4b"
  ],
  [
    "portrait-2035.webp",
    "8bb21e0cc7016a36854349cbe4c5b79cbb25ff40"
  ],
  [
    "portrait-2050.webp",
    "6715eb1e8d0dfd3f9ff5c9602da9ece7b91e27bd"
  ],
  [
    "portret_2023.jpg",
    "bd93050f47e66c1d67bdbf9f58f122fed4460085"
  ],
  [
    "ruleta-panel.webp",
    "823b35ac582b9e245e7ef88bf0c78863e17c6d6c"
  ],
  [
    "fingering-fixed.png",
    "1922d121f3933c9ad758bdab7133efe0248f45ba"
  ],
  [
    "Adventní matematický strom radosti.webp",
    "51ed4c6164cfc480f46db4ac7dba7cc2ffda278a"
  ],
  [
    "lapse-fixed.png",
    "aa2668439c5b1a131b4c2f42996ba7350f562cd2"
  ],
  [
    "drobek_kulturistika_2024_optimized.pdf",
    "b3ba055e73673367524aebdd549c0651506c3cec"
  ]
];
test("all approved assets and fixed first-layer images match the integration manifest",()=>{
  for(const [name,sha] of entries){
    const bytes=readFileSync(new URL("../public/vizitka-assets/"+name,import.meta.url));
    const hash=createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex");
    assert.equal(hash,sha,name);
    if(name.endsWith(".pdf"))assert.equal(bytes.subarray(0,5).toString(),"%PDF-",name);
  }
});
test("approved links, exact quote, and no contact phone or audio",()=>{
  const rub=readFileSync(new URL("../src/app/vizitka/rub/page.tsx",import.meta.url),"utf8");
  const story=readFileSync(new URL("../src/app/vizitka/rub/story-panel.tsx",import.meta.url),"utf8");
  const juke=readFileSync(new URL("../src/app/vizitka/jukebox/page.tsx",import.meta.url),"utf8");
  for(const url of ["https://drobek-portfolio.vercel.app/","https://www.linkedin.com/in/drobekj","https://github.com/drobekj","mailto:drobekj@seznam.cz","https://www.instagram.com/drobekjaroslav/","https://hevy.com/user/loiza","https://orlovasceav.cz/"]) assert.ok(rub.includes(url),url);
  assert.ok(!rub.includes("tel:"));
  assert.ok(story.includes("„… čas boření a čas stavení …“"));
  assert.ok(story.includes("https://www.bible.com/cs/bible/44/ECC.3.1-8.BKR"));
  for(const id of ["YwDlGuGtJlY","8EJQtiJqF8s","7WXydBfsdKo","thCQGH5dhZM","mC0xJ-rPA0c","bNSLO-eiLIM"])assert.ok(juke.includes(id),id);
  assert.ok(!juke.includes(".mp3"));
});
