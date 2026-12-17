"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { SymbolIcon } from "../icons";
import { translate } from "../translations";
import { useT,useVizitkaLanguage } from "../switches";
import { story, bindCzechWords } from "../story";

type Milestone = { title: string; href: string | null; image: string | null };
type Profile = { title: string; href: string | null; icon: string };
type Variant = { year: number; src: string };
export function StoryPanel({ portrait, variants, milestones, profiles, initialBack = false }: { portrait: string | null; variants: Variant[]; milestones: Milestone[]; profiles: Profile[]; initialBack?: boolean }) {
  const t=useT();const {language}=useVizitkaLanguage();
  const [back, setBack] = useState(initialBack);
  const [year, setYear] = useState(2023);
  const frontButton=useRef<HTMLButtonElement>(null), backButton=useRef<HTMLButtonElement>(null);
  const restoreFocus=useRef(false);
  useEffect(()=>{
    if(restoreFocus.current){restoreFocus.current=false;(back?backButton:frontButton).current?.focus({preventScroll:true});}
  },[back]);
  const lower = [...variants].reverse().find(v => v.year <= year);
  const upper = variants.find(v => v.year >= year);
  const active = lower ?? upper;
  const alpha = lower && upper && upper.year !== lower.year ? (year-lower.year)/(upper.year-lower.year) : 0;
  const label=year===2023?"Autentický portrét z roku 2023":`Věková simulace pro rok ${year}, nikoli historická fotografie`;
  function turn(){restoreFocus.current=true;setBack(v=>!v);}
  return <section className="vz-story-panel" aria-label={t("Milníky a Krédo")}>
    <div className={"vz-story-rotor"+(back?" vz-story-turned":"")}>
      <div className="vz-rub-panel vz-story-face vz-story-front" aria-hidden={back} inert={back}>
        <div className="vz-panel-header"><h2><SymbolIcon name="book"/>{t("Milníky")}</h2>
          <button ref={frontButton} type="button" className="vz-corner-control vz-story-toggle" onClick={turn} aria-pressed={false} aria-label={t("Otočit panel na text Kréda")}>↻ <span>{t("Krédo")}</span></button>
        </div>
        <blockquote className="vz-bible">„… čas boření a čas stavení …“<cite><a href="https://www.bible.com/cs/bible/44/ECC.3.1-8.BKR" target="_blank" rel="noopener noreferrer">{t("Kazatel 3, 1–8")}</a></cite></blockquote>
        <div className="vz-timeline">
          <div className="vz-portrait" role="img" aria-label={t(label)}>
            {portrait && active ? <>
              <div className="vz-portrait-ghosts" aria-hidden="true">
                {variants.filter(v=>v.year!==2023).map((v,i)=><div key={v.year} className={"vz-portrait-ghost vz-ghost-"+i}><Image src={v.src} alt="" fill sizes="100px" unoptimized loading="eager"/></div>)}
              </div>
              <div className="vz-portrait-main">
                {variants.map(v=><Image key={v.year} src={v.src} alt="" fill sizes="(max-width: 720px) 55vw, 280px" unoptimized loading="eager"
                  style={{transform:v.year===2023?"scaleX(-1)":undefined,opacity:v.src===active.src?(upper&&upper.src!==active.src?1-alpha:1):upper&&upper.src===v.src?alpha:0,zIndex:upper?.src===v.src?2:1}}/>)}
              </div>
            </> : <span className="vz-asset-pending">{t("Autentický portrét čeká na přenos")}</span>}
          </div>
          <div className="vz-year-labels"><span>1990</span><strong>{year}</strong><span>2050</span></div>
          <input type="range" min={1990} max={2050} value={year} onChange={e => setYear(Number(e.target.value))} aria-label={t("Proměny v čase")} aria-valuetext={t(label)} disabled={variants.length < 2}/>
        </div>
        <h3 className="vz-gold-rule">{t("Milníky")}</h3>
        <div className="vz-milestones">{milestones.map(m => {
          const body = <>{m.image && <Image src={m.image} alt="" fill sizes="160px" unoptimized/>}<span>{t(m.title)}</span></>;
          return m.href ? <a className="vz-milestone" key={m.title} href={m.href} target="_blank" rel="noopener noreferrer">{body}</a> : <span className="vz-milestone" aria-disabled="true" key={m.title}>{body}</span>;
        })}</div>
        <h3 className="vz-gold-rule">{t("Profesní profily · CV")}</h3>
        <div className="vz-profiles">{profiles.map(p => {
          const body = <>{p.icon === "portfolio" ? <SymbolIcon name="portfolio"/> : p.icon === "data" ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/></svg> : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="m2 8 10-5 10 5-10 5-10-5Zm4 2v7c4 3 8 3 12 0v-7m4-2v9"/></svg>}<span>{t(p.title)}</span></>;
          return p.href ? <a className="vz-profile" href={p.href} target="_blank" rel="noopener noreferrer" key={p.title}>{body}</a> : <span className="vz-profile" aria-disabled="true" key={p.title}>{body}</span>;
        })}</div>
      </div>
      <div className="vz-rub-panel vz-story-face vz-story-rear" aria-hidden={!back} inert={!back}>
        <div className="vz-panel-header"><h2><SymbolIcon name="book"/>{t("Krédo")}</h2>
          <button ref={backButton} type="button" className="vz-corner-control vz-story-toggle" onClick={turn} aria-pressed={true} aria-label={t("Otočit panel zpět na milníky")}>↻ <span>{t("Milníky")}</span></button>
        </div>
        <div className="vz-credo vz-credo-grouped" tabIndex={0} aria-label={t("Krédo – jednotlivé výroky")}>{story.map(group => <section key={group.title}><h3>{language==="cs"?bindCzechWords(group.title):t(group.title)}</h3><ul>{group.items.map(t => <li key={t}>{language==="cs"?bindCzechWords(t):translate(t,language)}</li>)}</ul></section>)}</div>
      </div>
    </div>
  </section>;
}
