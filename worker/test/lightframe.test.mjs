// FareHarbor booking stays on the ride page (Dec 7 2026): Lightframe on wider screens, our own full-screen sheet on
// phones. Run: node test/lightframe.test.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { JSDOM } from "jsdom";
const src = readFileSync(new URL("../src/trains.js", import.meta.url), "utf8");
const lf = src.slice(src.indexOf("var TR_LF = `") + 13, src.indexOf("`;", src.indexOf("var TR_LF = `")));
const js = lf.match(/<script id="rtt-lf-js">([\s\S]*?)<\/script>/)[1];
const HREF = "https://fareharbor.com/embeds/book/arkansasandmissourirailroad/items/632542/?asn=fhdn&asn-ref=rallytakesthetrain-usd&ref=rallytakesthetrain-usd";
const page = (w, touch) => {
  const dom = new JSDOM(`<!doctype html><body><div data-tr-ride="ar-vanburen"></div><a id="b" data-tix-go href="${HREF}" target="_blank">Book</a></body>`, { runScripts: "outside-only", url: "https://www.rallytakesthetrain.com/christmas-train-rides/arkansas/holiday-express-pajama-train-van-buren" });
  const win = dom.window, ev = []; if (touch) Object.defineProperty(win.navigator, "maxTouchPoints", { value: 5 }); Object.defineProperty(win, "innerWidth", { value: w }); win.matchMedia = (q) => ({ matches: w >= 761 && /min-width:761px/.test(q) }); win.gtag = (...a) => ev.push(a);
  win.eval(js); return { win, doc: win.document, ev };
};
// phone: the booking opens in a sheet on the page, with the tracking, and closes back to the ride
{ const { win, doc, ev } = page(390);
  const a = doc.getElementById("b"), click = new win.MouseEvent("click", { bubbles: true, cancelable: true });
  a.dispatchEvent(click);
  assert.ok(click.defaultPrevented, "the link does not leave the page");
  const sh = doc.getElementById("rtt-fhm"); assert.ok(sh && !sh.hidden);
  assert.equal(sh.querySelector("iframe").getAttribute("src"), HREF, "the same link, referral tags and all");
  assert.equal(sh.querySelector(".rtt-fhm__nt").getAttribute("href"), HREF);
  assert.ok(ev.some((e) => e[1] === "train_ticket_click" && e[2].lightframe === "phone_sheet" && e[2].from === "hero" && e[2].ride === "ar-vanburen"));
  sh.querySelector(".rtt-fhm__x").dispatchEvent(new win.MouseEvent("click", { bubbles: true }));
  assert.ok(sh.hidden && doc.documentElement.style.overflow === "");
  console.log("ok   phone: FareHarbor opens in the sheet and closes back to the ride"); }
// wide screen: no sheet; FareHarbor's Lightframe script is requested
{ const { doc } = page(1200);
  assert.ok(!doc.getElementById("rtt-fhm"));
  assert.ok([...doc.querySelectorAll("script")].some((s) => /fareharbor\.com\/embeds\/api\/v1\//.test(s.src)));
  console.log("ok   wide: FareHarbor Lightframe"); }
// tablet (touch, 810 px): FareHarbor's Lightframe would replace the page here, so it gets the sheet, referral tags intact
{ const { win, doc, ev } = page(810, true);
  const a = doc.getElementById("b"), click = new win.MouseEvent("click", { bubbles: true, cancelable: true });
  a.dispatchEvent(click);
  assert.ok(click.defaultPrevented);
  const sh = doc.getElementById("rtt-fhm"); assert.ok(sh && !sh.hidden);
  assert.equal(sh.querySelector("iframe").getAttribute("src"), HREF);
  assert.ok(ev.some((e) => e[1] === "train_ticket_click" && e[2].lightframe === "phone_sheet"));
  console.log("ok   tablet: touch screen under 1100 px gets the sheet"); }
// wide touch screen (1180 px iPad landscape, touch laptops): FareHarbor's Lightframe
{ const { doc } = page(1180, true); assert.ok(!doc.getElementById("rtt-fhm")); console.log("ok   wide touch: FareHarbor Lightframe"); }
console.log("4 lightframe tests passed");
