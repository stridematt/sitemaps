// City guides, tradition pages and church pages read from their own Squarespace body and drawn in the New York design.
import test from "node:test";
import assert from "node:assert/strict";
import { readCityPage, readChurchPage, guideFromPage, churchFromPage } from "../src/eve-from-page.js";
import { applyChurchPage } from "../src/church-edge.js";
import { CHURCH_VIDEOS, withVideos } from "../src/church-videos.js";
import { LISTED } from "../src/church-videos-list.js";
const O = "https://www.rallytakesthetrain.com";
const wrap = (b, h1 = "x") => `<html><head><title>Old</title><meta name="description" content="old"></head><body><div class="blog-item-top-wrapper"><div class="blog-item-title"><h1 class="entry-title entry-title--large p-name">${h1}</h1></div></div><div class="blog-item-content e-content">${b}</div><section class="blog-item-comments"></section></body></html>`;
const crumbs = (a) => ({ "@type": "BreadcrumbList", itemListElement: a.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item: O + item })) });
const ld = (g) => `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": g })}</script>`;
const trail = [["Home", "/"], ["Christmas Eve services", "/christmas-eve-services-near-me"], ["United States", "/christmas-eve-services/united-states"], ["Illinois", "/christmas-eve-services/illinois"], ["Aurora", "/christmas-eve-services/aurora-il"]];
const card = (n, flags, name, meta, st, tm) => `<article class="c2-card" id="c${n}" data-f="${flags}" aria-labelledby="c${n}h"><div class="c2q-c1"><h3 id="c${n}h">${name}</h3><p class="c2q-meta">${meta}</p><p class="c2q-st ${st}">x, <time datetime="2026-11-16">Nov 16</time></p></div><div class="c2q-c2"><p class="c2q-tm">${tm}</p><a href="https://c${n}.org/" target="_blank" data-ke-skip data-c2-out="church_site">Church website</a></div></article>`;
const row = (iso, l, name, title, note) => `<tr><td class="tm"><time datetime="${iso}">${l}</time></td><th scope="row">${name}</th><td>${title}</td><td>Aurora</td><td class="n">${note}</td></tr>`;
const city = (rows) => wrap(ld([crumbs(trail)]) +
  card(1, "family t-methodist times", '<a href="/churches/first-aurora-il">First United Methodist Church</a>', "United Methodist · Downtown · 1 Main Street, Aurora, IL 60505", "ok", "5:00 PM") +
  card(2, "t-catholic times", "St. Rita&#x27;s", "Catholic · 2 Oak Ave, Aurora, IL 60506", "ok", "Midnight") +
  card(3, "dir", "曉市頓華人浸信會", "3 Elm St, Aurora, IL 60506", "uv", "Contact the church for Christmas Eve times.") +
  `<details class="c2q-all"><table><tbody>${rows}</tbody></table></details><ul class="c2q-near"><li><a href="/christmas-eve-services/chicago-il"><b>Chicago</b><small>40 mi · IL</small></a></li></ul>`);
const rows = row("2026-12-24T17:00:00-06:00", "5:00 PM", '<a href="/churches/first-aurora-il">First United Methodist Church</a>', "Christmas Eve Service", "family service; no childcare") + row("2026-12-25T00:00:00-06:00", "12:00 AM", "St. Rita&#x27;s", "Midnight Mass", "In en+");

