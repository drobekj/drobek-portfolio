import type { Metadata } from "next";
import { T,LImage,LGroup } from "../switches";
import Link from "next/link";
import { asset, projects } from "../data";
import { FlipEntry } from "../flip-entry";
import { Disciplines, LanguageSwitch, Motto } from "../switches";
import { DimensionFooter } from "./dimension-footer";
import { SymbolIcon } from "../icons";
import { StoryPanel } from "./story-panel";

export const metadata: Metadata = { title: { absolute: "Milníky a kontakt | Jaroslav Drobek" } };

const groups = [
  [
    { label: "Portfolio", href: "https://drobek-portfolio.vercel.app/", icon: "globe" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/drobekj", icon: "linkedin" },
    { label: "GitHub", href: "https://github.com/drobekj", icon: "github" },
    { label: "E-mail", href: "mailto:drobekj@seznam.cz", icon: "mail" },
  ],
  [
    { label: "Instagram", href: "https://www.instagram.com/drobekjaroslav/", icon: "instagram" },
    { label: "Hevy", href: "https://hevy.com/user/loiza", icon: "dumbbell" },
  ],
] as const;
const milestones = [
  { title: "Mgr.", file: "diplom_mgr.pdf", image: "milnik-mgr.webp" },
  { title: "MČR", file: "mcr.jpg", image: "milnik-mcr.webp" },
  { title: "Ph.D.", file: "diplom_phd.pdf", image: "milnik-phd.webp" },
];
const profiles = [
  { title: "Komerce", file: "12_2026_sidebar_dark_cv.pdf", icon: "portfolio" },
  { title: "Data", file: "12_2026_plain_cv.pdf", icon: "data" },
  { title: "Akademie", file: "cv_crossing_hurdles_mathematics_specialist_remote_2_2026_plain.pdf", icon: "academie" },
];
const dimensions = [
  { title: "Ruleta", file: "ruleta-panel.webp", href: "/vizitka/ruleta" },
  { title: "Jukebox", file: "jukebox-panel.webp", href: "/vizitka/jukebox" },
  { title: "Kulturistika", file: "kulturistika-panel.webp", href: asset("drobek_kulturistika_2024_optimized.pdf"), external: true },
];
export default async function Rub({searchParams}: {searchParams: Promise<{panel?: string | string[]}>}) {
  const {panel} = await searchParams;
  const initialBack = panel === "kredo";
  const church = asset("kostel.webp");
  return <FlipEntry>
    <div className="vz-topbar"><span aria-hidden="true"/><LanguageSwitch/></div>
    <header className="vz-heading"><h1>Jaroslav Drobek</h1><Disciplines/></header>
    <div className="vz-rule" aria-hidden="true"/>
    <div className="vz-rub-body">
      <div className="vz-rub-reference" aria-hidden="true" inert>
        <Motto/>
        <p className="vz-opportunities"><T>Nové nápady · Nové technologie · Nové příležitosti</T></p>
        <div className="vz-grid">{projects.map(p=><div key={p.slug} className="vz-card">
          <div className="vz-art"/>
          <div className="vz-cardbody"><div><h3><T>{p.title}</T></h3><p><T>{p.subtitle}</T></p></div><span className="vz-arrow">→</span></div>
        </div>)}</div>
      </div>
      <div className="vz-rub-grid">
      <StoryPanel key={initialBack ? "kredo" : "milniky"} initialBack={initialBack} portrait={asset("portret_2023.jpg")}
        variants={[1990, 2005, 2023, 2035, 2050].flatMap(year => {
          const src = asset("portrait-display-" + year + ".webp") ?? asset(year === 2023 ? "portret_2023.jpg" : "portrait-" + year + ".webp");
          return src ? [{ year, src }] : [];
        })}
        milestones={milestones.map(m => ({ title: m.title, href: asset(m.file), image: asset(m.image) }))}
        profiles={profiles.map(p => ({ title: p.title, href: asset(p.file) ?? (p.title === "Komerce" ? asset("cv-2026-12-14.pdf") : null), icon: p.icon }))}/>
      <section className="vz-rub-panel vz-rub-contact">
        <h2><SymbolIcon name="mail"/><T>Kontakt</T></h2>
        {groups.map((group,i) => <LGroup key={i} className="vz-contact-group" role="group" aria-label={i===0?"Profesní":"Zájmové"}>
          {group.map(c => <a key={c.label} className={c.icon==="instagram"?"vz-instagram":undefined} href={c.href} target={c.href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer"><SymbolIcon name={c.icon}/><span><T>{c.label}</T></span><span aria-hidden="true">↗</span></a>)}
        </LGroup>)}
        <h3 className="vz-gold-rule"><T>Vyšší moc</T></h3>
        <a className="vz-church-link" href="https://orlovasceav.cz/" target="_blank" rel="noopener noreferrer">
          <div className="vz-church-art">{church ? <LImage src={church} alt="Interiér kostela" fill sizes="220px" unoptimized/> : <span className="vz-asset-pending"><T>Originál čeká na přenos</T></span>}</div>
          <span><T>Farní sbor SCEAV v Orlové</T></span><span aria-hidden="true">↗</span>
        </a>
      </section>
      </div>
    </div>
    <DimensionFooter>
      <div className="vz-dim-grid">{dimensions.map(d => {
        const src = asset(d.file);
        const body = <><div className="vz-dim-art">{src ? <LImage src={src} alt="" fill sizes="(max-width: 600px) 92vw, 320px" unoptimized/> : <span className="vz-asset-pending"><T>Originál čeká na přenos</T></span>}</div><div className="vz-dim-caption"><h3><T>{d.title}</T></h3><span aria-hidden="true">›</span></div></>;
        return d.href ? d.external ? <a key={d.title} className="vz-dim-card" href={d.href} target="_blank" rel="noopener noreferrer">{body}</a> : <Link key={d.title} className="vz-dim-card" href={d.href}>{body}</Link> : <div key={d.title} className="vz-dim-card" aria-disabled="true">{body}</div>;
      })}</div>
    </DimensionFooter>
  </FlipEntry>;
}
