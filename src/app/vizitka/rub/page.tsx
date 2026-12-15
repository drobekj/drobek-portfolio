import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { asset } from "../data";
import { FlipEntry, LayerHeader } from "../flip-entry";
import { SymbolIcon } from "../icons";
import { StoryPanel } from "./story-panel";

export const metadata: Metadata = { title: { absolute: "Můj příběh a kontakt | Jaroslav Drobek" } };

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
export default function Rub() {
  const church = asset("kostel.webp");
  return <FlipEntry>
    <LayerHeader/>
    <div className="vz-rule"/>
    <div className="vz-rub-grid">
      <StoryPanel portrait={asset("portret_2023.jpg")}
        variants={[1990, 2005, 2023, 2035, 2050].flatMap(year => {
          const src = asset("portrait-display-" + year + ".webp") ?? asset(year === 2023 ? "portret_2023.jpg" : "portrait-" + year + ".webp");
          return src ? [{ year, src }] : [];
        })}
        milestones={milestones.map(m => ({ title: m.title, href: asset(m.file), image: asset(m.image) }))}
        profiles={profiles.map(p => ({ title: p.title, href: asset(p.file) ?? (p.title === "Komerce" ? asset("cv-2026-12-14.pdf") : null), icon: p.icon }))}/>
      <section className="vz-rub-panel vz-rub-contact">
        <h2><SymbolIcon name="mail"/>Kontakt</h2>
        {groups.map((group,i) => <div key={i} className="vz-contact-group" role="group" aria-label={i===0?"Profesní":"Zájmové"}>
          {group.map(c => <a key={c.label} className={c.icon==="instagram"?"vz-instagram":undefined} href={c.href} target={c.href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer"><SymbolIcon name={c.icon}/><span>{c.label}</span><span aria-hidden="true">↗</span></a>)}
        </div>)}
        <h3 className="vz-gold-rule">Vyšší moc</h3>
        <a className="vz-church-link" href="https://orlovasceav.cz/" target="_blank" rel="noopener noreferrer">
          <div className="vz-church-art">{church ? <Image src={church} alt="Interiér kostela" fill sizes="220px" unoptimized/> : <span className="vz-asset-pending">Originál čeká na přenos</span>}</div>
          <span>Farní sbor SCEAV v Orlové</span><span aria-hidden="true">↗</span>
        </a>
      </section>
    </div>
    <details className="vz-dimensions" open>
      <summary><span aria-hidden="true">∞</span><h2>Jiná dimenze</h2><span className="vz-expand" aria-hidden="true">⌄</span></summary>
      <div className="vz-dim-grid">{dimensions.map(d => {
        const src = asset(d.file);
        const body = <><div className="vz-dim-art">{src ? <Image src={src} alt="" fill sizes="(max-width: 600px) 92vw, 320px" unoptimized/> : <span className="vz-asset-pending">Originál čeká na přenos</span>}</div><div className="vz-dim-caption"><h3>{d.title}</h3><span aria-hidden="true">›</span></div></>;
        return d.href ? d.external ? <a key={d.title} className="vz-dim-card" href={d.href} target="_blank" rel="noopener noreferrer">{body}</a> : <Link key={d.title} className="vz-dim-card" href={d.href}>{body}</Link> : <div key={d.title} className="vz-dim-card" aria-disabled="true">{body}</div>;
      })}</div>
    </details>
  </FlipEntry>;
}
