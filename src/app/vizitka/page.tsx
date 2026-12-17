import { T, LImage, LLink, LNav, LGroup } from "./switches";
import { asset, projects, provisionalProjectLinks } from "./data";
import { SymbolIcon } from "./icons";
import { Disciplines, LanguageSwitch, Motto } from "./switches";
import { QrShare } from "./qr-share";
import { getVizitkaQr } from "./qr";
import { FlipEntry, FlipLink } from "./flip-entry";

export default function Vizitka() {
  const qr = getVizitkaQr();
  return <FlipEntry front>
    <div className="vz-topbar">
      <a className="vz-corner-control vz-portfolio" href="https://drobek-portfolio.vercel.app/">
        <SymbolIcon name="portfolio"/><span>Portfolio</span>
      </a>
      <LanguageSwitch/>
    </div>
    <header className="vz-heading">
      <h1>Jaroslav Drobek</h1>
      <Disciplines />
    </header>
    <div className="vz-rule" aria-hidden="true"/>
    <Motto />
    <p className="vz-opportunities"><T>Nové nápady · Nové technologie · Nové příležitosti</T></p>
    <LNav className="vz-grid" aria-label="Projekty">
      {projects.map(p => {
        const newChurch = p.slug === "organy" ? asset("kostel.webp") : null;
        const src = newChurch ?? asset(p.file);
        const external = provisionalProjectLinks[p.slug];
        return <LLink key={p.slug} href={external ?? "/vizitka/" + p.slug} className="vz-card" target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} title={p.slug === "lapse" ? "Studijní model, nikoli produkční model." : undefined}>
          <div className="vz-art">
            {src ? <LImage src={src} alt={p.alt} fill sizes="(max-width: 600px) 48vw, 520px" unoptimized /> :
              <LGroup className="vz-missing" role="img" aria-label={p.alt}><T>Originální obrázek čeká na přenos</T></LGroup>}
            {"credit" in p && !newChurch && <span className="vz-credit">{p.credit}</span>}
          </div>
          <div className="vz-cardbody"><div><h3><T>{p.title}</T></h3><p><T>{p.subtitle}</T></p></div><span className="vz-arrow" aria-hidden="true">→</span></div>
        </LLink>;
      })}
    </LNav>
    <div className="vz-handshake" aria-hidden="true"><span/><SymbolIcon name="handshake"/><span/></div>
    <p className="vz-promise"><T>Mé schopnosti. Váš přínos. Naše motivace.</T></p>
    <LNav className="vz-links" aria-label="O mně">
      <FlipLink href="/vizitka/rub?from=story"><SymbolIcon name="book"/><T>Milníky</T></FlipLink>
      <QrShare {...qr}/>
      <FlipLink href="/vizitka/rub?from=contact" direction="right"><SymbolIcon name="mail"/><T>Kontakt</T></FlipLink>
    </LNav>
  </FlipEntry>;
}