test("a city guide is read exactly as the page states it", () => {
  const p = readCityPage(city(rows), "/christmas-eve-services/aurora-il");
  assert.equal(p.churches.length, 3); assert.equal(p.services.length, 2);
  assert.deepEqual([p.off, p.tzLabel, p.checked], ["-06:00", "Central", "2026-11-16"]);
  assert.equal(p.churches[0].page_path, "/churches/first-aurora-il"); assert.equal(p.churches[0].area, "Downtown");
  assert.equal(p.services[0].family, 1); assert.equal(p.services[0].venue_note, "no childcare");
  assert.equal(p.services[1].venue_note, "", "a broken language code is not printed");
  assert.equal(p.churches[2].prof.tradition, "", "no tradition is claimed when the page gives none");
});
test("the guide has the New York parts, the state in its title, midnight last, and no New York words", async () => {
  const html = city(rows), r = await guideFromPage(html, "/christmas-eve-services/aurora-il", {}), out = applyChurchPage(html, r, "");
  assert.match(r.head.title, /Aurora, IL 2026/); assert.ok(r.head.title.length <= 60);
  assert.match(out, /Christmas Eve at a glance/); assert.match(out, /data-tz="Central"/); assert.match(out, /cg-more/); assert.match(out, /\/christmas-eve-services\/chicago-il/);
  const body = r.block.replace(/<(script|style)[\s\S]*?<\/\1>/g, "");
  assert.doesNotMatch(body, /Manhattan|Brooklyn|NYC|New York|neighborhood|undefined|NaN/);
  assert.ok(body.indexOf("5:00 PM") < body.lastIndexOf("Midnight"));
  assert.equal((out.match(/<h1/g) || []).length, 1);
  JSON.parse(r.head.jsonld.replace(/\\u003c/g, "<"));
});
test("a city with no 2026 times says so and never claims a confirmed service", async () => {
  const html = city("").replace(/c2q-st ok/g, "c2q-st lk"), r = await guideFromPage(html, "/christmas-eve-services/aurora-il", {});
  assert.match(r.head.description, /No 2026 times found/); assert.doesNotMatch(r.block, /id="cg-t"/); assert.match(r.block, /3 churches/);
});
test("a time for a church that is not on the page, a confirmed card with no times, or another shape: the old page is kept", () => {
  assert.equal(readCityPage(city(rows + row("2026-12-24T18:00:00-06:00", "6:00 PM", "Unknown Church", "Service", "")), "/christmas-eve-services/aurora-il"), null);
  assert.equal(readCityPage(city(""), "/christmas-eve-services/aurora-il"), null);
  assert.equal(readCityPage(wrap("<p>state page</p>"), "/christmas-eve-services/illinois"), null);
});
const church = (addr, extra = "") => wrap(ld([{ "@type": "WebPage", dateModified: "2026-11-19" }, crumbs([["Aurora", "/christmas-eve-services/aurora-il"], ["First Church", "/churches/first-aurora-il"]]), { "@type": "Church", name: "First Church", url: "https://first.org/christmas", telephone: "(630) 555-0100", address: { "@type": "PostalAddress", addressCountry: "US", ...addr }, sameAs: ["https://facebook.com/first"] }]) +
  `<div class="cev2" data-church="First Church"><p class="sub">Aurora</p><table class="times"><tbody><tr><th scope="row"><time datetime="2026-12-24T16:00:00-06:00">4:00 PM</time></th><td>Family Candlelight Service</td><td>Family service; Ends 5:00 PM</td></tr>${extra}</tbody></table><p class="src" id="ch-source">Source: <a href="https://first.org/christmas">x</a>, checked <time datetime="2026-11-19">November 19, 2026</time>.</p><div class="near"><a href="/churches/two-aurora-il" data-church="Two"><b>Two</b><span><time datetime="2026-12-24T18:00:00-06:00">6:00 PM</time></span></a></div></div>`);
