// The Christmas gift pop-up (src/giftpop/, docs/gift-popup.md). Run: node test/giftpop.test.mjs
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { GIFTPOP_JS, GIFTPOP_JS_PATH, GIFTPOP_JS_PREFIX, GIFTPOP_LOADER, GIFTPOP_ON, giftpopInject, giftpopAsset } from "../src/giftpop/index.js";
import { giftpopMin } from "../scripts/build_giftpop.mjs";
import { siteDiet, SITE_DIET } from "../src/index.js";

const TAG = "tag=rallytakesthe-20";
// the script
{
  assert.equal(GIFTPOP_JS, giftpopMin(), "giftpop-assets.js matches giftpop.js (run node scripts/build_giftpop.mjs after editing it)");
  new Function(GIFTPOP_JS);
  assert.ok(GIFTPOP_JS.length < 52000, "stays small: " + GIFTPOP_JS.length);
  assert.ok(!/[–—]|magical|magic|unforgettable/i.test(GIFTPOP_JS), "voice: no dashes, never magical");
  assert.ok(!/\p{Extended_Pictographic}/u.test(GIFTPOP_JS), "no emoji");
  assert.ok(!/fbq|ttq|hooks\.zapier/.test(GIFTPOP_JS), "no ad pixels, no lead hook");
  console.log("ok giftpop asset", GIFTPOP_JS.length, "characters");
}
// on every page, once
{
  // Dec 19 2026 (Matt: "turn off the get the book pop up and keep it in the bell only"): while it is off, no page gets
  // the script, the script file is empty for pages cached with it, and the rest of this file does not apply.
  if (!GIFTPOP_ON) {
    const pg = "<html><head></head><body><p>x</p></body></html>";
    assert.equal(giftpopInject(pg, "/our-story"), pg, "no page loads the pop-up");
    assert.equal(await giftpopAsset(GIFTPOP_JS_PATH, "GET").text(), "", "pages cached with the loader get an empty file");
    console.log("giftpop is off: no loader, empty script file"); process.exit(0);
  }
  assert.ok(GIFTPOP_ON, "on");
  assert.ok(/^\/rtt\/giftpop\.[a-z0-9]+\.js$/.test(GIFTPOP_JS_PATH) && GIFTPOP_JS_PATH.startsWith(GIFTPOP_JS_PREFIX));
  assert.ok(/\bdefer\b/.test(GIFTPOP_LOADER) && GIFTPOP_LOADER.includes("data-rtt-inline"), "deferred, and it stays in the page");
  for (const [sig] of SITE_DIET) assert.ok(!GIFTPOP_LOADER.includes(sig), "no diet signature: " + sig);
  const page = "<html><head><title>x</title></head><body><p>x</p></body></html>";
  const a = giftpopInject(page, "/our-story");
  assert.ok(a.includes(GIFTPOP_LOADER) && a.indexOf(GIFTPOP_LOADER) < a.indexOf("</head>"));
  assert.equal(giftpopInject(a, "/our-story"), a, "once");
  for (const p of ["/cart", "/checkout", "/account/login", "/shop/p/x", "/ad-free", "/config/pages"]) assert.equal(giftpopInject(page, p), page, "not on " + p);
  assert.ok(siteDiet(page, "/christmas-events/denver-co").includes('id="rtt-giftpop0"'), "every page gets it through siteDiet");
  // not on the Christmas train pages
  for (const p of ["/christmas-train-rides", "/christmas-train-rides/", "/christmas-train-rides/california", "/christmas-train-rides/california/napa-valley-wine-train-santa-train", "/blog/christmas-train-ride-ohio", "/christmas-trains-europe", "/christmas-trains-europe/germany", "/santa-trains-uk", "/santa-trains-uk/england"]) {
    assert.equal(giftpopInject(page, p), page, "no loader on " + p);
    assert.ok(!siteDiet(page, p).includes('id="rtt-giftpop0"'), "nor through siteDiet: " + p);
  }
  for (const p of ["/weihnachtszuege", "/weihnachtszuege/bayern", "/trains-de-noel", "/treni-di-natale/lombardia", "/adventzuege"]) assert.equal(giftpopInject(page, p), page, "no loader on " + p);
  for (const p of ["/weihnachtsmaerkte", "/messes-de-noel", "/merry-christmas-in-different-languages/japanese", "/christmas-events/trainsville-tx", "/dogs-on-trains", "/blog/christmas-lights-ohio"]) assert.ok(giftpopInject(page, p).includes(GIFTPOP_LOADER), "still on " + p);
  const r = giftpopAsset(GIFTPOP_JS_PATH, "GET");
  assert.equal(await r.text(), GIFTPOP_JS);
  assert.match(r.headers.get("cache-control"), /immutable/);
  assert.match(giftpopAsset("/rtt/giftpop.old.js", "GET").headers.get("cache-control"), /max-age=600/);
  console.log("ok giftpop injection and route");
}

