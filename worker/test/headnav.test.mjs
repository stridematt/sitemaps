// Header layout, More menu, phone menu grouping, and Login and cart in the footer (src/headnav.js)
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { hnInject, hnSteady, HN_HTML as HN_OFF, HS_HTML, SALE_LAST } from "../src/headnav.js";
// these tests cover the header with My Christmas plan on (src/plan.js PLAN_ON; off since Dec 29 2026)
const HN_HTML = HN_OFF.replace("PLAN=false", "PLAN=true");
const require = createRequire(import.meta.url);

// injection rules
const page = '<html><body><header id="header"><div class="header-display-desktop"></div></header></body></html>';
assert.ok(hnInject(page, "/christmas-events/austin-tx").includes('id="rtt-hn"'));
assert.ok(hnInject(page, "/weihnachten-mit-kindern/frankfurt").includes('id="rtt-hn"'), "every language gets the tidy header");
assert.equal(hnInject(page, "/cart"), page, "not on the cart");
assert.equal(hnInject(page, "/config/pages"), page, "not in the editor");
assert.equal(hnInject(hnInject(page, "/"), "/").split('id="rtt-hn"').length, 2, "once");
assert.equal(hnInject("<html><body>no header</body></html>", "/"), "<html><body>no header</body></html>");
const ft = '<html><body><header id="header"><div class="header-display-desktop"></div></header><footer><li><a data-k="tracker" href="/christmas-eve-tracker">Christmas Eve Tracker</a></li></footer></body></html>';
assert.match(hnInject(ft, "/"), /<a data-k="tracker" href="\/christmas-eve-tracker">Rally\u2019s Christmas Countdown<\/a>/, "the footer link uses the new name");
assert.ok(!hnInject(ft, "/").includes(">Christmas Eve Tracker<"));
assert.ok(/<\/script><\/body><\/html>$/.test(hnInject(ft, "/")), "the header code still lands right before </body>");
assert.ok(!/[\u{1F300}-\u{1FAFF}☀-➿]/u.test(HN_HTML), "no emoji");
// Dec 9 2026: the Christmas Live pill is 46px with 16px letters, and the search box gives way so the bell beside it keeps its words
assert.match(HN_HTML, /\.rtt-hn-live \.header-nav-item>a\[href\^="\/christmas-live-around-the-world"\]\{box-sizing:border-box!important;height:46px!important/);
assert.match(HN_HTML, /\.rtt-hn-live \.header-nav-item>a\[href\^="\/christmas-live-around-the-world"\]::after\{font:800 16px\/1 Nunito/);
assert.match(HN_HTML, /grid-template-columns:minmax\(0,1fr\) minmax\(320px,clamp\(400px,94vw - 850px,640px\)\) minmax\(0,1fr\)/);
// Dec 10 2026 (Matt): "Ends today" on both Remove Ads links on the sale's last day only, drawn from html.rtt-sale-last
{
  const [a, b] = SALE_LAST.map(Date.parse);
  assert.equal(b - a, 864e5, "one day");
  assert.equal(new Date(b).toISOString(), "2026-12-11T08:00:00.000Z", "ends with the /ad-free sale, midnight Pacific");
  assert.ok(HN_HTML.includes('R.classList.add("rtt-sale-last")') && HN_HTML.includes(JSON.stringify(SALE_LAST)));
  // (Dec 16 2026: the Remove Ads link became the tracker link, so nothing carries rtt-hn-af any more; the rule is inert)
  assert.ok(!/rtt-sale-last \.rtt-hn-af a:/.test(HN_HTML), "never styles the phone menu link's own a:after (its arrow)");
  assert.match(HN_HTML, /html\.rtt-sale-last \.rtl-ms>span:first-child:after\{content:"\\00a0\\00b7\\00a0 Ends today"/);
  assert.ok(!/\\00a0E/.test(HN_HTML), "a CSS escape followed by a hex letter (E) reads as one character: end it with a space");
}

// a Squarespace-shaped page
const nav = (cls) => `
<div class="header-nav-item header-nav-item--external"><a href="/christmas-live-around-the-world?city=toronto-on">Watch Christmas Live Around the World</a></div>
<div class="header-nav-item header-nav-item--collection"><a href="/christmas-train-rides">Christmas Train Rides</a></div>
<div class="header-nav-item header-nav-item--collection"><a href="/christmas-events-for-kids">Christmas Events</a></div>
<div class="header-nav-item header-nav-item--collection"><a href="/christmas-eve-tracker">Christmas Eve Tracker</a></div>
<div class="header-nav-item header-nav-item--external"><a href="/train-museums">Train Museums</a></div>
<div class="header-nav-item header-nav-item--external"><a href="/for-educators">Free Lesson Plans</a></div>
<div class="header-nav-item header-nav-item--collection"><a href="/our-story">Our Story</a></div>
<div class="header-nav-item header-nav-item--collection"><a href="/blog">Blog</a></div>
<div class="header-nav-item header-nav-item--external"><a href="/best-christmas-gifts-for-kids">Christmas Gifts For Kids</a></div>`;
const menu = ["/christmas-train-rides|Christmas Train Rides", "/christmas-events-for-kids|Christmas Events", "/christmas-eve-tracker|Christmas Eve Tracker", "/train-museums|Train Museums", "/for-educators|Free Lesson Plans", "/our-story|Our Story", "/blog|Blog", "/best-christmas-gifts-for-kids|Christmas Gifts For Kids"]
  .map((x) => { const [h, t] = x.split("|"); return `<div class="container header-menu-nav-item"><a href="${h}">${t}</a></div>`; }).join("");
const actions = `<div class="user-accounts-link header-nav-item header-nav-item--collection"><a href="#" class="user-accounts-text-link">Login</a></div>
<div class="showOnDesktop"><div class="header-actions-action header-actions-action--cart"><a href="/cart" class="cart-style-icon"><span class="sqs-cart-quantity">2</span></a></div></div>`;
const html = `<!doctype html><html lang="en"><head></head><body>
<header id="header"><div class="header-display-desktop"><div class="header-title-nav-wrapper"><div class="header-title"><a href="/">Rally</a></div>
<div class="header-nav"><div class="header-nav-wrapper"><nav class="header-nav-list">${nav()}</nav></div></div></div>
<div class="header-actions header-actions--right">${actions}</div></div>
<div class="header-display-mobile"><div class="header-title-nav-wrapper"></div><div class="header-actions">${actions}</div><div class="header-burger"><button class="header-burger-btn"></button></div></div></header>
<div class="header-menu"><nav class="header-menu-nav-list"><div class="header-menu-nav-folder" data-folder="root"><div class="header-menu-nav-folder-content">
<div class="header-menu-nav-wrapper">${menu}</div><div class="container header-menu-nav-item user-accounts-link"><a href="#">Login</a></div></div></div></nav></div>
<main style="height:5000px">x</main>
<footer class="sections" id="footer-sections"><div class="rtt-ft__bottom"><p class="rtt-ft__legal"><a href="/returns">Returns</a><a href="/privacy">Privacy</a></p></div></footer>
<script>document.documentElement.classList.add("rtt-ss-on")</script>
${HN_HTML}</body></html>`;
const { JSDOM } = require("jsdom");
const dom = new JSDOM(html, { runScripts: "dangerously", url: "https://www.rallytakesthetrain.com/ontario-events/toronto/best-christmas-activities", pretendToBeVisual: true });
const { window } = dom, d = window.document;
const calls = []; window.gtag = (a, b) => calls.push(b);
await new Promise((r) => setTimeout(r, 50));
const txt = (els) => [...els].map((e) => e.textContent.trim().replace(/\s*(?:(?:\d+d )?\d\d:\d\d(?::\d\d)?|It's Christmas Eve!)$/, ""));   // without the tracker link's timer

assert.ok(d.documentElement.classList.contains("rtt-hn"));
// desktop: four main sections in order, then More; Live beside the search
const list = d.querySelector(".header-display-desktop .header-nav-list");
// Dec 9 2026 (Matt): "Remove Ads" closes the centre row, before More, and links to the ad-free pass page
assert.deepEqual(txt(list.querySelectorAll(":scope > .header-nav-item:not(.rtt-hn-more) > a")), ["Christmas Trains - Almost Sold Out", "Christmas Events", "Harry Potter\u00a0Christmas", "Christmas Grief", "Christmas Gifts For Kids", "Christmas Countdown - Watch Live"]);
// Dec 17 2026 (Matt): the slot that was "Decorating?" is "Christmas Grief" to the grief hub
assert.equal(list.querySelector('a[href="/christmas-grief"]').textContent, "Christmas Grief");
assert.equal(list.querySelectorAll('a[href="/christmas-eve-tracker"]').length, 1, "the tracker is on the row once, as the last link (Dec 16 2026)");
// Dec 10 2026 (Matt): Christmas Experiences right after Christmas Events, a copy of its item; short label and a copy in More for narrow widths
{ const xr = list.querySelector(":scope > .rtt-hn-xp-row > a");
  assert.equal(xr.getAttribute("href"), "/blog/how-to-watch-harry-potter");
  assert.ok(xr.querySelector(".rtt-hn-cx"), "'Christmas ' can drop at narrower widths");
  assert.equal(xr.querySelector(".rtt-hn-cx").textContent, "\u00a0Christmas", "a space Squarespace's flex link cannot collapse (Dec 10 2026: it read ChristmasExperiences)");
  assert.match(HN_HTML, /@media \(min-width:800px\) and \(max-width:919px\)\{html\.rtt-hn #header \.rtt-hn-xp-row\{display:none!important\}/); }
// Dec 16 2026 (Matt): that slot is the tracker, "Christmas Countdown - Watch Live"; the pill before Christmas Live is the pass
const afA = list.querySelector(":scope > .rtt-hn-tw > a");
assert.ok(afA && afA.getAttribute("href") === "/christmas-eve-tracker" && afA.getAttribute("data-google-vignette") === "false");
assert.ok(list.querySelector(":scope > .rtt-hn-tw").nextElementSibling.classList.contains("rtt-hn-more"), "just before More");
assert.ok(!HN_HTML.includes("html.rtt-adfree [data-pass-nav]"), "the pill is an article link now: pass holders see it too");
assert.equal(d.querySelector('#header a[href="/christmas-train-rides"]').textContent.trim(), "Christmas Trains - Almost Sold Out");
afA.addEventListener("click", (e) => e.preventDefault()); afA.click();
assert.ok(calls.includes("nav_countdown_click"));
assert.ok(d.querySelector(".rtt-hn-live a[href*='christmas-live']"), "Christmas Live sits in row 1");
const more = d.querySelector(".rtt-hn-more > button"), pop = d.querySelector(".rtt-hn-pop");
assert.deepEqual(txt(pop.querySelectorAll("a")), ["Harry Potter Christmas", "Train Museums", "Free Lesson Plans", "Our Story", "Blog", "Start my Christmas plan"]);
assert.ok(pop.querySelector('[data-plan-nav="more"]').classList.contains("rtt-plan-more") && !pop.querySelector(".rtt-plan-nav"), "the plan sits in More as a plain link, not a pill");
assert.ok(pop.querySelector(".rtt-hn-xp-more"), "the More copy only shows from 800 to 919px");
assert.equal(more.getAttribute("aria-expanded"), "false"); assert.ok(pop.hidden);
assert.equal(more.getAttribute("aria-controls"), pop.id);
more.click(); assert.equal(more.getAttribute("aria-expanded"), "true"); assert.ok(!pop.hidden);
assert.ok(d.documentElement.classList.contains("rtt-hn-popopen"), "the plan bar steps aside while it is open");
pop.querySelector("a").focus();
pop.dispatchEvent(new window.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
assert.ok(pop.hidden); assert.equal(d.activeElement, more, "Escape closes and returns focus");
more.dispatchEvent(new window.KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }));
assert.equal(d.activeElement, pop.querySelector("a"), "arrow down opens onto the first link");
d.body.click(); assert.ok(pop.hidden, "a click elsewhere closes it");

// phone menu: main sections first, then More
const wrap = d.querySelector(".header-menu-nav-wrapper");
assert.deepEqual([...wrap.children].map((x) => x.classList.contains("rtt-hn-h") ? "#" + x.textContent : x.hasAttribute("data-cd-nav") ? "COUNTDOWN" : x.textContent.trim()),
  ["Christmas Trains - Almost Sold Out", "Christmas Events", "Harry Potter Christmas", "Christmas Grief", "Christmas Gifts For Kids", "COUNTDOWN", "Start my Christmas plan", "Hogwarts Express History", "#More", "Train Museums", "Free Lesson Plans", "Our Story", "Blog"]);
assert.equal(wrap.querySelector('a[href="/blog/how-to-watch-harry-potter"]').textContent.trim(), "Harry Potter Christmas", "phone menu: below Christmas Events");
assert.equal(wrap.querySelector("[data-pass-nav] a").getAttribute("href"), "/blog/how-to-watch-harry-potter");
assert.equal(wrap.querySelector("[data-cd-nav] a").getAttribute("href"), "/christmas-eve-tracker");
assert.ok(wrap.querySelector("[data-cd-nav]").textContent.startsWith("Christmas Countdown - Watch Live"));

// Login and cart: hidden in the header and menu by CSS, added to the footer's links row
assert.match(HN_HTML, /html\.rtt-hn #header \.user-accounts-link/);
assert.match(HN_HTML, /html\.rtt-hn \.header-menu \.user-accounts-link/);
assert.match(HN_HTML, /\.header-actions-action--cart/);
const legal = d.querySelector(".rtt-ft__legal");
assert.deepEqual(txt(legal.querySelectorAll("a")), ["Log in", "Cart (2)", "Returns", "Privacy"]);
assert.equal(legal.querySelector('[data-hn="cart"]').getAttribute("href"), "/cart");
let opened = 0; d.querySelector("#header .user-accounts-link a").addEventListener("click", (e) => { e.preventDefault(); opened++; });
legal.querySelector('[data-hn="account"]').click();
assert.equal(opened, 1, "Log in in the footer opens Squarespace's own account panel");

// Dec 9 2026 (Matt: "the header shifts on mobile and desktop on scroll ... so it doesnt move around"): nothing in the
// header reacts to scrolling. The trains bar leaves with the page (the header moves up by the distance scrolled, up to
// the bar's height) and comes back the same way; no class ever changes the header's shape.
{ const sized = (w) => { const oh = Object.getOwnPropertyDescriptor(w.HTMLElement.prototype, "offsetHeight"); Object.defineProperty(w.HTMLElement.prototype, "offsetHeight", { configurable: true, get() { return this.classList.contains("rh-bar") ? (this.hidden ? 0 : 34) : this.id === "header" ? (this.querySelector(".rh-bar:not([hidden])") ? 96 : 62) : oh.get.call(this); } }); };
  const bar = '<div class="rh-bar"><div class="rh-bar__in"><a class="rh-bar__link" href="/christmas-train-rides">Christmas trains sell out fast. <b>Find a ride in your state</b></a></div></div>';
  const domS = new JSDOM(html.replace('<header id="header">', '<header id="header">' + bar), { runScripts: "dangerously", url: "https://www.rallytakesthetrain.com/our-story", pretendToBeVisual: true,
    beforeParse(w) { sized(w); w.matchMedia = (q) => ({ matches: /max-width:799px/.test(q), addEventListener() {} }); } });
  await new Promise((r) => setTimeout(r, 60));
  const wS = domS.window, dS = wS.document, RS = dS.documentElement, hS = dS.getElementById("header"), cls0 = RS.className;
  const off = () => hS.style.getPropertyValue("--rtt-hn-off");
  const scrollTo = async (y) => { Object.defineProperty(wS, "scrollY", { value: y, configurable: true }); wS.dispatchEvent(new wS.Event("scroll")); await new Promise((r) => setTimeout(r, 40)); };
  assert.equal(off(), "0px", "at the top the bar shows");
  assert.equal(hS.style.getPropertyValue("--rtt-hn-h"), "96px", "the header's height, for the phone menu");
  await scrollTo(10); assert.equal(off(), "10px", "the header moves up with the page, pixel for pixel");
  await scrollTo(33.5); assert.equal(off(), "33.5px");
  await scrollTo(300); assert.equal(off(), "34px", "and stops once the bar is out of view");
  await scrollTo(600); assert.equal(off(), "34px");
  await scrollTo(450); assert.equal(off(), "34px", "scrolling back up changes nothing");
  await scrollTo(900); await scrollTo(20); assert.equal(off(), "20px", "near the top the bar returns the same way");
  await scrollTo(-30); assert.equal(off(), "0px", "an overscroll bounce never pushes the header down");
  assert.equal(RS.className, cls0, "no class on <html> changes while scrolling");
  assert.equal(RS.style.getPropertyValue("--rtt-hn-off"), "", "set on the header, not on <html>, so only the header restyles");
  // something else rewrites the header's style attribute: the next scroll frame puts the offset back
  await scrollTo(700); hS.removeAttribute("style"); await scrollTo(701); assert.equal(off(), "34px");
  // the reader closes the bar: no offset is left behind
  dS.querySelector(".rh-bar").hidden = true; wS.dispatchEvent(new wS.Event("resize")); await new Promise((r) => setTimeout(r, 40));
  assert.equal(off(), "0px"); assert.equal(hS.style.getPropertyValue("--rtt-hn-h"), "62px");
  // phones: the trains bar is one line ("Find a ride"). Until Dec 9 this never ran: "\s" reached the page as "s".
  assert.equal(dS.querySelector(".rh-bar__link b").textContent, "Find a ride");
  assert.match(HN_HTML, /replace\(\/\\s\+in your state\/i/);
  // Dec 9 2026: the bar is added by Squarespace after this script ran. It is shortened before it is painted (the
  // MutationObserver runs in the same task), not at the load timer, so the link never moves (Leadville CLS 0.025).
  { const domL = new JSDOM(html, { runScripts: "dangerously", url: "https://www.rallytakesthetrain.com/our-story", pretendToBeVisual: true,
      beforeParse(w) { sized(w); w.matchMedia = (q) => ({ matches: /max-width:799px/.test(q), addEventListener() {} }); } });
    await new Promise((r) => setTimeout(r, 30));
    const dL = domL.window.document; dL.getElementById("header").insertAdjacentHTML("afterbegin", bar);
    await Promise.resolve();
    assert.equal(dL.querySelector(".rh-bar__link b").textContent, "Find a ride", "shortened in the microtask after the bar lands");
    assert.match(HN_HTML, /slimMO=new MutationObserver\(slim\);slimMO\.observe\(hd,\{childList:true,subtree:true\}\)/); }
  // a page with no bar at all
  const domN = new JSDOM(html, { runScripts: "dangerously", url: "https://www.rallytakesthetrain.com/our-story", pretendToBeVisual: true, beforeParse: sized });
  await new Promise((r) => setTimeout(r, 60));
  Object.defineProperty(domN.window, "scrollY", { value: 500, configurable: true }); domN.window.dispatchEvent(new domN.window.Event("scroll")); await new Promise((r) => setTimeout(r, 40));
  assert.equal(domN.window.document.getElementById("header").style.getPropertyValue("--rtt-hn-off"), "0px"); }
assert.ok(!/rtt-hn-min/.test(HN_HTML), "no compact state: the header has one shape");
assert.ok(!/lastY|focusin/.test(HN_HTML), "no scroll-direction logic");
assert.ok(!/max-height:0/.test(HN_HTML) && !/transition:max-height/.test(HN_HTML), "the nav row never tucks away");
for (const c of ["rtt-hn", "rtt-hs"]) { const css = c === "rtt-hn" ? HN_HTML : HS_HTML;
  assert.ok(css.includes(`html.${c} header#header{margin-top:calc(-1*var(--rtt-hn-off,0px))!important}`), "the header moves up by the offset");
  assert.ok(!/header#header\{[^}]*(top:|transition)/.test(css.replace(/margin-top:/g, "")), "its top (the Christmas Live strip, a Google anchor ad) and that rule's slide are left alone");
  assert.ok(css.includes(`html.${c}.rh-scrolled #header .rh-bar{max-height:60px}`), "the bar is not collapsed after 60px");
  assert.ok(css.includes(`html.${c} #header .header-announcement-bar-wrapper,html.${c}.rh-scrolled #header .header-announcement-bar-wrapper{padding-top:4px!important;padding-bottom:4px!important`), "same padding at the top and further down");
  assert.ok(css.includes(`@media (min-width:800px){html.${c} #header .header-display-desktop .header-title-logo img{width:180px!important;height:50px!important}}`), "same logo size at the top and further down");
  assert.ok(css.includes(`html.${c}.rtl-has-ms #header .header-menu{padding-top:calc(var(--rtt-hn-h,var(--header-height,96px)) + var(--rtt-anch-top,0px) + 42px - var(--rtt-hn-off,0px))!important}`), "the phone menu starts under the header, wherever the header is"); }

// phones: one bar, always: the logo, the short "Search" pill and the menu button
assert.match(HN_HTML, /html\.rtt-ss-on\.rtt-hn #header \.header-display-mobile\{display:grid!important;grid-template-columns:auto minmax\(0,1fr\) auto;grid-template-areas:"logo search burger"/);
assert.ok(!/header-title-nav-wrapper\{display:none/.test(HN_HTML), "the logo never disappears");
assert.match(HN_HTML, /\.rtt-ss-btn--m \.rtt-ss-btn__s\{display:block/);
assert.match(HN_HTML, /\.rtt-ss-btn--m \.rtt-ss-btn__t\{display:none\}/);
assert.match(HN_HTML, /\.rtt-ss-btn--m\{[^}]*height:44px;min-height:44px/, "a full-size touch target");

assert.match(HN_HTML, /@media \(max-width:359px\)\{[^@]*\.rtt-ss-btn--m\{padding:0 10px;gap:7px\}[^@]*\.rh-bar__in\{padding:6px 34px 6px 10px;font-size:12px\}/, "320px phones: Search and the trains bar are not cut off");
// Dec 9 2026: on a phone the announcement bar wraps to two lines at most instead of clipping its link ("Get t")
assert.match(HN_HTML, /html\.rtt-hn #header \.rh-bar__in\{[^}]*white-space:normal[^}]*\}/, "phone bar: the text can wrap");
assert.match(HN_HTML, /html\.rtt-hn #header \.rh-bar__link\{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;white-space:normal/, "phone bar: two lines at most");
assert.match(HN_HTML, /\.rh-bar a\.rh-bar__link b\{margin-left:4px;white-space:nowrap\}/, "phone bar: the link's words stay together");
assert.doesNotMatch(HN_HTML, /\.rh-bar__link\{[^}]*text-overflow:ellipsis/, "phone bar: nothing clipped to an ellipsis");
// an iPad held upright (800 to 919px): an older rule in Squarespace's code injection hides every header link with
// "christmas" in its address there; with the search layout that left only Christmas Gifts For Kids and More
assert.match(HN_HTML, /@media \(min-width:800px\) and \(max-width:919px\)\{\nhtml\.rtt-ss-on\.rtt-hn #header \.header-display-desktop \.header-nav-list>\.header-nav-item\{display:flex!important\}\nhtml\.rtt-ss-on\.rtt-hn #header \.header-display-desktop \.rtt-hn-live \.header-nav-item\{display:block!important\}/);
// the More button is not drawn in the current page's colour
{ const domC = new JSDOM(html.replace('<div class="header-nav-item header-nav-item--collection"><a href="/christmas-train-rides">', '<div class="header-nav-item header-nav-item--collection header-nav-item--active"><a style="color:rgb(184, 68, 58)" href="/christmas-train-rides">').replace('<a href="/christmas-events-for-kids">Christmas Events</a>', '<a style="color:rgb(20, 33, 61)" href="/christmas-events-for-kids">Christmas Events</a>'), { runScripts: "dangerously", url: "https://www.rallytakesthetrain.com/christmas-train-rides", pretendToBeVisual: true });
  await new Promise((r) => setTimeout(r, 50));
  assert.equal(domC.window.document.querySelector(".rtt-hn-more > button").style.color, "rgb(20, 33, 61)"); }

// the steady header alone, for the ad-free page (it does not get the rest of the layer)
{ const pg = '<html lang="en-US" class="x"><head></head><body><header id="header"><div class="header-display-desktop"></div></header><main style="height:5000px">x</main></body></html>';
  const o = hnSteady(pg);
  assert.match(o, /<html lang="en-US" class="x rtt-hs">/, "the class is on <html> from the first frame");
  assert.ok(o.indexOf('id="rtt-hs-css"') > -1 && o.indexOf('id="rtt-hs-css"') < o.indexOf("</head>"), "the style is in <head>");
  assert.ok(/<script data-cfasync="false" id="rtt-hs">[\s\S]*<\/script><\/body><\/html>$/.test(o), "the script is at the end and skips Rocket Loader");
  assert.equal(hnSteady(o), o, "once");
  assert.equal(hnSteady(hnInject(pg, "/x")), hnInject(pg, "/x"), "a page with the header layer is left alone");
  assert.equal(hnSteady("<html><body>no header</body></html>"), "<html><body>no header</body></html>");
  assert.ok(!/rtt-ss-on|header-nav-list|user-accounts-link/.test(HS_HTML), "nothing but the steady header");
  const domA = new JSDOM(o.replace('<header id="header">', '<header id="header"><div class="rh-bar"></div>'), { runScripts: "dangerously", url: "https://www.rallytakesthetrain.com/ad-free", pretendToBeVisual: true,
    beforeParse(w) { Object.defineProperty(w.HTMLElement.prototype, "offsetHeight", { configurable: true, get() { return this.classList.contains("rh-bar") ? 52 : this.id === "header" ? 110 : 0; } }); } });
  await new Promise((r) => setTimeout(r, 60));
  const hA = domA.window.document.getElementById("header");
  assert.equal(hA.style.getPropertyValue("--rtt-hn-off"), "0px");
  Object.defineProperty(domA.window, "scrollY", { value: 400, configurable: true }); domA.window.dispatchEvent(new domA.window.Event("scroll")); await new Promise((r) => setTimeout(r, 40));
  assert.equal(hA.style.getPropertyValue("--rtt-hn-off"), "52px"); }

// a page without the header search keeps Live in the nav
const dom2 = new JSDOM(html.replace('<script>document.documentElement.classList.add("rtt-ss-on")</script>', ""), { runScripts: "dangerously", url: "https://www.rallytakesthetrain.com/christmas-events-for-kids", pretendToBeVisual: true });
await new Promise((r) => setTimeout(r, 50));
const l2 = dom2.window.document.querySelector(".header-display-desktop .header-nav-list");
assert.ok(l2.firstElementChild.querySelector("a[href*='christmas-live']"), "Live leads the nav when there is no search bar");
assert.ok(!dom2.window.document.querySelector(".rtt-hn-live"));
// ... and Remove Ads is the first link in its More menu, where there is room
assert.ok(!l2.querySelector(":scope > .rtt-hn-tw"));
assert.deepEqual([...dom2.window.document.querySelectorAll(".rtt-hn-pop a")].map((a) => a.textContent.trim().replace(/\s*(?:(?:\d+d )?\d\d:\d\d(?::\d\d)?|It's Christmas Eve!)$/, "")), ["Christmas Countdown - Watch Live", "Harry Potter Christmas", "Train Museums", "Free Lesson Plans", "Our Story", "Blog", "Start my Christmas plan"]);
// a narrower computer with the search layout: the link moves into More, and back when the window widens
{ let narrow = true, onChange = null;
  const dom3 = new JSDOM(html, { runScripts: "dangerously", url: "https://www.rallytakesthetrain.com/our-story", pretendToBeVisual: true,
    beforeParse(w) { w.matchMedia = (q) => ({ get matches() { return /max-width:1499px/.test(q) ? narrow : false; }, addEventListener: (n, f) => { if (/1499/.test(q)) onChange = f; } }); } });
  await new Promise((r) => setTimeout(r, 50)); const d3 = dom3.window.document, l3 = d3.querySelector(".header-display-desktop .header-nav-list");
  assert.ok(!l3.querySelector(":scope > .rtt-hn-tw") && d3.querySelector(".rtt-hn-pop").firstElementChild.classList.contains("rtt-hn-tw"), "in More below 1,500px");
  narrow = false; onChange();
  assert.ok(l3.querySelector(":scope > .rtt-hn-tw") && !d3.querySelector(".rtt-hn-pop .rtt-hn-tw"), "back in the row from 1,500px");
  assert.equal(d3.querySelectorAll('#header .header-display-desktop a[href="/christmas-eve-tracker"]').length, 1, "one link, moved"); }

console.log("headnav ok");

// Dec 11 2026 (Matt): Christmas Experiences in the header and the phone menu cycles black, red, green (3 seconds each)
// with a soft pulse; still on /experiences itself and with reduced motion.
{
  const { HN_HTML: H } = await import("../src/headnav.js");
  const assert = (await import("node:assert/strict")).default;
  assert.match(H, /@keyframes rtthnxp\{0%,31%\{-webkit-text-fill-color:#2b2622\}33\.3%,64%\{-webkit-text-fill-color:#b8443a\}66\.6%,97%\{-webkit-text-fill-color:#1a7f45\}100%\{-webkit-text-fill-color:#2b2622\}\}/);
  assert.match(H, /\[data-hn-xp\] a:not\(\[aria-current\]\)\{animation:rtthnxp 9s linear infinite,rtthnxpp 1\.5s ease-in-out infinite;/);
  assert.match(H, /\[data-hn-xp="menu"\] a:not\(\[aria-current\]\)\{animation:rtthnxp 9s linear infinite,rtthnxpm 1\.5s/);
  assert.match(H, /@media \(prefers-reduced-motion:reduce\)\{\[data-hn-xp\] a\{animation:none!important\}\}/);
  assert.ok(/it\.setAttribute\("data-hn-xp",where\)/.test(H), "the item the animation targets");
  console.log("ok Christmas Experiences pulses and cycles colors");
}

// Dec 14 2026: the header countdown ticks while a page is visible (pretendToBeVisual), so the open pages would keep
// node running; every assertion above has run by now
setTimeout(() => process.exit(process.exitCode || 0), 50);
