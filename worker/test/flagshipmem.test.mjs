// The flagship guides' memory and CPU (Dec 13 2026, "Worker exceeded memory limit" on Los Angeles, Chicago, Dallas,
// New York City, Frankfurt and the state guides). Run: node test/flagshipmem.test.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import v8 from "node:v8";
import vm from "node:vm";
import * as M from "../src/index.js";
import * as H from "../src/heroperf.js";

v8.setFlagsFromString("--expose-gc");
const gc = vm.runInNewContext("gc");
const heap = () => { gc(); gc(); return process.memoryUsage().heapUsed; };
const src = readFileSync(new URL("../src/index.js", import.meta.url), "utf8");
let n = 0; const t = async (name, fn) => { await fn(); n++; console.log("ok  ", name); };
// a small seeded random, so a failure can be replayed
let seed = 20261213; const rnd = () => ((seed = (seed * 1103515245 + 12345) >>> 0) / 4294967296);
const pick = (a) => a[Math.floor(rnd() * a.length)];

const cal = (day) => `data-cal="{&quot;n&quot;:&quot;x&quot;,&quot;d&quot;:[[&quot;${day}&quot;,&quot;10:00&quot;,&quot;12:00&quot;]]}"`;
const card = (id, day, body = "<p>details</p>", cls = "") => `<section class="rtt-pe-ride${cls}" id="${id}" ${cal(day)}><h3><a class="rtt-evp-h" href="/christmas-events/${id}">${id}</a></h3>${body}</section>`;

// the heal runs in a child process with a 72 MB heap (the Worker's isolate has 128 MB in all): the old loop needed about
// 240 MB for this page (60 copies at once) and was killed; one copy at a time fits
const HEAL_CHILD = `
import * as M from ${JSON.stringify(new URL("../src/index.js", import.meta.url).href)};
const cal = (day) => 'data-cal="{&quot;n&quot;:&quot;x&quot;,&quot;d&quot;:[[&quot;' + day + '&quot;,&quot;10:00&quot;,&quot;12:00&quot;]]}"';
const card = (id, day) => '<section class="rtt-pe-ride" id="' + id + '" ' + cal(day) + '><h3><a class="rtt-evp-h" href="/christmas-events/' + id + '">' + id + '</a></h3><p>details</p></section>';
const filler = "<p>Families love it’s lights. " + "x".repeat(30000) + "</p>";
const cards = [];
for (let i = 0; i < 60; i++) cards.push(card("ev-old-" + i, "2026-11-2" + (i % 9)) + filler);
for (let i = 0; i < 6; i++) cards.push(card("ev-live-" + i, "2026-12-2" + i) + filler);
const page = '<!doctype html><html><head><title>66 Christmas events</title></head><body><main id="page"><h2 class="rtt-fp__h"><span class="rtt-fp__k rtt-fp__k--in">On now</span> in town</h2>' + cards.join("\\n") + '</main></body></html>';
const out = M.healCity(page, "2026-12-13", null, "/christmas-events/test-ca", null);
const ok = out && out.includes('data-n="60"') && out.indexOf('id="ev-live-5"') < out.indexOf('id="town-past-events"') && out.indexOf('id="ev-old-59"') > out.indexOf('id="town-past-events"');
console.log(JSON.stringify({ ok, size: page.length }));
`;
await t("healing a 2 MB guide with 60 ended events fits in a small heap (one copy of the page at a time)", async () => {
  const { spawnSync } = await import("node:child_process");
  const r = spawnSync(process.execPath, ["--max-old-space-size=72", "--input-type=module", "-e", HEAL_CHILD], { encoding: "utf8", timeout: 300000 });
  const line = (r.stdout || "").trim().split("\n").pop();
  assert.equal(r.status, 0, "heal ran out of memory or failed: " + (r.stderr || "").split("\n").slice(0, 3).join(" "));
  const j = JSON.parse(line); assert.ok(j.ok, "60 cards moved to the past section"); assert.ok(j.size > 1.9e6, "page size " + j.size);
});

await t("the city heal keeps only its newest copy (no t0..t12 locals)", () => {
  const body = src.slice(src.indexOf("function runHealer0("), src.indexOf("__name(runHealer, \"runHealer\")"));
  assert.ok(!/const t\d+ = /.test(body), "no per-step copies");
  for (const f of ["healTemplates", "addMultiDates", "mdCardLinks", "mdConfirmedMarks", "mdAddRail", "mdSignupCopy", "mdGeoHead", "mdStateLinks", "mdShareData", "mdFaqLocal", "mdShareCounts", "mdDropSoonHead"]) assert.ok(body.includes(f), f + " still runs");
  const order = ["healTemplates", "addMultiDates", "mdCardLinks", "mdConfirmedMarks", "mdAddRail", "mdSignupCopy", "mdGeoHead", "mdStateLinks", "mdShareData", "mdFaqLocal", "mdShareCounts", "mdDropSoonHead"].map((f) => body.indexOf(f));
  assert.deepEqual(order, [...order].sort((a, b) => a - b), "same order");
});

await t("the data files are kept parsed, with a signature instead of their raw text", () => {
  assert.equal(M.textSig("abc"), M.textSig("abc")); assert.notEqual(M.textSig("abc"), M.textSig("abd")); assert.notEqual(M.textSig("abc"), M.textSig("abcd"));
  assert.equal(M.textSig(null), null);
  for (const s of ["state.text = textSig(got.text)", "lstate.text = textSig(text)", "sstate.text = textSig(text)"]) assert.ok(src.includes(s), s);
  assert.ok(readFileSync(new URL("../src/trains.js", import.meta.url), "utf8").includes("trState.text = trSig(text)"));
});