// a visitor. The clock is ours: b.go(seconds) moves it on and lets the once-a-second look happen.
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
function browser(path, opt = {}) {
  const events = [], clock = { at: opt.at || Date.parse("2026-12-13T15:00:00") };
  const dom = new JSDOM(opt.html || '<html lang="en-US"><head></head><body><div id="page"><a id="lnk" href="#">x</a></div></body></html>', {
    url: "https://www.rallytakesthetrain.com" + path, runScripts: "outside-only", pretendToBeVisual: true,
    beforeParse(w) {
      w.matchMedia = (q) => ({ matches: (!!opt.mobile && /max-width:719px/.test(q)) || (!!opt.calm && /prefers-reduced-motion/.test(q)), addListener() {}, removeListener() {} });
      w.gtag = (...a) => events.push(a);
      if (opt.auto !== false) w.__rgpAuto = 1;   // most of these tests are of the card opening by itself (CFG.auto), which is off on the site since Dec 14: the switch that brings it back
      if (opt.fastTab) { const st0 = w.setTimeout.bind(w); w.setTimeout = (fn, ms) => st0(fn, ms === 3000 ? 30 : ms); }
      w.Date.now = () => clock.at;
      const si = w.setInterval.bind(w); w.setInterval = (fn, ms) => si(fn, ms === 1000 ? 5 : ms);
      for (const [k, v] of Object.entries(opt.ls || {})) w.localStorage.setItem(k, v);
      for (const [k, v] of Object.entries(opt.ss || {})) w.sessionStorage.setItem(k, v);
      if (opt.before) opt.before(w);
    }
  });
  dom.window.eval(GIFTPOP_JS);
  const d = dom.window.document;
  return { w: dom.window, d, events, go: async (s) => { clock.at += s * 1000; await wait(110); }, card: () => { const r = d.getElementById("rgp"); return r && r.classList.contains("in") ? r : null; }, tab: () => { const m = d.getElementById("rgp-m"); return m && !m.hidden ? m : null; }, ev: (n) => events.filter((e) => e[1] === "giftpop_" + n).map((e) => e[2]) };
}
{
  const b = browser("/christmas-events/san-diego-ca", { mobile: true });
  await b.go(18); assert.ok(!b.d.getElementById("rgp"), "nothing in the first 18 seconds");
  await b.go(2.5);
  const root = b.card(); assert.ok(root, "it opens once they have settled in (7 seconds, scrolled)");
  // phones: it comes up as a small sheet first, and the page stays theirs
  assert.ok(root.classList.contains("sm") && !root.querySelector('[role="dialog"]') && root.querySelector('.rgp-c[role="region"]').getAttribute("aria-label"), "the small sheet is not a dialog");
  assert.ok(!b.d.getElementById("page").inert && b.d.documentElement.style.overflow !== "hidden", "nothing is locked behind the small sheet");
  assert.match(root.querySelector(".rgp-mh").textContent, /^Gift Rally Takes the Train this Christmas$/);
  const mgo = root.querySelector('.rgp-mini a[data-rgp-go="paperback"]'); assert.ok(mgo.href.startsWith("https://www.amazon.com/dp/B0BLJG8VKL?") && mgo.href.includes(TAG) && /Order now/.test(mgo.textContent), "order straight from the small sheet");
  assert.equal(b.ev("view")[0].popup_state, "small");
  assert.equal(root.querySelectorAll(".rgp-book .rgp-leaf").length, 0, "phones: the book and its pictures are not built until they ask to look inside");
  root.querySelector(".rgp-ex").click(); await wait(150);
  assert.ok(!root.classList.contains("sm") && b.ev("expand").length === 1, "Look inside opens the whole card");
  const card = root.querySelector('[role="dialog"]'); assert.equal(card.getAttribute("aria-modal"), "true"); assert.equal(card.getAttribute("aria-labelledby"), "rgp-h");
  assert.match(root.querySelector(".rgp-h").textContent, /^Order Rally Takes the Train now so it arrives before Christmas$/);
  assert.match(root.querySelector(".rgp-u").textContent, /^12 days until Christmas\s*Order now so it arrives before Christmas$/, "the urgency bar");
  assert.equal(root.querySelectorAll(".rgp-who li").length, 6, "who it is for");
  const rv = [...root.querySelectorAll(".rgp-rv")];
  assert.equal(rv.length, 2, "two reviews");
  assert.ok(rv.every((r) => r.parentElement.classList.contains("rgp-rvs")) && root.querySelector(".rgp-rvs").getAttribute("tabindex") === "0" && root.querySelectorAll(".rgp-rd i").length === 2, "side by side in one row to swipe, with dots; the keyboard can reach it");
  assert.ok(root.querySelector(".rgp-book") && root.querySelectorAll(".rgp-book .rgp-leaf").length === 9, "and the book preview is still there");
  assert.match(rv[0].textContent, /^“The view from the train as it approaches the tunnel’s end, emerging from darkness, is an artistic triumph\.”Kirkus Reviews$/, "the Kirkus line, word for word");
  assert.ok(!rv[0].querySelector("a") && !/kirkusreviews\.com/.test(GIFTPOP_JS), "no link to Kirkus");
  assert.match(rv[1].textContent, /perfect read-aloud for the dog-loving child.*Kathryn Bettendorf, Reedsy Discovery/, "the Reedsy review");
  assert.equal(root.querySelector(".rgp-st i").getAttribute("aria-label"), "5 out of 5 stars");
  assert.ok(root.querySelector('.rgp-cta .rgp-go[data-rgp-go="paperback"]'), "the paperback is the red button, pinned");
  // look inside: the homepage's book, a page at a time; the cover, seven pages, then a way to the book
  const leaves = [...root.querySelectorAll(".rgp-book .rgp-leaf")];
  assert.equal(leaves.length, 9, "title page, seven pages, the last page");
  { const tp = leaves[0].querySelector(".rgp-front img"); assert.ok((tp.getAttribute("src") || "").includes("TitlePage.png") && /^Title page of Rally Takes the Train/.test(tp.alt), "the homepage's title page comes first"); }
  const pg = leaves.slice(1, 8).map((l) => l.querySelector(".rgp-front img"));
  pg.forEach((im, i) => { const u = im.getAttribute("src") || im.getAttribute("data-src"); assert.ok(u.includes("Page%2B" + (i + 1) + ".png") && u.startsWith("https://www.rallytakesthetrain.com/img/book/image/fetch/f_auto,q_auto,c_limit,w_1000/"), "page " + (i + 1) + ", the homepage's own file"); assert.match(im.alt, new RegExp("^Page " + (i + 1) + ": .+ Text: "), "alt says what the page says"); });
  assert.ok(pg[0].getAttribute("src") && !pg[4].getAttribute("src") && pg[4].getAttribute("data-src"), "only the pages about to be seen are loaded");
  assert.equal(root.querySelector("[data-rgp-label]").textContent, "Title page", "it opens on the title page");
  assert.ok(!leaves[0].hasAttribute("aria-hidden") && leaves[1].getAttribute("aria-hidden") === "true" && !leaves[0].classList.contains("is-flipped"), "one page showing");
  const endLink = root.querySelector('.rgp-pg--cta a[data-rgp-go="preview_end"]');
  assert.ok(endLink.href.startsWith("https://www.amazon.com/dp/B0BLJG8VKL?") && endLink.href.includes(TAG) && endLink.getAttribute("tabindex") === "-1", "the last page sends them to the book (out of the tab order until it shows)");
  assert.match(root.querySelector(".rgp-pg--cta").textContent, /That is 7 of 25 pages/);
  // the story, in our words, with the way to the whole of it
  assert.match(root.querySelector(".rgp-sy").textContent, /^The book that inspired this site/);
  assert.match(root.querySelector("#rgp-p").textContent, /passed away in 2021 before she could write it, so Kelsey wrote it for her/);
  assert.match(root.querySelector(".rgp-sy").textContent, /grand-paw-rents and finds his courage in a dark tunnel\. A 5-minute rhyming read-aloud, painted in real watercolor\./);
  const story = root.querySelector('a[data-rgp-in="our_story"]');
  assert.ok(story.getAttribute("href") === "/our-story" && !story.target, "our story opens on the site, in the same tab");
  const links = [...root.querySelectorAll("a[href]")].filter((a) => a !== endLink && a !== story && !a.closest(".rgp-mini"));
  assert.equal(links.length, 3, "three ways to give it");
  for (const a of links) {
    assert.ok(a.href.startsWith("https://www.amazon.com/") && a.href.includes(TAG), "Amazon, with our tag: " + a.href);
    assert.equal(a.target, "_blank"); assert.match(a.rel, /sponsored/); assert.match(a.rel, /noopener/);
  }
  assert.ok(links[0].href.startsWith("https://www.amazon.com/dp/B0BLJG8VKL?"), "the paperback first");
  assert.ok(links[1].href.startsWith("https://www.amazon.com/dp/B0HN8Z34LP?") && /Kindle/.test(links[1].textContent) && /free/i.test(links[1].textContent), "Kindle, free with Kindle Unlimited"); assert.match(links[1].textContent, /Included with Kindle Unlimited/);
  assert.ok(links[2].href.startsWith("https://www.amazon.com/gp/kindle/ku/gift_landing?") && /Kindle Unlimited/.test(links[2].textContent), "gift Kindle Unlimited");
  assert.match(root.textContent, /As an Amazon Associate we earn from qualifying purchases\./, "Amazon's line");
  assert.ok(!/!/.test(root.textContent), "voice: no exclamation marks");
  assert.ok(root.querySelector(".rgp-cv img").alt, "the cover has alt text");
  assert.ok(b.d.getElementById("page").inert && b.d.documentElement.style.overflow === "hidden", "the page behind is held");
  assert.equal(b.ev("view")[0].popup_trigger, "first");
  // "Read our story" is neither a click to Amazon nor a "no": the card tucks away and comes along to that page
  { const s2 = browser("/", {}); await s2.go(21); const l = s2.card().querySelector('a[data-rgp-in]'); l.addEventListener("click", (e) => e.preventDefault()); l.click(); await wait(110);
    assert.ok(!s2.w.localStorage.getItem("rgp-clicked") && !s2.w.localStorage.getItem("rgp-snooze") && s2.w.sessionStorage.getItem("rgp-tab") === "1" && s2.ev("link")[0].destination === "our_story"); }
  // closing it tucks it into the corner: not a "no"
  root.querySelector(".rgp-x").click(); await wait(110);
  assert.ok(!b.card() && !b.d.getElementById("page").inert && b.d.documentElement.style.overflow !== "hidden", "the page is theirs again");
  const tab = b.tab(); assert.ok(tab, "the corner tab is there");
  assert.match(tab.textContent, /Get the book\s*12 days until Christmas/);
  assert.ok(!b.w.localStorage.getItem("rgp-snooze") && b.w.sessionStorage.getItem("rgp-tab") === "1", "no snooze for closing the card");
  assert.equal(b.ev("minimize")[0].method, "close");
  assert.equal(b.ev("preview_done").length, 0, "never turned a page: no reading summary");
  // the tab opens it again, as often as they like
  tab.querySelector(".rgp-mo").click(); await wait(110);
  assert.ok(b.card() && !b.tab(), "tap the tab: the card is back");
  b.d.dispatchEvent(new b.w.KeyboardEvent("keydown", { key: "Escape" })); await wait(110);
  assert.ok(!b.card() && b.tab(), "Escape tucks it away again");
  // the second time, by itself: 45 seconds later, engaged
  await b.go(80); assert.ok(!b.card(), "not yet");
  await b.go(12);
  assert.ok(b.card(), "the second showing");
  assert.match(b.card().querySelector(".rgp-h").textContent, /^Still thinking of someone\? Order Rally Takes the Train now so it arrives before Christmas/);
  assert.equal(b.ev("view").filter((v) => v.popup_trigger === "again").length, 1);
  b.card().querySelector(".rgp-no").click(); await wait(110);
  await b.go(300); assert.ok(!b.card() && b.tab(), "never a third time by itself; the tab stays");
  // the tab's X is the "no": gone, and snoozed 3 days
  b.tab().querySelector(".rgp-mx").click(); await wait(110);
  assert.ok(!b.tab() && !b.card());
  const snooze = +b.w.localStorage.getItem("rgp-snooze") - b.w.Date.now();
  assert.ok(snooze > 2.9 * 864e5 && snooze < 3.1 * 864e5, "3 days");
  assert.equal(b.w.sessionStorage.getItem("rgp-tab"), "x");
  assert.equal(b.ev("dismiss")[0].method, "tab_close");
  console.log("ok giftpop visitor (phone): first, tab, second, close");
}
{
  // the next page of the visit: the tab is waiting, and the second showing comes after 10 seconds there
  const ss = { "rgp-shows": "1", "rgp-tab": "1", "rgp-tab-at": String(Date.parse("2026-12-13T14:59:00")), "rgp-p1": "1", "rgp-pages": "1" };
  const b = browser("/our-story", { ss }); await wait(1300);
  assert.ok(b.tab() && !b.card(), "tucked away earlier: still in the corner");
  await b.go(12); assert.ok(!b.card(), "not in the first seconds of the next page"); await b.go(9); assert.ok(b.card(), "second showing on the next page");
  // a click to Amazon ends it for good
  const a = b.card().querySelector('[data-rgp-go="paperback"]'); a.addEventListener("click", (e) => e.preventDefault()); a.click(); await wait(110);
  assert.ok(b.w.localStorage.getItem("rgp-clicked") && !b.w.localStorage.getItem("rgp-snooze") && !b.tab() && !b.card(), "a click is not a no, and nothing is left on the page");
  assert.equal(b.ev("click")[0].destination, "paperback");
  { const c0 = b.ev("click")[0]; assert.equal(c0.placement, "giftpop_paperback"); assert.equal(c0.store, "amazon"); assert.equal(c0.engagement_type, "again"); assert.equal(c0.send_to, "G-XZGK9M350Q"); assert.equal(c0.show_number, 2); }   // the GA4 key event, with the property's registered dimensions
  // computers: the mouse leaving for the tabs brings the second showing early
  const c = browser("/", {}); await c.go(21); c.card().querySelector(".rgp-x").click(); await c.go(21);
  c.d.dispatchEvent(new c.w.MouseEvent("mouseout", { clientY: 0, relatedTarget: null })); await wait(110);
  assert.equal(c.ev("view").pop().popup_trigger, "exit_intent");
  // Dec 22 on: too late to promise the paperback, so Kindle leads and nothing says "before Christmas"
  const late = browser("/", { at: Date.parse("2026-12-23T09:00:00") }); await late.go(21);
  const lr = late.card();
  assert.ok(lr.querySelector('.rgp-go[data-rgp-go="kindle"]') && !/before Christmas/.test(lr.textContent), "late: Kindle first, no delivery promise");
  assert.match(lr.querySelector(".rgp-u").textContent, /^2 days until Christmas/);
  assert.equal(lr.querySelectorAll("a[href*='tag=rallytakesthe-20']").length, 5);
  assert.ok(lr.querySelector('.rgp-pg--cta a').href.startsWith("https://www.amazon.com/dp/B0HN8Z34LP?"), "late: the preview ends at Kindle");
  console.log("ok giftpop next page, click, exit intent, late");
}
{
  // when it stays away
  const quiet = async (path, opt, why) => { const b = browser(path, opt); await b.go(35); assert.ok(!b.d.getElementById("rgp") && !b.d.getElementById("rgp-m"), why); };
  await quiet("/", { ss: { "rgp-tab": "x" } }, "closed this visit");
  await quiet("/", { ls: { "rgp-snooze": String(Date.parse("2026-12-14T15:00:00")) } }, "snoozed");
  await quiet("/", { ls: { "rgp-closes": "3" } }, "closed three times");
  await quiet("/", { ls: { "rgp-clicked": "1" } }, "already clicked through");
  await quiet("/cart", {}, "cart");
  await quiet("/christmas-train-rides", {}, "train finder");
  await quiet("/christmas-train-rides/colorado/georgetown-loop-santa", { ss: { "rgp-tab": "1", "rgp-shows": "1" } }, "a ride page, even with the tab tucked away earlier");
  await quiet("/blog/christmas-train-ride-texas", {}, "old state post");
  await quiet("/ad-free", {}, "ad-free");
  await quiet("/weihnachtszuege", { html: '<html lang="en-US"><head></head><body><div id="page"><div lang="de">x</div></div></body></html>' }, "German train pages");
  await quiet("/trains-de-noel/alsace", {}, "French train pages");
  await quiet("/treni-di-natale", {}, "Italian train pages");
  // every other language gets it, in English
  { const de = browser("/weihnachtsmaerkte-deutschland", { html: '<html lang="en-US"><head></head><body><div id="page"><div lang="de">x</div></div></body></html>' }); await de.go(21);
    assert.ok(de.card() && de.d.getElementById("rgp").getAttribute("lang") === "en" && /Order Rally Takes the Train now/.test(de.card().textContent), "German page: the card, in English, marked lang=en");
    const fr = browser("/x?lang=fr", {}); await fr.go(21); assert.ok(fr.card(), "?lang=fr too"); }
  await quiet("/", { html: '<html lang="en-US" class="rtt-kids-mode"><head></head><body></body></html>' }, "kids mode");
  await quiet("/", { at: Date.parse("2026-12-26T12:00:00") }, "after Christmas");
  // something else open, or they are typing: it waits
  const b = browser("/", { html: '<html lang="en-US"><head></head><body><div id="ke-gate" style="display:block">gate</div></body></html>', before: (w) => { w.Element.prototype.getBoundingClientRect = function () { return { width: 300, height: 300, top: 0, left: 0 }; }; } });
  await b.go(35); assert.ok(!b.card(), "waits behind the email gate");
  const ty = browser("/", { html: '<html lang="en-US"><head></head><body><input id="q"></body></html>' }); ty.d.getElementById("q").focus();
  await ty.go(35); assert.ok(!ty.card(), "waits while they type");
  ty.d.getElementById("q").blur(); await ty.go(3); assert.ok(!ty.card(), "not the moment they stop: a pause first");
  await ty.go(8); assert.ok(ty.card(), "then opens");
  // the Christmas Live bell: ours waits while the bell's card is open, and holds the bell's card while ours is
  const bl = browser("/", { html: '<html lang="en-US"><head></head><body><div class="rtb open">bell<div class="rtn">card</div></div></body></html>', before: (w) => { w.__bellH = 420; w.Element.prototype.getBoundingClientRect = function () { return { width: 58, height: this.className === "rtn" ? w.__bellH : 58, top: 0, left: 0 }; }; } });
  await bl.go(35); assert.ok(!bl.card(), "waits while the bell's card is open");
  bl.d.querySelector(".rtb").classList.remove("open"); await bl.go(9); assert.ok(bl.card(), "opens once the bell's card has been closed a while");
  assert.ok(bl.d.getElementById("rgp").hasAttribute("data-rtl-hold"), "and tells the bell to hold its card");
  // the older email pop-up (other languages) opens while ours is up: ours steps aside into the corner
  { const v8 = bl.d.createElement("div"); v8.id = "rxp"; v8.className = "on"; v8.setAttribute("aria-modal", "true"); bl.d.body.appendChild(v8); await bl.go(3);
    assert.ok(!bl.card() && bl.tab() && bl.ev("minimize").pop().method === "yield", "yields to another pop-up"); v8.remove();
    bl.tab().querySelector(".rgp-mo").click(); await wait(200); assert.ok(bl.card()); }
  bl.card().querySelector(".rgp-x").click(); await wait(110);
  assert.ok(bl.d.getElementById("rgp").hasAttribute("data-rtl-hold"), "still holding just after it is tucked away");
  // the slim strip the bell opens by itself on a first visit stays until closed: ours does not wait for that
  const st = browser("/", { html: '<html lang="en-US"><head></head><body><div class="rtb open">bell<div class="rtn">strip</div></div></body></html>', before: (w) => { w.Element.prototype.getBoundingClientRect = function () { return { width: 58, height: this.className === "rtn" ? 62 : 58, top: 0, left: 0 }; }; } });
  await st.go(21); assert.ok(st.card(), "opens over the bell's slim strip");
  console.log("ok giftpop quiet");
}
{
  // a long guide, not scrolled at all: still by 10 seconds. And the time the page took to load counts.
  const tall = (w) => { Object.defineProperty(w.Element.prototype, "scrollHeight", { get: () => 20000 }); };
  const a = browser("/christmas-events-for-kids", { before: tall });
  await a.go(29); assert.ok(!a.card(), "long page, no scrolling: not at 29 seconds");
  await a.go(1.5); assert.ok(a.card(), "but by 30");
  const s = browser("/christmas-events-for-kids", { before: (w) => { tall(w); w.performance.now = () => 5000; } });
  await s.go(4); assert.ok(!s.card(), "a slow page: never in the script's first 5 seconds");
  await s.go(20); assert.ok(!s.card()); await s.go(2); assert.ok(s.card(), "30 seconds after the page started, not after the script did");
  const px = browser("/christmas-events-for-kids", { before: (w) => { tall(w); Object.defineProperty(w, "scrollY", { get: () => 700 }); } });
  await px.go(19); assert.ok(!px.card()); await px.go(1.5); assert.ok(px.card(), "700px down a long page counts as scrolled: 20 seconds");
  // ?rgp=show opens it at once, whatever is stored
  const f = browser("/?rgp=show", { ls: { "rgp-clicked": "1", "rgp-closes": "3" }, ss: { "rgp-tab": "x" } }); await wait(1100);
  assert.ok(f.card() && !f.w.localStorage.getItem("rgp-clicked"), "?rgp=show");
  // turning the pages (reduced motion: they switch at once; with motion the same turn runs under the peel)
  for (const calm of [true, false]) {
    const k = browser("/?rgp=show", { calm }); await wait(1100);
    const r = k.card(), lab = () => r.querySelector("[data-rgp-label]").textContent, nx = r.querySelectorAll("[data-rgp-turn]")[1], pv = r.querySelectorAll("[data-rgp-turn]")[0];
    assert.equal(lab(), "Title page");
    nx.click(); await wait(calm ? 30 : 1500);
    assert.equal(lab(), "Page 1 of 7", "next turns the title page (calm " + calm + ")");
    nx.click(); await wait(calm ? 30 : 1500);
    assert.equal(lab(), "Page 2 of 7");
    assert.ok(!r.querySelector(".rgp-curl") && !r.querySelector(".is-peeling"), "the peel cleans up after itself");
    assert.equal(k.ev("preview").length, 1, "GA4 hears the first turn");
    r.querySelector(".rgp-book").dispatchEvent(new k.w.KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true })); await wait(calm ? 30 : 1500);
    assert.equal(lab(), "Page 1 of 7", "the left arrow key turns back");
    if (calm) {
      pv.click(); await wait(30); assert.equal(lab(), "Title page"); assert.ok(pv.disabled, "nothing before the title page");
      for (let i = 0; i < 8; i++) { nx.click(); await wait(20); }
      assert.equal(lab(), "The rest of the ride"); assert.ok(nx.disabled && k.ev("preview_end").length === 1);
      assert.ok(!r.querySelector('.rgp-pg--cta a').hasAttribute("tabindex"), "the last page's button can be reached now");
      // Google Analytics: one event per page the first time it comes up, and how far they got when the card closes
      assert.deepEqual(k.ev("page_turn").map((e) => e.method), ["page_2", "page_3", "page_4", "page_5", "page_6", "page_7", "last_page"], "each page once, going back does not count again");
      assert.deepEqual(k.ev("page_turn").map((e) => e.value), [2, 3, 4, 5, 6, 7, 8]);
      r.querySelector(".rgp-x").click(); await wait(60);
      const dn = k.ev("preview_done"); assert.ok(dn.length === 1 && dn[0].method === "read_all_7" && dn[0].pages_read === 7 && dn[0].value === 7, "the summary on closing");
    } else {
      r.querySelector(".rgp-x").click(); await wait(60);
      assert.equal(k.ev("preview_done")[0].method, "read_2_pages", "stopped at page 2");
      k.tab().querySelector(".rgp-mo").click(); await wait(200); k.card().querySelector(".rgp-x").click(); await wait(60);
      assert.equal(k.ev("preview_done").length, 1, "reopened and closed without reading further: not counted twice");
    }
  }
  // left alone, the book turns its title page by itself, then waits; that is not the reader turning a page
  { const au = browser("/?rgp=show", {}); await wait(1000); const lab = () => au.card().querySelector("[data-rgp-label]").textContent;
    assert.equal(lab(), "Title page"); await wait(3200);
    assert.equal(lab(), "Page 1 of 7", "the first page turns by itself");
    assert.ok(au.ev("preview").length === 0 && au.ev("page_turn").length === 0, "and GA4 does not count it as a turn");
    const st = browser("/?rgp=show", { calm: true }); await wait(3600); assert.equal(st.card().querySelector("[data-rgp-label]").textContent, "Title page", "reduced motion: nothing moves by itself"); }
  console.log("ok giftpop page turning");
  // the corner tab is there from the first page, before the card has opened by itself; a tap opens the card
  { const ct = browser("/christmas-events/denver-co", { mobile: true }); await wait(900); assert.ok(!ct.tab(), "not in the first moments");
    await wait(2500); assert.ok(ct.tab() && !ct.card(), "then Get the book sits in the corner");
    assert.match(ct.tab().textContent, /Get the book/);
    ct.tab().querySelector(".rgp-mo").click(); await wait(200);
    assert.ok(ct.card() && !ct.d.getElementById("rgp").classList.contains("sm") && ct.ev("view")[0].popup_trigger === "tab", "a tap opens the whole card");
    const off = browser("/christmas-train-rides", {}); await wait(3400); assert.ok(!off.d.getElementById("rgp-m"), "no tab on the train pages");
    const sn = browser("/", { ls: { "rgp-snooze": String(Date.parse("2026-12-14T15:00:00")) } }); await wait(3400); assert.ok(!sn.d.getElementById("rgp-m"), "nor for someone who closed the tab"); }
  // as the site runs it (Dec 14): the card never opens by itself; the corner tab is the way in
  { const q = browser("/christmas-events/denver-co", { auto: false, fastTab: true }); await q.go(40); await q.go(200);
    assert.ok(!q.card() && q.tab() && q.ev("view").length === 0, "minutes on the page: no card by itself, the tab is there");
    q.d.dispatchEvent(new q.w.MouseEvent("mouseout", { clientY: 0, relatedTarget: null })); await wait(120); assert.ok(!q.card(), "nor when the mouse leaves");
    q.tab().querySelector(".rgp-mo").click(); await wait(200);
    assert.ok(q.card() && q.ev("view")[0].popup_trigger === "tab", "a click on the tab opens it");
    q.card().querySelector(".rgp-x").click(); await wait(150); await q.go(400); assert.ok(!q.card() && q.tab(), "closed: it stays closed, the tab stays");
    const ph = browser("/", { auto: false, fastTab: true, mobile: true }); await ph.go(60); assert.ok(!ph.card() && ph.tab(), "phones too");
    ph.tab().querySelector(".rgp-mo").click(); await wait(200); assert.ok(ph.card() && !ph.d.getElementById("rgp").classList.contains("sm"), "a tap opens the whole card");
    const nx = browser("/our-story", { auto: false, fastTab: true, ss: { "rgp-shows": "1", "rgp-tab": "1", "rgp-tab-at": "1", "rgp-p1": "1", "rgp-pages": "1" } }); await nx.go(60); assert.ok(!nx.card(), "nor on a later page");
    const fs = browser("/?rgp=show", { auto: false }); await wait(1100); assert.ok(fs.card(), "?rgp=show still opens it for checking"); }
  console.log("ok giftpop tap to open");
  console.log("ok giftpop corner tab from the start");
  console.log("ok giftpop first showing by 10 seconds");
}
console.log("giftpop tests passed");
process.exit(0);
