import "server-only";
import { get, head, put, BlobNotFoundError, BlobPreconditionFailedError } from "@vercel/blob";
import { decodeState, emptyState, type RouletteState } from "./model";


export class Conflict extends Error {}
export class NotConfigured extends Error {}
function options() {
  const token = process.env.VIZITKA_BLOB_READ_WRITE_TOKEN || process.env.BLOB_READ_WRITE_TOKEN;
  if (!token && !process.env.BLOB_STORE_ID) throw new NotConfigured("Privátní Blob není připojen.");
  return token ? { token } : {};
}
export function auditStorage(PATH: string) {
async function readState(): Promise<{state: RouletteState; etag: string | null}> {
  const opts=options();
  for(let attempt=0;attempt<3;attempt++){
    // The control API's HEAD metadata is the canonical write validator.
    // The delivery endpoint can use a representation-specific HTTP ETag.
    let before;
    try{before=await head(PATH,opts);}
    catch(error){if(error instanceof BlobNotFoundError)return {state:emptyState(),etag:null};throw error;}
    const result=await get(PATH,{...opts,access:"private",useCache:false,headers:{"accept-encoding":"identity"}});
    if(!result)continue;
    if(result.statusCode!==200||!result.stream)throw Error("Úložiště není dostupné.");
    if(result.blob.size>3_000_000){await result.stream.cancel();throw Error("Příliš velký stav.");}
    const body=await new Response(result.stream).text();
    let after;
    try{after=await head(PATH,opts);}
    catch(error){if(error instanceof BlobNotFoundError)continue;throw error;}
    if(!before.etag||!after.etag)throw Error("Chybí ETag úložiště.");
    if(before.etag!==after.etag)continue;
    if(result.blob.etag!==after.etag)console.info("[vizitka-blob] delivery and write validators differ; using stable control metadata");
    return {state:decodeState(JSON.parse(body)),etag:after.etag};
  }
  throw new Conflict();
}
async function writeState(state: RouletteState, etag: string | null) {
  try {
    const result=await put(PATH,JSON.stringify(state),{
      ...options(),access:"private",contentType:"application/json",
      addRandomSuffix:false,allowOverwrite:etag!==null,
      ...(etag ? {ifMatch:etag} : {})
    });
    if(!result.etag)throw Error("Chybí ETag po zápisu.");
    return result.etag;
  }catch(error){
    if(error instanceof BlobPreconditionFailedError){
      console.warn("[vizitka-blob] conditional write rejected");
      throw new Conflict();
    }
    if(etag===null){
      const current=await readState();
      if(current.etag!==null)throw new Conflict();
    }
    throw error;
  }
}

return { readState, writeState };
}
