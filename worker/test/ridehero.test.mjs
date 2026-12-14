// The ride page photo carousel (trRideHero, Dec 14 2026): two photos at a time, moving on its own, built to the
// WAI-ARIA carousel pattern. Run: node test/ridehero.test.mjs
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import * as TR from "../src/trains.js";

let n = 0; const ok = (m) => { n++; console.log("ok", m); };
const t = { id: "pa-x", name: "Santa Express", town: "Elizabethtown", railroad: "Star Barn", st: "PA" };
const ph = (k) => Array.from({ length: k }, (_, i) => ({ file: `pa-x-v2-${i + 1}`, w: 1280, h: 853, alt: `Photo ${i + 1} of the train` }));

{ const h = TR.trRideHero(t, { photos: ph(1) });
  assert.ok(h.includes('class="rtt-rh"') && !h.includes("rtt-rh--car") && !h.includes("rtt-rh-js"), "one photo: no carousel");
  ok("one photo: the single hero photo, nothing moves"); }

{ const h = TR.trRideHero(t, { photos: ph(2) });
  assert.ok(h.includes("rtt-rh--car") && !h.includes("data-rh-play") && !h.includes("rtt-rh-js"), "two photos: both show, nothing moves");
  ok("two photos: both side by side, no motion and no controls"); }

{ const h = TR.trRideHero(t, { photos: ph(5) });
  assert.ok(h.includes('aria-roledescription="carousel"') && h.includes('aria-label="Photos of Santa Express"'));
  assert.equal((h.match(/aria-roledescription="slide"/g) || []).length, 5);
  assert.ok(h.includes('aria-label="1 of 5"') && h.includes('aria-label="5 of 5"'));
  assert.ok(h.indexOf("data-rh-play") < h.indexOf('data-rh-step="-1"'), "Pause comes first in the controls");
  assert.ok(h.includes('aria-label="Pause the photo slideshow"') && h.includes('aria-label="Previous photo"') && h.includes('aria-label="Next photo"'));
  assert.equal((h.match(/fetchpriority="high"/g) || []).length, 1, "only the first photo is high priority");
  assert.equal((h.match(/loading="lazy"/g) || []).length, 3, "photos 3 to 5 load lazily");
  assert.ok(h.includes("-960.webp 960w") && h.includes('sizes="(max-width:760px) 50vw, 390px"'));
  assert.ok(h.includes('data-md-hero="3"'), "each photo opens the viewer at itself");
  ok("five photos: carousel and slide labels, Pause first, lazy photos after the first two, each opens the viewer");

  for (const rm of [false, true]) {
    let iv = null;
    const dom = new JSDOM(`<!doctype html><body><div data-tr-ride="pa-x">${h}</div></body>`, { runScripts: "dangerously",
      beforeParse(w) { w.matchMedia = (q) => ({ matches: rm && /reduce/.test(q) }); w.setInterval = (f) => { iv = f; return 1; }; w.gtag = () => {}; } });
    const w = dom.window, P = w.document.querySelector("[data-rh-play]"), T = w.document.querySelector(".rtt-rh__tr");
    assert.ok(iv, "a timer is set");
    assert.equal(P.getAttribute("aria-label"), rm ? "Play the photo slideshow" : "Pause the photo slideshow", "reduced motion starts paused");
    assert.equal(T.getAttribute("aria-live"), rm ? "polite" : "off");
    if (!rm) { P.click(); assert.equal(P.getAttribute("aria-label"), "Play the photo slideshow"); assert.equal(P.querySelector("span").textContent, "Play"); assert.equal(T.getAttribute("aria-live"), "polite"); }
  }
  ok("Pause and Play switch the label and live region; reduced motion never starts moving"); }

{ const css = TR.TR_SB_CSS;
  assert.ok(css.includes(".rtt-rh--car .rtt-rh__tr{display:flex") && css.includes("scroll-snap-type:x mandatory"));
  assert.ok(/\.rtt-rh__cb,\.rtt-rh__all\{[^}]*min-width:44px;min-height:44px/.test(css), "controls are at least 44 px");
  assert.ok(css.includes("prefers-reduced-motion"));
  assert.ok(TR.TR_MD_JS.includes('h.getAttribute("data-md-hero")'), "the viewer opens at the tapped photo");
  ok("styles load with the top of the page; 44 px controls; the viewer opens at the tapped photo"); }

console.log(`ridehero: ${n} checks passed`);
