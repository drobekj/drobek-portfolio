"use client";
import { useCallback,useEffect,useRef,useState } from "react";
import { useT,useVizitkaLanguage } from "../switches";
import { SymbolIcon } from "../icons";
type Post={id:string;title:string;text:string;english?:{title:string;text:string}};
type Store={state:{posts:Post[];assignments:Record<string,number>};etag:string|null};
type SpeechResult=ArrayLike<{transcript:string}> & {isFinal:boolean};
type Recognition={lang:string;continuous:boolean;interimResults:boolean;onresult:((event:{resultIndex:number;results:ArrayLike<SpeechResult>})=>void)|null;onerror:((event:{error:string})=>void)|null;onend:(()=>void)|null;start:()=>void;stop:()=>void;abort:()=>void};
type RecognitionWindow=Window & {SpeechRecognition?:new()=>Recognition;webkitSpeechRecognition?:new()=>Recognition};
export function RouletteAdmin({onChanged}:{onChanged:()=>void}){
  const t=useT();const {language}=useVizitkaLanguage();
  const [data,setData]=useState<Store|null>(null);
  const [message,setMessage]=useState("Ověřuji správce…");
  const [login,setLogin]=useState(false);
  const [busy,setBusy]=useState(false);
  const [selected,setSelected]=useState<string[]>([]);
  const [deletePending,setDeletePending]=useState<string[]|null>(null);
  const [deleteMessage,setDeleteMessage]=useState("");
  const [editing,setEditing]=useState<string|null>(null);
  const [title,setTitle]=useState("");
  const [body,setBody]=useState("");
  const [englishTitle,setEnglishTitle]=useState("");const [englishText,setEnglishText]=useState("");
  const [dictating,setDictating]=useState(false);
  const recognition=useRef<Recognition|null>(null);
  const wantsDictation=useRef(false);
  const restartTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
  const [formMessage,setFormMessage]=useState("");
  const [savedId,setSavedId]=useState<string|null>(null);
  const listRef=useRef<HTMLDivElement>(null);
  const savedRowRef=useRef<HTMLDivElement>(null);
  function stopDictation() {
    wantsDictation.current=false;
    if(restartTimer.current!==null){
      clearTimeout(restartTimer.current);restartTimer.current=null;
      recognition.current=null;setDictating(false);return;
    }
    try { recognition.current?.stop(); } catch { /* Already stopped. */ }
    if(!recognition.current)setDictating(false);
  }
  const load=useCallback(async()=>{
    try{
      const res=await fetch("/vizitka/ruleta/admin",{cache:"no-store"});
      const b=await res.json();
      if(!res.ok){setData(null);setLogin(res.status===401);setMessage(b.error||"Nedostupné.");return;}
      setData(b);setLogin(false);setMessage("");setSelected([]);setDeletePending(null);setDeleteMessage("");
    }catch{setMessage("Správa není dostupná.");}
  },[]);
  useEffect(()=>{void load();return()=>{
    wantsDictation.current=false;
    if(restartTimer.current!==null)clearTimeout(restartTimer.current);
    const r=recognition.current;
    recognition.current=null;
    if(r){r.onresult=null;r.onerror=null;r.onend=null;try{r.abort();}catch{}}
  };},[load]);
  useEffect(()=>{
    const list=listRef.current,row=savedRowRef.current;
    if(!savedId||!list||!row)return;
    const delta=row.getBoundingClientRect().top-list.getBoundingClientRect().top;
    if(delta<0||delta+row.offsetHeight>list.clientHeight)list.scrollTop+=delta;
  },[savedId,data]);
  async function operation(op:{action:string;[key:string]:unknown}){
    if(!data||busy||dictating)return;
    const formOp=op.action==="add"||op.action==="edit";
    const report=formOp?setFormMessage:op.action==="delete"?setDeleteMessage:setMessage;
    setBusy(true);setMessage("");setFormMessage("");setDeleteMessage("");setSavedId(null);
    try{
      const res=await fetch("/vizitka/ruleta/admin",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({etag:data.etag,operation:op})});
      const b=await res.json();
      if(!res.ok){report(b.error||"Zápis selhal.");return;}
      const next=b as Store;
      const saved=op.action==="add"?next.state.posts.find(p=>!data.state.posts.some(old=>old.id===p.id)):
        op.action==="edit"?next.state.posts.find(p=>p.id===op.id):undefined;
      setData(next);setSelected([]);setDeletePending(null);
      if((op.action!=="delete"&&op.action!=="translate") || (editing!==null&&!next.state.posts.some(p=>p.id===editing))){setEditing(null);setTitle("");setBody("");setEnglishTitle("");setEnglishText("");}
      if(saved){
        setSavedId(saved.id);
        const number=next.state.assignments[saved.id];
        report(`Uloženo: ${saved.title}${number!==undefined?` · číslo ${number}`:""}.`);
      }else if(op.action==="translate") report("Překlady uloženy.");
      else if(op.action==="delete") report(`Smazáno: ${data.state.posts.length-next.state.posts.length} příspěvků.`);
      else report("Uloženo.");
      onChanged();
    }catch{report("Zápis selhal. Vstup zůstal zachován.");}finally{setBusy(false);}
  }
  async function importFile(file:File|null){
    if(!file)return;
    if(file.size>2_500_000){setMessage("Soubor je příliš velký.");return;}
    try {const posts=JSON.parse(await file.text());if(!Array.isArray(posts)){setMessage("Očekávám původní JSON pole příspěvků.");return;}await operation({action:"import",posts});}
    catch{setMessage("Soubor není platný JSON.");}
  }
  async function importTranslations(file:File|null){
    if(!file)return;
    if(file.size>2_500_000){setMessage("Soubor je příliš velký.");return;}
    try {const translations=JSON.parse(await file.text());if(!Array.isArray(translations)){setMessage("Očekávám JSON pole překladů.");return;}await operation({action:"translate",translations});}
    catch{setMessage("Soubor není platný JSON.");}
  }
  function dictate(){
    if(dictating){stopDictation();return;}
    const w=window as RecognitionWindow,Ctor=w.SpeechRecognition||w.webkitSpeechRecognition;
    if(!Ctor){setFormMessage("Diktování tento prohlížeč nepodporuje. Použijte textový vstup.");return;}
    const r=new Ctor();
    recognition.current=r;wantsDictation.current=true;
    r.lang=language==="en"?"en-GB":"cs-CZ";r.continuous=true;r.interimResults=false;
    const finish=()=>{wantsDictation.current=false;recognition.current=null;setDictating(false);};
    r.onresult=e=>{
      if(recognition.current!==r)return;
      const parts:string[]=[];
      for(let i=e.resultIndex;i<e.results.length;i++)if(e.results[i].isFinal)parts.push(e.results[i][0].transcript);
      const text=parts.join(" ").trim();
      if(text)setBody(old=>(old+" "+text).trim().slice(0,12000));
    };
    r.onerror=e=>{
      if(recognition.current!==r)return;
      if(e.error==="no-speech"&&wantsDictation.current)return;
      wantsDictation.current=false;
      if(e.error!=="aborted")setFormMessage("Diktování bylo přerušeno. Zkontrolujte mikrofon nebo použijte textový vstup.");
    };
    r.onend=()=>{
      if(recognition.current!==r)return;
      if(!wantsDictation.current){finish();return;}
      restartTimer.current=setTimeout(()=>{
        restartTimer.current=null;
        if(!wantsDictation.current||recognition.current!==r){finish();return;}
        try{r.start();}catch{finish();setFormMessage("Diktování se zastavilo. Můžete jej znovu zapnout.");}
      },250);
    };
    try{r.start();setFormMessage("");setDictating(true);}
    catch{finish();setFormMessage("Diktování nelze spustit.");}
  }
  async function logout(){
    stopDictation();
    try{await fetch("/vizitka/ruleta/auth/logout",{method:"POST"});}finally{setData(null);setSelected([]);setEditing(null);setTitle("");setBody("");setEnglishTitle("");setEnglishText("");await load();}
  }
  return <div className="vz-admin-panel">
    <h3>{t("Správa myšlenek")}</h3>
    <p role="status">{t(message)}</p>
    {login&&<form method="get" action="/vizitka/ruleta/auth/login"><button className="vz-spin" type="submit">{t("Přihlásit se přes Google")}</button></form>}
    {data && <>
      {language==="en"&&<p className="vz-note">Original text and English translation are stored separately. Editing the original invalidates an unchanged translation.</p>}
      <div className="vz-admin-actions"><button type="button" onClick={load} disabled={busy}>{t("Obnovit seznam")}</button><button type="button" onClick={logout}>{t("Odhlásit")}</button></div>
      {data.etag===null?<label className="vz-import">{t("Prvotní import originálního JSON")}<input type="file" accept=".json,application/json" disabled={busy} onChange={e=>void importFile(e.target.files?.[0]??null)}/></label>:<>
        <p>{data.state.posts.length} {language==="en"?"posts · mode":"příspěvků · režim"} {data.state.posts.length<=36?"A":"B"}</p>
        {language==="en"&&<><p>{data.state.posts.filter(p=>p.english).length}/{data.state.posts.length} English translations</p><label className="vz-import">Import English translations (JSON)<input type="file" accept=".json,application/json" disabled={busy||dictating||deletePending!==null} onChange={e=>{const file=e.target.files?.[0]??null;e.target.value="";void importTranslations(file);}}/></label></>}
        <div ref={listRef} className="vz-admin-list">{data.state.posts.map(p=><div key={p.id} ref={p.id===savedId?savedRowRef:undefined} className="vz-admin-item" style={p.id===savedId?{borderColor:"#ffc779"}:undefined}>
          <label><input type="checkbox" checked={selected.includes(p.id)} disabled={busy} onChange={e=>{setDeletePending(null);setDeleteMessage("");setSelected(old=>e.target.checked?[...old,p.id]:old.filter(id=>id!==p.id));}}/><span>{language==="en"?(p.english?.title??p.title):p.title}</span></label>
          <small>{data.state.assignments[p.id]??"–"}</small>
          <button type="button" disabled={busy||dictating||deletePending!==null} onClick={()=>{setEditing(p.id);setTitle(p.title);setBody(p.text);setEnglishTitle(p.english?.title??"");setEnglishText(p.english?.text??"");setFormMessage("");}}>{t("Upravit")}</button>
        </div>)}</div>
        <div className="vz-admin-actions" style={{alignItems:"center"}}>
          {deletePending ? <>
            <span>{language==="en"?`Delete ${deletePending.length} selected posts?`:`Opravdu smazat ${deletePending.length} vybraných příspěvků?`}</span>
            <button type="button" disabled={busy||dictating} onClick={()=>void operation({action:"delete",ids:deletePending})}>{t(busy?"Mažu…":"Potvrdit smazání")}</button>
            <button type="button" disabled={busy} onClick={()=>setDeletePending(null)}>{t("Zrušit")}</button>
          </> : <button type="button" disabled={busy||dictating||selected.length===0} onClick={()=>{setDeleteMessage("");setDeletePending([...selected]);}}>{language==="en"?`Delete selected (${selected.length})`:`Smazat vybrané (${selected.length})`}</button>}
        </div>
        {deleteMessage && <p role="status" aria-live="polite">{t(deleteMessage)}</p>}
        <form className="vz-admin-form" onSubmit={e=>{e.preventDefault();if(Boolean(englishTitle.trim())!==Boolean(englishText.trim())){setFormMessage("Překlad vyžaduje nadpis i text.");return;}const post={title,text:body,english:englishTitle.trim()&&englishText.trim()?{title:englishTitle,text:englishText}:null};void operation(editing?{action:"edit",id:editing,post}:{action:"add",post});}}>
          <div className="vz-admin-actions" style={{alignItems:"center",justifyContent:"space-between",flexWrap:"wrap"}}>
            <h3>{t(editing?"Upravit příspěvek":"Přidat příspěvek")}</h3>
            <button type="submit" disabled={busy||dictating||deletePending!==null}>{t(busy?"Ukládám…":"Uložit")}</button>
          </div>
          <p role="status" aria-live="polite">{t(formMessage)}</p>
          <label>{language==="en"?"Original title":t("Nadpis")}<input value={title} onChange={e=>setTitle(e.target.value)} required maxLength={300}/></label>
          <label>{language==="en"?"Original text":t("Text")}<textarea aria-label={language==="en"?"Original text":t("Text")} value={body} onChange={e=>setBody(e.target.value)} required maxLength={12000} rows={6}/></label>
          {language==="en"&&<><label>English title<input value={englishTitle} onChange={e=>setEnglishTitle(e.target.value)} maxLength={300}/></label><label>English text<textarea value={englishText} onChange={e=>setEnglishText(e.target.value)} maxLength={12000} rows={6}/></label></>}
          <div className="vz-admin-actions"><button type="button" className="vz-mic" disabled={busy||deletePending!==null} aria-pressed={dictating} aria-label={t(dictating?"Ukončit diktování":"Spustit diktování")} title={t(dictating?"Ukončit diktování":"Spustit diktování")} onClick={dictate}><SymbolIcon name={dictating?"stop":"mic"}/></button>{editing&&<button type="button" disabled={busy||dictating} onClick={()=>{setEditing(null);setTitle("");setBody("");setEnglishTitle("");setEnglishText("");setFormMessage("");}}>{t("Zrušit editaci")}</button>}</div>
        </form>
      </>}
    </>}
  </div>;
}
