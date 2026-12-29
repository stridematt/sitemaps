// Dec 29 2026: the train header on English pages (src/headnav.js trainNav) and train museums in the search (museumsFor)
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { hnInject, TRAIN_NAV, FOOT_TAG } from "../src/headnav.js";
import { museumsFor, pagesFor } from "../src/sitesearch.js";
const items = [["/christmas-live-around-the-world", "Watch Christmas Live Around the World"], ["/christmas-train-rides", "Christmas Train Rides"], ["/christmas-events-for-kids", "Christmas Events"], ["/christmas-eve-tracker", "Rally's Christmas Countdown"], ["/train-museums", "Train Museums"], ["/for-educators", "Free Lesson Plans"], ["/our-story", "Our Story"], ["/blog", "Blog"], ["/best-christmas-gifts-for-kids", "Christmas Gifts For Kids"]];
const desk = items.map(([h, t]) => `\n<div class="header-nav-item header-nav-item--collection">\n<a href="${h}" data-animation-role="header-element" >\n${t}\n</a>\n</div>`).join("");
const menu = items.map(([h, t], i) => `\n<div class="container header-menu-nav-item header-menu-nav-item--collection">\n<a href="${h}">\n${i % 2 ? `<div class="header-menu-nav-item-content">\n${t}\n</div>` : t}\n</a>\n</div>`).join("");
const page = (lang) => `<!doctype html><html lang="${lang}" class="rtt-ss-on"><head></head><body><header id="header"><div class="header-display-desktop"><div class="header-nav"><nav class="header-nav-list">${desk}\n</nav></div><div class="header-actions header-actions--right"></div></div></header>
<div class="header-menu"><nav><div data-folder="root"><div class="header-menu-nav-folder-content"><div class="header-menu-nav-wrapper">${menu}\n</div><div class="user-accounts-link header-menu-nav-item"><a href="#">Login</a></div></div></div></nav></div><footer><a href="/christmas-eve-tracker">x</a></footer></body></html>`;
const t = (els) => [...els].map((e) => e.textContent.replace(/[\s\u00a0]+/g, " ").trim());
const open = async (lang, path) => { const d = new JSDOM(hnInject(page(lang), path), { runScripts: "dangerously", url: "https://www.rallytakesthetrain.com" + path, pretendToBeVisual: true }); await new Promise((r) => setTimeout(r, 40)); return d.window; };
assert.equal(TRAIN_NAV, true);
{ const w = await open("en-US", "/our-story"), d = w.document, list = d.querySelector(".header-nav-list");
  assert.deepEqual(t(list.querySelectorAll(":scope > .header-nav-item:not(.rtt-hn-more) > a")), ["Train Experiences", "Train Museums", "Amtrak with Kids", "Our Story", "Christmas Trains"]);
  assert.equal(list.querySelector("a").getAttribute("href"), "/train-museums?show=rides#find");
  assert.deepEqual(t(list.querySelectorAll(".rtt-hn-pop a")), ["The Book", "Harry Potter", "Christmas Events", "Christmas Gifts For Kids", "Christmas Grief", "Christmas Eve Tracker", "Free Lesson Plans", "Blog", "Start my Christmas plan"]);
  assert.deepEqual(t(list.querySelectorAll('[aria-current="page"]')), ["Our Story"]);
  assert.ok(d.querySelector(".rtt-hn-live a[href*='christmas-live']"), "Christmas Live keeps its button");
  const m = d.querySelector(".header-menu-nav-wrapper");
  assert.deepEqual([...m.children].map((x) => x.classList.contains("rtt-hn-h") ? "#More" : t([x])[0]).filter((x) => !/Christmas Live/.test(x)), ["Train Experiences", "Train Museums", "Amtrak with Kids", "Our Story", "Christmas Trains", "#More", "The Book", "Harry Potter", "Christmas Events", "Christmas Gifts For Kids", "Christmas Grief", "Christmas Eve Tracker", "Free Lesson Plans", "Blog", "Start my Christmas plan"]);
  assert.ok(d.querySelector('.header-menu a[href*="christmas-live"]'), "and its card in the phone menu");
  assert.ok(!d.querySelector('#header a[href="/dogs-on-trains"],.header-menu a[href="/dogs-on-trains"]'), "Dogs on Trains is in the footer only");
  assert.ok(!/Almost Sold Out/.test(d.querySelector("#header").textContent)); w.close(); }
{ const w = await open("de", "/weihnachten-mit-kindern/berlin"); assert.equal(t(w.document.querySelectorAll(".header-nav-list > .header-nav-item > a"))[0], "Christmas Trains - Almost Sold Out", "other languages keep the Christmas header"); w.close(); }
{ const f = (x) => `<html lang="en-US"><head></head><body><header id="header"></header><p class="rtt-ft__tag" data-t="tag">${x}</p></body></html>`, o = hnInject(f("A free, family-run guide to Christmas events, Christmas train rides and real train adventures for kids."), "/train-museums");
  assert.ok(o.includes(`data-t="tag">${FOOT_TAG}</p>`) && !o.includes("Christmas events, Christmas train rides and real"), "the footer line is about trains"); }
const nm = (q, pt, k) => { const r = museumsFor(q.split(" "), pt, k); return [r.top, r.rows.map((x) => x.nm)]; };
const TX = { lat: 30.63, lng: -97.68 }, DEN = { lat: 39.74, lng: -104.98 };
assert.deepEqual(nm("georgetown loop", TX, ""), [true, ["Georgetown Loop Railroad"]], "not only Georgetown, Texas");
assert.equal(nm("illinois railway museum", null, "train")[1][0], "Illinois Railway Museum");
assert.equal(nm("denver", DEN, "")[0], false); assert.ok(nm("denver", DEN, "")[1].includes("Colorado Railroad Museum"));
assert.deepEqual(nm("santa", DEN, "santa"), [false, []], "a Santa search lists no museums");
assert.deepEqual(pagesFor(["amtrak"]).map((x) => x.u), ["/amtrak-routes-with-kids", "/train-trips-with-kids"]);
assert.equal(pagesFor(["book"])[0].u, "/the-book");
console.log("train header and museum search ok");