const full = { streetAddress: "1 Main Street", addressLocality: "Aurora", addressRegion: "IL", postalCode: "60505" };
test("a church page keeps its times, contact and nearby churches, and claims no sunset without a map position", async () => {
  const html = church(full, `<tr><th scope="row"><time datetime="2026-12-25T00:00:00-06:00">12:00 AM</time></th><td>Midnight Mass</td><td></td></tr>`);
  const i = readChurchPage(html, "first-aurora-il");
  assert.equal(i.ov.services.length, 1); assert.equal(i.ov.services[0].end, "17:00");
  const r = await churchFromPage(html, "first-aurora-il", {}), body = r.block.replace(/<(script|style)[\s\S]*?<\/\1>/g, "");
  assert.match(body, /\(630\) 555-0100/); assert.match(body, /Two/); assert.match(body, /midnight/i); assert.match(body, /href="\/christmas-eve-services\/aurora-il"/);
  assert.doesNotMatch(body, /sunset|Daylight|After dark|undefined|NaN|\bnull\b/i);
  assert.doesNotMatch(r.head.jsonld, /GeoCoordinates/);
});
test("a church address with no state field is read only when it is unambiguous", () => {
  const i = readChurchPage(church({ streetAddress: "2655 Fifth Street NW, New Brighton, Illinois 55112", addressLocality: "Aurora" }), "first-aurora-il");
  assert.deepEqual([i.ch.street, i.ch.locality, i.ch.region, i.ch.postal], ["2655 Fifth Street NW", "New Brighton", "IL", "55112"]);
  const at = (street) => { const c = readChurchPage(church({ streetAddress: street, addressLocality: "Aurora" }), "first-aurora-il"); return c && [c.ch.street, c.ch.locality, c.ch.region, c.ch.postal]; };
  assert.deepEqual(at("1 Main Street, Aurora, IL"), ["1 Main Street", "Aurora", "IL", ""]);
  assert.deepEqual(at("First Church, 1502, Walnut Drive, Aurora, Kane County, Illinois, 60505, United States"), ["1502 Walnut Drive", "Aurora", "IL", "60505"]);
  assert.deepEqual(at("1201 N Main St, Aurora IL 60505-2558"), ["1201 N Main St", "Aurora", "IL", "60505"]);
  assert.equal(at("11641 Blocker Dr, Aurora, CA"), null, "a street line that names another state is never guessed at");
  assert.equal(readChurchPage(church({ streetAddress: "First Church, 1502, Walnut Drive, Aurora, 60505, United States", addressLocality: "Aurora" }), "first-aurora-il"), null);
});

const DUB = "saint-patricks-cathedral-dublin-ie";
const dublin = () => wrap(ld([crumbs([["Dublin", "/christmas-eve-services-in-ireland/dublin-ie"], ["Saint Patrick's Cathedral", "/churches-ireland/" + DUB]]), { "@type": "Church", name: "Saint Patrick's Cathedral", url: "https://www.stpatrickscathedral.ie/christmas26", address: { "@type": "PostalAddress", addressCountry: "IE", streetAddress: "Patrick Street", addressLocality: "Dublin 8", postalCode: "D08 H6X3" } }]) +
  `<div class="cev2" data-cev-church="dublin-ie" data-church="Saint Patrick&#x27;s Cathedral"><p class="sub">Anglican · The Liberties, Dublin 8, Dublin</p><table><tr><th scope="row">Where</th><td>Patrick Street, Dublin 8, D08 H6X3</td></tr></table><table class="times"><caption>Thursday 24 December 2026. Times from the church&#x27;s own page, in Irish time (GMT).</caption><tbody><tr><th scope="row"><time datetime="2026-12-24T16:00:00+00:00">4pm</time></th><td>Nine Lessons and Carols</td><td>Carols</td></tr></tbody></table><p class="src" id="ch-source">Source: <a href="https://www.stpatrickscathedral.ie/christmas26">x</a>, checked <time datetime="2026-11-17">17 November 2026</time>.</p><div class="near"><a href="/churches-ireland/two-dublin-ie"><b>Two</b><span><time datetime="2026-12-24T23:00:00+00:00">11pm</time></span></a></div></div>`);
