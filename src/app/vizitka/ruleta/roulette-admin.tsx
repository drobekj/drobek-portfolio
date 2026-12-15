"use client";
import { useCallback,useEffect,useRef,useState } from "react";
type Post={id:string;title:string;text:string};
type Store={state:{posts:Post[];assignments:Record<string,number>};etag:string|null};
type Recognition={lang:string;continuous:boolean;interimResults:boolean;onresult:((event:{results:ArrayLike<ArrayLike<{transcript:string}>>})=>void)|null;onerror:(()=>void)|null;onend:(()=>void)|null;start:()=>void;stop:()=>void;abort:()=>void};
type RecognitionWindow=Window & {SpeechRecognition?:new()=>Recognition;webkitSpeechRecognition?:new()=>Recognition};
export function RouletteAdmin({onChanged}:{onChanged:()=>void}){
  const [data,setData]=useState<Store|null>(null);
  const [message,setMessage]=useState("Ověřuji správce…");
  const [login,setLogin]=useState(false);
  const [busy,setBusy]=useState(false);
  const [selected,setSelected]=useState<string[]>([]);
  const [editing,setEditing]=useState<string|null>(null);
  const [title,setTitle]=useState("");
  const [body,setBody]=useState("");
  const [dictating,setDictating]=useState(false);
  const recognition=useRef<Recognition|null>(null);
  const load=useCallback(async()=>{
    try{
      const res=await fetch("/vizitka/ruleta/admin",{cache:"no-store"});
      const b=await res.json();
      if(!res.ok){setData(null);setLogin(res.status===401);setMessage(b.error||"Nedostupné.");return;}
      setData(b);setLogin(false);setMessage("");setSelected([]);
    }catch{setMessage("Správa není dostupná.");}
  },[]);
  useEffect(()=>{void load();return()=>recognition.current?.abort();},[load]);
  async function operation(op:object){
    if(!data||busy)return;
    setBusy(true);setMessage("");
    try{
      const res=await fetch("/vizitka/ruleta/admin",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({etag:data.etag,operation:op})});
      const b=await res.json();
      if(!res.ok){setMessage(b.error||"Zápis selhal.");return;}
      setData(b);setSelected([]);setEditing(null);setTitle("");setBody("");setMessage("Uloženo.");onChanged();
    }catch{setMessage("Zápis selhal.");}finally{setBusy(false);}
  }
  async function importFile(file:File|null){
    if(!file)return;
    if(file.size>2_500_000){setMessage("Soubor je příliš velký.");return;}
    try {const posts=JSON.parse(await file.text());if(!Array.isArray(posts)){setMessage("Očekávám původní JSON pole příspěvků.");return;}await operation({action:"import",posts});}
    catch{setMessage("Soubor není platný JSON.");}
  }
  function dictate(){
    if(dictating){recognition.current?.stop();return;}
    const w=window as RecognitionWindow,Ctor=w.SpeechRecognition||w.webkitSpeechRecognition;
    if(!Ctor){setMessage("Diktování tento prohlížeč nepodporuje. Použijte textový vstup.");return;}
    const r=new Ctor();recognition.current=r;r.lang="cs-CZ";r.continuous=false;r.interimResults=false;
    r.onresult=e=>{let text="";for(let i=0;i<e.results.length;i++)text+=e.results[i][0].transcript+" ";setBody(old=>(old+" "+text).trim());};
    r.onerror=()=>{setDictating(false);setMessage("Mikrofon není dostupný. Použijte textový vstup.");};
    r.onend=()=>setDictating(false);
    try{r.start();setDictating(true);}catch{setMessage("Diktování nelze spustit.");}
  }
  async function logout(){
    try{await fetch("/vizitka/ruleta/auth/logout",{method:"POST"});}finally{setData(null);setSelected([]);setEditing(null);setTitle("");setBody("");await load();}
  }
  return <div className="vz-admin-panel">
    <h3>Správa myšlenek</h3>
    <p role="status">{message}</p>
    {login&&<form method="get" action="/vizitka/ruleta/auth/login"><button className="vz-spin" type="submit">Přihlásit se přes Google</button></form>}
    {data && <>
      <div className="vz-admin-actions"><button type="button" onClick={load} disabled={busy}>Obnovit seznam</button><button type="button" onClick={logout}>Odhlásit</button></div>
      {data.etag===null?<label className="vz-import">Prvotní import originálního JSON<input type="file" accept=".json,application/json" disabled={busy} onChange={e=>void importFile(e.target.files?.[0]??null)}/></label>:<>
        <p>{data.state.posts.length} příspěvků · režim {data.state.posts.length<=36?"A":"B"}</p>
        <div className="vz-admin-list">{data.state.posts.map(p=><div key={p.id} className="vz-admin-item">
          <label><input type="checkbox" checked={selected.includes(p.id)} onChange={e=>setSelected(old=>e.target.checked?[...old,p.id]:old.filter(id=>id!==p.id))}/><span>{p.title}</span></label>
          <small>{data.state.assignments[p.id]??"–"}</small>
          <button type="button" disabled={busy} onClick={()=>{setEditing(p.id);setTitle(p.title);setBody(p.text);}}>Upravit</button>
        </div>)}</div>
        <button type="button" disabled={busy||selected.length===0} onClick={()=>{if(confirm("Smazat vybrané příspěvky?"))void operation({action:"delete",ids:selected});}}>Smazat vybrané ({selected.length})</button>
        <form className="vz-admin-form" onSubmit={e=>{e.preventDefault();void operation(editing?{action:"edit",id:editing,post:{title,text:body}}:{action:"add",post:{title,text:body}});}}>
          <h3>{editing?"Upravit příspěvek":"Přidat příspěvek"}</h3>
          <label>Nadpis<input value={title} onChange={e=>setTitle(e.target.value)} required maxLength={300}/></label>
          <label>Text<textarea value={body} onChange={e=>setBody(e.target.value)} required maxLength={12000} rows={6}/></label>
          <div className="vz-admin-actions"><button type="button" onClick={dictate}>{dictating?"Ukončit diktování":"Diktovat"}</button><button type="submit" disabled={busy}>Uložit</button>{editing&&<button type="button" onClick={()=>{setEditing(null);setTitle("");setBody("");}}>Zrušit editaci</button>}</div>
        </form>
      </>}
    </>}
  </div>;
}
