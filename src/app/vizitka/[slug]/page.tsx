import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { asset, projects } from "../data";
import { SymbolIcon } from "../icons";

const story = [
  "Matematika mě naučila hledat podstatu věcí, hudba vnímat jejich harmonii. Život mě pak naučil, že ani jedno nemá zůstat jen v rovině poznání.",
  "Po letech akademické práce jsem se rozhodl opustit známé prostředí a vstoupit do komerčního světa. Naučil jsem se nové technologie, vyvíjel matematické modely pro životní pojištění a podílel se na jejich zavádění do praxe.",
  "Dnes stojím před další profesní změnou. Umělá inteligence mi otevírá možnosti, které byly ještě nedávno těžko představitelné. Výsledky některých z nich si můžete sami vyzkoušet.",
  "Rád rozhoduji o své cestě a nesu důsledky svých rozhodnutí. Zároveň vím, že ne všechno je v mých rukou a že hodnota lidského života se neměří pouze tím, čeho člověk dosáhl.",
  "Hledám prostředí, ve kterém bude radost něco vytvářet a kde výsledky mé práce budou mít skutečnou hodnotu i pro druhé.",
];
const contacts = [
  { label: "Portfolio", href: "https://drobek-portfolio.vercel.app/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/drobekj" },
  { label: "GitHub", href: "https://github.com/drobekj" },
  { label: "E-mail", href: "mailto:drobekj@seznam.cz", detail: "drobekj@seznam.cz" },
];
export const dynamicParams = false;
export function generateStaticParams() { return ["pribeh", "kontakt", ...projects.map(p => p.slug)].map(slug => ({ slug })); }
export async function generateMetadata({params}: {params: Promise<{slug:string}>}): Promise<Metadata> {
  const {slug} = await params;
  const title = slug === "pribeh" ? "Můj příběh" : slug === "kontakt" ? "Kontakt" : projects.find(p => p.slug === slug)?.title;
  return { title: { absolute: (title ?? "Vizitka") + " | Jaroslav Drobek" } };
}
export default async function Detail({params}: {params: Promise<{slug:string}>}) {
  const {slug} = await params;
  const p = projects.find(p => p.slug === slug);
  if (!p && slug !== "kontakt" && slug !== "pribeh") notFound();
  const cv = asset("cv-2026-12-14.pdf");
  return <article className="vz-detail">
    <Link href="/vizitka" className="vz-back">← Zpět na vizitku</Link>
    <p className="vz-eyebrow">Jaroslav Drobek</p>
    <h1>{slug === "pribeh" ? "Můj příběh" : slug === "kontakt" ? "Kontakt" : p?.title}</h1>
    <div className="vz-rule" aria-hidden="true"/>
    {slug === "pribeh" ? <div className="vz-story">{story.map(t => <p key={t}>{t}</p>)}</div> :
      slug === "kontakt" ? <div className="vz-contacts">
        {contacts.map(c => <a key={c.label} href={c.href}><SymbolIcon name={c.label === "E-mail" ? "mail" : "link"}/><span>{c.label}{"detail" in c && <small>{c.detail}</small>}</span><span aria-hidden="true">↗</span></a>)}
        {cv ? <><a href={cv} target="_blank" rel="noopener noreferrer"><SymbolIcon name="book"/><span>Otevřít CV (PDF)</span><span aria-hidden="true">↗</span></a><a href={cv} download><SymbolIcon name="download"/><span>Stáhnout CV (PDF)</span><span aria-hidden="true">↓</span></a></> : <p className="vz-note">Aktuální CV (PDF) čeká na přenos originálního souboru.</p>}
      </div> : <div className="vz-placeholder"><p className="vz-eyebrow">{p?.subtitle}</p>{slug === "lapse" && <p>Studijní model, nikoli produkční model.</p>}<p>Připravujeme.</p></div>}
  </article>;
}
