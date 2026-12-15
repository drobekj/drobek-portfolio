import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { projects } from "../data";

export const dynamicParams = false;
export function generateStaticParams() { return ["pribeh", "kontakt", ...projects.map(p => p.slug)].map(slug => ({ slug })); }
export async function generateMetadata({params}: {params: Promise<{slug:string}>}): Promise<Metadata> {
  const {slug} = await params;
  const title = slug === "pribeh" ? "Můj příběh" : slug === "kontakt" ? "Kontakt" : projects.find(p => p.slug === slug)?.title;
  return { title: { absolute: (title ?? "Vizitka") + " | Jaroslav Drobek" } };
}
export default async function Detail({params}: {params: Promise<{slug:string}>}) {
  const {slug} = await params;
  if (slug === "pribeh" || slug === "kontakt") redirect("/vizitka/rub?from=" + (slug === "pribeh" ? "story" : "contact"));
  const p = projects.find(p => p.slug === slug);
  if (!p) notFound();
  return <article className="vz-detail">
    <Link href="/vizitka" className="vz-back">← Zpět na vizitku</Link>
    <p className="vz-eyebrow">Jaroslav Drobek</p>
    <h1>{p.title}</h1>
    <div className="vz-rule" aria-hidden="true"/>
    <div className="vz-placeholder"><p className="vz-eyebrow">{p.subtitle}</p>{slug === "lapse" && <p>Studijní model, nikoli produkční model.</p>}<p>Připravujeme.</p></div>
  </article>;
}
