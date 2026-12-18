"use client";
import { createContext,useContext,useEffect,useSyncExternalStore,useState,type ReactNode,type ComponentProps } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SymbolIcon } from "./icons";
import { translate } from "./translations";
export type VizitkaLanguage="cs"|"en";
const LanguageContext=createContext<{language:VizitkaLanguage;setLanguage:(language:VizitkaLanguage)=>void}|null>(null);
const languageEvent="vizitka-language";
function readLanguage():VizitkaLanguage {
 const url=new URLSearchParams(location.search).get("lang");if(url==="en"||url==="cs")return url;
 try{return sessionStorage.getItem("vizitka-language")==="en"?"en":"cs";}catch{return "cs";}
}
function subscribe(fn:()=>void){window.addEventListener(languageEvent,fn);window.addEventListener("popstate",fn);return()=>{window.removeEventListener(languageEvent,fn);window.removeEventListener("popstate",fn);};}
function updateLanguage(language:VizitkaLanguage){
 try{sessionStorage.setItem("vizitka-language",language);}catch{}
 const url=new URL(location.href);if(language==="en")url.searchParams.set("lang","en");else url.searchParams.delete("lang");
 window.history.replaceState(window.history.state,"",url);window.dispatchEvent(new Event(languageEvent));
}
export function VizitkaLanguageProvider({children}:{children:ReactNode}){
 const language=useSyncExternalStore(subscribe,readLanguage,()=>"cs" as const);const pathname=usePathname();
 useEffect(()=>{try{if(language==="en"||new URLSearchParams(location.search).get("lang")==="cs")sessionStorage.setItem("vizitka-language",language);}catch{}
   const title=pathname==="/vizitka/rub"?"Milníky a kontakt":pathname.endsWith("/ruleta")?"Ruleta":pathname.endsWith("/jukebox")?"Jukebox":pathname.endsWith("/prstoklady")?"Prstoklady počítá matematika":pathname.endsWith("/stromek")?"Jak matematik kupuje stromek":null;
   document.title=title?translate(title,language)+" | Jaroslav Drobek":"Jaroslav Drobek – "+translate("Matematika · Vývoj · Hudba",language);
 },[language,pathname]);
 return <LanguageContext.Provider value={{language,setLanguage:updateLanguage}}><section className="vz" lang={language}>{children}</section></LanguageContext.Provider>;
}
export function useVizitkaLanguage(){const context=useContext(LanguageContext);if(!context)throw new Error("Missing VizitkaLanguageProvider");return context;}
export function useT(){const {language}=useVizitkaLanguage();return (text:string)=>translate(text,language);}
export function T({children}:{children:string}){return <>{useT()(children)}</>;}
export function LImage(props:ComponentProps<typeof Image>){const t=useT();return <Image {...props} alt={t(props.alt)}/>;}
export function localizedHref(href:string,language:VizitkaLanguage){if(language!=="en"||!href.startsWith("/vizitka"))return href;const [url,hash]=href.split("#",2);const [path,query]=url.split("?",2);const p=new URLSearchParams(query);p.set("lang","en");return path+"?"+p.toString()+(hash?"#"+hash:"");}
export function LLink(props:ComponentProps<typeof Link>){const t=useT();const {language}=useVizitkaLanguage();return <Link {...props} href={typeof props.href==="string"?localizedHref(props.href,language):props.href} title={props.title?t(props.title):undefined}/>;}
export function LNav(props:ComponentProps<"nav">){const t=useT();return <nav {...props} aria-label={props["aria-label"]?t(props["aria-label"]):undefined}/>;}
export function LGroup(props:ComponentProps<"div">){const t=useT();return <div {...props} aria-label={props["aria-label"]?t(props["aria-label"]):undefined}/>;}
export function LanguageSwitch(){
 const {language,setLanguage}=useVizitkaLanguage();const english=language==="en";
 return <button type="button" className="vz-corner-control vz-language" onClick={()=>setLanguage(english?"cs":"en")} aria-label={english?"Show business card in Czech":"Zobrazit vizitku anglicky"}><SymbolIcon name="globe"/><span lang={english?"cs":"en"}>{english?"CZ":"EN"}</span></button>;
}
export function Disciplines(){
 const [alternate,setAlternate]=useState(false);const t=useT();
 return <button type="button" className={"vz-disciplines"+(alternate?" vz-alt":"")} onClick={()=>setAlternate(v=>!v)} aria-pressed={alternate} aria-label={t("Matematika · Vývoj · Hudba")+" / "+t("Abstrakce · Realizace · Estetika")}><span className="vz-original">{t("Matematika · Vývoj · Hudba")}</span><span className="vz-alternate">{t("Abstrakce · Realizace · Estetika")}</span><span className="vz-swap" aria-hidden="true">⇄</span></button>;
}
export function Motto(){const {language}=useVizitkaLanguage();return <div className="vz-motto"><h2 lang={language}>{language==="en"?"Who I am when the coding’s over…":"Kdo jsem, až skončí kódování…"}</h2></div>;}
