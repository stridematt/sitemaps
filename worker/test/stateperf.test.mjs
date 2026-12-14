// The state guides' build speed (Dec 13 2026: the Arizona guide took 12.3 s to build, California 20 s, Florida 29 s).
// Run: node test/stateperf.test.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const M = await import("../src/index.js");
const src = readFileSync(new URL("../src/index.js", import.meta.url), "utf8");
let n = 0;
const t = async (name, fn) => { await fn(); n++; console.log("ok  ", name); };

// the rewrite as it was before (one search of the whole page per guarded path), to compare against
function guardedLinksOld(html) {
  if (!html) return html;
  let out = html;
  for (const k of Object.keys(M.RTT_GUARDED)) {
    if (!out.includes(k)) continue; const to = M.RTT_GUARDED[k]; const v = M.GUARD_LIVE.get(to.replace(/\/this-weekend$/, "")); if (!(v && v.ok)) continue;
    const esc = k.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
    out = out.replace(new RegExp('(href=["\']|"(?:url|item)"\\s*:\\s*")((?:https://www\\.rallytakesthetrain\\.com)?)' + esc + '/?(?=["\'#?])', "g"), (m, a, host) => a + host + to);
  }
  return out;
}
function redirectLinksOld(html) {
  html = guardedLinksOld(html);
  if (!html || !M.RTT_REDIRECT_KEYS.some((k) => html.includes(k))) return html;
  let out = html;
  for (const k of M.RTT_REDIRECT_KEYS) {
    if (!out.includes(k)) continue;
    const to = M.RTT_REDIRECTS[k], esc = k.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
    out = out.replace(new RegExp('(href=["\']|"(?:url|item)"\\s*:\\s*")((?:https://www\\.rallytakesthetrain\\.com)?)' + esc + '/?(?=["\'#?])', "g"), (m, a, host) => a + host + to);
  }
  return out;
}

const keys = Object.keys(M.RTT_GUARDED), rkeys = M.RTT_REDIRECT_KEYS;
// half the guides are live (their links are rewritten), half are not yet
[...new Set(Object.values(M.RTT_GUARDED).map((x) => x.replace(/\/this-weekend$/, "")))].forEach((g, i) => M.GUARD_LIVE.set(g, { ok: i % 2 === 0, at: Date.now() }));
const forms = (k, i) => [`<a href="${k}">a</a>`, `<a href='${k}/'>b</a>`, `<a href="https://www.rallytakesthetrain.com${k}#today">c</a>`, `<a href="${k}?x=1">d</a>`,
  `{"url": "https://www.rallytakesthetrain.com${k}"}`, `"item":"${k}/"`, `<a href="${k}-extra">not this one</a>`, `<a href="${k}/more">nor this</a>`, `<p>${k} in text</p>`][i % 9];
function page(size) {
  const parts = [];
  keys.forEach((k, i) => { if (i % 7 === 0) parts.push(forms(k, i)); });
  rkeys.forEach((k, i) => parts.push(forms(k, i)));
  // a merged path that merges again, written as a link: rewritten twice, as before
  const chain = rkeys.find((k) => M.RTT_REDIRECTS[M.RTT_REDIRECTS[k]] && rkeys.indexOf(M.RTT_REDIRECTS[k]) > rkeys.indexOf(k));
  if (chain) parts.push(`<a href="${chain}">chain</a>`);
  parts.push('<a href="/christmas-events/not-guarded-xx">x</a><a href="/christmas-events/">hub</a><a href="/Christmas-Events/Upper">u</a>');
  let body = parts.join("\n"), fill = '<section class="rtt-pe-ride"><a href="/christmas-events/some-event-az">e</a><p>' + "words ".repeat(60) + "</p></section>\n";
  while (body.length < size) body += fill;
  return `<html><head><title>x</title></head><body>${body}</body></html>`;
}

await t("guarded links: one pass gives the same page as one search per guarded path", async () => {
  const p = page(200000), a = M.guardedLinks(p), b = guardedLinksOld(p);
  assert.ok(a !== p, "some links were rewritten");
  assert.equal(a, b);
  assert.equal(M.guardedLinks(""), ""); assert.equal(M.guardedLinks("<p>no links</p>"), "<p>no links</p>");
});

await t("merged-page links: the same page as before, chains included", async () => {
  const p = page(200000), a = M.redirectLinks(p), b = redirectLinksOld(p);
  assert.ok(a !== p);
  assert.equal(a, b);
  const chain = rkeys.find((k) => M.RTT_REDIRECTS[M.RTT_REDIRECTS[k]] && rkeys.indexOf(M.RTT_REDIRECTS[k]) > rkeys.indexOf(k));
  if (chain) assert.equal(M.redirectLinks(`<a href="${chain}">c</a>`), redirectLinksOld(`<a href="${chain}">c</a>`));
  assert.equal(M.redirectLinks("<p>plain</p>"), "<p>plain</p>");
});

await t("a 1.7 MB page with every merged path linked: the link rewrites are many times faster", async () => {
  const p = page(1.7e6);
  let t0 = performance.now(); const a = M.redirectLinks(p); const fast = performance.now() - t0;
  t0 = performance.now(); const b = redirectLinksOld(p); const slow = performance.now() - t0;
  assert.equal(a, b);
  console.log(`     redirectLinks on 1.7 MB: ${fast.toFixed(0)} ms now, ${slow.toFixed(0)} ms before`);
  assert.ok(fast * 5 < slow, `at least 5 times faster (${fast.toFixed(0)} vs ${slow.toFixed(0)} ms)`);
  assert.ok(fast < 400, "well under half a second: " + fast.toFixed(0));
});

