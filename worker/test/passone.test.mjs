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
assert.ok(PASS_ONE_CSS.includes("html.rp1-on #rtt-sell,html.rp1-on #rtt-sell-bar{display:none!important}")); assert.ok(PASS_ONE_CSS.includes("#rp1[hidden]{display:none!important}"));
assert.ok(PASS_ONE_CSS.includes("html.rp1-on #sqs-paywall-page-root{position:absolute!important;left:-9999px!important"), "Squarespace's paywall is off screen from the first paint");

// Dec 16 2026, late ("make it faster to get to that page"): the page is in the HTML, where Squarespace's paywall is,
// so it is drawn as the document arrives; fonts and the wreath are asked for in <head>
{ const o = passOne(paywall);
  assert.ok(o.includes(PASS_ONE_HTML + '<script id="rtt-pass-one"'), "markup, then its wiring"); assert.ok(o.indexOf('<section id="rp1"') < o.indexOf('<div id="sqs-paywall-page-root"'), "before the paywall");
  assert.ok(o.indexOf('<section id="rp1"') > o.indexOf("</head>")); assert.ok(o.indexOf('rel="preload" as="image" href="' + PASS_LOGO) < o.indexOf("</head>")); assert.ok(o.indexOf("fonts.googleapis.com/css2?family=Fraunces") < o.indexOf("</head>")); }

// how it works: its buttons press the long page's own buttons, also when the long page arrives after the press
const JS = PASS_ONE_JS.replace(/^<script[^>]*>/, "").replace(/<\/script>$/, "");
function page(withOld) {
  const dom = new JSDOM('<html class="rp1-on"><head></head><body><header id="header"></header><div class="system-page">' + PASS_ONE_HTML + '<div id="sqs-paywall-page-root"></div></div></body></html>', { url: "https://www.rallytakesthetrain.com/ad-free", runScripts: "outside-only", pretendToBeVisual: true });
  const w = dom.window; w.__ev = []; w.gtag = (...a) => w.__ev.push(a); w.__buy = 0; w.__sign = 0;
  w.__old = () => { const o = w.document.createElement("div"); o.id = "rtt-sell"; o.innerHTML = '<button class="cta" type="button">old buy</button><button type="button" data-signin="1">old sign in</button>'; o.querySelector(".cta").addEventListener("click", () => w.__buy++); o.querySelector("[data-signin]").addEventListener("click", () => w.__sign++); w.document.body.appendChild(o); w.document.documentElement.classList.add("rtt-sell-on"); };
  if (withOld) w.__old(); return w;
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
{ const w = page(true), doc = w.document; w.eval(JS); await sleep(120);
  const el = doc.getElementById("rp1"); assert.ok(el && !el.hidden); assert.equal(doc.title, "Christmas Event Lifetime Pass | Rally Takes the Train");
  el.querySelector(".rp1-go").click(); await sleep(80); assert.equal(w.__buy, 1); assert.ok(w.__ev.some((e) => e[1] === "pass_cta_click"));
  el.querySelector(".rp1-go").click(); await sleep(80); assert.equal(w.__buy, 1, "a second press while the first is being handled does nothing");
  el.querySelector('[data-rp1="signin"]').click(); await sleep(80); assert.equal(w.__sign, 1); w.close(); }
{ // pressed before the long page exists: remembered, and it goes through when the long page arrives
  const w = page(false), doc = w.document; w.eval(JS); const go = doc.querySelector("#rp1 .rp1-go");
  go.click(); await sleep(150); assert.equal(w.__buy, 0); assert.equal(go.getAttribute("aria-busy"), "true"); assert.ok(!doc.getElementById("rp1").hidden);
  w.__old(); await sleep(150); assert.equal(w.__buy, 1); w.close(); }
{ // the long page gives up and shows Squarespace's paywall (it takes its class off <html>): this page steps aside
  const w = page(true), doc = w.document; w.eval(JS); await sleep(120);
  doc.documentElement.classList.remove("rtt-sell-on"); await sleep(150);
  assert.ok(doc.getElementById("rp1").hidden); assert.ok(!doc.documentElement.classList.contains("rp1-on")); w.close(); }
console.log("passone ok");

// The way back for people who came from Christmas Live (the player's "Remove ads for life" button).
{
  const m = await import('../src/pass-one.js'); const { LA_JS } = await import('../src/liveads.js'); const assert = (await import('node:assert/strict')).default;
  assert.ok(m.PASS_ONE_HTML.includes(`<a class="rp1-back" href="/christmas-live-around-the-world" hidden>`), 'the back button is in the page, hidden until we know they came from Christmas Live');
  assert.ok(m.PASS_ONE_HTML.includes('No thanks, take me back to Christmas Live'));
  assert.ok(m.PASS_ONE_JS.includes('from=live') && m.PASS_ONE_JS.includes('pass_back_click'));
  assert.ok(LA_JS.includes('/ad-free?from=live'), 'the player button says where they came from');
  console.log('passone back to Christmas Live ok');
}
