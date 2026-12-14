// The state guides' pool, read a few guides at a time and cards only (Dec 13 2026, "Worker exceeded memory limit").
// Run: node test/wkpoolmem.test.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const M = await import("../src/index.js");
const card = (id, slug, day = "2026-12-20") => `<section class="rtt-pe-ride" id="${id}" data-cal="{&quot;n&quot;:&quot;x&quot;,&quot;d&quot;:[[&quot;${day}&quot;,&quot;&quot;,&quot;&quot;,&quot;&quot;]]}"><a class="rtt-evp-h" href="/christmas-events/${slug}">${slug}</a><p>details</p></section>`;
const big = "<style>" + "x".repeat(200000) + "</style>";
const guide = (cards, past = "") => `<html><head>${big}</head><body><main>${cards}<aside class="rtt-ad">ad</aside><section class="rtt-pe-ride" id="no-cal">n</section>${past ? `<h2 id="town-past-events">Past</h2>${past}` : ""}</main><script>${"y".repeat(100000)}</script></body></html>`;
const state = `<html><body><main>${card("ev-s", "s-ca")}<h2 id="town-past-events">Past</h2></main></body></html>`;
const la = guide(card("ev-a", "a-ca") + card("ev-b", "b-ca"), card("ev-old", "old-ca"));
const sd = guide(card("ev-c", "c-ca") + card("ev-a2", "a-ca"));
// cards only: the page around them (styles, scripts, ads, past events, sections with no calendar) is dropped
const c = M.wkPoolCards(la);
assert.ok(c.length < 2000 && la.length > 300000, "a few KB instead of the whole page: " + c.length);
assert.deepEqual([...c.matchAll(/id="([^"]+)"/g)].map((m) => m[1]), ["ev-a", "ev-b"]);
assert.equal(M.wkPoolCards(""), ""); assert.equal(M.wkPoolCards("<html></html>"), "");
// the merge from the cards is the same as from the whole pages, with and without a cap
for (const top of [undefined, 50, 2]) assert.equal(M.wkPoolMerge(state, [M.wkPoolCards(la), M.wkPoolCards(sd), ""], top), M.wkPoolMerge(state, [la, sd, ""], top), "same merge, top " + top);
console.log("ok   cards only, same merge");
// the pool is never built all at once again, and the counts' cache no longer starts over with each deploy
const src = readFileSync(new URL("../src/index.js", import.meta.url), "utf8");
assert.ok(!/Promise\.all\(\s*(?:PC\.)?pool\.map\(\(b\) => mdCityHtml/.test(src), "no Promise.all over the whole pool");
assert.match(src, /var WK_POOL_PAR = 2,/);
assert.match(src, /const others = await wkPoolOthers\(PC\.pool, request, ctx, env(?:, \{ stale: true(?:, bg)? \})?\);/);   // Dec 14 2026: the weekend build takes today's last cards at once (wkbuild.test.mjs)
const load = src.slice(src.indexOf("async function wkPoolCountsLoad"), src.indexOf("async function wkPoolHtml"));
assert.ok(!load.includes("BUILD"), "pool count keys do not carry BUILD");
assert.match(load, /pool-counts-last\$\{path\}/); assert.match(load, /WK_POOL_RUN/);
console.log("ok   a few guides at a time, one count per guide at a time, last good count kept");
console.log("2 passed");
