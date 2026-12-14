// City page builds: the French stale-note rules only where they can match, and visitors before background rebuilds
// in the build slots (Dec 14 2026: Luxembourg 6.2 s, Rouen 10 s, Kaunas 18 s). Run: node test/citybuild.test.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const M = await import("../src/index.js");
let n = 0; const t = async (name, fn) => { await fn(); n++; console.log("ok  ", name); };
// mdFrStale as it was before Dec 14 2026 (every rule over the whole page), to prove the new one gives the same page
function oldFrStale(html) {
  const A = "(?:’|'|&rsquo;|&#x27;|&#39;)", S = "(?:\\s|&nbsp;|\u00a0|\u202f)";
  const R = (re, to) => (html = html.replace(new RegExp(re, "g"), to));
  R(`(?:Début|Fin|Au début de|À la fin de) (?:novembre|octobre)(?: 2026)?, ([a-zéèêàâîôûç])`, (m, c) => c.toUpperCase());
  R(`Au \\d{1,2} (?:novembre|octobre) 2026, ([a-zéèêàâîôûç])`, (m, c) => c.toUpperCase());
  html = html.replace(/[^.!?<>]{0,400}?(?:\bpas\b|\baucune?\b|\bn’a été\b)[^.!?<>]{0,400}?[.!?]/g, (sent) => sent
    .replace(new RegExp(`${S}+(?:en${S}+)?(?:au début de|début|fin|en|à la mi-|mi-)${S}*(?:novembre|octobre)(?:${S}2026)?(?=${S}*(?:dans les sources consultées)?${S}*[.;:,)])`, "g"), "")
    .replace(new RegExp(`${S}+(?:au moment de la consultation|dans les sources consultées|à ce jour|à ce stade)(?=${S}*[.;:,)])`, "g"), ""));
  R(`n${A}étai(t|ent)${S}+pas${S}+(encore${S}+)?`, (m, t) => (t === "t" ? "n’est pas " : "ne sont pas ") + (m.includes("encore") ? "encore " : ""));
  R(`n${A}avai(t|ent)${S}+pas${S}+(encore${S}+)?publié`, (m, t) => (t === "t" ? "n’a pas " : "n’ont pas ") + "encore publié");
  R(`Le programme (complet|détaillé)(?: de l${A}édition 2026)? est (?:attendu|annoncé) (?:le \\d{1,2} novembre(?: 2026)?|pour l${A}automne 2026|en novembre)\\.`, (m, k) => `Le programme ${k} est sur le site de l’organisateur.`);
  R(`Programme complet attendu le \\d{1,2} novembre(?: 2026)?\\.`, "Programme complet sur le site de l’organisateur.");
  R(`${S}*[:;]${S}*(?:le )?programme (?:complet|détaillé) (?:de l${A}édition 2026 )?est (?:attendu|annoncé) (?:le \\d{1,2} novembre(?: 2026)?|pour l${A}automne 2026|en novembre)`, "");
  R(`les fêtes d${A}Antibes commencent le 5 décembre`, "les fêtes d’Antibes commencent le 5 décembre");
  return html;
}

const oldDateRule = (s) => s.replace(/\s*\((?:dates? encore provisoires?|date à confirmer)\)/g, "");
const newDateRule = (s) => M.segReplace(s, /\((?:dates? encore provisoires?|date à confirmer)\)/g, /\s*\((?:dates? encore provisoires?|date à confirmer)\)/g, "");

// pieces of French pages: the stale research notes each rule rewrites, tags, scripts, styles, punctuation at the edges
const BITS = ["Début novembre, les", "Fin octobre 2026, la", "Au 7 novembre 2026, le", "Au début de novembre, des",
  "Les horaires n’étaient pas encore publiés début novembre.", "Le tarif n'était pas encore connu", "n&rsquo;étaient&nbsp;pas encore",
  "L’organisateur n’avait pas encore publié", "n'avaient pas publié", "aucune date fin novembre dans les sources consultées.",
  "Aucun horaire à ce jour.", "Rien n’a été annoncé au moment de la consultation ;", "pas", "aucune", "n’a été", "passé", "Pascal",
  "Le programme complet est attendu le 13 novembre.", "Le programme détaillé de l’édition 2026 est annoncé pour l’automne 2026.",
  "Programme complet attendu le 13 novembre 2026.", " : le programme complet est attendu en novembre", "; programme détaillé est annoncé le 2 novembre",
  "les fêtes d'Antibes commencent le 5 décembre", "(date à confirmer)", " (dates encore provisoires)", " (date encore provisoire)",
  "<p>", "</p>", "<a href=\"/x\">", "</a>", "<b>", ">", "<", ".", "!", "?", " ", "  ", "\n", "&nbsp;", " ", ",", ";", ":", ")",
  "<script>var a = 'pas de souci', b = 1 > 0;</script>", "<style>.x{color:red}</style>", "novembre", " novembre", "octobre", "en novembre",
  "à la mi-novembre", "mi-octobre", "é", "texte sans rien de spécial", "x".repeat(450), "y ".repeat(250)];
let seed = 12345; const rnd = (n) => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % n; };
const sample = () => { let s = ""; const k = 1 + rnd(60); for (let i = 0; i < k; i++) s += BITS[rnd(BITS.length)]; return s; };

