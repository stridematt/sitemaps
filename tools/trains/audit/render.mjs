// Render every Worker-built train page (ride + weekend) locally from trains.json, as the Worker would serve it.
import fs from "node:fs";
import path from "node:path"; import { fileURLToPath } from "node:url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const W = ROOT + "/worker";
const M = await import(W + "/src/index.js");
const TR = await import(W + "/src/trains.js");
const DATA = JSON.parse(fs.readFileSync(ROOT + "/tools/trains/trains.json", "utf8"));
const T = TR.trIndex(DATA, null);
TR.trState.data = DATA; TR.trState.ix = T; TR.trState.at = Date.now();
const deps = M.mdTrainDeps();
const SHELL = `<!doctype html><html lang="en-US"><head><title>x</title><meta name="description" content="x"/><link rel="canonical" href="x"/></head><body><header>h</header><main id="page"><article><div class="blog-item-content e-content"><div class="rtt-post" id="rtt-post-x"><p>guide</p></div></div></article></main><footer>f</footer></body></html>`;
const out = {};
for (const t of T.list) {
  if (!t.page || !t.page.startsWith("/christmas-train-rides/") || out[t.page]) continue;
  if (T.byPage.get(t.page) !== t) continue;
  const h = TR.trRidePage(SHELL, t, T, TR.trLocal(t.tz).day, deps, null);
  if (h) out[t.page] = h;
}
for (const st of T.byState.keys()) { const h = TR.trWeekendPage(SHELL, st, T, deps, null); if (h) out[`/christmas-train-rides/${st}/this-weekend`] = h; }
fs.writeFileSync(ROOT + "/tools/trains/audit/pages.json", JSON.stringify(out));
console.log(Object.keys(out).length, "pages");
