import "server-only";
import { get, put, BlobPreconditionFailedError } from "@vercel/blob";
import { decodeState, emptyState, type RouletteState } from "./model";

const PATH = "vizitka/roulette-state.json";
export class Conflict extends Error {}
export class NotConfigured extends Error {}
function options() {
  // A connected private Blob store supplies credentials only on the server.
  // Optional dedicated token takes precedence over any unrelated project store.
  const token = process.env.VIZITKA_BLOB_READ_WRITE_TOKEN || process.env.BLOB_READ_WRITE_TOKEN;
  if (!token && !process.env.BLOB_STORE_ID) throw new NotConfigured("Privátní Blob není připojen.");
  return token ? { token } : {};
}
export async function readState(): Promise<{state: RouletteState; etag: string | null}> {
  const result = await get(PATH, { ...options(), access: "private", useCache: false });
  if (!result) return { state: emptyState(), etag: null };
  if (result.statusCode !== 200 || !result.stream) throw Error("Úložiště není dostupné.");
  if (result.blob.size > 3_000_000) throw Error("Příliš velký stav.");
  const body = await new Response(result.stream).text();
  const state = decodeState(JSON.parse(body));
  if (!result.blob.etag) throw Error("Chybí ETag úložiště.");
  return { state, etag: result.blob.etag };
}
export async function writeState(state: RouletteState, etag: string | null) {
  try {
    const result = await put(PATH, JSON.stringify(state), {
      ...options(), access:"private", contentType:"application/json",
      addRandomSuffix:false, allowOverwrite:etag!==null,
      ...(etag ? {ifMatch:etag} : {})
    });
    if (!result.etag) throw Error("Chybí ETag po zápisu.");
    return result.etag;
  } catch (error) {
    if (error instanceof BlobPreconditionFailedError) throw new Conflict();
    // Initial creation is also exclusive: no overwrites without an ETag.
    if (etag === null) {
      const current = await readState();
      if (current.etag !== null) throw new Conflict();
    }
    throw error;
  }
}