test("a church outside the United States keeps its own address, country, zone and web address", async () => {
  const r = await churchFromPage(dublin(), DUB, {}, "churches-ireland");
  assert.equal(r.head.canonical, O + "/churches-ireland/" + DUB);
  assert.match(r.block, /Patrick Street, Dublin 8, D08 H6X3/); assert.match(r.block, /"addressCountry":"IE"/); assert.match(r.block, /Irish time \(GMT\)/); assert.match(r.block, /11:00 PM/);
  assert.doesNotMatch(r.block.replace(/<(script|style)[\s\S]*?<\/\1>/g, ""), /undefined|NaN|United States/);
  assert.equal(readChurchPage(dublin(), DUB), null, "an Irish address is never read as an American church");
});
test("a scheduled broadcast leads when there is no recording, marks its service as streamed, and says when it is live", async () => {
  const r = await churchFromPage(dublin(), DUB, {}, "churches-ireland");
  assert.match(r.block, /Live Thursday, December 24 at 4:00 PM/); assert.match(r.block, /Live Friday, December 25 at 9:15 AM/); assert.match(r.block, /isLiveBroadcast/); assert.match(r.block, /Streamed/);
});
test("church videos: well formed, unique on a page, in our page voice, and credited when the church did not make them", () => {
  for (const id of Object.keys(LISTED)) assert.ok(!CHURCH_VIDEOS[id], id + " is listed twice");
  for (const [id, e] of Object.entries({ ...CHURCH_VIDEOS, ...LISTED })) {
    assert.equal(new Set(e.videos.map((v) => v.id)).size, e.videos.length, id);
    for (const v of e.videos) {
      assert.match(v.id, /^[\w-]{11}$/); assert.ok(v.seconds > 0 && !isNaN(new Date(v.published)), v.id);
      assert.ok(["christmas_eve_service", "service", "sermon", "concert", "livestream", "tour", "other"].includes(v.kind), v.id);
      assert.doesNotMatch(v.note.replace(/Hosanna!/g, ""), /[!\u2013\u2014]|magical/i); assert.ok(v.note.length > 20, v.id);
    }
  }
  const all = Object.values(CHURCH_VIDEOS).flatMap((e) => e.videos.map((v) => v.id));
  assert.equal(new Set(all).size, all.length, "one video never sits on two churches");
  assert.equal(CHURCH_VIDEOS["st-josephs-basilica-edmonton-ab"].videos[0].by, "Andrew Bennett");
});
test("the newest Christmas Eve service plays first, and database videos stay on the page", () => {
  const i = withVideos({ churchId: "saint-peters-church-new-york-ny", ch: { name: "x" }, ov: { services: [] }, prof: { tz_offset: "-05:00", videos: [{ id: "OP-gNEMgQO4", kind: "christmas_eve_service", year: 2025 }, { id: "zz", kind: "sermon" }, { id: "IwyF48c9dZE" }], stream: { channel_id: "UC1" } } });
  assert.deepEqual(i.prof.videos.map((v) => v.id), ["OP-gNEMgQO4", "IwyF48c9dZE", "zz"]); assert.equal(i.prof.stream.channel_id, "UC1");
});

test("Mediavine: at least five slots on every church page and city guide, never two side by side, and no AdSense", async () => {
  const slots = (b) => (b.match(/<aside class="rtt-ad rtt-ad--mv mv-ad-slot"/g) || []).length;
  for (const b of [(await churchFromPage(church(full), "first-aurora-il", {})).block, (await churchFromPage(dublin(), DUB, {}, "churches-ireland")).block, (await guideFromPage(city(rows), "/christmas-eve-services/aurora-il", {})).block, (await guideFromPage(city("").replace(/c2q-st ok/g, "c2q-st lk"), "/christmas-eve-services/aurora-il", {})).block]) {
    assert.ok(slots(b) + 2 >= 5, String(slots(b)));   // eve-ads.js adds two under the banner
    assert.doesNotMatch(b, /<\/aside>\s*<aside/); assert.match(b, /class="cp[^"]*mv-dual-edge"/); assert.doesNotMatch(b.replace(/<script>[\s\S]*?<\/script>/g, ""), /adsbygoogle|googlesyndication/);
  }
});

