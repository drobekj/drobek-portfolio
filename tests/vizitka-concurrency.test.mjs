import assert from "node:assert/strict";
import test from "node:test";
import { registerHooks } from "node:module";

// Only this Node test process substitutes the Blob SDK and auth boundary.
// The actual storage.ts and both API route handlers are exercised unchanged.
const fixture = { body: null, rev: 0, rejected: 0, reads: 0 };
class NotFound extends Error {}
class Precondition extends Error {}
const etag = () => '"rev-' + fixture.rev + '"';
globalThis.__vzStorageFixture = {
  BlobNotFoundError: NotFound,
  BlobPreconditionFailedError: Precondition,
  async head() {
    if (fixture.body === null) throw new NotFound();
    return { etag: etag() };
  },
  async get(_path, opts) {
    assert.equal(opts.access, "private");
    assert.equal(opts.useCache, false);
    fixture.reads++;
    if (fixture.body === null) return null;
    return {
      statusCode: 200,
      stream: new Response(fixture.body).body,
      blob: { size: Buffer.byteLength(fixture.body), etag: etag() },
    };
  },
  async put(_path, body, opts) {
    assert.equal(opts.access, "private");
    assert.equal(opts.addRandomSuffix, false);
    if (fixture.body !== null && (!opts.allowOverwrite || opts.ifMatch !== etag())) {
      fixture.rejected++;
      throw new Precondition();
    }
    fixture.body = body;
    fixture.rev++;
    return { etag: etag() };
  },
};
const asModule = source => "data:text/javascript," + encodeURIComponent(source);
const hooks = registerHooks({
  resolve(specifier, context, nextResolve) {
    const source = context.parentURL ?? "";
    if (source.includes("/src/app/vizitka/ruleta/")) {
      if (specifier === "server-only") return { url: asModule("export {};"), shortCircuit: true };
      if (specifier === "@vercel/blob") return { url: asModule("export const {head,get,put,BlobNotFoundError,BlobPreconditionFailedError}=globalThis.__vzStorageFixture;"), shortCircuit: true };
      if (specifier === "next/server") return { url: asModule("export const NextResponse=Response; export const NextRequest=Request;"), shortCircuit: true };
      if (specifier === "../auth") return { url: asModule("export const authConfig=()=>({});export const isAdmin=req=>req.headers.get('x-test-admin')==='yes';export const isSameOrigin=()=>true;export const noStore={'Cache-Control':'no-store, private'};"), shortCircuit: true };
      if (specifier === "./model" || specifier === "../model" || specifier === "../storage")
        return nextResolve(specifier + ".ts", context);
    }
    return nextResolve(specifier, context);
  },
});
process.env.VIZITKA_BLOB_READ_WRITE_TOKEN = "isolated-test-only";
const model = await import("../src/app/vizitka/ruleta/model.ts");
const storage = await import("../src/app/vizitka/ruleta/storage.ts");
const publicApi = await import("../src/app/vizitka/ruleta/api/route.ts");
const adminApi = await import("../src/app/vizitka/ruleta/admin/route.ts");
const adminRequest = (body) => new Request("https://test.invalid/vizitka/ruleta/admin", {
  method: body === undefined ? "GET" : "POST",
  headers: { "content-type": "application/json", "x-test-admin": "yes" },
  ...(body === undefined ? {} : { body: JSON.stringify(body) }),
});
test("conditional Blob write: concurrent spins and admin edits cannot silently lose data", async () => {
  const initial = model.reconcile(model.emptyState(), [
    { id: "p1", title: "First", text: "Synthetic only" },
    { id: "p2", title: "Second", text: "Synthetic only" },
  ], () => 0);
  await storage.writeState(initial, null);
  const a = await storage.readState();
  const b = await storage.readState();
  await storage.writeState(model.countSpin(a.state), a.etag);
  await assert.rejects(storage.writeState(model.countSpin(b.state), b.etag), storage.Conflict);
  const before = (await storage.readState()).state;
  const revision = model.contentRevision(before);
  const edit = { etag: revision, operation: { action: "edit", id: "p1", post: { title: "Edited" } } };
  const responses = await Promise.all([publicApi.POST(), publicApi.POST(), adminApi.POST(adminRequest(edit))]);
  assert.deepEqual(responses.map(r => r.status), [200, 200, 200]);
  const after = (await storage.readState()).state;
  assert.equal(after.spinMs, before.spinMs + 2 * model.SPIN_MS);
  assert.equal(after.posts[0].title, "Edited");
  assert.deepEqual(after.assignments, before.assignments);
  const rev = model.contentRevision(after);
  const first = { etag: rev, operation: { action: "edit", id: "p1", post: { text: "First edit" } } };
  const second = { etag: rev, operation: { action: "edit", id: "p2", post: { text: "Second edit" } } };
  const [r1, r2] = await Promise.all([adminApi.POST(adminRequest(first)), adminApi.POST(adminRequest(second))]);
  assert.deepEqual([r1.status, r2.status].sort(), [200, 409]);
  const latest = await (await adminApi.GET(adminRequest())).json();
  const rejected = r1.status === 409 ? first : second;
  assert.equal((await adminApi.POST(adminRequest({ ...rejected, etag: latest.etag }))).status, 200);
  const final = (await storage.readState()).state;
  assert.deepEqual(final.posts.map(p => p.text), ["First edit", "Second edit"]);
  assert.equal(final.spinMs, after.spinMs);
  assert.deepEqual(final.assignments, initial.assignments);
  assert.ok(fixture.rejected >= 2, "Real storage adapter must have encountered stale validators");
  assert.ok(fixture.reads > 3);
});
test.after(() => { hooks.deregister(); delete process.env.VIZITKA_BLOB_READ_WRITE_TOKEN; delete globalThis.__vzStorageFixture; });
