// Render the Worker's museum layer locally: node xm.mjs <worktree> <slug>
// Prints title, description, H1, the opener, the Christmas FAQ answers and the Events the Worker would add.
import fs from "fs";
import { resolve as __res } from "node:path";
const [wt0, slug] = process.argv.slice(2), wt = __res(wt0 || ".");  // Dec 9 2026: "." works too
const TR = await import(wt + "/worker/src/trains.js");
const D = JSON.parse(fs.readFileSync(wt + "/tools/trains/trains.json"));
const T = TR.trIndex(D, null); TR.trState.data = D; TR.trState.ix = T; TR.trState.at = Date.now();
const path = "/museums/" + slug;
const page = `<html><head><title>x</title><meta name="description" content="x"></head><body><h1 class="entry-title">x</h1><div class="rtt-post amx-page"><p class="rtt-post__lede">Old lede.</p><details id="faq-1"><summary>Q</summary><p>A</p></details></div></body></html>`;
const o = TR.trMuseumXmas(page, path, T);
if (!o) { console.log("trMuseumXmas returned null (no live rides?)"); process.exit(0); }
const strip = (h) => h.replace(/<[^>]+>/g, "");
console.log("TITLE", (o.match(/<title>(.*?)<\/title>/) || [])[1]);
console.log("DESC", (o.match(/<meta name="description" content="([^"]*)"/) || [])[1]);
console.log("H1", strip((o.match(/<h1[\s\S]*?<\/h1>/) || [""])[0]));
console.log("OPENER", strip((o.match(/<p class="rtt-post__lede[\s\S]*?<\/p>/) || [""])[0]));
console.log("NOW", (o.match(/<p class="rtt-mx__now">[\s\S]*?<\/p>/) || [""])[0]);
for (const m of o.matchAll(/class="rtt-mx__faq"><summary>(.*?)<\/summary><p>(.*?)<\/p>/g)) console.log("Q", m[1], "\n  A", m[2]);
const ld = JSON.parse((o.match(/id="rtt-mx-ld">([\s\S]*?)<\/script>/) || [])[1] || "{}");
for (const e of (ld["@graph"] || [])) console.log("EVENT", e.name, JSON.stringify(e.offers).slice(0, 200), "subEvents:", (e.subEvent || []).length);
