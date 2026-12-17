"use client";
import { useEffect, useRef, type ReactNode, type MouseEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LanguageSwitch, Disciplines, T, localizedHref, useVizitkaLanguage, LLink } from "./switches";

export function FlipEntry({ children, front = false }: { children: ReactNode; front?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (front && !["left","right"].includes(params.get("flip") ?? "")) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const sign = (front ? params.get("flip") === "right" : params.get("from") === "contact") ? -1 : 1;
    const animation = ref.current?.animate([
      { transform: "perspective(1600px) rotateY(" + (sign * 82) + "deg)", opacity: .35 },
      { transform: "perspective(1600px) rotateY(0deg)", opacity: 1 }
    ], { duration: 280, easing: "cubic-bezier(.2,.7,.25,1)" });
    return () => animation?.cancel();
  }, [front]);
  return <div ref={ref} className={front ? "vz-flip-front" : "vz-flip-back"}>{children}</div>;
}

export function FlipLink({ href, children, direction="left", className }: { href:string; children:ReactNode; direction?:"left"|"right"; className?:string }) {
  const router = useRouter();const {language}=useVizitkaLanguage();href=localizedHref(href,language);
  const navigating = useRef(false);
  function click(event: MouseEvent<HTMLAnchorElement>) {
    if (event.defaultPrevented || event.button!==0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const stage = event.currentTarget.closest<HTMLElement>(".vz-flip-front,.vz-flip-back");
    if (!stage || typeof stage.animate!=="function") return;
    event.preventDefault();
    if (navigating.current) return;
    navigating.current=true;
    const sign = direction==="right" ? 1 : -1;
    const animation=stage.animate([
      {transform:"perspective(1600px) rotateY(0deg)",opacity:1},
      {transform:"perspective(1600px) rotateY("+sign*82+"deg)",opacity:.35}
    ],{duration:200,easing:"ease-in",fill:"forwards"});
    const go=()=>{router.push(href);setTimeout(()=>{animation.cancel();navigating.current=false;},1000);};
    void animation.finished.then(go,go);
  }
  return <Link href={href} className={className} onClick={click}>{children}</Link>;
}

export function LayerHeader({ back = "/vizitka?flip=left" }: { back?: string }) {
  return <header className="vz-layer-header">
    {back.includes("flip=left") ? <FlipLink href={back} className="vz-corner-control">← <span><T>Zpět</T></span></FlipLink> : <LLink href={back} className="vz-corner-control">← <span><T>Zpět</T></span></LLink>}
    <div className="vz-heading"><h1>Jaroslav Drobek</h1><Disciplines/></div>
    <LanguageSwitch/>
  </header>;
}
