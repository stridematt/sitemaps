// Mediavine's privacy box stays tappable under our pop-ups (Dec 18 2026). src/cmp-clear.js
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { cmpClear, CMP_CLEAR } from "../src/cmp-clear.js";
import { PASSPOP_JS } from "../src/passpop.js";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const page = cmpClear("<!doctype html><html><head><title>x</title></head><body><main>hi</main></body></html>");
assert.ok(page.includes(CMP_CLEAR + "</head>")); assert.equal(cmpClear(page), page);
const dom = new JSDOM(page, { runScripts: "dangerously", pretendToBeVisual: true }); const w = dom.window, d = w.document;
assert.equal(w.rttCmpOpen(), false, "no box yet");
// Mediavine's script adds its wrapper later
const c = d.createElement("div"); c.id = "cmpwrapper"; d.body.appendChild(c); await sleep(20);
// one of our pop-ups opens and marks the rest of the page inert
for (const e of d.body.children) e.setAttribute("inert", ""); await sleep(20);
assert.equal(c.hasAttribute("inert"), false, "Mediavine's box is never left inert"); assert.equal(d.querySelector("main").hasAttribute("inert"), true, "the rest of the page still is");
c.setAttribute("inert", ""); await sleep(20); assert.equal(c.hasAttribute("inert"), false, "however often it is set");
// the box showing: our gift guide pop-up waits for it
const box = d.createElement("div"); box.id = "cmpbox"; box.getBoundingClientRect = () => ({ width: 350, height: 540 }); c.appendChild(box);
assert.equal(w.rttCmpOpen(), true); box.style.display = "none"; assert.equal(w.rttCmpOpen(), false);
assert.ok(PASSPOP_JS.includes("if(W.rttCmpOpen&&W.rttCmpOpen())return true;") && PASSPOP_JS.includes('el.id==="cmpwrapper"'), "the gift guide pop-up waits while the box is open and never marks it inert");
console.log("cmpclear ok");
