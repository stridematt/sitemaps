// A church link opens in a new tab and our tab turns into Rally's live stream (src/rally-out.js)
import test from "node:test"; import assert from "node:assert/strict"; import { JSDOM } from "jsdom";
import { rallyOut, RALLY_OUT_WORDS, RALLY_OUT_IDS } from "../src/rally-out.js";
const page = (lang, links) => rallyOut(`<html><head></head><body><header>h</header><main><div class="cev2" lang="${lang}">${links}</div></main></body></html>`);
const run = (html) => { const w = new JSDOM(html, { url: "https://www.rallytakesthetrain.com/christmas-eve-services/x", runScripts: "dangerously", beforeParse(w) { w.Date.now = () => Date.UTC(2026, 11, 24, 18); } }).window; return w; };
const tap = async (w, id, o = {}) => { const a = w.document.getElementById(id); a.addEventListener("click", (e) => setTimeout(() => e, 0)); a.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true, ...o })); await new Promise((r) => setTimeout(r, 15)); return w.document.querySelector(".rout"); };
const L = '<a id="c" href="https://church.example/">c</a><a id="m" href="https://www.google.com/maps/search/?q=x">m</a><a id="g" href="https://calendar.google.com/x">g</a><a id="y" href="https://www.youtube.com/@church">y</a><a id="a" href="https://www.amazon.com/dp/1">a</a><a id="r" href="/churches/z">r</a>';
test("a church link: new tab, stream in the page's language, once a visit", async () => {
  const w = run(page("de-DE", L)), r = await tap(w, "c"); assert.ok(r); assert.equal(w.document.getElementById("c").target, "_blank");
  assert.equal(r.querySelector("h2").textContent, RALLY_OUT_WORDS.de[1]); assert.ok(r.querySelector(".rout-y").href.endsWith(RALLY_OUT_IDS.de)); assert.ok(w.document.querySelector("header").hasAttribute("inert"));
  assert.ok(!r.querySelector("iframe"), "no player before the visitor is back");
  r.querySelector(".rout-k").click(); assert.ok(!w.document.querySelector(".rout") && !w.document.querySelector("[inert]")); assert.equal(await tap(w, "c"), null); w.close();
});
test("directions count, everything else is left alone", async () => {
  let w = run(page("sv-SE", L)), r = await tap(w, "m"); assert.ok(r); assert.ok(r.querySelector(".rout-y").href.endsWith(RALLY_OUT_IDS.en)); assert.doesNotMatch(r.querySelector(".rout-n").textContent, /flik/); w.close();
  for (const id of ["g", "y", "a", "r"]) { w = run(page("en-US", L)); assert.equal(await tap(w, id), null, id); w.close(); }
  w = run(page("en-US", L)); assert.equal(await tap(w, "c", { ctrlKey: true }), null); w.close();
});
test("words", () => { for (const [k, v] of Object.entries(RALLY_OUT_WORDS)) { assert.equal(v.length, 6, k); for (const s of v) assert.ok(s && !/[!–—]| - /.test(s), k + s); } });