await t("the guard check reads only the status and drops the page", async () => {
  let cancelled = 0;
  const fetcher = async () => { const body = new ReadableStream({ pull(c) { c.enqueue(new Uint8Array(1024)); }, cancel() { cancelled++; } }); return new Response(body, { status: 200 }); };
  assert.equal(await M.guideLive("/test-events/guard-check/best-christmas-activities", Date.now(), fetcher), true);
  assert.equal(cancelled, 1);
});

// pool counts: a state guide never waits for its pool guides when any count is to be had
function memCache() {
  const m = new Map();
  return { m, match: async (k) => { const r = m.get(k); return r ? r.clone() : undefined; }, put: async (k, r) => { m.set(k, new Response(await r.arrayBuffer(), r)); } };
}
function memKv() { const m = new Map(); return { m, get: async (k, o) => { const v = m.get(k); return v == null ? null : (o && (o.type === "json" || o === "json")) ? JSON.parse(v) : v; }, put: async (k, v) => { m.set(k, v); } }; }
const ctxOf = () => { const jobs = []; return { jobs, waitUntil: (p) => jobs.push(Promise.resolve(p).catch(() => { })) }; };
let fetches = 0; const hang = [];
globalThis.fetch = (u) => { fetches++; return new Promise((res) => hang.push(res)); };   // the pool's reads never answer
globalThis.caches = { default: memCache() };
const req = new Request("https://www.rallytakesthetrain.com/arizona-events/best-christmas-activities");
const POOL = ["/christmas-events/phoenix-az", "/christmas-events/tucson-az"];
const day = M.refToday();
const settle = (p, ms = 80) => Promise.race([p.then(() => "done"), new Promise((r) => setTimeout(() => r("waiting"), ms))]);
const fresh = () => { globalThis.caches = { default: memCache() }; fetches = 0; };

await t("a count from KV made in the last ten minutes is used as it is: no pool read, no recount", async () => {
  fresh(); const kv = memKv(), ctx = ctxOf(), P = "/t1-events/best-christmas-activities";
  kv.m.set(M.wkPoolKvKey(P), JSON.stringify({ day, n: 321, fr: 45, at: Date.now() - 60e3 }));
  assert.equal(await settle(M.wkPoolCountsLoad(P, "<html></html>", POOL, req, ctx, { RTT_ASSETS: kv })), "done");
  assert.equal(M.WK_POOL_N.get(P).n, 321); assert.equal(M.WK_POOL_N.get(P).fr, 45);
  assert.equal(fetches, 0, "nothing read");
});

await t("an older count from KV, or yesterday's, is used at once and the recount runs after the page", async () => {
  for (const [dd, age] of [[day, 30 * 60e3], [M.wkPoolPrevDay(day), 60e3]]) {
    fresh(); const kv = memKv(), ctx = ctxOf(), P = `/t2-${dd}-events/best-christmas-activities`;
    kv.m.set(M.wkPoolKvKey(P), JSON.stringify({ day: dd, n: 200, fr: 20, at: Date.now() - age }));
    assert.equal(await settle(M.wkPoolCountsLoad(P, "<html></html>", POOL, req, ctx, { RTT_ASSETS: kv })), "done", "no wait for the pool");
    const c = M.WK_POOL_N.get(P); assert.equal(c.n, 200); assert.equal(c.day, day, "counted as today's for the page");
    assert.ok(ctx.jobs.length >= 1, "a recount was started in the background");
  }
});

await t("a count two days old is not used, and with no count at all the reader still waits (as before)", async () => {
  fresh(); const kv = memKv(), ctx = ctxOf(), P = "/t3-events/best-christmas-activities";
  kv.m.set(M.wkPoolKvKey(P), JSON.stringify({ day: M.wkPoolPrevDay(M.wkPoolPrevDay(day)), n: 999, fr: 1, at: Date.now() - 864e5 }));
  assert.equal(await settle(M.wkPoolCountsLoad(P, "<html></html>", POOL, req, ctx, { RTT_ASSETS: kv })), "waiting");
  assert.equal(M.WK_POOL_N.get(P), undefined);
});

await t("the pool cards are kept by day and events data, not by deploy, for ten minutes", async () => {
  const k = M.wkPoolCardsKey("/christmas-events/phoenix-az", "2026-12-13", "2026-12-13T10:00Z", 1765600000000);
  assert.match(k, /^https:\/\/rtt-heal\.internal\/pool-cards\/christmas-events\/phoenix-az\?d=2026-12-13&v=2026-12-13T10%3A00Z&t=\d+$/);
  assert.equal(M.wkPoolCardsKey("/x", "d", "g", 1765600000000), M.wkPoolCardsKey("/x", "d", "g", 1765600000000 + 1000));
  assert.ok(!/BUILD/.test(src.slice(src.indexOf("function wkPoolCardsKey"), src.indexOf("async function wkPoolOthers"))));
  assert.equal(M.wkPoolPrevDay("2026-12-01"), "2026-11-30"); assert.equal(M.wkPoolPrevDay("2027-01-01"), "2026-12-31");
});

await t("a flagship guide asks for its data files together at the start of its build", async () => {
  assert.equal(M.flagshipWarm("/some-page", ctxOf(), {}), 0);
  assert.ok(M.EXT_PAGES.has("/arizona-events/best-christmas-activities"));
  assert.match(src, /return await sharedPage\(fr, async \(\) => \{ flagshipWarm\(fr\.path, ctx, env\); return discover\(/);
});

for (const r of hang) r(new Response("down", { status: 503 }));
console.log(n + " passed");
process.exit(0);
