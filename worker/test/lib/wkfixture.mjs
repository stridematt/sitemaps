// Shared fixture for the per-city weekend page tests (test/wk-city-<city>.test.mjs). Builds a small city guide page
// (cards plus Event JSON-LD) for any city in src/wk-cities, loads every city's move from its settings, and freezes the
// clock on Wednesday, December 9, 2026 at 1 pm so the weekend is December 12 and 13.
import * as M from "../../src/index.js";
import { loadMoves } from "../../src/index.js";

export const SITE = "https://www.rallytakesthetrain.com";
export { M };
export const nodes = (h) => [...h.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1])).flatMap((j) => j["@graph"] || [j]);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// every moved city: old base -> its guide's new path, as the D1 pages table would give it
export async function loadAllMoves() {
  const { cities } = M.wkCities(), rows = Object.values(cities).map((c) => ({ old: c.base, new: c.guide }));
  await loadMoves({ EVENTS_DB: { prepare: (sql) => ({ bind() { return this; }, all: async () => ({ results: /SELECT path FROM/.test(sql) ? rows.map((r) => ({ path: r.old })) : /old, l.path new/.test(sql) ? rows : [] }) }) } });
}

export function freezeClock() {
  const T = new Date("2026-12-09T13:00:00-05:00").getTime(), R = Date;
  globalThis.Date = class extends R { constructor(...a) { super(...(a.length ? a : [T])); } static now() { return T; } };
}

/* Event rows: [id, slug, name, calendar rows, free, when text, startDate, endDate, ZIP, locality, region]
   calendar rows: [[date, start, end, untilDate?], ...] as on the live cards */
export function cityPage(base, events) {
  const C = M.wkCities().cities[base]; if (!C) throw new Error("no wk-cities settings for " + base);
  const CC = SITE + C.guide, rg = (e) => e[10] || "XX";
  const card = ([id, slug, name, d, free, when]) => `<section class="rtt-pe-ride" id="${id}" data-cal="${esc(JSON.stringify({ n: name, l: "Venue, " + C.city, d }))}" data-xf-fl="${free ? "free" : ""}" data-xf-ty="Holiday event">`
    + `<div class="rtt-xh"><h3 id="${id}-h"><a class="rtt-evp-h" href="/christmas-events/${slug}" data-rtt-evp="${slug}">${name}</a></h3></div>`
    + `<ul class="rtt-xc" role="list"><li><span class="rtt-xc__sr">When: </span><span class="rtt-xc__v">${when}</span></li><li><span class="rtt-xc__sr">Cost: </span><span class="rtt-xc__v">${free ? "Free" : "$25 per child"}</span></li></ul><p>${name} for families.</p></section>`;
  const g = { "@context": "https://schema.org", "@graph": [
    { "@type": "BlogPosting", "@id": CC + "#post", headline: `Christmas Events for Kids in ${C.city} (2026)`, url: CC },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" }, { "@type": "ListItem", position: 2, name: "Christmas Events for Kids", item: SITE + "/christmas-events-for-kids" }, { "@type": "ListItem", position: 3, name: "State", item: SITE + C.state }, { "@type": "ListItem", position: 4, name: C.city, item: CC }] },
    ...events.map((e) => { const [, slug, name, , free, , sd, ed, zip, loc] = e; return { "@type": "Event", "@id": CC + "#event-" + slug, name, description: name + ": a holiday outing.", startDate: sd, endDate: ed,
      eventStatus: "https://schema.org/EventScheduled", eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      location: { "@type": "Place", name: "Venue", address: { "@type": "PostalAddress", streetAddress: "1 Main St", addressLocality: loc, postalCode: zip, addressRegion: rg(e), addressCountry: "US" } },
      url: SITE + "/christmas-events/" + slug, ...(free ? { isAccessibleForFree: true } : {}) }; })] };
  const html = `<!doctype html><html lang="en-US"><head><title>${C.city} Christmas Events for Kids 2026</title><meta name="description" content="x"/><link rel="canonical" href="${CC}"/><meta property="og:url" content="${CC}"/></head><body><header id="header">h</header><main id="page"><article><h1>Christmas Events for Kids in ${C.city} (2026)</h1><div class="rtt-xf" id="find"></div>${events.map(card).join("\n")}<script type="application/ld+json">${JSON.stringify(g)}</script></article></main></body></html>`;
  return M.addMultiDates(html, "2026-12-09");
}

