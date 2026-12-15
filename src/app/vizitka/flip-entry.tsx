"use client";
import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { LanguageSwitch, Disciplines } from "./switches";

export function FlipEntry({ children, front = false }: { children: ReactNode; front?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (front && params.get("flip") !== "left") return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const sign = !front && params.get("from") === "contact" ? -1 : 1;
    const animation = ref.current?.animate([
      { transform: "perspective(1600px) rotateY(" + (sign * 82) + "deg)", opacity: .35 },
      { transform: "perspective(1600px) rotateY(0deg)", opacity: 1 }
    ], { duration: 460, easing: "cubic-bezier(.2,.7,.25,1)" });
    return () => animation?.cancel();
  }, [front]);
  return <div ref={ref} className={front ? "vz-flip-front" : "vz-flip-back"}>{children}</div>;
}

export function LayerHeader({ back = "/vizitka?flip=left" }: { back?: string }) {
  return <header className="vz-layer-header">
    <Link href={back} className="vz-corner-control">← <span>Zpět</span></Link>
    <div className="vz-heading"><h1>Jaroslav Drobek</h1><Disciplines/></div>
    <LanguageSwitch/>
  </header>;
}
