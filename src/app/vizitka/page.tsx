import Image from "next/image";
import Link from "next/link";
import { asset, projects } from "./data";
import { SymbolIcon } from "./icons";
import { Disciplines, LanguageSwitch, Motto } from "./switches";
import { QrShare } from "./qr-share";
import { getVizitkaQr } from "./qr";

export default function Vizitka() {
  const qr = getVizitkaQr();
  return <>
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
    <p className="vz-opportunities">Nové nápady · Nové technologie · Nové příležitosti</p>
    <nav className="vz-grid" aria-label="Projekty">
      {projects.map(p => {
        const src = asset(p.file);
        return <Link key={p.slug} href={"/vizitka/" + p.slug} className="vz-card">
          <div className="vz-art">
            {src ? <Image src={src} alt={p.alt} fill sizes="(max-width: 600px) 48vw, 520px" unoptimized /> :
              <div className="vz-missing" role="img" aria-label={p.alt}>Originální obrázek čeká na přenos</div>}
            {"credit" in p && <span className="vz-credit">{p.credit}</span>}
          </div>
          <div className="vz-cardbody"><div><h3>{p.title}</h3><p>{p.subtitle}</p></div><span className="vz-arrow" aria-hidden="true">→</span></div>
        </Link>;
      })}
    </nav>
    <div className="vz-handshake" aria-hidden="true"><span/><SymbolIcon name="handshake"/><span/></div>
    <p className="vz-promise">Mé schopnosti. Váš přínos. Naše motivace.</p>
    <nav className="vz-links" aria-label="O mně">
      <Link href="/vizitka/pribeh"><SymbolIcon name="book"/>Můj příběh</Link>
      <QrShare {...qr}/>
      <Link href="/vizitka/kontakt"><SymbolIcon name="mail"/>Kontakt</Link>
    </nav>
  </>;
}
