"use client";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useT } from "../switches";
import { FlipLink } from "../flip-entry";

export function DimensionFooter({children}:{children:ReactNode}) {
  const t=useT();
  const [open,setOpen]=useState(false);
  const trigger=useRef<HTMLButtonElement>(null);
  const tail=useRef<HTMLDivElement>(null);
  const anchor=useRef<number|null>(null);
  function toggle(){
    anchor.current=trigger.current?.getBoundingClientRect().top??null;
    setOpen(v=>!v);
  }
  useLayoutEffect(()=>{
    const button=trigger.current, spacer=tail.current, y=anchor.current;
    if(!button||!spacer||y===null)return;
    anchor.current=null;
    spacer.style.height="0px";
    const desired=Math.max(0,window.scrollY+button.getBoundingClientRect().top-y);
    if(open){
      const tailTop=spacer.getBoundingClientRect().top+window.scrollY;
      const scale=Number(getComputedStyle(button.closest(".vz-shell")!).zoom)||1;
      spacer.style.height=Math.ceil((Math.max(0,desired+window.innerHeight-tailTop)+1)/scale)+"px";
    }
    window.scrollTo({top:desired,behavior:"auto"});
  },[open]);
  return <section className="vz-rub-return" aria-label={t("Jiná dimenze a návrat na líc")}>
    <div className="vz-handshake" aria-hidden="true"><span/>
      <svg viewBox="0 0 68 47" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M34 23.5C26 12 22 12 17 12a11.5 11.5 0 0 0 0 23c5 0 9-1 17-11.5S46 12 51 12a11.5 11.5 0 0 1 0 23c-5 0-9-1-17-11.5Z"/></svg>
      <span/></div>
    <h2 className="vz-promise">{t("Jiná dimenze")}</h2>
    <div id="vz-dimensions" className="vz-dim-reveal" hidden={!open}>{children}</div>
    <nav className="vz-links" aria-label={t("Návrat na líc vizitky")}>
      <FlipLink href="/vizitka?flip=left" direction="left">Jaroslav</FlipLink>
      <button ref={trigger} className="vz-qr-trigger vz-dimension-toggle" type="button" aria-expanded={open} aria-controls="vz-dimensions" aria-label={t(open?"Sbalit jinou dimenzi":"Rozbalit jinou dimenzi")} onClick={toggle}>
        <svg viewBox="0 0 30 30" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="1.5" y="1.5" width="27" height="27" rx="4"/>
          <g transform={open?"rotate(180 15 15)":undefined}><path d="m8 14 7-7 7 7m-14 8 7-7 7 7"/></g>
        </svg>
      </button>
      <FlipLink href="/vizitka?flip=right" direction="right">{t("Kdo jsem")}</FlipLink>
    </nav>
    <div ref={tail} className="vz-rub-scroll-tail" aria-hidden="true"/>
  </section>;
}
