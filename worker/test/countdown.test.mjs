// Dec 14 2026 (Matt: "i dont like the star how about a countdown timer to christmas eve instead calculated against the
// users local time zone or pst"): the header pill counts down to 12:00 AM on Dec 24 in the visitor's time zone (Pacific
// when the browser gives none), ticks every second, says "It's Christmas Eve!" on the day and rolls to next year after
// Dec 25. "Rally's Christmas Countdown" in the row is "Decorating?" to the decorations guide.
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { HN_HTML, hnInject } from "../src/headnav.js";

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const HEADER = `<header id="header"><div class="header-display-desktop"><nav class="header-nav"><div class="header-nav-list">
<div class="header-nav-item header-nav-item--collection"><a href="/christmas-live-around-the-world">Live</a></div>
<div class="header-nav-item header-nav-item--collection"><a href="/christmas-events-for-kids">Christmas Events</a></div>
<div class="header-nav-item header-nav-item--collection"><a href="/christmas-eve-tracker">Rally's Christmas Countdown</a></div>
<div class="header-nav-item header-nav-item--collection"><a href="/our-story">Our Story</a></div></div></nav><div class="header-actions"></div></div></header>
<div class="header-menu"><div data-folder="root"><div class="header-menu-nav-wrapper">
<div class="container header-menu-nav-item"><a href="/christmas-events-for-kids">Christmas Events</a></div>
<div class="container header-menu-nav-item"><a href="/christmas-eve-tracker"><div class="header-menu-nav-item-content">Rally's Christmas Countdown</div></a></div>
<div class="container header-menu-nav-item"><a href="/our-story">Our Story</a></div></div></div></div>`;

// now: a fixed instant; tz: false makes Intl report no time zone (the Pacific fallback)
async function page(path, now, { tz = true } = {}) {
  const dom = new JSDOM(`<!doctype html><html lang="en-US" class="rtt-ss-on"><head></head><body>${HEADER}${HN_HTML}</body></html>`,
    { url: "https://www.rallytakesthetrain.com" + path, runScripts: "dangerously", pretendToBeVisual: true, beforeParse(w) {
      const RealDate = w.Date, t0 = now, start = RealDate.now();
      class FakeDate extends RealDate { constructor(...a) { if (a.length) super(...a); else super(t0 + (RealDate.now() - start)); } static now() { return t0 + (RealDate.now() - start); } }
      w.Date = FakeDate;
      if (!tz) { const R = w.Intl.DateTimeFormat; w.Intl.DateTimeFormat = function () { const f = R.apply(this, arguments); return { resolvedOptions: () => ({ ...f.resolvedOptions(), timeZone: "" }) }; }; }
      w.gtag = (...a) => (w.__ev = w.__ev || []).push(a);
    } });
  await wait(30);
  OPEN.push(dom.window);
  return dom.window;
}
const OPEN = [];
const chip = (w, where = "row") => w.document.querySelector(`[data-cd-nav="${where}"] .rtt-cd-t`).textContent;

