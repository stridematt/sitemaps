import assert from "node:assert";
import { JSDOM } from "jsdom";
import { hubFeatured, FT_JS } from "../src/featured.js";
import { HUB_SEARCH_JS_BLOCK, HUB_SEARCH_JS } from "../src/hubsearch.js";

// the finder calls the hook from xnAround with the place and its current choices
assert.ok(JSON.stringify(HUB_SEARCH_JS).includes("window.__rttFt(box, pt, label, kind ? kind[0] : '', !!XN_SEL.free, XN_W)") || String(HUB_SEARCH_JS_BLOCK).includes("window.__rttFt"));
// added once, in the head
const page = "<html><head><title>x</title></head><body></body></html>";
const o = hubFeatured(page);
assert.ok(o.indexOf('id="rtt-ft-js"') < o.indexOf("</head>") && hubFeatured(o) === o);

// the row: draws nearby offers before the around box, follows the filters, never shows for Free or story times
const offer = (id, next, extra = {}) => ({ id, name: "Tour " + id, operator: "Op", place: "Brooklyn", km: 3, kinds: "lights", basis: "person", price: "$21 a person", from: 21, currency: "USD", image: "", cta: "Get tickets", next, dates: [next, "2026-12-12"], more: 0, book: "/__rtt/book/" + id, ...extra });
const dom = new JSDOM(`<!doctype html><body><div id="out"><div data-xn-around></div></div>${FT_JS}</body>`, { runScripts: "dangerously", url: "https://www.rallytakesthetrain.com/christmas-events-for-kids" });
const w = dom.window, calls = [];
w.fetch = async (u) => { calls.push(String(u)); return { ok: true, json: async () => ({ offers: [offer("fareharbor:a:1", "2026-12-05"), offer("fareharbor:b:2", "2026-12-06", { basis: "group", price: "$225 a carriage", from: 225 })] }) }; };
const box = w.document.querySelector("[data-xn-around]"), tick = () => new Promise((r) => setTimeout(r, 20));
w.__rttFt(box, { lat: 40.71, lng: -74.0 }, "Brooklyn", "lights", false, { k: "wk", from: "2026-12-05", to: "2026-12-06" });
await tick();
assert.ok(/lat=40\.710&lng=-74\.000&featured=1&limit=8&k=lights&from=2026-12-05&to=2026-12-06/.test(calls[0]), calls[0]);
const sec = w.document.querySelector("section[data-rtt-ft]");
assert.ok(sec && sec.nextElementSibling === box, "row sits before the around box");
assert.equal(sec.querySelectorAll(".rtt-ft__c").length, 2);
assert.ok(/2 Christmas experiences to book near Brooklyn/.test(sec.textContent) && /Featured · Book ahead/.test(sec.textContent) && /Christmas lights, open this weekend with tickets on sale now/.test(sec.textContent));
assert.ok(/<b>\$21<\/b>per person/.test(sec.innerHTML) && /<b>\$225<\/b>per group/.test(sec.innerHTML));
assert.ok(/aria-label="Open dates"><li>[^<]+<\/li><li>(?:Sat Dec 12|Tomorrow|Today)<\/li>/.test(sec.innerHTML), "date chips");   // Dec 11 2026: the chip says Tomorrow or Today as Dec 12 nears
assert.ok(/Only 2 dates/.test(sec.innerHTML), "few dates flagged");
assert.ok(sec.querySelector(".rtt-ft__ph svg path"), "no photo: an illustrated tile for the kind");
const a = sec.querySelector("a.rtt-ft__go");
assert.equal(a.getAttribute("href"), "/__rtt/book/fareharbor:a:1?from=%2Fchristmas-events-for-kids");
assert.equal(a.getAttribute("rel"), "sponsored noopener");
w.__rttFt(box, { lat: 40.71, lng: -74.0 }, "Brooklyn", "", true, null);          // Free on: row goes
await tick();
assert.equal(w.document.querySelectorAll("section[data-rtt-ft]").length, 0);
const n = calls.length;
w.__rttFt(box, { lat: 40.71, lng: -74.0 }, "Brooklyn", "story", false, null);    // story times: nothing bookable
await tick();
assert.equal(calls.length, n);
w.fetch = async () => ({ ok: true, json: async () => ({ offers: [] }) });          // nothing near: no empty box
w.__rttFt(box, { lat: 51.5, lng: -0.1 }, "London", "", false, null);
await tick();
assert.equal(w.document.querySelectorAll("section[data-rtt-ft]").length, 0);
// more than 3: the rest wait behind one button
w.fetch = async () => ({ ok: true, json: async () => ({ offers: [1, 2, 3, 4, 5].map((i) => offer("fareharbor:x:" + i, "2026-12-20")) }) });
w.__rttFt(box, { lat: 40.71, lng: -74.0 }, "Brooklyn", "", false, null);
await tick();
const s5 = w.document.querySelector("section[data-rtt-ft]");
assert.equal(s5.querySelectorAll(".rtt-ft__c[hidden]").length, 2);
s5.querySelector(".rtt-ft__more").click();
assert.equal(s5.querySelectorAll(".rtt-ft__c[hidden]").length, 0);
// GA4: the ticket click has its own event name (to mark as a key event) and carries the item, price and section
const ev = [];
w.gtag = (...a) => ev.push(a);
const link = w.document.querySelector("a.rtt-ft__go");
link.addEventListener("click", (x) => x.preventDefault());
link.click();
const c = ev.find((x) => x[1] === "featured_ticket_click");
assert.ok(c, "featured_ticket_click sent");
assert.equal(c[2].section, "hub_featured"); assert.equal(c[2].item_id, "fareharbor:x:1"); assert.equal(c[2].position, 1);
assert.equal(c[2].value, 21); assert.equal(c[2].currency, "USD"); assert.equal(c[2].search_place, "Brooklyn");
console.log("ok featured");
