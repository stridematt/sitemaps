// /best-train-gifts-for-kids (src/train-gifts.js): what it prints from the tables and the Amazon cache, and what it never does.
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import * as T from "../src/train-gifts.js";
const now = Date.parse("2026-12-29T16:00:00Z");
const cats = [{ key: "wooden", name: "Wooden train sets", h2: "Wooden train sets", intro: "Start here." }, { key: "books", name: "Train books", h2: "Train books for kids", intro: "Read." }, { key: "empty", name: "Empty", h2: "Empty", intro: "None." }];
const live = (o) => JSON.stringify({ image: "https://m.media-amazon.com/images/I/x._SL500_.jpg", price: "$24.99", amount: 24.99, inStock: true, asOf: "2026-12-29T15:07:00Z", ...o });
const id = (i) => "B0" + String(i).padStart(8, "0");
const gifts = [];
for (let i = 0; i < 50; i++) gifts.push({ asin: id(i), cat: "wooden", name: "Set " + i, brand: "BRIO", age_min: 3, age_max: i === 7 ? 99 : 6, top_age: i === 5 ? 3 : null, blurb: "A set.", note: null, kelsey_note: i === 1 ? "Lovely." : null, payload: live({ amount: 10 + i, price: "$" + (10 + i) + ".00" }) });
gifts[2].payload = live({ inStock: false, price: null, amount: null });                          // out of stock
gifts[3].payload = null;                                                                       // nothing from Amazon yet
gifts[4].payload = live({ image: "https://evil.example/x.jpg" });
gifts[6].name = 'Set <b>"6"</b>';
gifts.push({ asin: "B0BLJG8VKL", cat: "books", name: "Rally Takes the Train", brand: "Kelsey Lizee Cecil", age_min: 1, age_max: 8, top_age: null, blurb: "Our book.", payload: live({ price: "$13.63", amount: 13.63, was: "$16.99", savePct: 20 }) });