await t("the weekend cron builds the oldest pages first, one at a time, and a bounded number per run", async () => {
  const now = Date.parse("2026-12-13T20:00:00Z"), day = M.refToday(now);
  const keys = [{ name: `page:dev:${day}:/b/this-weekend`, metadata: { built: now - 50 * 60e3 } }, { name: `page:dev:${day}:/a/this-weekend`, metadata: { built: now - 90 * 60e3 } }, { name: `page:dev:${day}:/c/this-weekend`, metadata: { built: now - 60e3 } }];
  const env = { RTT_ASSETS: { list: async ({ prefix }) => ({ keys: keys.filter((k) => k.name.startsWith(prefix)), list_complete: true }) } };
  assert.deepEqual(await M.warmOrder(["/a/this-weekend", "/b/this-weekend", "/c/this-weekend", "/d/this-weekend"], env, now), ["/d/this-weekend", "/a/this-weekend", "/b/this-weekend"], "missing first, then oldest; fresh skipped");
  assert.deepEqual(await M.warmOrder(["/a", "/b"], {}, now), ["/a", "/b"], "no KV: every page, in order");
  const w = src.slice(src.indexOf("async function warmWeekend("), src.indexOf("__name(wkSharedPath"));
  assert.ok(!/Promise\.all\(paths\.slice/.test(w), "no batches of parallel builds");
  assert.match(w, /for \(let i = 0; i < jobs\.length; i\+\+\) await jobs\[i\]/, "each page's background build is waited for");
  assert.match(w, /n >= WARM_MAX \|\| Date\.now\(\) - t0 > WARM_BUDGET_MS/);
  { const m = src.match(/var WARM_MAX = (\d+), WARM_BUDGET_MS = (\d+) \* 1e3;/); assert.ok(m && +m[1] > 0 && +m[1] <= 30 && +m[2] <= 30, "a bounded cron"); }
});


await t("the events header animation: no size read per frame, the track read once (exact strings only)", () => {
  const script = `<script>(function () {\n  var top = 1, W = 0, H = 0; function size() { return true; }\n  ${H.HERO_PAINT_OLD} }\n  var x = '<svg><path id="xn-track"/></svg>';\n  ${H.HERO_PLACE_OLD}\n  ${H.HERO_RESIZE_OLD} }, 150); });\n})();</script>`;
  const page = `<html><head></head><body>${script}</body></html>`;
  const out = H.heroLean(page);
  assert.ok(out.includes(H.HERO_PAINT_NEW) && out.includes(H.HERO_PLACE_NEW) && out.includes(H.HERO_RESIZE_NEW));
  assert.ok(!out.includes("track.getPointAtLength(d)"), "no geometry read per car per frame");
  assert.equal(H.heroLean(out), out, "a second pass changes nothing");
  assert.equal(H.heroLean("<html>no header</html>"), "<html>no header</html>");
  assert.equal(H.heroLean(page.replace(H.HERO_RESIZE_OLD, "x")), page.replace(H.HERO_RESIZE_OLD, "x"), "a different header script is left alone");
  assert.equal(H.heroLean(page + script), page + script, "twice on a page: left alone");
  // the new animation code runs: a fake track and cars, moved by place() from the table
  const body = H.HERO_PLACE_NEW;
  const fn = new Function("track", "cars", "tl", "ts", "offs", "sc", body + "; place(); return cars.map(function (c) { return c.t; });");
  const track = { getPointAtLength: (d) => ({ x: d, y: 2 * d }) };
  const cars = [0, 1].map(() => ({ setAttribute(k, v) { this.t = v; } }));
  const r = fn(track, cars, 100, 50, [0, 10], 1.45);
  assert.equal(r[0], "translate(50.0 100.0) rotate(63.4) scale(1.45)"); assert.equal(r[1], "translate(40.0 80.0) rotate(63.4) scale(1.45)");
});

await t("cards are laid out near the screen only, with card-sized placeholders, on guides with many cards", () => {
  const many = "<html><head></head><body><main>" + Array.from({ length: 20 }, (_, i) => `<section class="rtt-pe-ride" id="ev-${i}">x</section>`).join("") + "</main></body></html>";
  const out = H.cardsLean(many);
  assert.ok(out.includes('<style id="rtt-cards-lean">') && out.indexOf("rtt-cards-lean") < out.indexOf("</head>"));
  assert.match(out, /:root main section\.rtt-pe-ride\{content-visibility:auto;contain-intrinsic-size:auto 81px\}/);
  assert.match(out, /max-width:640px\)\{:root main section\.rtt-pe-ride\{contain-intrinsic-size:auto 88px\}/);
  assert.match(out, /@media print\{:root main section\.rtt-pe-ride\{content-visibility:visible\}/);
  assert.equal(H.cardsLean(out), out, "once");
  const few = many.replace(/<section[\s\S]*<\/section>/, '<section class="rtt-pe-ride" id="a">x</section>');
  assert.equal(H.cardsLean(few), few, "a short page is left alone");
  assert.equal(out.replace(/<style id="rtt-cards-lean">[\s\S]*?<\/style>/, ""), many, "nothing else changes");
  // it must outrank the explorer's own rule, which turns card skipping off (.ex-on section.rtt-pe-ride)
  const ex = readFileSync(new URL("../src/explorer/explorer.css", import.meta.url), "utf8");
  assert.ok(ex.includes(".ex-on section.rtt-pe-ride{content-visibility:visible"), "the explorer rule this outranks is still there");
  assert.ok(src.includes("try { out = cardsLean(out); }") && src.includes("try { out = heroLean(out); }"), "both run on the flagship guides");
});

console.log(n + " passed");
