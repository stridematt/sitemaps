// Dec 29 2026: the train header (src/trainbar.js): three links, the search, Rally home on inner pages, no logo at home
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { trainBar } from "../src/trainbar.js";
import { hnInject } from "../src/headnav.js";
const page = (lang, hero) => `<!doctype html><html lang="${lang}" class="a"><head>${hero ? '<style id="rtt-rhx-css"></style>' : ""}</head><body><header data-test="header" id="header"><div class="header-inner"><div class="header-display-desktop" data-x><nav class="header-nav-list"></nav></div><div class="header-display-mobile"></div></div></header><footer></footer></body></html>`;
const D = (h, u = "/") => new JSDOM(h, { runScripts: "dangerously", url: "https://www.rallytakesthetrain.com" + u }).window.document;
{ const d = D(trainBar(page("en-US", 1), "/")); assert.ok(d.documentElement.classList.contains("rtt-tb-home") && !d.querySelector(".tb__h"));
  assert.deepEqual([...d.querySelectorAll(".tb__l a")].map((a) => [a.getAttribute("aria-label"), a.getAttribute("href")]), [["Train Museums", "/train-museums"], ["Train Experiences", "/train-museums?show=rides#find"], ["The Book", "/the-book"]]);
  assert.ok(d.querySelector(".tb__s[data-rtt-ss-open]")); }
const on = (u) => [...D(trainBar(page("en-US"), u.split("?")[0]), u).querySelectorAll(".tb__l .is-on")].map((a) => a.getAttribute("aria-label")).join();
assert.equal(on("/train-museums"), "Train Museums"); assert.equal(on("/train-museums?show=rides"), "Train Experiences"); assert.equal(on("/museums/x"), "Train Museums"); assert.equal(on("/the-book"), "The Book"); assert.equal(on("/our-story"), "");
assert.equal(D(trainBar(page("en-US"), "/our-story"), "/our-story").querySelector(".tb__h").getAttribute("href"), "/");
assert.equal(trainBar(page("de"), "/x"), page("de"), "other languages keep their header");
{ const h = hnInject(page("en-US"), "/our-story"); assert.ok(h.includes('class="tb"') && !hnInject(page("en-US"), "/cart").includes('class="tb"')); assert.equal(trainBar(h, "/our-story"), h, "once"); }
console.log("train header bar ok");
