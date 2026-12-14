// Promises shared between requests (Dec 14 2026). Workers Logs: "live page This promise was created by a request that
// has since ended, so it can never settle". A promise one request ("A") starts and another ("B") waits for must never
// hold B forever: B waits at most its own limit, then does the work itself. Run: node test/crossreq.test.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { joinFlight, flightLive, waitFlight, FLIGHT_MS } from "../src/crossreq.js";
import { getGlobe, _globeState } from "../src/livelink.js";
const M = await import("../src/index.js");

let n = 0;
const t = async (name, fn) => { await fn(); n++; console.log("ok  ", name); };
// request A's promise after A has ended: it never settles
const never = () => new Promise(() => { });
// what the runtime does when B awaits a promise of a request that has ended
const ended = () => Promise.reject(new Error("This promise was created by a request that has since ended, so it can never settle."));

await t("joinFlight: a promise that never settles gives { ok: false } after the limit, not a hang", async () => {
  const t0 = Date.now(), j = await joinFlight(never(), 80), ms = Date.now() - t0;
  assert.equal(j.ok, false); assert.equal(j.why, "timeout");
  assert.ok(ms >= 70 && ms < 1000, `gave up after ${ms} ms`);
});
await t("joinFlight: the runtime's 'can never settle' error gives { ok: false } at once, never throws", async () => {
  const j = await joinFlight(ended(), 5000);
  assert.equal(j.ok, false); assert.match(j.why, /can never settle/);
});
await t("joinFlight: a promise that settles in time gives its value", async () => {
  assert.deepEqual(await joinFlight(Promise.resolve(7), 1000), { ok: true, v: 7 });
});
await t("flightLive: a shared promise older than FLIGHT_MS is taken to belong to a request that ended", () => {
  const now = Date.now();
  assert.equal(flightLive({ at: now - 1000 }), true);
  assert.equal(flightLive({ at: now - FLIGHT_MS - 1 }), false);
  assert.equal(flightLive(null), false);
});
await t("waitFlight: B gives up on A's refresh and runs its own, within its limit", async () => {
  let own = 0; const t0 = Date.now();
  const v = await waitFlight((force) => (force ? (own++, Promise.resolve("mine")) : never()), 80);
  assert.equal(v, "mine"); assert.equal(own, 1); assert.ok(Date.now() - t0 < 1000);
});

await t("getGlobe: with a stale globe, a refresh stuck in another request never makes B wait", async () => {
  const saved = { ..._globeState };
  try {
    _globeState.data = { list: [], by: new Map(), latest: [], totals: {} }; _globeState.at = 0;   // stale
    _globeState.f = { at: Date.now(), p: never() };                                                    // A's refresh, A ended
    const t0 = Date.now(), G = await getGlobe({ waitUntil() { } });
    assert.equal(G, _globeState.data, "the stale globe at once"); assert.ok(Date.now() - t0 < 100);
  } finally { Object.assign(_globeState, saved); }
});
await t("getGlobe: a refresh left by a request that ended (older than FLIGHT_MS) is replaced, not awaited", async () => {
  const saved = { ..._globeState }, realFetch = globalThis.fetch;
  try {
    let fetched = 0;
    globalThis.fetch = async () => { fetched++; return new Response(JSON.stringify({ cities: [{ hub: "encinitas-ca", city: "Encinitas", n: 2, lat: 33, lng: -117 }] }), { headers: { "content-type": "application/json" } }); };
    _globeState.data = null; _globeState.at = 0; _globeState.f = { at: Date.now() - FLIGHT_MS - 1, p: never() };
    const G = await getGlobe({ waitUntil() { } });
    assert.equal(fetched, 1); assert.ok(G && G.by.get("encinitas-ca"));
  } finally { globalThis.fetch = realFetch; Object.assign(_globeState, saved); }
});

await t("sharedPage: B waits for A's build at most its limit, then builds the page itself", async () => {
  const m = new Map(), cache = { match: async (k) => { const r = m.get(k); return r ? r.clone() : undefined; }, put: async (k, r) => { m.set(k, new Response(await r.arrayBuffer(), r)); } };
  const P = "/kansas-events/wichita/best-christmas-activities", fr = (q) => M.sharedPageRequest(new Request("https://www.rallytakesthetrain.com" + P + q), P);
  const o = { cache, now: Date.now(), day: "2026-12-14", build: "crossreq", missWaitMs: 150 };
  const ctx = { waitUntil() { } };
  // A: its build never finishes (A ended)
  const a = M.sharedPage(fr(""), () => never(), ctx, {}, o); a.catch(() => { });
  await new Promise((r) => setTimeout(r, 20));
  // B: same page, no copy anywhere: joins A's build, gives up after 150 ms, builds
  const t0 = Date.now();
  const b = await M.sharedPage(fr(""), async () => new Response("<html><head></head><body>B</body></html>", { headers: { "content-type": "text/html; charset=utf-8" } }), ctx, {}, o);
  const ms = Date.now() - t0;
  assert.equal(await b.text(), "<html><head></head><body>B</body></html>");
  assert.equal(b.headers.get("x-rtt-page"), "miss");
  assert.ok(ms >= 140 && ms < 2000, `B served in ${ms} ms`);
});

