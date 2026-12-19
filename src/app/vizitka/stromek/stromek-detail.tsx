"use client";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { localizedHref, useT, useVizitkaLanguage } from "../switches";
import { mountStromek } from "./stromek-runtime.mjs";

export function StromekDetail() {
  const { language, setLanguage } = useVizitkaLanguage();
  const t = useT();
  const router = useRouter();
  const host = useRef<HTMLDivElement>(null);
  const controller = useRef<ReturnType<typeof mountStromek> | null>(null);
  const initialLanguage = useRef(language);
  useEffect(() => {
    if (!host.current) return;
    const instance = mountStromek(host.current, lang => router.push(localizedHref("/vizitka", lang)), initialLanguage.current, setLanguage);
    controller.current = instance;
    return () => { instance.destroy(); controller.current = null; };
  }, [router, setLanguage]);
  useEffect(() => { controller.current?.setLanguage(language); }, [language]);
  return <div ref={host} className="vz-stromek" aria-label={t("Jak matematik kupuje stromek")}>
    <p className="vz-fingering-loading">{t("Načítání ukázky…")}</p>
  </div>;
}
