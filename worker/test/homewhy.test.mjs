import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { homeWhy } from "../src/homewhy.js";
import { homeEpic } from "../src/homehero.js";
const P = '<html><head></head><body><div class="rhx">hero</div><script id="rtt-rhx-js">1</script><footer>f</footer></body></html>', o = homeWhy(P, true), d = new JSDOM(o).window.document, w = d.querySelector(".why");
assert.ok(w.compareDocumentPosition(d.querySelector("footer")) & 4 && d.querySelector(".rhx").compareDocumentPosition(w) & 4);
assert.deepEqual([...w.querySelectorAll("a")].map((a) => [a.textContent, a.getAttribute("href")]), [["Read our story", "/our-story"], ["See the book", "/the-book"]]);
assert.equal(w.querySelectorAll("h2").length, 1); assert.ok(!/[!\u2013\u2014$]|magical|amazon/i.test(w.textContent), "the story, not a sales pitch");
assert.ok([...w.querySelectorAll("img")].every((i) => i.alt && i.getAttribute("loading") === "lazy"));
assert.equal(homeWhy(o, true), o); assert.equal(homeWhy(P, false), P); assert.equal(homeWhy("<p>x</p>"), "<p>x</p>");
const hero = homeEpic('<html><head></head><body><div class="rh-hero rtt-panel"></div></body></html>', true);
assert.match(hero, /\.rhx::after\{[^}]*#fbf5ea 95%\)/); assert.match(o, /\.why\{[^}]*background:#fbf5ea/); // the painting fades into this section's own color
console.log("home why ok");
