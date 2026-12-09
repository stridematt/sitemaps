// Header layout, More menu, phone menu grouping, and Login and cart in the footer (src/headnav.js)
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { hnInject, HN_HTML } from "../src/headnav.js";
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
const txt = (els) => [...els].map((e) => e.textContent.trim());

assert.ok(d.documentElement.classList.contains("rtt-hn"));
// desktop: four main sections in order, then More; Live beside the search
const list = d.querySelector(".header-display-desktop .header-nav-list");
// Dec 9 2026 (Matt): "Remove Ads" closes the centre row, before More, and links to the ad-free pass page
assert.deepEqual(txt(list.querySelectorAll(":scope > .header-nav-item:not(.rtt-hn-more) > a")), ["Christmas Train Rides", "Christmas Events", "Christmas Eve Tracker", "Christmas Gifts For Kids", "Remove Ads"]);
const afA = list.querySelector(":scope > .rtt-hn-af > a");
assert.ok(afA && afA.getAttribute("href") === "/ad-free" && afA.getAttribute("data-google-vignette") === "false");
assert.ok(list.querySelector(":scope > .rtt-hn-af").nextElementSibling.classList.contains("rtt-hn-more"), "just before More");
assert.match(HN_HTML, /html\.rtt-adfree #header \.rtt-hn-pop \.rtt-hn-af,html\.rtt-adfree \.rtt-hn-af\{display:none!important\}/, "pass holders never see it");
afA.addEventListener("click", (e) => e.preventDefault()); afA.click();
assert.ok(calls.includes("nav_remove_ads_click"));
assert.ok(d.querySelector(".rtt-hn-live a[href*='christmas-live']"), "Christmas Live sits in row 1");
const more = d.querySelector(".rtt-hn-more > button"), pop = d.querySelector(".rtt-hn-pop");
assert.deepEqual(txt(pop.querySelectorAll("a")), ["Train Museums", "Free Lesson Plans", "Our Story", "Blog"]);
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
assert.deepEqual([...wrap.children].map((x) => x.classList.contains("rtt-hn-h") ? "#" + x.textContent : x.textContent.trim()),
  ["Christmas Train Rides", "Christmas Events", "Christmas Eve Tracker", "Christmas Gifts For Kids", "Remove Ads", "#More", "Train Museums", "Free Lesson Plans", "Our Story", "Blog"]);
assert.equal(wrap.querySelector(".rtt-hn-af a").getAttribute("href"), "/ad-free");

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

// scrolling down tucks the second row away, scrolling up brings it back
const R = d.documentElement;
const scrollTo = async (y) => { Object.defineProperty(window, "scrollY", { value: y, configurable: true }); window.dispatchEvent(new window.Event("scroll")); await new Promise((r) => setTimeout(r, 40)); };
await scrollTo(300); await scrollTo(600);
assert.ok(R.classList.contains("rtt-hn-min"), "compact while reading down");
await scrollTo(450);
assert.ok(!R.classList.contains("rtt-hn-min"), "full header when scrolling back up");
await scrollTo(900); await scrollTo(40);
assert.ok(!R.classList.contains("rtt-hn-min"), "full header at the top");

// phones: the logo stays in the compact bar, and the search pill has a short label for it
assert.ok(!/rtt-hn-min[^{]*header-title-nav-wrapper\{display:none/.test(HN_HTML), "the logo never disappears");
assert.match(HN_HTML, /rtt-hn-min:not\(\.rtt-hn-open\) #header \.header-display-mobile\{grid-template-areas:"logo search burger"/);
assert.match(HN_HTML, /\.rtt-ss-btn__s\{display:block/);

// a page without the header search keeps Live in the nav
const dom2 = new JSDOM(html.replace('<script>document.documentElement.classList.add("rtt-ss-on")</script>', ""), { runScripts: "dangerously", url: "https://www.rallytakesthetrain.com/christmas-events-for-kids", pretendToBeVisual: true });
await new Promise((r) => setTimeout(r, 50));
const l2 = dom2.window.document.querySelector(".header-display-desktop .header-nav-list");
assert.ok(l2.firstElementChild.querySelector("a[href*='christmas-live']"), "Live leads the nav when there is no search bar");
assert.ok(!dom2.window.document.querySelector(".rtt-hn-live"));
// ... and Remove Ads is the first link in its More menu, where there is room
assert.ok(!l2.querySelector(":scope > .rtt-hn-af"));
assert.deepEqual([...dom2.window.document.querySelectorAll(".rtt-hn-pop a")].map((a) => a.textContent.trim()), ["Remove Ads", "Train Museums", "Free Lesson Plans", "Our Story", "Blog"]);
// a narrower computer with the search layout: the link moves into More, and back when the window widens
{ let narrow = true, onChange = null;
  const dom3 = new JSDOM(html, { runScripts: "dangerously", url: "https://www.rallytakesthetrain.com/our-story", pretendToBeVisual: true,
    beforeParse(w) { w.matchMedia = (q) => ({ get matches() { return /max-width:1199px/.test(q) ? narrow : false; }, addEventListener: (n, f) => { if (/1199/.test(q)) onChange = f; } }); } });
  await new Promise((r) => setTimeout(r, 50)); const d3 = dom3.window.document, l3 = d3.querySelector(".header-display-desktop .header-nav-list");
  assert.ok(!l3.querySelector(":scope > .rtt-hn-af") && d3.querySelector(".rtt-hn-pop").firstElementChild.classList.contains("rtt-hn-af"), "in More below 1200px");
  narrow = false; onChange();
  assert.ok(l3.querySelector(":scope > .rtt-hn-af") && !d3.querySelector(".rtt-hn-pop .rtt-hn-af"), "back in the row from 1200px");
  assert.equal(d3.querySelectorAll('#header .header-display-desktop a[href="/ad-free"]').length, 1, "one link, moved"); }

console.log("headnav ok");
