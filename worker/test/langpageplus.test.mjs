// The /merry-christmas/<language> pages: slowly, cards, stars, next language (Dec 23 2026): src/lang-page-plus.js
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { langPagePlus } from "../src/lang-page-plus.js";
const P = "/merry-christmas/arabic";
const page = `<html><head></head><body><main><div class="rtt-post rtt-mc" id="rtt-post-merry-christmas-arabic"><section class="mc-hero" aria-label="x"><p class="mc-k">Merry Christmas in Arabic</p>
<div class="mc-g"><p class="mc-g__t" lang="ar" dir="rtl">G</p></div><p class="mc-g__s"><span>Say it like this:</span> gee</p>
<div class="mc-btns"><button type="button" class="mc-btn mc-hear" hidden data-tts="ar-SA" data-say="G" data-lang="arabic">&#128266; Hear it</button><button type="button" class="mc-btn alt mc-copy" data-copy="G">Copy it</button></div></section>
<h2 id="mc-ways">Other ways</h2><div class="mc-grid2"><div class="mc-card"><p class="mc-k">Happy New Year</p><div class="mc-g"><p class="mc-g__t" lang="ar">NY</p><p class="mc-g__s"><span>Say it like this:</span> en</p></div><p class="rtt-pe-fine">x</p></div></div>
<h2 id="mc-where">Where</h2><section class="hxq"><div><div class="hxq__stage"></div><script type="application/json">{"win": "You are a Arabic Christmas star!"}</script></div></section>
<ul class="mc-langs"><li><a href="/merry-christmas/hebrew"><b>Hebrew</b></a></li><li><a href="/merry-christmas/turkish"><b>Turkish</b></a></li></ul></div></main></body></html>`;
let n = 0; const t = async (name, f) => { await f(); n++; console.log("ok " + name); };
const o = langPagePlus(page, P);
await t("buttons go in once, on language pages only; the page's own Hear and Copy stay; an Arabic, not a Arabic", () => {
  const d = new JSDOM(o).window.document;
  assert.equal(d.querySelectorAll(".mc-hero .mc-hear[data-tts='ar-SA']").length, 1); assert.equal(d.querySelectorAll(".mc-hero .mc-copy").length, 1);
  assert.equal(d.querySelectorAll(".lx-slow,.lx-mk,.lx-star").length, 3); assert.equal(d.querySelectorAll(".mc-card .lx-b").length, 2);
  assert.ok(o.includes("You are an Arabic Christmas star!"));
  assert.equal(langPagePlus(o, P), o); assert.equal(langPagePlus(page, "/blog/arabic"), page);
  const other = page.replace("mc-hear", "x"); assert.equal(langPagePlus(other, P), other);
});
await t("star: counted with the hub's stars, and the next language is one not starred yet; New Year line after Christmas", () => {
  const open = (iso) => new JSDOM(o, { url: "https://www.rallytakesthetrain.com" + P, runScripts: "dangerously", beforeParse(w) { w.localStorage.setItem("rtt-mc-stars", '["hebrew"]'); const D = w.Date, x = D.parse(iso); w.Date = class extends D { constructor(...a) { super(...(a.length ? a : [x])); } }; w.Date.UTC = D.UTC; } }).window;
  let w = open("2026-12-10T18:00:00Z"), d = w.document;
  assert.equal(d.querySelector(".mc-hero .mc-k").textContent, "Merry Christmas in Arabic");
  d.querySelector(".lx-star").click(); assert.equal(d.querySelector(".lx-say").textContent, "You can say Merry Christmas in 2 languages. Next: Turkish"); assert.equal(w.localStorage.getItem("rtt-mc-stars"), '["hebrew","arabic"]');
  w.close(); w = open("2026-12-28T18:00:00Z"); assert.equal(w.document.querySelector(".mc-hero .mc-k").textContent, "Happy New Year is NY"); w.close();
});
console.log(`${n} passed`); process.exit(0);
