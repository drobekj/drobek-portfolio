import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { projects, provisionalProjectLinks } from "../data";
import { FingeringDetail } from "../prstoklady/fingering-detail";
import { StromekDetail } from "../stromek/stromek-detail";

export const dynamicParams = false;
export function generateStaticParams() { return ["pribeh", "kredo", "kontakt", ...projects.map(p => p.slug)].map(slug => ({ slug })); }
export async function generateMetadata({params}: {params: Promise<{slug:string}>}): Promise<Metadata> {
  const {slug} = await params;
  const title = slug === "pribeh" ? "Milníky" : slug === "kredo" ? "Krédo" : slug === "kontakt" ? "Kontakt" : projects.find(p => p.slug === slug)?.title;
  return { title: { absolute: (title ?? "Vizitka") + " | Jaroslav Drobek" } };
}
export default async function Detail({params,searchParams}: {params: Promise<{slug:string}>;searchParams:Promise<{lang?:string}>}) {
  const {slug} = await params;
  const {lang}=await searchParams;const suffix=lang==="en"?"&lang=en":"";
  if (slug === "kredo") redirect("/vizitka/rub?from=story&panel=kredo"+suffix);
  if (slug === "pribeh" || slug === "kontakt") redirect("/vizitka/rub?from=" + (slug === "kontakt" ? "contact" : "story")+suffix);
  if (provisionalProjectLinks[slug]) redirect(provisionalProjectLinks[slug]);
  if (slug === "prstoklady") return <FingeringDetail/>;
  if (slug === "stromek") return <StromekDetail/>;
  notFound();
}
