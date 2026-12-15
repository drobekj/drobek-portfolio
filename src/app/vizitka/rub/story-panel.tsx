"use client";
import Image from "next/image";
import { useState } from "react";
import { SymbolIcon } from "../icons";
import { story } from "../story";

type Milestone = { title: string; href: string | null; image: string | null };
type Profile = { title: string; href: string | null; icon: string };
type Variant = { year: number; src: string };
export function StoryPanel({ portrait, variants, milestones, profiles }: { portrait: string | null; variants: Variant[]; milestones: Milestone[]; profiles: Profile[] }) {
  const [back, setBack] = useState(false);
  const [year, setYear] = useState(2023);
  const lower = [...variants].reverse().find(v => v.year <= year);
  const upper = variants.find(v => v.year >= year);
  const active = lower ?? upper;
  const alpha = lower && upper && upper.year !== lower.year ? (year-lower.year)/(upper.year-lower.year) : 0;
  return <section className="vz-rub-panel vz-story-panel">
    <div className="vz-panel-header"><h2><SymbolIcon name="book"/>Můj příběh</h2>
      <button type="button" className="vz-corner-control vz-story-toggle" onClick={() => setBack(v => !v)} aria-pressed={back} aria-label={back ? "Otočit na milníky" : "Otočit na text příběhu"}>↻ <span>{back ? "Milníky" : "Příběh"}</span></button>
    </div>
    <div className="vz-story-flip" key={back ? "text" : "milestones"}>
      {back ? <div className="vz-story vz-story-text">{story.map(t => <p key={t}>{t}</p>)}</div> : <>
        <blockquote className="vz-bible">„… čas boření a čas stavení …“<cite><a href="https://www.bible.com/cs/bible/44/ECC.3.1-8.BKR" target="_blank" rel="noopener noreferrer">Kazatel 3, 1–8</a></cite></blockquote>
        <div className="vz-timeline">
          <div className="vz-portrait">
            {portrait && active ? <><Image src={active.src} alt={year === 2023 ? "Autentický portrét 2023" : "Věková simulace portrétu"} fill sizes="(max-width: 600px) 90vw, 460px" unoptimized/>{upper && upper.src !== active.src && <Image src={upper.src} alt="" fill sizes="(max-width: 600px) 90vw, 460px" unoptimized style={{ opacity: alpha }}/>}</> : <span className="vz-asset-pending">Autentický portrét čeká na přenos</span>}
          </div>
          <div className="vz-year-labels"><span>1990</span><strong>{year}</strong><span>2050</span></div>
          <input type="range" min={1990} max={2050} value={year} onChange={e => setYear(Number(e.target.value))} aria-label="Proměny v čase" disabled={variants.length < 2}/>
          <p>Proměny v čase · {variants.length < 2 ? "věkové varianty čekají na přípravu" : "simulace, nikoli historické fotografie"}</p>
        </div>
        <h3 className="vz-gold-rule">Milníky</h3>
        <div className="vz-milestones">{milestones.map(m => {
          const body = <>{m.image && <Image src={m.image} alt="" fill sizes="160px" unoptimized/>}<span>{m.title}</span></>;
          return m.href ? <a className="vz-milestone" key={m.title} href={m.href} target="_blank" rel="noopener noreferrer">{body}</a> : <span className="vz-milestone" aria-disabled="true" key={m.title}>{body}</span>;
        })}</div>
        <h3 className="vz-gold-rule">Profesní profily · CV</h3>
        <div className="vz-profiles">{profiles.map(p => {
          const body = <>{p.icon === "portfolio" ? <SymbolIcon name="portfolio"/> : p.icon === "data" ? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/></svg> : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="m2 8 10-5 10 5-10 5-10-5Zm4 2v7c4 3 8 3 12 0v-7m4-2v9"/></svg>}<span>{p.title}</span></>;
          return p.href ? <a className="vz-profile" href={p.href} target="_blank" rel="noopener noreferrer" key={p.title}>{body}</a> : <span className="vz-profile" aria-disabled="true" key={p.title}>{body}</span>;
        })}</div>
      </>}
    </div>
  </section>;
}
