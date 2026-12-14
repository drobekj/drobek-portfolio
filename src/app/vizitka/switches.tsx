"use client";
import { useState } from "react";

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
  const [english, setEnglish] = useState(false);
  return <div className="vz-motto">
    <h2 lang={english ? "en" : "cs"}>{english ? "Who I am when the coding’s over…" : "Kdo jsem, až skončí kódování…"}</h2>
    <button type="button" className="vz-language" onClick={() => setEnglish(v => !v)}
      aria-label={english ? "Zobrazit česky" : "Show English motto"}>{english ? "CZ" : "EN"}</button>
  </div>;
}
