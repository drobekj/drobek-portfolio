import type { Metadata } from "next";
import Image from "next/image";
import { asset } from "../data";
import { T } from "../switches";
import { LayerHeader } from "../flip-entry";
export const metadata: Metadata = { title: { absolute: "Jukebox | Jaroslav Drobek" } };
const songs = [
  ["Stock'n'roll", "YwDlGuGtJlY", "stock-n-roll.webp"],
  ["Mejdan", "8EJQtiJqF8s", "mejdan.webp"],
  ["Cylindr", "7WXydBfsdKo", "cylindr.webp"],
  ["Plný krám", "thCQGH5dhZM", "plny-kram.webp"],
  ["Tečem ale nevytečem", "mC0xJ-rPA0c", "tecem.webp"],
  ["MÁJA: PEŁEN GAZ", "bNSLO-eiLIM", "maja.webp"],
] as const;
export default function Jukebox() {
  return <>
    <LayerHeader back="/vizitka/rub"/>
    <div className="vz-rule"/>
    <section className="vz-jukebox">
      <div className="vz-juke-crown"><span aria-hidden="true">♪</span><h2>Jukebox</h2><span aria-hidden="true">♫</span></div>
      <div className="vz-juke-grid">{songs.map(([title,id,file],i) => {
        const src = asset("jukebox/" + file);
        return <a className="vz-track" key={id} href={"https://youtu.be/" + id} target="_blank" rel="noopener noreferrer">
          <div className="vz-track-art">{src ? <Image src={src} alt="" fill sizes="(max-width: 600px) 45vw, 250px" unoptimized/> : <span className="vz-asset-pending"><T>Originální motiv čeká na přenos</T></span>}</div>
          <div className="vz-track-label"><small>{String(i+1).padStart(2,"0")}</small><strong><T>{title}</T></strong><span aria-hidden="true">▶</span></div>
        </a>;
      })}</div>
      <div className="vz-juke-grille" aria-hidden="true"/>
    </section>
  </>;
}
