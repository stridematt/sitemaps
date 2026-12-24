// The Merry Christmas languages hub: hear, copy, stars, game, print (Dec 23 2026): src/lang-hub-plus.js
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { langHubPlus, PLUS_PATH, TTS, ZONES } from "../src/lang-hub-plus.js";
const slugs = ["spanish", "french", "german", "italian", "portuguese", "japanese", "korean", "hawaiian", ...Object.keys(TTS)].filter((k, i, a) => a.indexOf(k) === i).slice(0, 55);
const card = (k, i) => i % 2
  ? `<div class="mc-hc" data-r="Asia" data-s="${k}"><a class="mc-hc__l" href="/merry-christmas/${k}"><small>${k}</small><b lang="x">G ${k}</b><i>say ${k}</i></a><a class="mc-hc__e" href="#ev-${k}">Kids events</a></div>`
  : `<a class="mc-hc" href="/merry-christmas/${k}" data-r="Europe" data-s="${k}"><small>${k}</small><b lang="x">G ${k}</b><i>say ${k}</i></a>`;
const page = `<html><head></head><body><header id="header"></header><div id="rtt-mc-hub"><section class="mc-hero"><p>Tap any language to hear it, see how to say it, and learn how kids celebrate there.</p><div class="mc-btns"><a href="/t">T</a></div></section>`
  + `<div class="rtt-post__tldr"><p class="rtt-post__tldr-k">Quick answer</p><ul><li>old</li></ul></div>\n<aside class="rtt-ad rtt-ad--mv mv-ad-slot rtt-lh-top" aria-label="Advertisement"></aside><div class="mc-hub-tools"><input type="search" id="mc-q" placeholder="x"><button type="button" class="mc-f" aria-pressed="true" data-r="">All</button></div>\n`
  + `<div class="mc-hubgrid" id="mc-grid">${slugs.map(card).join("")}</div><script>/* ads */</script><p id="mc-none" hidden>No language</p>\n<h2 id="mc-table">List</h2><details class="mc-tbl"><table class="mc-t"><tr><td>a</td></tr></table></details></div></body></html>`;
let n = 0; const t = async (name, f) => { await f(); n++; console.log("ok " + name); };
const o = langHubPlus(page, PLUS_PATH);
await t("every card keeps its link and gets hear, copy and star; the game sits after the eighth; once; this page only", () => {
  const d = new JSDOM(o).window.document, c = [...d.querySelectorAll("#mc-grid>.mc-hc")];
  assert.equal(c.length, slugs.length);
  c.forEach((x, i) => { assert.equal(x.querySelector(".mc-hc__l").getAttribute("href"), "/merry-christmas/" + slugs[i]); assert.equal(x.querySelectorAll(".lx-b").length, 3); assert.equal(x.dataset.s, slugs[i]); assert.equal(!!x.querySelector(".mc-hc__e"), i % 2 === 1); });
  assert.equal(d.querySelectorAll("#mc-grid a button").length, 0);
  assert.equal(d.getElementById("mc-grid").children[8].id, "lx-game");
  assert.equal(d.querySelectorAll(".lx-q li").length, 8); assert.ok(o.includes("/* ads */") && d.querySelector("#lx-list #mc-none"));
  assert.equal(langHubPlus(o, PLUS_PATH), o); assert.equal(langHubPlus(page, "/merry-christmas/french"), page);
  assert.equal(langHubPlus(page.replace("<small>french</small>", ""), PLUS_PATH), page.replace("<small>french</small>", ""));
});
await t("the first screen has a greeting to play with, and the top ad is right under the hero", () => {
  const d = new JSDOM(o).window.document, sp = d.getElementById("lx-spot");
  assert.equal(sp.querySelector(".lx-spot__g").textContent, "G spanish"); assert.equal(sp.parentElement.nextElementSibling.className, "mc-btns");
  assert.equal(d.querySelectorAll(".rtt-lh-top").length, 1); assert.equal(d.querySelector(".rtt-lh-top").previousElementSibling.className, "mc-hero");
});
await t("hear shows only with a voice; stars are kept; the game runs to a score", async () => {
  const said = [], w = new JSDOM(o, { url: "https://www.rallytakesthetrain.com" + PLUS_PATH, runScripts: "dangerously", beforeParse(w) {
    w.speechSynthesis = { getVoices: () => [{ lang: "fr-FR" }], cancel() {}, speak: (u) => said.push(u.text) }; w.SpeechSynthesisUtterance = function (x) { this.text = x; }; w.scrollTo = () => {}; } }).window, d = w.document;
  assert.deepEqual([...new Set([...d.querySelectorAll(".lx-h:not([hidden])")].map((b) => b.dataset.k))], ["french"]);
  d.querySelector(".lx-h[data-k=french]").click(); assert.deepEqual(said, ["G french"]);
  d.querySelector(".lx-s[data-k=german]").click(); assert.equal(d.getElementById("lx-n").textContent, "1"); assert.equal(w.localStorage.getItem("rtt-mc-stars"), '["german"]'); assert.equal(d.getElementById("lx-say").hidden, false);
  d.querySelector(".lx-play").click();
  for (let i = 0; i < 5; i++) { assert.equal(d.querySelectorAll(".lx-o").length, 4); d.querySelector(".lx-o").click(); assert.equal(d.querySelectorAll(".lx-o.y").length, 1); d.querySelector(".lx-next").click(); }
  assert.match(d.querySelector(".lx-in").textContent, /You got \d of 5/); w.close();
});
await t("the first screen follows Christmas by each place's own clock, and is quiet the rest of the year", () => {
  for (const [k, , z] of ZONES) { assert.match(k, /^[a-z-]+$/); new Intl.DateTimeFormat("en-US", { timeZone: z }); }
  const at = (iso) => { const w = new JSDOM(o, { url: "https://www.rallytakesthetrain.com" + PLUS_PATH, runScripts: "dangerously", beforeParse(w) { const D = w.Date, t = D.parse(iso); w.Date = class extends D { constructor(...a) { super(...(a.length ? a : [t])); } }; w.Date.UTC = D.UTC; w.Date.parse = D.parse; w.scrollTo = () => {}; w.setTimeout = (f, ms) => { if (!ms) f(); return 0; }; } }).window, x = w.document.querySelector(".lx-now").textContent; w.close(); return x; };
  assert.equal(at("2026-12-24T10:00:00Z"), "Christmas starts in Japan in 5 h 0 min"); assert.equal(at("2026-12-24T15:12:00Z"), "It is Christmas Day in Japan now, 12:12 AM");
  assert.match(at("2026-12-25T10:00:00Z"), /^It is Christmas Day in .+ now, \d+:00 [AP]M$/);
  assert.equal(at("2026-07-04T10:00:00Z"), "");
});
console.log(`${n} passed`); process.exit(0);
