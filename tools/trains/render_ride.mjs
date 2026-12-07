// Render ride pages locally, the way the rtt-hreflang Worker builds them, without the live site.
//
//   cd worker && npm ci            (once, for the Worker's own imports)
//   node tools/trains/render_ride.mjs ar-springdale /tmp/springdale.html
//   node tools/trains/render_ride.mjs --all        (builds every ride and reports problems)
//
// The page shell is a bare stand-in for the Squarespace page (no site header, fonts or ads), so check layout on the
// live page too. Serve the output folder with `python3 -m http.server` and copy tools/trains/media/* to
// <folder>/christmas-train-rides/photos/ to see the photos.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const M = await import(path.join(ROOT, "worker/src/index.js"));
const TR = await import(path.join(ROOT, "worker/src/trains.js"));
const DATA = JSON.parse(fs.readFileSync(path.join(ROOT, "tools/trains/trains.json"), "utf8"));
const T = TR.trIndex(DATA, null);
TR.trState.data = DATA; TR.trState.ix = T; TR.trState.at = Date.now();
const deps = M.mdTrainDeps();
const SHELL = '<!doctype html><html lang="en-US"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>x</title><meta name="description" content="x"/><link rel="canonical" href="x"/></head><body><header>h</header><main id="page"><article><div class="blog-item-content e-content"><div class="rtt-post" id="rtt-post-x"><p>guide</p></div></div></article></main><footer>f</footer></body></html>';
const render = (t) => TR.trRidePage(SHELL, t, T, TR.trLocal(t.tz).day, deps, null);

const [arg, out] = process.argv.slice(2);
if (arg === "--all") {
  const bad = [];
  for (const t of T.uniq) {
    try {
      const h = render(t), off = t.status === "postponed" || t.status === "cancelled";
      if (!off && t.book && !h.includes("data-tix-go")) bad.push(`no ticket strip: ${t.id}`);
      if (/[–—]/.test(h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ""))) bad.push(`long dash: ${t.id}`);
      const ids = {}; for (const m of h.matchAll(/ id="([^"]+)"/g)) ids[m[1]] = (ids[m[1]] || 0) + 1;
      const dup = Object.keys(ids).filter((k) => ids[k] > 1); if (dup.length) bad.push(`duplicate ids ${t.id}: ${dup.join(", ")}`);
    } catch (e) { bad.push(`error ${t.id}: ${e.message}`); }
  }
  console.log(`rendered ${T.uniq.length} rides, ${bad.length} problems`); bad.slice(0, 30).forEach((x) => console.log(" ", x));
  process.exit(bad.length ? 1 : 0);
}
const t = T.byId.get(arg);
if (!t) { console.error(`no ride "${arg}" in tools/trains/trains.json`); process.exit(1); }
const h = render(t);
fs.writeFileSync(out || `/tmp/${arg}.html`, h);
const ld = JSON.parse(h.match(/<script type="application\/ld\+json" id="rtt-tr-ld">([\s\S]*?)<\/script>/)[1]);
console.log(`${t.id}: ${h.length} bytes -> ${out || `/tmp/${arg}.html`}`);
console.log("  title:", (h.match(/<title>([^<]*)/) || [])[1]);
console.log("  schema:", ld["@graph"].map((n) => [].concat(n["@type"]).join("/")).join(", "));
