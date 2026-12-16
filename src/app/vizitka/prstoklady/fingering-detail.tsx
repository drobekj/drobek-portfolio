"use client";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { mountFingering } from "./fingering-runtime.mjs";

export function FingeringDetail() {
  const host=useRef<HTMLDivElement>(null);
  const router=useRouter();
  useEffect(()=>{
    const node=host.current;
    if(!node)return;
    return mountFingering(node,()=>router.push("/vizitka"));
  },[router]);
  return <div ref={host} className="vz-fingering" aria-label="Prstoklady servíruje matematika / Score fingering lab">
    <p className="vz-fingering-loading">Načítání ukázky…</p>
  </div>;
}