await t("mdFrStale: the same page as the old whole-page rules, on 4,000 random French pages", () => {
  for (let i = 0; i < 4000; i++) { const s = sample(); assert.equal(M.mdFrStale(s), oldFrStale(s), JSON.stringify(s)); }
});
await t("the (date à confirmer) rule in mdFrTrust: the same as the old whole-page rule", () => {
  for (let i = 0; i < 4000; i++) { const s = sample(); assert.equal(newDateRule(s), oldDateRule(s), JSON.stringify(s)); }
});
await t("the rules still rewrite what they always did", () => {
  assert.equal(M.mdFrStale("<p>Début novembre, les horaires n’étaient pas encore publiés.</p>"), "<p>Les horaires ne sont pas encore publiés.</p>");
  assert.equal(M.mdFrStale("<li>Le programme complet est attendu le 13 novembre.</li>"), "<li>Le programme complet est sur le site de l’organisateur.</li>");
  assert.equal(M.mdFrStale("<p>Les tarifs n’étaient pas publiés début novembre dans les sources consultées.</p>"), "<p>Les tarifs ne sont pas publiés.</p>");
  assert.equal(newDateRule("<p>5 déc. (date à confirmer)</p>"), "<p>5 déc.</p>");
});
await t("a city page sized like Luxembourg is cleaned at least 5 times faster than before", () => {
  // 1.9 MB like the real page: long inline scripts and styles with no full stop for a long way, and a little French text
  const js = "<script>" + "var someLongName_" + "abcdefghij".repeat(30) + " = function(){ return [1, 2, 3] }\n".repeat(1) + "</script>";
  const text = "<p>Les horaires n’étaient pas encore publiés début novembre. Le marché ouvre le 28 novembre.</p>";
  const page = ("<style>" + ".rtt-a{color:#123456;margin:0 0 4px}".repeat(40) + "</style>" + js.repeat(20) + text).repeat(200);
  assert.ok(page.length > 1.5e6, "page is " + page.length);
  const time = (f) => { f(page); const a = performance.now(); for (let i = 0; i < 3; i++) f(page); return (performance.now() - a) / 3; };
  const before = time(oldFrStale), after = time(M.mdFrStale);
  assert.equal(M.mdFrStale(page), oldFrStale(page));
  console.log(`     old ${before.toFixed(0)} ms, new ${after.toFixed(1)} ms`);
  assert.ok(after * 5 < before, `old ${before.toFixed(0)} ms, new ${after.toFixed(1)} ms`);
});

await t("healBg: sharedPage's rebuilds and the cron warm-up are background builds, visitors are not", () => {
  const vis = new Request("https://www.rallytakesthetrain.com/christmas-events/kaunas-lt", { headers: { "user-agent": "Mozilla/5.0" } });
  const warm = new Request("https://www.rallytakesthetrain.com/christmas-events/kaunas-lt", { headers: { "user-agent": "rtt-warm/1 (+https://www.rallytakesthetrain.com)" } });
  const re = new Request("https://www.rallytakesthetrain.com/christmas-events/kaunas-lt"); M.HEAL_BG.add(re);
  assert.equal(M.healBg(vis), false); assert.equal(M.healBg(warm), true); assert.equal(M.healBg(re), true); assert.equal(M.healBg(null), false);
});
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
await t("healSlot: a visitor's build goes before background builds already waiting; still 2 at once", async () => {
  const order = []; let now = 0, peak = 0;
  const job = (name, bg, ms = 30) => M.healSlot(async () => { now++; peak = Math.max(peak, now); order.push(name); await sleep(ms); now--; return name; }, { bg });
  const all = [job("bg1", true), job("bg2", true), job("bg3", true), job("bg4", true)];
  await sleep(5); all.push(job("visitor", false));
  await Promise.all(all);
  assert.equal(peak, 2); assert.deepEqual(order.slice(0, 3), ["bg1", "bg2", "visitor"]);
});
await t("healFg: a visitor asking for a page whose background build is queued moves it to the front", async () => {
  const order = [];
  const job = (name, tk, ms = 30) => M.healSlot(async () => { order.push(name); await sleep(ms); return name; }, tk);
  const tk = { bg: true };
  const all = [job("a", { bg: true }), job("b", { bg: true }), job("c", { bg: true }), job("d", { bg: true }), job("asked", tk)];
  await sleep(5); M.healFg(tk); assert.equal(tk.bg, false);
  await Promise.all(all);
  assert.deepEqual(order.slice(0, 3), ["a", "b", "asked"]);
});
await t("healSlot: a visitor waits at most HEAL_WAIT_FG_MS (4 s) for a slot, not 15 s", async () => {
  let release; const hold = new Promise((r) => { release = r; });
  const busy = [M.healSlot(() => hold, { bg: true }), M.healSlot(() => hold, { bg: true })];
  const a = Date.now(); await M.healSlot(async () => 1, {}); const waited = Date.now() - a;
  release(); await Promise.all(busy);
  assert.ok(waited >= 3900 && waited < 6000, "waited " + waited + " ms");
});
await t("wired in: sharedPage marks its rebuild as background, healed passes the build's ticket to its slot", () => {
  const src = readFileSync(new URL("../src/index.js", import.meta.url), "utf8");
  assert.match(src, /PAGE_REFRESHING\.add\(K\.edge\);\s*try \{ HEAL_BG\.add\(fr\.req\); \} catch \(e\) \{ \}/);
  assert.match(src, /if \(run\) \{ if \(!bg\) healFg\(run\.tk\);/);
  assert.match(src, /if \(!inSlot\) return healSlot\(\(\) => healed0\(request, path, kind, live, ctx, env, true, tk\), tk\);/);
  assert.match(src, /out = segReplace\(out, \/\\\(\(\?:dates\? encore provisoires\?\|date à confirmer\)\\\)\/g/);
});
console.log(`${n} passed`);