await t("healSlot: a slot held by a request that ended stops counting after HEAL_HOLD_MS", async () => {
  M.HEAL_HOLD.clear();
  // two builds whose requests ended mid-build: their finally never ran
  M.HEAL_HOLD.add({ at: Date.now() - 61e3 }); M.HEAL_HOLD.add({ at: Date.now() - 61e3 });
  assert.equal(M.healBusy(), 0, "both marks have expired");
  const t0 = Date.now(); assert.equal(await M.healSlot(async () => "built", {}), "built");
  assert.ok(Date.now() - t0 < 200, "no wait for a slot");
  assert.equal(M.HEAL_HOLD.size, 0, "the build gave its slot back");
});
await t("healSlot: a waiter past its own time limit leaves the queue, the next one gets the slot", async () => {
  M.HEAL_HOLD.clear(); M.HEAL_QUEUE.length = 0;
  let woke = 0;
  // a waiter of a request that ended: its timer will never run, its go() would wake nobody
  M.HEAL_QUEUE.push({ bg: false, until: Date.now() - 1, go: () => { woke++; } });
  let release; const hold = new Promise((r) => { release = r; });
  const a = M.healSlot(() => hold, { bg: true }), b = M.healSlot(() => hold, { bg: true });
  await new Promise((r) => setTimeout(r, 10));
  const c = M.healSlot(async () => "c", {});   // a live visitor, queued behind the dead waiter
  await new Promise((r) => setTimeout(r, 10));
  const t0 = Date.now(); release(1); await Promise.all([a, b]);
  assert.equal(await c, "c"); assert.ok(Date.now() - t0 < 500, "woken when a slot came free, not after its 4 s");
  assert.equal(woke, 0, "the dead waiter was dropped, not woken");
  assert.equal(M.HEAL_QUEUE.length, 0);
});

await t("wired in: every shared promise is joined with a limit and replaced when old", () => {
  const src = readFileSync(new URL("../src/index.js", import.meta.url), "utf8");
  for (const re of [
    /const j = await joinFlight\(inFlight, opt\.missWaitMs \|\| PAGE_MISS_WAIT_MS\);/,
    /const j = await joinFlight\(run, bg \? HEAL_JOIN_BG_MS : HEAL_JOIN_MS\);/,
    /const j = await joinFlight\(b, WK_BUILD_JOIN_MS\);/,
    /if \(runLive\(\)\) \{ const j = await joinFlight\(WK_POOL_RUN\.get\(path\), WK_POOL_JOIN_MS\);/,
    /const due = \(stale \|\| \[\]\)\.filter\(\(b\) => !flightLive\(WK_POOL_BG\.get\(b\)\)\);/,
    /if \(PAGE_REFRESHING\.has\(K\.edge\) && flightLive\(\{ at: PAGE_REFRESHING_AT\.get\(K\.edge\) \}\)\) return;/,
    /if \(MOVES_P && flightLive\(MOVES_PF\)\)/,
  ]) assert.match(src, re);
  for (const st of ["state", "lstate", "dstate", "sstate", "evg"]) {
    assert.ok(src.includes(`if (${st}.refreshing && !force && flightLive(${st}.rf)) return ${st}.refreshing;`), st);
    assert.ok(src.includes(`if (${st}.rf === rf) {`), st + " clears only its own");
  }
  assert.ok(!/await (?:refresh|refreshLive|refreshDbCounts|refreshServices|evgRefresh)\((?:ctx|env)\)/.test(src), "no bare await on a shared refresh");
  const tr = readFileSync(new URL("../src/trains.js", import.meta.url), "utf8");
  assert.ok(tr.includes("if (trState.refreshing && !force && flightLive(trState.rf)) return trState.refreshing;"));
  assert.ok(!/await trRefresh\(/.test(tr));
});

console.log(`${n} passed`);
process.exit(0);
