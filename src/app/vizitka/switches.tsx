"use client";
import { createContext, useContext, useState, type ReactNode } from "react";
import { SymbolIcon } from "./icons";

export type VizitkaLanguage = "cs" | "en";
const LanguageContext = createContext<{
  language: VizitkaLanguage;
  setLanguage: (language: VizitkaLanguage) => void;
} | null>(null);

// The route-wide provider persists while navigating between Vizitka layers.
// Future translations can consume this same context; the current scope is the motto only.
export function VizitkaLanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<VizitkaLanguage>("cs");
  return <LanguageContext.Provider value={{ language, setLanguage }}>{children}</LanguageContext.Provider>;
}

export function useVizitkaLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("Missing VizitkaLanguageProvider");
  return context;
}

export function LanguageSwitch() {
  const { language, setLanguage } = useVizitkaLanguage();
  const english = language === "en";
  return <button type="button" className="vz-corner-control vz-language"
    onClick={() => setLanguage(english ? "cs" : "en")}
    aria-label={english ? "Zobrazit slogan česky" : "Zobrazit slogan anglicky"}>
    <SymbolIcon name="globe"/><span lang={english ? "cs" : "en"}>{english ? "CZ" : "EN"}</span>
  </button>;
}

export function Disciplines() {
  const [alternate, setAlternate] = useState(false);
  return <button type="button" className={"vz-disciplines" + (alternate ? " vz-alt" : "")}
    onClick={() => setAlternate(v => !v)} aria-pressed={alternate}
    aria-label="Matematika · Vývoj · Hudba / Abstrakce · Realizace · Estetika">
    <span className="vz-original">Matematika · Vývoj · Hudba</span>
    <span className="vz-alternate">Abstrakce · Realizace · Estetika</span>
    <span className="vz-swap" aria-hidden="true">⇄</span>
  </button>;
}
export function Motto() {
  const { language } = useVizitkaLanguage();
  return <div className="vz-motto">
    <h2 lang={language}>{language === "en" ? "Who I am when the coding’s over…" : "Kdo jsem, až skončí kódování…"}</h2>
  </div>;
}
