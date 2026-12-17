"use client";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useT,useVizitkaLanguage,localizedHref } from "../switches";
import { mountFingering } from "./fingering-runtime.mjs";

export function FingeringDetail() {
  const t=useT();const {language,setLanguage}=useVizitkaLanguage();
  const host=useRef<HTMLDivElement>(null);
  const router=useRouter();
  useEffect(()=>{
    const node=host.current;
    if(!node)return;
    return mountFingering(node,()=>router.push(localizedHref("/vizitka",language)),language,()=>setLanguage(language==="en"?"cs":"en"));
  },[router,language,setLanguage]);
  return <div ref={host} className="vz-fingering" aria-label={t("Prstoklady servíruje matematika / Score fingering lab")}>
    <p className="vz-fingering-loading">{t("Načítání ukázky…")}</p>
  </div>;
}
