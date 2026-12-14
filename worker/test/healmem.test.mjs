// Page builds and memory (Dec 13 2026, "Worker exceeded memory limit"). Run: node test/healmem.test.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const M = await import("../src/index.js");
let n = 0; const t = async (name, fn) => { await fn(); n++; console.log("ok  ", name); };
const card = (id, x = "") => `<section class="rtt-pe-ride rtt-pz" id="${id}"><h3>${id}</h3><section class="inner">${x}</section></section>`;
// the old way: one card at a time from the page as it was after the last cut
const oneByOne = (html, list) => { let out = html; const blocks = []; for (const c of list) { if (!c.id) continue; const start = out.search(new RegExp(`<section class="rtt-pe-ride[^"]*" id="${c.id.replace(/[^\w-]/g, "")}"`)); if (start < 0) continue; const end = M.sectionEnd ? M.sectionEnd(out, start) : -1; if (end < 0) continue; blocks.push(out.slice(start, end)); out = out.slice(0, start) + out.slice(end).replace(/^\n/, ""); } return { out, blocks }; };
await t("cutCards: the same page and cards as cutting them one by one", () => {
  assert.equal(typeof M.sectionEnd, "function", "sectionEnd is exported for this test");
  const page = `<main>\n${card("ev-a")}\n${card("ev-b", "x")}${card("ev-c")}\n\n${card("ev-d")}\n${card("ev-a")}\n<p>end</p></main>`;
  for (const list of [[{ id: "ev-b" }, { id: "ev-d" }], [{ id: "ev-d" }, { id: "ev-a" }, { id: "ev-a" }], [{ id: "ev-c" }, { id: "nope" }, {}], [{ id: "ev-a" }, { id: "ev-b" }, { id: "ev-c" }, { id: "ev-d" }, { id: "ev-a" }], [{ id: "ev-x\"y" }], []]) {
    const a = M.cutCards(page, list);
    if (M.sectionEnd) { const b = oneByOne(page, list); assert.equal(a.out, b.out, JSON.stringify(list)); assert.deepEqual(a.blocks, b.blocks, JSON.stringify(list)); }
    else assert.ok(typeof a.out === "string");
  }
  assert.equal(M.cutCards(page, [{ id: "ev-b" }]).out.includes('id="ev-b"'), false);
});
await t("healSlot: at most 2 page builds at once, the rest wait their turn", async () => {
  let now = 0, peak = 0; const job = () => M.healSlot(async () => { now++; peak = Math.max(peak, now); await new Promise((r) => setTimeout(r, 20)); now--; return 1; });
  const r = await Promise.all(Array.from({ length: 7 }, job));
  assert.deepEqual(r, [1, 1, 1, 1, 1, 1, 1]); assert.equal(peak, 2);
  await assert.rejects(M.healSlot(async () => { throw new Error("x"); })); assert.equal(await job(), 1, "a failed build gives its slot back");
});
await t("the pieces are wired in: one pass in movePast and healCity, builds through the slots, the same page built once", () => {
  const src = readFileSync(new URL("../src/index.js", import.meta.url), "utf8");
  assert.match(src, /\{ const cut = cutCards\(html, ended\); out = cut\.out; for \(const b of cut\.blocks\) blocks\.push\(b\); \}/);
  assert.ok(!src.includes("blocks.push(out.slice(start, end)); out = out.slice(0, start) + out.slice(end)"), "no copy of the page per ended card");
  assert.ok(!/for \(const c of \[\.\.\.past\]\.sort\(\(a, b\) => b\.start - a\.start\)\) \{\s*const end = sectionEnd\(out, c\.start\);/.test(src), "no copy of the page per gone card");
  assert.match(src, /if \(!inSlot\) return healSlot\(\(\) => healed0\(request, path, kind, live, ctx, env, true\), bg, runKey\);/);
  assert.match(src, /const run = HEAL_RUN\.get\(k\);/);
});
console.log(`${n} passed`);