export const EMPTY_DATA = { plans: [], opens: [], qs: [], offers: [], trains: [], trainsHtml: "", live: [] };

// The checks every moved city must pass (its own words, nothing from another city). Returns the page for more checks.
export function commonChecks(assert, base, events, data) {
  const C = M.wkCities().cities[base], CC = SITE + C.guide;
  const p = M.mdWeekendPage(cityPage(base, events), base, null, null, data || EMPTY_DATA);
  assert.ok(p, base + ": the page builds");
  assert.ok(p.includes(`href="${CC}/this-weekend"`), "its new address");
  // Dec 7 2026 (Search Console): the title names the city as people search it (seo, else short); a long name puts the
  // city first, then shortens the date, to keep the count, and stays within 60 characters
  const sh = (C.seo || C.short).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  // Dec 8 2026 (Matt): before the weekend the title says "Today & This Weekend", with the dates when they fit, else the count
  const tl = ((p.match(/<title>([^<]*)<\/title>/) || [])[1] || "").replace(/&amp;/g, "&");
  assert.match(tl, new RegExp(`^(?:\\d+ )?(?:Christmas Events in ${C.inName ? C.inName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") : sh}|${sh} Christmas Events) Today & This Weekend(?: \\(Dec 12, 13\\))?$`), "title: " + tl);
  assert.ok(/^\d+ /.test(tl) || /\(Dec 12, 13\)$/.test(tl), "the title keeps the count or the dates: " + tl);
  assert.ok(tl.length <= 60, "title at most 60 characters: " + tl);
  assert.ok(tl.length <= 60, "title within 60 characters");
  assert.ok(p.includes(`Christmas events in ${C.seo || C.short} this weekend`), "the description names the city as people search it");
  if (C.demand) assert.ok(C.demand instanceof RegExp, "demand is a pattern");
  // Dec 7 2026 (Search Console): the weekend page's main heading has the title's count and dates
  assert.match(p, new RegExp(`<h1 class="rtt-wk__h1">\\d+ Christmas Events in [^<]+ Today and This Weekend \\(Dec 12 and 13\\)</h1>`));
  // Dec 7 2026 (Search Console): the season guide's title names the city as people search it for the season
  // (guideName, e.g. DFW, else seo, else short), keeps its count and stays within 60 characters
  { const g = M.guideSeo(cityPage(base, events)), gt = (g.match(/<title>([^<]*)<\/title>/) || [])[1] || "";
    // the guide's main heading keeps the start mdCity reads, then the title's count, free count and the city's own words
    { const a = M.mdAudience(cityPage(base, events)), h = (a.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || "", gn = (M.guideSeo(a).match(/<title>[^<]*?: (\d+) /) || [])[1];
      assert.match(h, new RegExp(`^Christmas Events in [^<]+ for Kids, Families and Couples \\(2026\\): (?:Christmas Parades?, )?\\d+ ${C.h1Things || "Activities and Things to Do"}(?:, \\d+ Free)?$`), "guide heading: " + h);
      if (gn) assert.ok(new RegExp(`\\(2026\\): (?:Christmas Parades?, )?${gn} `).test(h), "the heading and the title count the same events: " + h); }
    if (/Christmas Events 20\d\d/.test(gt)) { assert.ok(gt.startsWith(`${C.guideName || C.seo || C.short} Christmas Events 2026: `), "guide title: " + gt); assert.ok(gt.length <= 60, gt); } }
  assert.ok(p.includes(`By ${C.unit}, with times, prices and weather`), "the description uses the city's area word");
  assert.ok(p.includes(C.intro[0].slice(0, 60).replace(/'/g, "&#39;")) || p.includes(C.intro[0].slice(0, 60)), "the city's own intro");
  const btn = new Set([...p.matchAll(/data-wk-area="([a-z-]+)" aria-pressed/g)].map((m) => m[1]));
  for (const e of events) if ((e[3] || []).some((r) => r[0] <= "2026-12-13" && (r[3] || r[0]) >= "2026-12-12")) { const a = C.areas(e[8], e[9]).toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, ""); assert.ok(btn.has(a), "area button for " + e[2] + " (" + a + ")"); }
  if (C.stay22) assert.ok(p.includes('id="rtt-wk-stay22"') && p.includes(`"v":"${C.stay22.v}"`), "Stay22 from the city's settings");
  const others = Object.values(M.wkCities().cities).filter((x) => x.base !== base);
  const faq = nodes(p).find((x) => x["@type"] === "FAQPage").mainEntity.map((q) => q.name + " " + q.acceptedAnswer.text).join(" ");
  // Dec 9 2026: "Northern Virginia" contains the state guide's "Virginia", so a name inside this city's own name is not a leak
  for (const o of others) { if (o.short !== C.short && ![C.inName, C.seo, C.city].some((n) => n && n !== o.short && n.includes(o.short))) assert.ok(!faq.includes(o.short + " this weekend"), "nothing from " + o.city); if (o.landmark && (!C.landmark || o.landmark.name !== C.landmark.name)) assert.ok(!faq.includes(o.landmark.name), "no " + o.landmark.name); }
  // Dec 7 2026: the share row's hidden labels stay inside their buttons (they made phones scroll sideways)
  assert.ok(p.includes(".rtt-wk__shr{position:relative}") && p.includes(".rtt-wk__shb{position:relative}"), "share row contains its hidden labels");
  // Dec 7 2026: 44px tap targets and 12px labels on phones (QA)
  assert.ok(p.includes(".rtt-wk__nav a,.rtt-post.rtt-post.rtt-post .rtt-wk.rtt-wk .rtt-wk__nav button{min-height:44px}") && p.includes("{font-size:12px!important}"), "tap targets and label sizes for phones");
  // Dec 7 2026 (Matt: complete structured data for AI search): every list item is a full Event with its description,
  // image, dates, place and part of town, nothing that has ended, and both of us as authors
  { const g = nodes(p), lists = g.filter((x) => x["@type"] === "ItemList" && /#(today|weekend)$/.test(x["@id"] || "")), full = lists.flatMap((l) => l.itemListElement.map((x) => x.item));
    for (const e of full) assert.ok(e && e["@type"] === "Event" && e.description && e.startDate && e.location && /Christmas/.test(e.keywords || ""), "complete Event: " + e.name + " missing " + ["description", "startDate", "location", "keywords"].filter((k) => !e[k]).join(",") + " kw=" + e.keywords);
    assert.ok(full.length, "list Events");
    assert.ok(full.some((e) => e.location.containedInPlace && e.location.containedInPlace.containedInPlace && e.location.containedInPlace.containedInPlace.name === C.city), "Events carry their part of town");
    for (const e of full) assert.ok(String(e.endDate || e.startDate).slice(0, 10) >= "2026-12-09", "no ended Event: " + e.name);
    const cp = g.find((x) => x["@type"] === "CollectionPage"); assert.deepEqual((cp.author || []).map((x) => x.name), ["Kelsey Cecil", "Matt Cecil"], "both authors"); }
  // Dec 7 2026: the description names the city's headline event when it is on this weekend
  const dsc = ((p.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "").replace(/&amp;/g, "&");
  assert.ok(dsc.length <= 160 && !/[\u2013\u2014!]/.test(dsc) && !/\bpresents\b/i.test(dsc), "description: " + dsc);
  const named = (dsc.match(/, like (.*)\. By /) || [])[1] || "";
  for (const n of named.split(/, | and /).filter(Boolean)) assert.ok(n.split(" ").length >= 2, "a real event name in the description, not \"" + n + "\"");
  // Dec 9 2026: a region's weekend description can lead with its own event (wkLandmark), named as the city file names it
  const WL = C.wkLandmark || C.landmark;
  if (WL && events.some((e) => WL.re.test(e[2]) && (e[3] || []).some((r) => r[0] <= "2026-12-13" && (r[3] || r[0]) >= "2026-12-12"))) assert.ok(WL.re.test(dsc) || (WL.name && dsc.includes(WL.name)), "the landmark leads the description: " + dsc);
  if (C.landmark) assert.ok(nodes(p).find((x) => x["@type"] === "FAQPage").mainEntity.some((q) => q.name === `Is it worth going to ${C.landmark.name} with kids this weekend?`) || !events.some((e) => C.landmark.re.test(e[2])), "the landmark question when its event is on");
  return p;
}
