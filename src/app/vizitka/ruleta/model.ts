import { createHash, randomInt, randomUUID } from "node:crypto";

export type EnglishThought = { title:string; text:string };
export type Thought = { id: string; title: string; text: string; english?: EnglishThought; category?: string; date?: string; editorial_note?: string; project?: string };
export type RouletteState = { version: 1; posts: Thought[]; assignments: Record<string, number>; spinMs: number };
export type WheelColor = "red" | "black" | "green";
import { europeanOrder } from "./wheel-order.js";
export { europeanOrder };
const standardRed = new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]);
export const emptyState = (): RouletteState => ({ version: 1, posts: [], assignments: {}, spinMs: 0 });
// Nominal wheel animation time per accepted draw, not page dwell time.
import { SPIN_MS } from "./spin-timing.js";
export { SPIN_MS };
export const contentRevision = (state: RouletteState) => createHash("sha256").update(JSON.stringify([state.posts,state.assignments])).digest("hex");
export function countSpin(state: RouletteState): RouletteState {
  const spinMs = state.spinMs + SPIN_MS;
  if (!Number.isSafeInteger(spinMs)) throw Error("Invalid spin time");
  return {...state, spinMs};
}
type Draw = (max: number) => number;
export const secureDraw: Draw = max => randomInt(max);

