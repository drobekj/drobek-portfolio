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
  return <article className="vz-project-frame" aria-label={p.title}>
    <section className="vz-project-block" aria-labelledby="vz-project-title">
      <Link href="/vizitka" className="vz-project-back">← Zpět na vizitku</Link>
      <div className="vz-project-prototype">
        <span className="vz-project-block-id">A</span>
        <h1 id="vz-project-title">{p.title}</h1>
        <p className="vz-eyebrow">{p.subtitle}</p>
        <p>Prostor pro obsah</p>
        {slug === "lapse" && <p className="vz-project-note">Studijní model, nikoli produkční model.</p>}
      </div>
    </section>
    <section className="vz-project-block" aria-label="Blok B">
      <div className="vz-project-prototype">
        <span className="vz-project-block-id">B</span>
        <p>Prostor pro obsah</p>
      </div>
    </section>
  </article>;
}