test("a long guide: slots inside its list of times and its church cards, everything open, and only whole rows between them", async () => {
  const many = Array.from({ length: 20 }, (_, i) => card(10 + i, "t-methodist times", "Church " + String.fromCharCode(65 + i), `United Methodist · ${i} Main Street, Aurora, IL 60505`, "ok", "5:00 PM"));
  const tr = many.map((_, i) => row(`2026-12-24T${String(13 + (i >> 2)).padStart(2, "0")}:00:00-06:00`, "x", "Church " + String.fromCharCode(65 + i), "Service", "")).join("");
  const html = city(rows + tr).replace('<details class="c2q-all">', many.join("") + '<details class="c2q-all">'), b = (await guideFromPage(html, "/christmas-eve-services/aurora-il", {})).block;
  assert.match(b, /<\/ol><aside class="rtt-ad rtt-ad--mv mv-ad-slot"[^>]*><\/aside><ol class="cg-slots">/); assert.match(b, /<\/ul><aside class="rtt-ad rtt-ad--mv mv-ad-slot"[^>]*><\/aside><ul class="cg-cards">/);
  assert.doesNotMatch(b, /<\/aside>\s*<aside|<details>|<details class="cp-sec">/); assert.equal((b.match(/<li class="cg-card/g) || []).length, 23); assert.equal((b.match(/<li data-f=/g) || []).length, 22);
});

test("church profiles: a researched church shows its own story and today's times, on its page and in its city guide", async () => {
  const { PROFILES } = await import("../src/church-profiles-list.js"), { withProfile, guideServices, eveTimes } = await import("../src/church-profiles.js");
  const ids = Object.keys(PROFILES);
  assert.ok(ids.length > 100);
  for (const id of ids) { const p = PROFILES[id]; assert.ok(!p.services || (p.services.length && /^https?:/.test(p.source_url) && p.checked), id); assert.ok(p.story && p.story.paras.length, id); }
  const id = "trinity-lutheran-boulder-co", old = [{ date: "2026-12-24", time: "17:00", name: "Old", tags: [], note: "" }];
  const r = withProfile({ churchId: id, checked: "2026-11-07", prof: { notes: ["Doors open at 4:30 PM"], faq_extra: [["Is there childcare?", "Yes, at 5 PM."]], also: [] }, ch: {}, ov: { services: old }, near: [] });
  assert.deepEqual(r.ov.services.map((s) => s.time), PROFILES[id].services.map((s) => s.time));
  assert.equal(r.checked, "2026-12-21"); assert.deepEqual(r.prof.notes, []); assert.doesNotMatch(JSON.stringify(r.prof.faq_extra), /at 5 PM/);
  const ch = [{ church_id: "a", page_path: "/churches/" + id }, { church_id: "b", page_path: "/churches/first-unitarian-portland-me" }];
  const g = guideServices(ch, [{ church_id: "a", service_date: "2026-12-24", start_time: "17:00", online: 0 }, { church_id: "b", service_date: "2026-12-24", start_time: "20:00", online: 0 }], "/christmas-eve-services/boulder-co");
  assert.deepEqual(g.map((s) => s.start_time), PROFILES[id].services.map((s) => s.time)); assert.equal(ch.length, 1, "a church filed under the wrong city leaves that guide");
  assert.equal(eveTimes(id).length, PROFILES[id].services.length); assert.equal(withProfile(null), null);
});

test("a changed time reaches the older city guides outside the United States: card, quick list, table and events", async () => {
  const { patchAbroadGuide } = await import("../src/church-profiles.js"), path = "/christmas-eve-services-australia/townsville-qld", l = 'href="/churches-australia/st-james-anglican-cathedral-townsville-qld"';
  const h = `<script type="application/ld+json">{"@graph":[{"@type":"Event","name":"Family, St James' Cathedral","startDate":"2026-12-24T18:00:00+10:00"},{"@type":"Event","name":"Other, B","startDate":"2026-12-24T18:00:00+10:00"}]}</script><div class="g3"><h3>Evening</h3><ul><li><b>6pm</b><span><a ${l}>x</a></span></li></ul></div><summary>See all 1 service times</summary><table class="c2q-t"><tbody><tr><td><time datetime="2026-12-24T18:00:00+10:00">6pm</time></td><th><a ${l}>x</a></th></tr></tbody></table><article class="c2-card" id="c2"><h3 id="c2h"><a ${l}>St James&#x27; Cathedral</a></h3><p class="c2q-st ok">old</p><p class="c2q-tm">6pm Family Service</p></article>`;
  const o = patchAbroadGuide(h, path);
  assert.doesNotMatch(o, /6pm|Family, St James/); assert.match(o, /<p class="c2q-tm">5pm [^<]*· 9pm /); assert.match(o, /See all 2 service times/); assert.match(o, /Other, B/);
  assert.equal(patchAbroadGuide(h, "/christmas-eve-services/aurora-il"), h);
});
