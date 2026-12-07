// Writes docs/flagship-inventory.md from the code itself, so the list of what is live never goes stale in the docs.
// Run from the repo root after adding a flagship city, a weekend city, an offers city or an international pair:
//   node tools/docs/build_inventory.mjs
// (CI does not run it; docs/AGENTS.md asks every agent to run it in the PR that adds a city.)
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { FLAGSHIP_PAGES } from "../../worker/src/flagship-pages.js";
import { BA_ALIAS } from "../../worker/src/bookahead.js";

const root = new URL("../../", import.meta.url);
let WK = [];
try { WK = (await import("../../worker/src/wk-cities/index.js")).WK_CITIES; } catch (e) { WK = []; }
const offerCities = readdirSync(new URL("tools/offers/cities/", root)).filter((f) => f.endsWith(".json")).map((f) => {
  const j = JSON.parse(readFileSync(new URL("tools/offers/cities/" + f, root), "utf8")), s = (j.scans || []).at(-1) || {};
  return { file: f, city: j.city, path: j.path, kept: (j.offers || []).length, date: s.date || "", listings: s.listings ?? "", hits: s.christmas ?? "" };
});
const byPath = new Map(offerCities.map((o) => [o.path, o]));
const wkBy = new Map(WK.map((c) => [c.guide, c]));
const alias = new Map(Object.entries(BA_ALIAS).map(([local, a]) => [a.path, { local, ...a }]));
const country = (p) => { const m = p.match(/^\/([a-z-]+)-events\//); if (!m) return "Local-language guide"; const s = m[1];
  return ({ "united-kingdom": "United Kingdom", france: "France", germany: "Germany", ontario: "Canada", "british-columbia": "Canada", alberta: "Canada" })[s] || "United States"; };
const groups = new Map();
for (const p of FLAGSHIP_PAGES) { const c = country(p); if (!groups.has(c)) groups.set(c, []); groups.get(c).push(p); }
const L = [];
L.push("# Flagship inventory (generated)", "", "Written by `node tools/docs/build_inventory.mjs` from `worker/src/flagship-pages.js`, `worker/src/wk-cities/`,",
  "`worker/src/bookahead.js` (`BA_ALIAS`) and `tools/offers/cities/`. Do not edit by hand; rerun it in the PR that adds a city.", "",
  `**${FLAGSHIP_PAGES.length} flagship guides** (EXT_PAGES), **${WK.length} moved this-weekend pages**, **${alias.size} international language pairs**, **${offerCities.length} cities with a recorded FareHarbor scan**.`, "",
  "Columns: the guide path; its this-weekend page (moved pages only, see docs/weekend-page-playbook.md); its other-language guide",
  "(international pairs, see docs/city-flagship-playbook.md section 14); its FareHarbor scan file (tools/offers/cities/) with offers kept.", "");
for (const [c, ps] of groups) {
  L.push(`## ${c} (${ps.length})`, "", "| Guide | This weekend | Other language | FareHarbor scan |", "|---|---|---|---|");
  for (const p of ps) {
    const w = wkBy.get(p), a = alias.get(p), loc = [...alias.values()].find((x) => x.local === p), o = byPath.get(p);
    L.push(`| \`${p}\` | ${w ? `\`${p}/this-weekend\` (${w.short})` : ""} | ${a ? `\`${a.local}\` (${a.lang})` : loc ? `English: \`${loc.path}\`` : ""} | ${o ? `${o.file}, ${o.kept} kept (${o.date}: ${o.listings} listings, ${o.hits} hits)` : ""} |`);
  }
  L.push("");
}
L.push("## FareHarbor scans for pages not in the list above", "");
for (const o of offerCities.filter((o) => !FLAGSHIP_PAGES.includes(o.path))) L.push(`- ${o.file}: ${o.city}, \`${o.path}\`, ${o.kept} kept`);
writeFileSync(new URL("docs/flagship-inventory.md", root), L.join("\n") + "\n");
console.log(`docs/flagship-inventory.md: ${FLAGSHIP_PAGES.length} guides, ${WK.length} weekend pages, ${alias.size} pairs, ${offerCities.length} scans`);
