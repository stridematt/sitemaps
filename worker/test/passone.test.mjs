// The pass page on one screen (src/pass-one.js, Dec 16 2026). Run: node test/passone.test.mjs
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { passOne, PASS_FAQ, PASS_ONE_HTML, PASS_ONE_CSS, PASS_ONE_JS, PASS_BENEFITS, PASS_NAME, PASS_LOGO } from "../src/pass-one.js";
import { passPrice, PROMO } from "../src/pass-price.js";

const paywall = '<html><head><title>x</title></head><body><div class="system-page"><div id="sqs-paywall-page-root"></div></div><script>var bar="rtt-sell-bar",old="for $1"</script></body></html>';
// where: only the paywall page (someone without a pass on /ad-free), once
{ const o = passOne(paywall); assert.equal(o.split('id="rtt-pass-one"').length, 2); assert.ok(o.indexOf('id="rtt-pass-one-css"') < o.indexOf("</head>")); assert.equal(passOne(o), o, "once");
  assert.ok(o.indexOf('classList.add("rp1-on")') < o.indexOf("</head>"), "the long page is hidden before anything is drawn");
  assert.ok(passPrice(paywall).includes('id="rtt-pass-one"'), "part of what pass-price serves"); }
assert.equal(passOne("<html><head></head><body>member page rtt-sell-bar</body></html>"), "<html><head></head><body>member page rtt-sell-bar</body></html>", "not the member page, not any other page");

// what it says (Matt: one screen, all the benefits, less story, "Christmas Event Lifetime Pass", the wreath logo, unlimited search)
const d = new JSDOM(PASS_ONE_HTML).window.document;
assert.equal(PASS_NAME, "Christmas Event Lifetime Pass"); assert.equal(d.querySelector("h1").textContent, PASS_NAME);
assert.match(PASS_LOGO, /Rally_Takes_The_Train_Christmas\.png$/); assert.equal(d.querySelector("img").getAttribute("src"), PASS_LOGO); assert.ok(d.querySelector("img").getAttribute("alt"));
assert.equal(PASS_BENEFITS.length, 10); assert.ok(PASS_BENEFITS.some((b) => b[0] === "Christmas train alerts" && /2027 tickets/.test(b[1]))); assert.deepEqual([...d.querySelectorAll(".rp1-b li b")].map((b) => b.textContent), PASS_BENEFITS.map((b) => b[0]));
assert.ok(PASS_BENEFITS.some((b) => b[0] === "Unlimited search")); assert.ok(PASS_BENEFITS.some((b) => /^No ads/.test(b[0]))); assert.ok(PASS_BENEFITS.some((b) => b[0] === "A free signed copy of the book" && /You pay only shipping/.test(b[1])));
assert.ok(!/ad-free|ad free/i.test(d.body.textContent), "not called ad-free any more");
assert.ok(!/[–—!]|magical/i.test(d.body.textContent)); assert.ok(d.body.textContent.split(/\s+/).length < 240, "one screen of words");
// "make it even better": three tiles lead, three steps under the button, three questions closed until tapped
assert.equal(d.querySelectorAll(".rp1-b li.rp1-big").length, 3); assert.deepEqual([...d.querySelectorAll(".rp1-big b")].map((b) => b.textContent), ["No ads, on every page", "Unlimited search", "A free signed copy of the book"]);
assert.equal(d.querySelectorAll(".rp1-st li").length, 3); assert.equal(d.querySelectorAll(".rp1-q details").length, 3); assert.equal(d.querySelectorAll(".rp1-q details[open]").length, 0);
assert.equal(d.querySelector(".rp1-s").textContent, "No ads. Unlimited search. A free signed copy of Rally Takes the Train.");
assert.ok(PASS_FAQ.some(([q, a]) => q === "How do I get my free book?" && /welcome email has a code/.test(a) && /you pay only the shipping/.test(a) && !/shipping is free|shipped free/i.test(a)));
assert.equal(d.querySelectorAll(".rp1-f").length, 1, "the story is one line"); assert.equal(d.querySelector(".rp1-f a").getAttribute("href"), "/our-story");
// the price follows the promo
// Dec 16 2026, night: $29.99, no sale, a free signed copy (Matt: "make the price $29.99 and include a free copy of Rally takes the train. remove the 50% off")
assert.equal(PROMO.code, ""); assert.equal(PROMO.now, "$29.99"); assert.equal(d.querySelector(".rp1-p > b").textContent, "$29.99"); assert.equal(d.querySelector(".rp1-p s"), null);
assert.equal(d.querySelector(".rp1-code"), null); assert.equal(d.querySelector(".rp1-off"), null); assert.ok(!/50%|DEC16|\$9\.99|\$19\.99/.test(PASS_ONE_HTML + PASS_ONE_JS));
assert.match(d.querySelector(".rp1-go").textContent, new RegExp("^Get my lifetime pass · \\" + PROMO.now));
assert.ok(PASS_ONE_CSS.includes("html.rp1-on #rtt-sell,html.rp1-on #rtt-sell-bar{display:none!important}")); assert.ok(PASS_ONE_CSS.includes("html:not(.rtt-sell-on) #rp1{display:none!important}"), "steps aside with the old page");

// how it works: built in front of the long page; its buttons press the long page's own buttons
function page() {
  const dom = new JSDOM('<html class="rp1-on rtt-sell-on"><head></head><body><header id="header"></header><div id="rtt-sell"><button class="cta" type="button">old buy</button><button type="button" data-signin="1">old sign in</button></div></body></html>', { url: "https://www.rallytakesthetrain.com/ad-free", runScripts: "outside-only", pretendToBeVisual: true });
  const w = dom.window; w.__ev = []; w.gtag = (...a) => w.__ev.push(a); return w;
}
{ const w = page(), doc = w.document; let buy = 0, sign = 0; doc.querySelector("#rtt-sell .cta").addEventListener("click", () => buy++); doc.querySelector("[data-signin]").addEventListener("click", () => sign++);
  w.eval(PASS_ONE_JS.replace(/^<script[^>]*>/, "").replace(/<\/script>$/, ""));
  const el = doc.getElementById("rp1"); assert.ok(el, "built"); assert.equal(el.nextElementSibling.id, "rtt-sell", "in front of the long page"); assert.equal(doc.title, "Christmas Event Lifetime Pass | Rally Takes the Train");
  assert.ok(w.__ev.some((e) => e[1] === "pass_page_view" && e[2].page_variant === "one_screen"));
  el.querySelector(".rp1-go").click(); assert.equal(buy, 1); assert.ok(w.__ev.some((e) => e[1] === "pass_cta_click"));
  el.querySelector('[data-rp1="signin"]').click(); assert.equal(sign, 1); assert.equal(buy, 1); w.close(); }
{ // the long page never arrives: the class comes off so nothing stays hidden
  const dom = new JSDOM('<html class="rp1-on"><head></head><body></body></html>', { url: "https://www.rallytakesthetrain.com/ad-free", runScripts: "outside-only" }); const w = dom.window;
  const real = w.setTimeout; w.setTimeout = (f) => real(f, 0);   // run the 10 seconds of waiting at once
  w.eval(PASS_ONE_JS.replace(/^<script[^>]*>/, "").replace(/<\/script>$/, "")); await new Promise((r) => setTimeout(r, 400));
  assert.ok(!w.document.documentElement.classList.contains("rp1-on")); w.close(); }
console.log("passone ok");
