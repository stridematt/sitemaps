// The photo header the Worker would add: node hero.mjs <worktree> <slug> <served page.html>
import fs from "fs";
const [wt, slug, file] = process.argv.slice(2);
const TR = await import(wt + "/worker/src/trains.js");
const D = JSON.parse(fs.readFileSync(wt + "/tools/trains/trains.json"));
const T = TR.trIndex(D, null); TR.trState.data = D; TR.trState.ix = T; TR.trState.at = Date.now();
const o = TR.trMuseumHero(fs.readFileSync(file, "utf8"), "/museums/" + slug, T);
console.log(o ? (o.match(/<header class="rtt-mh[\s\S]*?<\/header>/) || [""])[0].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ") : "no header (no MUSEUM_HERO entry, or the page already has one)");