function field(value: unknown, max: number, required = false): string {
  if (typeof value !== "string" || value.length > max || (required && !value.trim())) throw Error("Neplatný text.");
  return value;
}
export function normalizePost(value: unknown, newId?: string): Thought {
  if (!value || typeof value !== "object") throw Error("Neplatný příspěvek.");
  const p = value as Record<string, unknown>;
  const id = newId ?? String(p.id ?? "");
  if (!/^[a-zA-Z0-9_-]{1,80}$/.test(id)) throw Error("Neplatné ID.");
  const result: Thought = { id, title: field(p.title, 300, true), text: field(p.text, 12000, true) };
  for (const key of ["category","date","editorial_note","project"] as const) {
    if (p[key] !== undefined) result[key] = field(p[key], 2000);
  }
  if(p.english!==undefined&&p.english!==null){
    if(typeof p.english!=="object")throw Error("Neplatný překlad.");
    const e=p.english as Record<string,unknown>;
    result.english={title:field(e.title,300,true),text:field(e.text,12000,true)};
  }
  return result;
}
export function normalizePosts(value: unknown): Thought[] {
  if (!Array.isArray(value) || value.length > 200) throw Error("Neplatný seznam příspěvků.");
  const posts = value.map(v => normalizePost(v));
  if (new Set(posts.map(p => p.id)).size !== posts.length) throw Error("Duplicitní ID.");
  return posts;
}
export function reconcile(previous: RouletteState, posts: Thought[], draw: Draw = secureDraw): RouletteState {
  const ids = new Set(posts.map(p => p.id));
  const assignments: Record<string, number> = Object.create(null);
  const used = new Set<number>();
  for (const [id, n] of Object.entries(previous.assignments)) {
    if (ids.has(id) && Number.isInteger(n) && n >= 1 && n <= 36 && !used.has(n)) {
      assignments[id] = n;
      used.add(n);
    }
  }
  if (posts.length <= 36) {
    const free = Array.from({length:36},(_,i)=>i+1).filter(n=>!used.has(n));
    for (const post of posts) {
      if (Object.hasOwn(assignments, post.id)) continue;
      const at = draw(free.length);
      assignments[post.id] = free.splice(at,1)[0];
    }
  }
  return { version: 1, posts, assignments, spinMs: previous.spinMs };
}
export function decodeState(value: unknown): RouletteState {
  if (!value || typeof value !== "object") throw Error("Neplatný stav rulety.");
  const s = value as Record<string, unknown>;
  if (s.version !== 1 || !s.assignments || typeof s.assignments !== "object" || Array.isArray(s.assignments)) throw Error("Neplatný formát úložiště.");
  const posts = normalizePosts(s.posts);
  const ids = new Set(posts.map(p=>p.id));
  const assignments: Record<string,number> = Object.create(null);
  const used = new Set<number>();
  for (const [id,n] of Object.entries(s.assignments)) {
    if (!ids.has(id) || typeof n !== "number" || !Number.isInteger(n) || n < 1 || n > 36 || used.has(n)) throw Error("Porušené přiřazení.");
    used.add(n); assignments[id] = n;
  }
  if (posts.length <= 36 && Object.keys(assignments).length !== posts.length) throw Error("Neúplné přiřazení.");
  const spinMs = s.spinMs === undefined ? 0 : s.spinMs;
  if (typeof spinMs !== "number" || !Number.isSafeInteger(spinMs) || spinMs < 0) throw Error("Neplatná statistika.");
  return { version:1, posts, assignments, spinMs };
}
export function wheel(state: RouletteState) {
  const occupied = new Set(Object.values(state.assignments));
  const mode = state.posts.length <= 36 ? "A" : "B";
  const colors: WheelColor[] = Array.from({length:37}, (_,n) => n === 0 ? "green" : (mode === "A" ? occupied.has(n) : standardRed.has(n)) ? "red" : "black");
  return { mode, colors, spinMs: state.spinMs };
}
export function spin(state: RouletteState, draw: Draw = secureDraw) {
  const number = draw(37);
  const color = wheel(state).colors[number];
  if (number === 0) return { number, color, kind: "zero" as const, text: "Bůh je s tebou!" };
  const post = state.posts.length > 36 ? state.posts[draw(state.posts.length)] : state.posts.find(p=>state.assignments[p.id]===number);
  if (!post) return { number, color, kind: "empty" as const, text: "Tentokrát jste měli smůlu." };
  return { number, color, kind: "thought" as const, title: post.title, text: post.text, ...(post.english?{english:post.english}:{}) };
}
export function applyOperation(state: RouletteState, value: unknown): RouletteState {
  if (!value || typeof value !== "object") throw Error("Neplatná operace.");
  const op = value as Record<string, unknown>;
  let posts = state.posts;
  switch(op.action) {
    case "import":
      if (posts.length || Object.keys(state.assignments).length) throw Error("Import je povolen pouze při prvotním založení.");
      posts = normalizePosts(op.posts);
      break;
    case "add":
      posts = [...posts, normalizePost(op.post, randomUUID())];
      break;
    case "edit": {
      if (typeof op.id !== "string" || !posts.some(p=>p.id===op.id)) throw Error("Příspěvek nenalezen.");
      posts=posts.map(p=>{
        if(p.id!==op.id)return p;
        const patch=op.post as Partial<Thought>;
        const merged={...p,...patch};
        if((merged.title!==p.title||merged.text!==p.text)&&JSON.stringify(merged.english)===JSON.stringify(p.english))delete merged.english;
        return normalizePost(merged,p.id);
      });
      break;
    }
    case "translate": {
      // Atomic, source-bound import; never replace the Czech originals, IDs, wheel assignments or counter.
      if(!Array.isArray(op.translations)||op.translations.length===0||op.translations.length>200)throw Error("Neplatný seznam překladů.");
      const translated=new Map<string,EnglishThought>();
      for(const row of op.translations){
        if(!row||typeof row!=="object")throw Error("Neplatný překlad.");
        const r=row as Record<string,unknown>,original=posts.find(p=>p.id===String(r.id));
        if(!original||r.title!==original.title||r.text!==original.text||translated.has(original.id))throw Error("Zdroj překladu se neshoduje.");
        const verified=normalizePost({...original,english:r.english},original.id);
        if(!verified.english)throw Error("Neplatný překlad.");
        translated.set(original.id,verified.english);
      }
      posts=posts.map(p=>translated.has(p.id)?{...p,english:translated.get(p.id)!}:p);
      break;
    }
    case "delete": {
      if (!Array.isArray(op.ids) || !op.ids.every(id=>typeof id==="string")) throw Error("Neplatný výběr.");
      const ids = new Set(op.ids);
      posts = posts.filter(p=>!ids.has(p.id));
      break;
    }
    default: throw Error("Neznámá operace.");
  }
  return reconcile(state, normalizePosts(posts));
}