const M = T.tgModel({ cats, gifts }, now), body = T.tgBody(M);
assert.equal(M.shown.length, 50); assert.equal(M.out, 1);
assert.ok(!body.includes(`g-${id(2)}`), "out of stock is left off");
assert.ok(!body.includes('id="empty"'), "a category with nothing in stock is left off");
assert.ok(body.includes(`g-${id(3)}`) && /See price on Amazon/.test(body), "no Amazon answer: the gift stays, without a price");
assert.ok(!body.includes("evil.example"), "photos only from Amazon's image servers");
assert.ok(!/13\.63|16\.99/.test(body), "our own book never shows a price");
assert.ok(!body.includes("<b>&quot;6") && body.includes("Set &lt;b&gt;"), "names are escaped");
assert.equal(M.board.find((b) => b.age === 3).g.asin, id(5), "the marked first pick leads its age");
assert.ok(/Kelsey says<\/b> Lovely/.test(body) && /Amazon price at 7:07 AM PT/.test(body) && /As an Amazon Associate we earn/.test(body));
assert.ok([...body.matchAll(/<a [^>]*href="\/go\/[^>]*>/g)].every((m) => /rel="sponsored nofollow noopener"/.test(m[0])), "every Amazon link is marked sponsored");
const words = new JSDOM(body.replace(/<(script|style)[\s\S]*?<\/\1>/g, "")).window.document.body.textContent;
assert.ok(!/[–—!]| - |magical/.test(words), "house voice");
const ld = JSON.parse(T.tgLd(M).replace(/^<script[^>]*>|<\/script>$/g, ""))["@graph"];
assert.equal(ld.find((x) => x["@type"] === "ItemList").itemListElement.length, 50);
assert.ok(!/\$\d|"price"|"offers"/.test(JSON.stringify(ld.filter((x) => x["@type"] !== "FAQPage"))), "no live prices in structured data");
for (const q of ld.find((x) => x["@type"] === "FAQPage").mainEntity) assert.ok(words.includes(q.name) && words.includes(q.acceptedAnswer.text), "FAQ schema matches the page: " + q.name);
assert.ok(T.tgTitle().length <= 60 && T.tgDesc(M).length <= 160, "title and description fit: " + T.tgDesc(M).length);

{ // filters and the list, in a browser
  const d = new JSDOM(`<!doctype html><body>${body}</body>`, { runScripts: "dangerously", url: "https://www.rallytakesthetrain.com/best-train-gifts-for-kids?under=15", pretendToBeVisual: true, beforeParse(w) { w.HTMLDialogElement.prototype.showModal = function () { this.open = true; }; w.HTMLDialogElement.prototype.close = function () { this.open = false; this.dispatchEvent(new w.Event("close")); }; w.scrollTo = () => {}; w.Element.prototype.scrollIntoView = () => {}; } }), w = d.window, q = (s) => w.document.querySelector(s);
  const on = () => [...w.document.querySelectorAll(".tg-grid>li:not(.is-off)")];
  assert.equal(on().length, 2, "?under=15: the 10 and 11 dollar sets");
  q("#tg-reset").click(); assert.equal(on().length, 50);
  q('[data-age="12"]').click(); assert.deepEqual(on().map((l) => l.querySelector("h3").textContent), ["Set 7"], "11+ keeps only gifts that reach that age");
  q("#tg-reset").click(); q(`[data-save="${id(1)}"]`).click();
  assert.deepEqual(JSON.parse(w.localStorage.getItem("rgs_list_v1")), [{ t: "BRIO Set 1", p: "/go/" + id(1), a: 3 }], "same list as the Christmas gift pages");
  assert.ok(q("#tg-cart").href.includes(`AssociateTag=rallytakesthe-20&ASIN.1=${id(1)}`)); assert.equal(q("#tg-n").textContent, "1"); assert.ok(!q("#tg-toast").hidden, "says it was added");
  q("[data-open]").click(); assert.ok(q("#tg-dlg").open && q("#tg-li img") && /\$11\.00/.test(q("#tg-li").textContent), "the list opens with photo and price");
  assert.ok(decodeURIComponent(q("#tg-sms").href).includes("/best-train-gifts-for-kids?list=" + id(1)), "share link");
  q("#tg-li input").click(); assert.equal(JSON.parse(w.localStorage.getItem("rgs_list_v1"))[0].b, 1, "bought"); assert.ok(q("#tg-cart").hidden, "bought gifts are not sent to the cart");
  q("#tg-li button").click(); assert.equal(w.localStorage.getItem("rgs_list_v1"), "[]");
  w.close(); }

{ // a shared list
  const d = new JSDOM(`<!doctype html><body>${body}</body>`, { runScripts: "dangerously", url: `https://www.rallytakesthetrain.com/best-train-gifts-for-kids?list=${id(1)}.${id(6)}.ZZZZZZZZZZ.<b>&for=Sam#my-list`, pretendToBeVisual: true, beforeParse(w) { w.HTMLDialogElement.prototype.showModal = function () { this.open = true; }; w.scrollTo = () => {}; w.Element.prototype.scrollIntoView = () => {}; } }), w = d.window, q = (s) => w.document.querySelector(s);
  assert.ok(q("#tg-dlg").open); assert.equal(q("#tg-dh").textContent, "Gift ideas for Sam"); assert.equal(q("#tg-li").children.length, 2);
  assert.equal(w.localStorage.getItem("rgs_list_v1"), null, "opening someone's list does not change yours");
  q("#tg-take").click(); assert.equal(JSON.parse(w.localStorage.getItem("rgs_list_v1")).length, 2); w.close(); }

{ // serving
  globalThis.caches = { default: { match: async () => undefined, put: async () => {} } };
  globalThis.fetch = async () => new Response('<html><head><title>Our Story</title><script type="application/ld+json">{"@type":"Person"}</script><script src="https://widgets.leadconnectorhq.com/loader.js" data-widget-id="x"></script></head><body><main id="page"></main></body></html>', { headers: { "content-type": "text/html" } });
  const env = (g) => ({ EVENTS_DB: { prepare: (s) => s, batch: async () => [{ results: cats }, { results: g }] } });
  const deps = { mdShell: (h, o) => h.replace("</head>", o.ld + "</head>").replace(/<main[\s\S]*<\/main>/, `<main id="page">${o.body}</main>`), siteDiet: (h) => h };
  const get = (p, g = gifts) => T.tgServe(new Request("https://www.rallytakesthetrain.com" + p), env(g), { waitUntil() {} }, deps);
  const r = await get(T.TG_PATH), h = await r.text();
  assert.equal(r.status, 200); assert.ok(!h.includes('"Person"}</script>'), "Our Story's own data is dropped"); assert.ok(!/leadconnector/.test(h), "no chat widget");
  assert.equal(/noindex/.test(r.headers.get("x-robots-tag") || ""), !T.TG_INDEXABLE); assert.equal((h.match(/name="robots"/g) || []).length, 1);
  assert.match((await get(T.TG_PATH + "?age=3")).headers.get("x-robots-tag"), /noindex/, "filtered copies stay out of Google");
  assert.equal((await get(T.TG_PATH + "/")).status, 301);
  assert.match(await (await get(T.TG_PATH + ".md")).text(), /^# The Best Train Gifts for Kids/);
  assert.equal(await get(T.TG_PATH, gifts.slice(0, 5)), null, "tables missing or broken: fall through, never a near empty page"); }
{ // who it is for, why, the catch; photos described; no doubled brand names
  const g = { ...gifts[0], brand: "Lionel", name: "Lionel Thomas Battery Train Set", who: "A Thomas fan.", why: "It is bigger.", catch: "It needs batteries.", note: "Old note." };
  const h = T.cardHtml({ ...T.tgModel({ cats, gifts: [g] }, now).shown[0] });
  assert.ok(!/Lionel Lionel/.test(h) && /alt="Lionel Thomas Battery Train Set"/.test(h));
  assert.ok(/Who it is for<\/dt><dd>A Thomas fan/.test(h) && /The catch<\/dt><dd>It needs batteries/.test(h) && !h.includes("Old note."));
  assert.ok(!/<img[^>]*\balt=""/.test(body), "every photo has alt text");
  assert.equal(T.fullName({ brand: "BRIO", name: "Metro Railway Set" }), "BRIO Metro Railway Set"); }
{ // deployed before the SQL is loaded: the page still works, and other database errors are not hidden
  const db = (msg) => ({ prepare: (s) => s, batch: async (q) => { if (/train_gift_picks/.test(q[1])) throw new Error(msg); return [{ results: cats }, { results: gifts }]; } });
  assert.equal((await T.tgLoad(db("D1_ERROR: no such table: train_gift_picks"))).gifts.length, gifts.length);
  await assert.rejects(T.tgLoad(db("D1_ERROR: overloaded"))); }
console.log("train gifts ok");
