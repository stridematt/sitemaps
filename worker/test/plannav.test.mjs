// Dec 14 2026 (Matt: "move my christmas plan to the header menu and not load it on the page unless they click on it.
// Have the text be start my christmas plan"): the planner core loads only after the header item is clicked, for a
// parent who already has a plan, from a shared plan link, or on Christmas Live.
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { PLAN_LOADER } from "../src/plan.js";
import { HN_HTML as HN_OFF } from "../src/headnav.js";
// these tests cover the header with My Christmas plan on (src/plan.js PLAN_ON; off since Dec 29 2026)
const HN_HTML = HN_OFF.replace("PLAN=false", "PLAN=true");

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const HEADER = `<header id="header"><div class="header-display-desktop"><nav class="header-nav"><div class="header-nav-list"><div class="header-nav-item"><a href="/christmas-live-around-the-world">Live</a></div><div class="header-nav-item"><a href="/christmas-events-for-kids">Christmas Events</a></div><div class="header-nav-item"><a href="/our-story">Our Story</a></div></div></nav><div class="header-actions"></div></div></header>
<div class="header-menu"><div data-folder="root"><div class="header-menu-nav-wrapper"><div class="header-menu-nav-item"><a href="/christmas-events-for-kids">Christmas Events</a></div><div class="header-menu-nav-item"><a href="/our-story">Our Story</a></div></div></div></div>`;
const CARD = `<section class="rtt-pe-ride" data-cal='{"n":"Tree lighting","d":[["2026-12-20","17:00","19:00",""]]}'><h3>Tree lighting</h3></section>`;

async function page(path, body, { lang = "en-US", setup, noPlan } = {}) {
  const dom = new JSDOM(`<!doctype html><html lang="${lang}" class="rtt-ss-on"><head></head><body>${HEADER}${body}${noPlan ? "" : PLAN_LOADER}${HN_HTML}</body></html>`,
    { url: "https://www.rallytakesthetrain.com" + path, runScripts: "dangerously", beforeParse(w) { w.gtag = (...a) => (w.__ev = w.__ev || []).push(a); if (setup) setup(w); } });
  await wait(30);
  return dom.window;
}
const core = (w) => w.document.querySelector('script[src*="rtt-plan-core"]');

{
  const w = await page("/christmas-events/new-york-ny", CARD);
  const d = w.document;
  assert.ok(!core(w), "an events page no longer loads the planner by itself");
  // Dec 14 2026 (Matt): the pill before Christmas Live is the Christmas Eve Countdown; the plan moved into More
  const pill = d.querySelector('#header .rtt-hn-live > [data-pass-nav="row"] a');
  assert.ok(pill && pill.getAttribute("href") === "/blog/how-to-watch-harry-potter", "computer header: the Hogwarts Express pill sits before Christmas Live (Dec 24 2026)");
  assert.ok(pill.parentNode.nextElementSibling.querySelector('a[href^="/christmas-live"]'), "then Christmas Live");
  assert.ok(!d.querySelector('[data-plan-nav="row"]'), "no plan pill in the row");
  const row = d.querySelector('#header .rtt-hn-pop > [data-plan-nav="more"] a');
  assert.ok(row, "computer header: the plan is the last link in More");
  assert.equal(row.textContent, "Start my Christmas plan");
  const menu = d.querySelector('.header-menu [data-plan-nav="menu"]');
  assert.ok(menu && menu.nextElementSibling.hasAttribute("data-pass-nav") && menu.previousElementSibling.hasAttribute("data-cd-nav") && menu.previousElementSibling.previousElementSibling.textContent === "Harry Potter Christmas", "phone menu: countdown then the plan after the main sections, before Remove Ads");
  assert.equal(menu.textContent, "Start my Christmas plan");
  row.click();
  assert.ok(core(w), "a click loads the planner");
  assert.equal(w.localStorage.getItem("rtt-plan-on"), "1", "and keeps it on for the next pages");
  assert.ok((w.__ev || []).some((e) => e[1] === "plan_nav_start" && e[2].where === "more"), "the click is tracked");
  console.log("ok - click loads the planner");
}
{
  const w = await page("/our-story", "", { setup: (w) => w.localStorage.setItem("rtt-plan-on", "1") });
  assert.ok(core(w), "a parent who started a plan gets it on every page");
  const w2 = await page("/our-story", "", { setup: (w) => w.localStorage.setItem("rtt-plan-v1", JSON.stringify({ v: 1, items: { a: { k: "a" } } })) });
  assert.ok(core(w2), "and so does one with an event in it");
  assert.equal(w2.document.querySelector("[data-plan-nav] a").textContent, "My Christmas plan", "the item names their plan");
  const w3 = await page("/our-story", "");
  assert.ok(!core(w3), "no plan, no click: nothing loads");
  console.log("ok - started and existing plans");
}
{
  const w = await page("/christmas-events/new-york-ny?plan=x", CARD);
  assert.ok(core(w), "a shared plan link opens the planner");
  const w2 = await page("/our-story#christmas-plan", "");
  assert.ok(core(w2), "#christmas-plan starts it (for emails and links)");
  const w3 = await page("/christmas-live-around-the-world", "");
  assert.ok(!core(w3), "Christmas Live does not load it (Dec 18 2026: the player has Search events instead)");
  const w4b = await page("/christmas-live-around-the-world?plan=x", "");
  assert.ok(!core(w4b), "not even with a plan link: nothing of the plan on Christmas Live");
  const w5 = await page("/christmas-train-rides", "", { noPlan: true });
  const a5 = w5.document.querySelector('[data-plan-nav="more"] a');
  assert.equal(a5.getAttribute("href"), "/christmas-events-for-kids#christmas-plan", "no planner here: the item starts it on the events hub");
  const w4 = await page("/fr/noel", "", { lang: "fr-FR" });
  assert.ok(!w4.document.querySelector("[data-plan-nav]"), "English pages only");
  console.log("ok - links, Christmas Live, languages");
}
{
  const w = await page("/christmas-events/x/this-weekend", `<div><button data-wk-plan="a">Add</button></div>`);
  assert.ok(!core(w));
  w.document.querySelector("[data-wk-plan]").click();
  assert.ok(core(w), "a weekend page's own Add button starts the planner");
  console.log("ok - weekend Add buttons");
}
