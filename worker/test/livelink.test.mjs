import assert from "node:assert/strict";
import { globeIndex, liveFor, liveCardHtml, liveLinks, livePage, pagePlace, liveGifts } from "../src/livelink.js";
let n = 0; const t = (name, fn) => { fn(); n++; console.log("ok", name); };
const G = globeIndex({ cities: [
  { hub: "encinitas-ca", city: "Encinitas", lat: 33.04, lng: -117.29, n: 3 }, { hub: "del-mar-ca", city: "Del Mar", lat: 32.96, lng: -117.27, n: 5 },
  { hub: "coronado-ca", city: "Coronado", lat: 32.69, lng: -117.18, n: 6 }, { hub: null, city: "Bergheim", lat: 50.96, lng: 6.64, n: 8 }, { hub: "empty-ca", city: "Empty", lat: 33.1, lng: -117.3, n: 0 }] });
t("index keeps cities with a hub and videos", () => { assert.equal(G.list.length, 3); assert.ok(!G.by.has("empty-ca")); });
t("own city first, then the event slug's city, then the closest within 40 miles", () => {
  assert.deepEqual(liveFor(G, { slug: "encinitas-ca" }), { hub: "encinitas-ca", city: "Encinitas", n: 3, near: false, mi: 0 });
  assert.equal(liveFor(G, { evslug: "lightscape-encinitas-ca" }).hub, "encinitas-ca");
  assert.equal(liveFor(G, { slug: "solana-beach-ca", lat: 32.99, lng: -117.27 }).hub, "del-mar-ca");
  const far = liveFor(G, { slug: "chula-vista-ca", lat: 32.64, lng: -117.08 }); assert.equal(far.hub, "coronado-ca"); assert.ok(far.near && far.mi > 3);
  assert.equal(liveFor(G, { slug: "boise-id", lat: 43.6, lng: -116.2 }), null);
});
t("card words: in the city, or near it with the city and distance", () => {
  const a = liveCardHtml(liveFor(G, { slug: "encinitas-ca" }), "Encinitas", "city_top");
  assert.match(a, /Watch Christmas happen live in Encinitas/); assert.match(a, /href="\/christmas-live-around-the-world\?city=encinitas-ca"/); assert.match(a, /3 videos/);
  const b = liveCardHtml(liveFor(G, { slug: "chula-vista-ca", lat: 32.64, lng: -117.08 }), "Chula Vista", "city_top");
  assert.match(b, /Watch Christmas happen live near Chula Vista/); assert.match(b, /In Coronado, \d+ mi away/);
  assert.ok(!/[—–!]|magical/i.test(a + b));
});
t("every Christmas Live link opens on the city", () => {
  const o = liveLinks('<a href="/christmas-live-around-the-world">a</a><a href="https://www.rallytakesthetrain.com/christmas-live-around-the-world/">b</a><a href="/christmas-live-around-the-world?x=1">c</a>', { hub: "del-mar-ca" });
  assert.equal((o.match(/\?city=del-mar-ca/g) || []).length, 2); assert.ok(o.includes("?x=1"));
});
t("city page: card after the lede, links rewritten; event page: card in the hero; other languages and other pages untouched", () => {
  const city = `<html lang="en-US"><head></head><body><div class="rtt-post"><p class="rtt-post__lede">Lede</p></div><section class="rtt-ag" data-city="Encinitas"></section><a href="/christmas-live-around-the-world">x</a></body></html>`;
  const o = livePage(city, "/christmas-events/encinitas-ca", G);
  assert.ok(o.indexOf('class="rtt-golive"') > o.indexOf("Lede")); assert.ok(o.includes('?city=encinitas-ca">x')); assert.ok(o.includes('id="rtt-golive-css"')); assert.equal(livePage(o, "/christmas-events/encinitas-ca", G), o);
  const ev = `<html lang="en-US"><head></head><body><article class="rvx" id="rvx" data-city="San Diego"><div class="rvx-hero"><p class="rvx-micro">m</p></div></article></body></html>`;
  const e = livePage(ev, "/christmas-events/lightscape-encinitas-ca", G); assert.match(e, /<p class="rvx-micro">m<\/p><a class="rtt-golive"[^>]*data-rtt-live-cta="event_top"/); assert.match(e, /live in Encinitas/);
  const e2 = livePage(ev, "/christmas-events/holiday-parade-on-highway-101-ca", G, { name: "San Marcos", lat: 33.14, lng: -117.17 }); assert.match(e2, /live near San Marcos<\/b><small>In Encinitas, \d+ mi away/);
  assert.equal(livePage(city.replace('lang="en-US"', 'lang="de-DE"'), "/christmas-events/encinitas-ca", G), city.replace('lang="en-US"', 'lang="de-DE"'));
  const state = `<html lang="en-US"><head></head><body><p class="rtt-post__lede">x</p></body></html>`; assert.equal(livePage(state, "/christmas-events/california", G), state);
});
t("page place: event pages never take the metro name", () => { const q = pagePlace('<article id="rvx" data-city="San Diego"></article>', "/christmas-events/lightscape-encinitas-ca"); assert.equal(q.name, undefined); assert.equal(q.evslug, "lightscape-encinitas-ca"); });
t("rows: each event's Watch live opens on its own town; the rest on the page's city; today-and-this-weekend pages too", () => {
  const G2 = globeIndex({ cities: [{ hub: "houston-tx", city: "Houston", lat: 29.76, lng: -95.37, n: 2 }, { hub: "pasadena-tx", city: "Pasadena", lat: 29.69, lng: -95.2, n: 4 }] });
  const wk = `<html lang="en-US"><head></head><body><a href="/christmas-live-around-the-world">nav</a><div class="rtt-ag rtt-wk" data-wk-page data-city="Houston"><p class="rtt-ag__sum">Sum</p>`
    + `<a class="rtt-ag__row" href="/christmas-events/santa-breakfast-pasadena-tx">Breakfast</a><a class="rtt-ag__w" href="/christmas-live-around-the-world" data-md-live data-mode="live">Watch live</a>`
    + `<a class="rtt-ag__row" href="/christmas-events/zoo-lights-houston-tx">Zoo</a><a class="rtt-ag__w" href="/christmas-live-around-the-world" data-md-live data-mode="live">Watch live</a>`
    + `<a class="rtt-ag__row" href="/christmas-events/parade-katy-tx">Katy</a><a class="rtt-mdl rtt-mdl--preview" href="/christmas-live-around-the-world" data-md-live>Preview</a></div></body></html>`;
  const o = livePage(wk, "/christmas-events/houston-tx/this-weekend", G2);
  assert.match(o, /\?city=houston-tx">nav/); assert.match(o, /\?city=pasadena-tx" data-md-live data-mode="live">Watch live/);
  assert.equal((o.match(/\?city=houston-tx" data-md-live data-mode="live">Watch live/g) || []).length, 1);
  assert.match(o, /\?city=houston-tx" data-md-live>Preview/);   // Katy has no videos: the page's city
  assert.match(o, /<p class="rtt-ag__sum">Sum<\/p><a class="rtt-golive"[^>]*data-rtt-live-cta="today_top"/);
});
t("Christmas Live: the gift guide card takes the top ad slot, once, in the page's HTML", () => {
  const pg = `<html lang="en-US"><head></head><body><header id="rlg-top"><h1>Watch Christmas Live</h1></header>\n\n<div class="rally-globe" data-mode="full"></div></body></html>`;
  const o = liveGifts(pg);
  assert.match(o, /<\/header>\n<style id="rtt-live-gifts-css">[\s\S]*<aside id="rtt-live-gifts"[\s\S]*<\/script>\n\n<div class="rally-globe"/, "between the header and the globe");
  assert.match(o, /aside\.rtt-ad\.rtt-ad--top,#rtt-live-gifts-js\+:not\(\.rally-globe\),[^{]*\{display:none!important\}/, "the top ad slot is hidden on this page, by class and by position");
  assert.equal((o.match(/data-lg="\d+"/g) || []).length, 10, "an age button for 1 to 10");
  assert.ok(o.includes('href="/best-christmas-gifts-for-kids?q=gifts&amp;age=7" data-lg="7"') && o.includes('href="/best-christmas-gifts-for-kids" data-lg="all"'));
  assert.match(o, /html\.rtt-adfree #rtt-live-gifts\{display:none\}/, "pass holders do not see it");
  assert.equal(liveGifts(o), o, "once");
  assert.equal(liveGifts("<html><body><p>x</p></body></html>"), "<html><body><p>x</p></body></html>", "no header: untouched");
});
console.log(n, "live link tests passed");
