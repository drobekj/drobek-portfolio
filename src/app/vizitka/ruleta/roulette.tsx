"use client";
import { useEffect,useRef,useState, type CSSProperties } from "react";
import { useT,useVizitkaLanguage } from "../switches";
import { RouletteAdmin } from "./roulette-admin";
type Color="red"|"black"|"green";
type Palette={mode:"A"|"B";colors:Color[];spinMs:number};
function formatSpinTime(ms:number){const s=Math.floor(ms/1000);return [Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(n=>String(n).padStart(2,"0")).join(":");}
type Result={number:number;color:Color;kind:"zero"|"empty"|"thought";title?:string;text:string;english?:{title:string;text:string}};
import { europeanOrder } from "./wheel-order.js";
import { SPIN_MS } from "./spin-timing.js";
const ORDER:readonly number[]=europeanOrder;
const RED=new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]);
const previewColors=Array.from({length:37},(_,n):Color=>n===0?"green":RED.has(n)?"red":"black");
const STEP=360/37;
const fill={red:"#a52430",black:"#17212a",green:"#18814c"};
const point=(r:number,a:number)=>[200+r*Math.sin(a*Math.PI/180),200-r*Math.cos(a*Math.PI/180)];
function sector(a:number) {
  const p=point(156,a-STEP/2),q=point(156,a+STEP/2),r=point(103,a+STEP/2),s=point(103,a-STEP/2);
  return `M${p.join(" ")} A156 156 0 0 1 ${q.join(" ")} L${r.join(" ")} A103 103 0 0 0 ${s.join(" ")} Z`;
}
function Wheel({colors,angle,moving,sequence,onComplete}:{colors:Color[];angle:number;moving:boolean;sequence:number;onComplete:()=>void}){
  const t=useT();
  return <div className="vz-wheel-stage" style={{"--vz-spin-duration":`${SPIN_MS}ms`} as CSSProperties}>
    <div className="vz-wheel-perspective">
      <svg viewBox="0 0 400 400" className="vz-wheel-svg" role="img" aria-label={t("Evropská ruleta, 37 polí")}>
        <defs>
          <radialGradient id="vz-wood"><stop stopColor="#3c180d"/><stop offset=".7" stopColor="#935023"/><stop offset="1" stopColor="#2c160e"/></radialGradient>
          <radialGradient id="vz-metal"><stop stopColor="#fff1b7"/><stop offset=".42" stopColor="#c79438"/><stop offset="1" stopColor="#553015"/></radialGradient>
          <radialGradient id="vz-ball"><stop stopColor="#fff"/><stop offset=".65" stopColor="#f5ecd7"/><stop offset="1" stopColor="#b8aa91"/></radialGradient>
        </defs>
        <circle cx="200" cy="200" r="196" fill="url(#vz-wood)" stroke="#d7a259" strokeWidth="4"/>
        <circle cx="200" cy="200" r="180" fill="#14171a" stroke="#ad7338" strokeWidth="5"/>
        <circle cx="200" cy="200" r="169" fill="#71502e" stroke="#e1b77a" strokeWidth="2"/>
        <g style={{transformOrigin:"200px 200px",transform:`rotate(${angle}deg)`,transition:moving?`transform ${SPIN_MS}ms cubic-bezier(.12,.72,.15,1)`:"none"}}>
          {ORDER.map((n,i)=>{
            const a=i*STEP;const [x,y]=point(140,a);
            return <g key={n}><path d={sector(a)} fill={fill[colors[n]??"black"]} stroke="#dab374" strokeWidth="1.2"/><text x={x} y={y} fill="#fff" fontSize="12" fontWeight="bold" textAnchor="middle" dominantBaseline="central" transform={`rotate(${a} ${x} ${y})`}>{n}</text><circle cx={point(118,a)[0]} cy={point(118,a)[1]} r="2" fill="#bdad89"/></g>;
          })}
          <circle cx="200" cy="200" r="101" fill="url(#vz-wood)" stroke="#c9984d" strokeWidth="4"/>
          {Array.from({length:8},(_,i)=><path key={i} d="M200 105 L206 171 L200 184 L194 171 Z" fill="#c59b56" opacity=".8" transform={`rotate(${i*45} 200 200)`}/>)}
        </g>
        <circle cx="200" cy="200" r="46" fill="url(#vz-metal)" stroke="#ffe0a6" strokeWidth="2"/>
        <path d="M194 198h12l-2-36 17-11-7-8-14 8-14-8-7 8 17 11Z" fill="url(#vz-metal)" stroke="#68421e" strokeWidth="2"/>
        {sequence>0 && <g key={sequence} className={moving?"vz-ball-orbit":undefined} style={{transformOrigin:"200px 200px"}} onAnimationEnd={e=>{if(e.target===e.currentTarget && e.animationName==="vz-orbit")onComplete();}}><circle className={moving?"vz-ball-bounce":undefined} cx="200" cy="82" r="8" fill="url(#vz-ball)" stroke="#fff4dd" strokeWidth="1"/></g>}
      </svg>
    </div>
    <div className="vz-wheel-pointer" aria-hidden="true">▼</div>
  </div>;
}
export function Roulette({initialAdmin=false}:{initialAdmin?:boolean}){
  const t=useT();const {language}=useVizitkaLanguage();
  const [palette,setPalette]=useState<Palette|null>(null);
  const [status,setStatus]=useState("Načítám ruletu…");
  const [angle,setAngle]=useState(0);
  const [moving,setMoving]=useState(false);
  const [busy,setBusy]=useState(false);
  const [sequence,setSequence]=useState(0);
  const [result,setResult]=useState<Result|null>(null);
  const [admin,setAdmin]=useState(initialAdmin);
  const [refresh,setRefresh]=useState(0);
  const running=useRef(false);
  const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
  const pending=useRef<Result|null>(null);
  const alive=useRef(true);
  useEffect(()=>{
    alive.current=true;
    return ()=>{alive.current=false;if(timer.current)clearTimeout(timer.current);};
  },[]);
  useEffect(()=>{
    const controller=new AbortController();
    fetch("/vizitka/ruleta/api",{cache:"no-store",signal:controller.signal}).then(async res=>{
      const body=await res.json();
      if(!res.ok)throw Error(body.error);
      setPalette(body);setStatus("");
    }).catch(e=>{if(!controller.signal.aborted){setPalette(null);setStatus(e instanceof Error?e.message:"Ruleta není dostupná.");}});
    return ()=>controller.abort();
  },[refresh]);
  function finish(){
    const next=pending.current;
    if(!next || !alive.current)return;
    pending.current=null;
    if(timer.current){clearTimeout(timer.current);timer.current=null;}
    setMoving(false);setResult(next);setBusy(false);running.current=false;
  }
  async function draw(){
    if(running.current||!palette)return;
    running.current=true;setBusy(true);setStatus("");setResult(null);
    try {
      const res=await fetch("/vizitka/ruleta/api",{method:"POST",cache:"no-store"});
      const body=await res.json() as Result & Palette & {error?:string};
      if(!res.ok)throw Error(body.error||"Losování selhalo.");
      if(!alive.current)return;
      const target=(360-ORDER.indexOf(body.number)*STEP)%360;
      const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
      setPalette({mode:body.mode,colors:body.colors,spinMs:body.spinMs});
      setSequence(v=>v+1);setMoving(!reduced);
      setAngle(old=>old+2160+((target-old%360+360)%360));
      pending.current=body;
      // Publish only after the actual orbit animation ends. The timer is a fallback
      // for browsers that suppress animationend or change the motion preference mid-spin.
      if(reduced)finish();else timer.current=setTimeout(finish,SPIN_MS+250);
    }catch(e){if(alive.current){setStatus(e instanceof Error?e.message:"Losování selhalo.");setBusy(false);running.current=false;}}
  }
  return <section className="vz-roulette">
    <div className="vz-roulette-heading"><h2>{t("Ruleta")}</h2><button className="vz-corner-control" type="button" aria-pressed={admin} onClick={()=>{setAdmin(v=>!v);if(admin)setRefresh(v=>v+1);}} disabled={busy}>↻ {t(admin?"Ruleta":"Správa")}</button></div>
    <div key={admin?"admin":"wheel"} className="vz-story-flip">
      {admin ? <RouletteAdmin onChanged={()=>setRefresh(v=>v+1)}/> : <>
        <Wheel colors={palette?.colors??previewColors} angle={angle} moving={moving} sequence={sequence} onComplete={finish}/>
        <button className="vz-spin" type="button" disabled={!palette||busy} onClick={draw}>{t(busy?"Kolo se otáčí…":"Zatočit")}</button>
        {!palette && <p className="vz-note">{t("Náhled kola · losování není aktivní")}</p>}
        {palette && <p style={{fontSize:"11px",opacity:.72,margin:"6px 0 0",fontVariantNumeric:"tabular-nums"}} title={t("Součet nominální doby otáčení všech úspěšně zahájených losování od zavedení počítadla (od této verze 9 s za losování)")}>{t("Celkem v pohybu:")} {formatSpinTime(palette.spinMs)}</p>}
        <div className="vz-result" aria-live="polite" tabIndex={0}>
          {status && <p>{t(status)}</p>}
          {result && <><span className="vz-result-number" style={{"--result-color":fill[result.color]} as CSSProperties}>{result.number}</span>{result.title && <h3>{language==="en"&&result.english?result.english.title:result.title}</h3>}<p>{result.kind==="thought"?(language==="en"&&result.english?result.english.text:result.text):t(result.text)}</p>{language==="en"&&result.kind==="thought"&&!result.english&&<small>English translation pending · original-language post</small>}</>}
        </div>
      </>}
    </div>
  </section>;
}
