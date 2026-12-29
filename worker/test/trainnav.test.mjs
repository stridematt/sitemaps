// Dec 29 2026: the train header on English pages (src/headnav.js trainNav) and train museums in the search (museumsFor)
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { hnInject, TRAIN_NAV, FOOT_TAG, trainFoot } from "../src/headnav.js";
import { planInject, planAsset, PLAN_PATH } from "../src/plan.js";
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
  assert.deepEqual(t(list.querySelectorAll(".rtt-hn-pop a")), ["The Book", "Harry Potter", "Christmas Events", "Train Gifts For Kids", "Christmas Grief", "Christmas Eve Tracker", "Free Lesson Plans", "Blog"]);
  assert.deepEqual(t(list.querySelectorAll('[aria-current="page"]')), ["Our Story"]);
  assert.ok(!d.querySelector(".rtt-hn-live, #header a[href*='christmas-live'], [data-pass-nav]"), "no Christmas Live or Hogwarts Express button");
  const m = d.querySelector(".header-menu-nav-wrapper");
  assert.deepEqual([...m.children].map((x) => x.classList.contains("rtt-hn-h") ? "#More" : t([x])[0]).filter((x) => !/Christmas Live/.test(x)), ["Train Experiences", "Train Museums", "Amtrak with Kids", "Our Story", "Christmas Trains", "#More", "The Book", "Harry Potter", "Christmas Events", "Train Gifts For Kids", "Christmas Grief", "Christmas Eve Tracker", "Free Lesson Plans", "Blog"]);
  assert.ok(!d.querySelector('.header-menu a[href*="christmas-live"]'), "nor a card in the phone menu");
  assert.ok(!d.querySelector('#header a[href="/dogs-on-trains"],.header-menu a[href="/dogs-on-trains"]'), "Dogs on Trains is in the footer only");
  assert.ok(!/Almost Sold Out/.test(d.querySelector("#header").textContent)); w.close(); }
{ const w = await open("de", "/weihnachten-mit-kindern/berlin"); assert.equal(t(w.document.querySelectorAll(".header-nav-list > .header-nav-item > a"))[0], "Christmas Trains - Almost Sold Out", "other languages keep the Christmas header"); w.close(); }
{ const OLD = '<p class="rtt-ft__tag" data-t="tag">A free, family-run guide to Christmas events, Christmas train rides and real train adventures for kids.</p>';
  const o = hnInject(page("en-US").replace("</body>", OLD + "</body>"), "/train-museums");
  assert.ok(o.includes(`<p class="rtt-ft__tag" data-t="tag">${FOOT_TAG}</p>`) && !o.includes(OLD), "the footer line is about trains"); }
{ const col = (id, ls) => `<div class="rtt-ft__col">\n <h2 id="rtt-ft-${id}">x</h2>\n <ul class="rtt-ft__nav" aria-labelledby="rtt-ft-${id}">\n${ls.map(([k, h]) => `<li><a data-k="${k}" href="${h}">${k}</a></li>`).join("\n")}\n </ul>\n </div>\n`;
  const pg = (l) => `<html lang="${l}"><body><main><a href="/christmas-events-for-kids">keep</a></main><footer class="rtt-ft"><nav class="rtt-ft__top" aria-label="Footer">${col("christmas", [["events", "/christmas-events-for-kids"], ["trains", "/christmas-train-rides"], ["list", "/list-your-christmas-event"]])}${col("trains", [["museums", "/train-museums"], ["halloween", "/halloween-train-rides"]])}${col("kids", [["coloring", "/coloring-pages"]])}${col("book", [["corgi", "/corgi-childrens-book"]])}</nav></footer></body></html>`;
  const d = new JSDOM(trainFoot(pg("en-US"))).window.document;
  assert.equal(d.querySelectorAll(".rtt-ft__col").length, 3); assert.equal(d.querySelector("[aria-labelledby=rtt-ft-book] a").getAttribute("href"), "/the-book"); assert.ok(d.querySelector("main a") && !d.querySelector("footer a[href*='events-for-kids'],footer [data-k=list]"));
  assert.deepEqual([...d.querySelectorAll("[aria-labelledby=rtt-ft-trains] a")].map((a) => a.getAttribute("href")), ["/train-museums", "/halloween-train-rides", "/best-train-gifts-for-kids", "/christmas-train-rides"], "Christmas trains come last in the trains column");
  assert.equal(trainFoot(pg("de")), pg("de"), "other languages keep the Christmas column"); }
const nm = (q, pt, k) => { const r = museumsFor(q.split(" "), pt, k); return [r.top, r.rows.map((x) => x.nm)]; };
const TX = { lat: 30.63, lng: -97.68 }, DEN = { lat: 39.74, lng: -104.98 };
assert.deepEqual(nm("georgetown loop", TX, ""), [true, ["Georgetown Loop Railroad"]], "not only Georgetown, Texas");
assert.equal(nm("illinois railway museum", null, "train")[1][0], "Illinois Railway Museum");
assert.equal(nm("denver", DEN, "")[0], false); assert.ok(nm("denver", DEN, "")[1].includes("Colorado Railroad Museum"));
assert.deepEqual(nm("santa", DEN, "santa"), [false, []], "a Santa search lists no museums");
assert.deepEqual(pagesFor(["amtrak"]).map((x) => x.u), ["/amtrak-routes-with-kids", "/train-trips-with-kids"]);
assert.equal(pagesFor(["book"])[0].u, "/the-book");
// Dec 29 2026: My Christmas plan is off everywhere (src/plan.js PLAN_ON)
{ const b = '<li><button type="button" class="rtt-wk__plan" data-wk-plan="x-y" aria-pressed="false"><svg></svg><span>Add to my plan</span></button><a href="/e">See</a></li>';
  const o = planInject(`<html><body>${b}<script data-cfasync="false" id="rtt-plan2">1</script></body></html>`, "/new-york-events/x/this-weekend");
  assert.equal(o, '<html><body><li><a href="/e">See</a></li></body></html>'); assert.ok(planInject(o, "/gift-guides/x").includes("rtt-plan0"));
  assert.equal(await planAsset(PLAN_PATH, "GET").text(), "/* off */"); assert.equal(planInject(o, "/our-story"), o); }
console.log("train header and museum search ok");
