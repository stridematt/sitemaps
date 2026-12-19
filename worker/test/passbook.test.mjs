// The signed book section on the pass page (src/pass-book.js). Run: node test/passbook.test.mjs
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { PASS_BOOK, PASS_BOOK_HTML, PASS_BOOK_CSS, PASS_BOOK_JS, PASS_BOOK_VALUE } from "../src/pass-book.js";
import { passOne, PASS_ONE_HTML, PASS_FAQ, PASS_BENEFITS } from "../src/pass-one.js";
import { PROMO } from "../src/pass-promo.js";

const price = PROMO.code ? PROMO.now : PROMO.was;
const d = new JSDOM(PASS_BOOK_HTML).window.document;

// what Matt asked for: the section's name, the author's name, the value, the home page's book
const h = d.querySelector("#rp1b h2").textContent;
assert.match(h, /^Get a signed copy of Rally Takes the Train/); assert.match(h, /Signed by author Kelsey Lizee Cecil$/);
assert.equal(PASS_BOOK_VALUE, "$16.99"); assert.ok(d.querySelector(".rtt-s1__eyebrow").textContent.includes("$16.99 value"));
assert.equal(d.querySelector("section").id, "rtt-look-inside", "the home page's engine looks for this id");
const pages = d.querySelector("template#rtt-pages").content;
for (const n of ["cover", "title", "1", "2", "3", "4", "5", "6", "7", "cta"]) assert.ok(pages.querySelector(`[data-page="${n}"]`), "page " + n);
assert.equal(d.querySelectorAll("[data-rtt-go]").length, 7, "seven thumbnails"); assert.ok(d.querySelector("[data-rtt-prev]") && d.querySelector("[data-rtt-next]") && d.querySelector("[data-rtt-label]") && d.querySelector("[data-book]"));

// the last page of the book sells the pass: one button, with the price, no shop or Amazon link
const cta = pages.querySelector('[data-page="cta"]');
assert.equal(cta.querySelectorAll("a").length, 1); assert.equal(cta.querySelector("a").getAttribute("data-rp1b"), "book_end");
assert.equal(cta.querySelector("a").textContent, "Get the lifetime pass \u00b7 " + price);
assert.ok(cta.textContent.includes("signed by the author, Kelsey Lizee Cecil") && cta.textContent.includes("A $16.99 value") && cta.textContent.includes("you pay only shipping"));
assert.ok(!/amazon|\/shop\//i.test(PASS_BOOK_HTML), "nothing here leads away from the pass");

// the offer card: the value struck through, free with the pass, and the same promise the pass page makes
const offer = d.querySelector(".rp1b-offer");
assert.equal(offer.querySelector("s").textContent.replace("Regular price ", ""), "$16.99"); assert.equal(offer.querySelector(".rp1b-val b").textContent, "Free");
assert.equal(offer.querySelector("button.rp1b-go").getAttribute("data-rp1b"), "book_offer"); assert.ok(offer.querySelector("button.rp1b-go").textContent.includes(price));
assert.ok(offer.textContent.includes("You pay only shipping, within the United States"));
assert.ok(PASS_FAQ.some(([, a]) => /free and you pay only the shipping/.test(a) && /within the United States/.test(a)) && PASS_BENEFITS.some(([a]) => /signed copy/.test(a)), "the pass page still promises the same thing");

// house rules for words on a page
const words = PASS_BOOK_HTML.replace(/<template[\s\S]*?<\/template>/, (t) => t.replace(/alt="[^"]*"/g, "")).replace(/<[^>]+>/g, " ");
assert.ok(!/[\u2013\u2014]|!|magical/i.test(words), "no dashes, exclamation marks or 'magical'");

// where it goes: right after the one screen page and its wiring, once, only on the paywall page
const paywall = '<html><head></head><body><div id="rtt-sell-bar"></div><div id="sqs-paywall-page-root"></div></body></html>';
const o = passOne(paywall);
assert.ok(o.indexOf('<section id="rp1"') < o.indexOf('id="rtt-pass-one"') && o.indexOf('id="rtt-pass-one"') < o.indexOf('<div id="rp1b"') && o.indexOf('<div id="rp1b"') < o.indexOf('<div id="sqs-paywall-page-root"'));
assert.equal(o.split('<div id="rp1b"').length, 2); assert.equal(passOne(o), o, "once");
assert.ok(o.includes(PASS_ONE_HTML + '<script id="rtt-pass-one"'), "the one screen page is unchanged");
assert.ok(!passOne("<html><head></head><body>member page rtt-sell-bar</body></html>").includes("rp1b"), "not the member page");

// it steps aside with the one screen page, and the Christmas Live card stays off this page
assert.ok(PASS_BOOK_CSS.includes("html:not(.rp1-on) #rp1b,#rp1[hidden]~#rp1b{display:none!important}"));
assert.ok(PASS_BOOK_CSS.includes("html.rp1-on .rtl{display:none!important}"));
assert.ok(!PASS_BOOK_JS.slice(8, -9).includes("</script"), "one script");

// the buttons press the pass page's own button
{ const dom = new JSDOM('<html class="rp1-on"><body><section id="rp1"><button class="rp1-go" data-rp1="buy"></button></section>' + PASS_BOOK_HTML + "</body></html>", { runScripts: "outside-only", pretendToBeVisual: true });
  const w = dom.window; w.matchMedia = () => ({ matches: false, addEventListener() {}, addListener() {} }); const sent = []; w.gtag = (...a) => sent.push(a); w.Element.prototype.scrollIntoView = () => {};
  let n = 0; w.document.querySelector(".rp1-go").addEventListener("click", () => n++);
  w.eval(PASS_BOOK_JS.slice(PASS_BOOK_JS.indexOf(">") + 1, -9));
  assert.ok(w.document.querySelector("#rp1b .rtt-book .rtt-leaf"), "the book is built");
  w.document.querySelector(".rp1b-go").click(); assert.equal(n, 1, "offer button");
  const end = w.document.querySelector('#rp1b .rtt-book [data-rp1b="book_end"]'); assert.ok(end, "the last page is in the book");
  end.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true })); assert.equal(n, 2, "last page button");
  assert.deepEqual(sent.filter((a) => a[1] === "pass_book_cta_click").map((a) => a[2].cta), ["book_offer", "book_end"]);
  w.close(); }
assert.ok(PASS_BOOK.length > 40000 && PASS_BOOK.length < 70000, "size " + PASS_BOOK.length);
console.log("ok signed book section on the pass page");