{ // the test machine runs in some zone; local midnight Dec 24 minus 9d 2h 3m 4s
  const end = new Date(2026, 11, 24, 0, 0, 0).getTime();
  const w = await page("/our-story", end - ((9 * 24 + 2) * 3600 + 3 * 60 + 4) * 1000 - 500);
  // Dec 16 2026 (Matt): the countdown is the row's last link, "Christmas Countdown - Watch Live"; the pill before
  // Christmas Live is "Get Christmas Lifetime Pass" to /ad-free
  const d = w.document, pill = d.querySelector('#header .header-nav-list [data-cd-nav="row"]');
  assert.ok(pill.classList.contains("rtt-hn-tw") && pill.classList.contains("rtt-cd-nav") && !pill.classList.contains("rtt-plan-nav"), "a link in the row, not a pill");
  const a = pill.querySelector("a");
  assert.equal(a.getAttribute("href"), "/christmas-eve-tracker");
  assert.equal(a.querySelector("span").textContent, "Christmas Countdown - Watch Live");
  const pass = d.querySelector('#header .rtt-hn-live > [data-pass-nav="row"]');
  assert.ok(pass.classList.contains("rtt-plan-nav") && pass.nextElementSibling.querySelector('a[href^="/christmas-live"]'), "the pass pill keeps the pill's look, before Christmas Live");
  assert.equal(pass.querySelector("a").getAttribute("href"), "/ad-free");
  assert.equal(pass.textContent, "Get Christmas Event Lifetime Pass");
  assert.equal(pass.querySelector(".rtt-ps-w").textContent, "Christmas Event ", "the words that drops below 1,600px");
  assert.equal(d.querySelector('.header-menu [data-pass-nav="menu"]').textContent, "Get Christmas Event Lifetime Pass");
  pass.querySelector("a").addEventListener("click", (e) => e.preventDefault()); pass.querySelector("a").click();
  assert.ok(w.__ev.some((e) => e[1] === "nav_pass_click" && e[2].where === "row"), "pass clicks are tracked");
  assert.equal(chip(w), "9d 02:03:04", "days, hours, minutes and seconds");
  assert.equal(a.getAttribute("aria-label"), "Christmas Countdown - Watch Live: 9 days to go", "screen readers hear words, not a ticking number");
  assert.equal(pill.querySelector(".rtt-cd-t").getAttribute("aria-hidden"), "true");
  assert.ok(chip(w, "menu").startsWith("9d 02:03:0"), "the phone menu has it too");
  await wait(1100);
  assert.notEqual(chip(w), "9d 02:03:04", "it ticks");
  a.addEventListener("click", (e) => e.preventDefault()); a.click();
  assert.ok(w.__ev.some((e) => e[1] === "nav_countdown_click" && e[2].where === "row"), "clicks are tracked");
  console.log("ok - countdown in the visitor's time zone");
}
{ // no time zone from the browser: Pacific. 1 hour 5 minutes before midnight Pacific on Dec 24
  const w = await page("/our-story", Date.parse("2026-12-24T00:00:00-08:00") - 65 * 60 * 1000 - 500, { tz: false });
  assert.equal(chip(w), "01:05:00", "Pacific midnight, no days part under a day");
  assert.equal(w.document.querySelector('[data-cd-nav="row"] a').getAttribute("aria-label"), "Christmas Countdown - Watch Live: 1 hour 5 minutes to go");
  console.log("ok - Pacific fallback");
}
{ // on Christmas Eve, then after Christmas it counts to next year
  const w = await page("/our-story", new Date(2026, 11, 24, 15, 0, 0).getTime());
  assert.equal(chip(w), "It's Christmas Eve!");
  const w2 = await page("/our-story", new Date(2026, 11, 26, 0, 0, 0).getTime());
  assert.match(chip(w2), /^362d 23:59:5\d$/, "Dec 26 2026 to Dec 24 2027 (363 days, less the moments the page took to load)");
  console.log("ok - the day itself and the roll to next year");
}
{ // Decorating? in the row and the phone menu, current page on the guide, never the countdown
  const w = await page("/gift-guides/best-christmas-decorations", new Date(2026, 11, 14).getTime());
  const d = w.document;
  const row = d.querySelector('.header-nav-list a[href="/gift-guides/best-christmas-decorations"]');
  assert.equal(row.textContent, "Decorating?");
  assert.ok(row.parentNode.classList.contains("header-nav-item--active") && row.getAttribute("aria-current") === "page");
  assert.equal(d.querySelector('.header-menu a[href="/gift-guides/best-christmas-decorations"]').textContent, "Decorating?");
  assert.equal(d.querySelectorAll('.header-nav-list > .header-nav-item > a[href="/christmas-eve-tracker"]').length, 1, "one tracker link in the row, the new one");
  const w2 = await page("/christmas-eve-tracker", new Date(2026, 11, 14).getTime());
  const p2 = w2.document.querySelector('[data-cd-nav="row"]');
  assert.ok(p2.classList.contains("header-nav-item--active") && p2.querySelector("a").getAttribute("aria-current") === "page", "the link is the current page on the tracker");
  assert.ok(!w2.document.querySelector('a[href="/gift-guides/best-christmas-decorations"]').parentNode.classList.contains("header-nav-item--active"));
  console.log("ok - Decorating? in the row and the menu");
}
{ // the served markup already says Decorating? (Squarespace's whitespace inside the tag), footer links untouched
  const sq = `<html><head></head><body><header id="header"><div class="header-display-desktop"><div class="header-nav-item"><a href="/christmas-eve-tracker"
        data-animation-role="header-element"

      >
        Rally&#39;s Christmas Countdown
      </a></div><a href="/christmas-eve-tracker"
              >
                <div class="header-menu-nav-item-content">
                  Rally's Christmas Countdown
                </div></a></div></header><footer><a href="/christmas-eve-tracker">Rally’s Christmas Countdown</a></footer></body></html>`;
  const o = hnInject(sq, "/our-story");
  assert.equal((o.match(/>Decorating\?</g) || []).length, 2, "desktop and phone menu links");
  assert.match(o, /<footer><a href="\/christmas-eve-tracker">Rally’s Christmas Countdown<\/a><\/footer>/, "the footer keeps the tracker link");
  console.log("ok - served header markup");
}

OPEN.forEach((w) => w.close()); // the countdown ticks while a page is visible
