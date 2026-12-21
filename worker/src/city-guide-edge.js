// City guide pages kept in step with the database (Dec 4 2026). /christmas-eve-services/<city> is a hand-built Squarespace
// page: a highlights list, a full table, map pins and JSON-LD. For a city that opts in (ce_profiles "city:<id>" has
// "guide_sync": true) this layer makes the DB the truth for every church that has a row in ce_churches:
//   - a church that is not live, or has no verified Dec 24 service, is dropped from the list, table, map and JSON-LD;
//   - a time the page shows that the DB does not have is dropped, and a verified DB time the page lacks is added;
//   - the counts in the copy are recounted from the table.
// Churches that are not in ce_churches are left exactly as they are. Any surprise returns the page unchanged.
import { fm, esc } from "./church-page.js";
import { EVE, tzOffsetMinutes, TZ_LABEL, applyChurchPage, churchAssets, dropPostHeader, bannerCode } from "./church-edge.js";
import { renderGuide, renderState, GUIDE_TRADITIONS } from "./guide-page.js";
import { guideWatch, injectGuideWatch } from "./guide-watch.js";
import { guideFromPage } from "./eve-from-page.js";

const SEASON = 2026;
const hhmm = (t) => { t = String(t || "").trim(); if (/^noon$/i.test(t)) return "12:00"; if (/^midnight$/i.test(t)) return "00:00"; const m = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(t); if (!m) return null; let h = +m[1] % 12; if (/pm/i.test(m[3])) h += 12; return String(h).padStart(2, "0") + ":" + m[2]; };
const bucket = (t) => (t < "17:00" && t >= "06:00" ? "g2" : t >= "22:00" || t < "06:00" ? "g4" : "g3");
// text of an HTML fragment as people read it: tags out, every entity decoded (&amp; &#39; &#x27; &rsquo; ...), spaces folded
const NAMED = { amp: "&", apos: "'", quot: '"', lt: "<", gt: ">", nbsp: " ", rsquo: "\u2019", lsquo: "\u2018", ndash: "\u2013", mdash: "\u2014" };
export const plain = (h) => String(h || "").replace(/<[^>]*>/g, "").replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => e[0] === "#" ? String.fromCodePoint(/^#x/i.test(e) ? parseInt(e.slice(2), 16) : +e.slice(1)) : (e.toLowerCase() in NAMED ? NAMED[e.toLowerCase()] : m)).replace(/\s+/g, " ").trim();
// one church, however its name is typed: case, straight or curly apostrophes and punctuation do not make a second church
const nameKey = (n) => plain(n).toLowerCase().replace(/[\u2018\u2019'`]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
const offStr = (m) => { const s = m < 0 ? "-" : "+", a = Math.abs(m); return s + String(Math.floor(a / 60)).padStart(2, "0") + ":" + String(a % 60).padStart(2, "0"); };

export function syncGuideHtml(html, city, churches, services, tz) {
  const elig = new Map();
  // a church with its own page is keyed by that path. A verified church with no page yet is keyed "name:<name>": its times are
  // shown without a link, and it is never dropped (only churches with a page are "known" to the drop rule below)
  const keyOf = (c) => c.page_path || "name:" + nameKey(c.name);
  // The live database can hold an older second row for the same church (same name, no page, left from before its id changed).
  // The row with a page is the church; a pageless row with the same name is ignored, or its times would be listed twice.
  const pagedNames = new Set(churches.filter((x) => x.status === "live" && x.page_path).map((x) => nameKey(x.name)));
  for (const s of services) { const c = churches.find((x) => x.church_id === s.church_id); if (c && c.status === "live" && c.name && (c.page_path || !pagedNames.has(nameKey(c.name)))) { const k = keyOf(c); if (!elig.has(k)) elig.set(k, { c, svc: [] }); elig.get(k).svc.push(s); } }
  const known = new Map(churches.filter((c) => c.page_path).map((c) => [c.page_path, c]));
  const gone = [...known.keys()].filter((p) => !elig.has(p));
  const want = new Set(); for (const [p, e] of elig) for (const s of e.svc) want.add(p + "|" + s.start_time);
  const hrefPath = (frag) => { const m = /href="(\/churches\/[a-z0-9-]+)"/.exec(frag); return m ? m[1] : null; };
  const nameOf = (c, p) => (p.startsWith("name:") ? esc(c.name) : '<a href="' + p + '">' + esc(c.name) + "</a>");
  // the key of a table row or highlight line: its church link, else the church name it shows
  const rowKey = (r) => hrefPath(r) || "name:" + nameKey((/<th[^>]*>([\s\S]*?)<\/th>/.exec(r) || [])[1] || "");
  const liKey = (li) => hrefPath(li) || "name:" + nameKey(li.replace(/<b>[\s\S]*?<\/b>/, "").replace(/<span class="c2q-note">[\s\S]*?<\/span>/g, ""));

  const off = tzOffsetMinutes(tz || "America/New_York", EVE);
  let out = html;
  // the table: keep rows the DB agrees with (or churches it does not know), add the missing ones in time order
  const tb = /(<details class="c2q-all"[\s\S]*?<tbody>)([\s\S]*?)(<\/tbody>)/.exec(out);
  if (!tb) return null;
  const rows = tb[2].match(/<tr>[\s\S]*?<\/tr>/g) || [];
  const have = new Set(), kept = [];
  for (const r of rows) {
    const p = rowKey(r), t = (/datetime="[^T"]+T(\d\d:\d\d)/.exec(r) || [])[1];
    if (p && known.has(p) && !want.has(p + "|" + t)) continue;
    if (p && t) have.add(p + "|" + t);
    kept.push({ t, h: r });
  }
  for (const [p, e] of elig) for (const s of e.svc) {
    if (have.has(p + "|" + s.start_time)) continue;
    const note = [s.family ? "family service" : "", s.venue_note || ""].filter(Boolean).join("; ");
    kept.push({ t: s.start_time, h: '<tr><td class="tm"><time datetime="' + EVE + "T" + s.start_time + ":00" + offStr(off) + '">' + fm(s.start_time) + '</time></td><th scope="row">' + nameOf(e.c, p) + "</th><td>" + esc(s.title || "Christmas Eve service") + "</td><td>" + esc(city.name) + '</td><td class="n">' + esc(note) + "</td></tr>", add: true });
  }
  kept.sort((a, b) => String(a.t).localeCompare(String(b.t)));
  const N = kept.length;
  const oldN = (/See all (\d+) service times/.exec(out) || [])[1];
  out = out.replace(tb[0], () => tb[1] + kept.map((k) => k.h).join("") + tb[3]);
  // highlights: same rules, in the Afternoon / Evening / Late night lists
  const hl = /<div class="c2q-hl">([\s\S]*?)(?=<details class="c2q-all")/.exec(out);
  if (hl) {
    let body = hl[1];
    const seen = new Set();
    body = body.replace(/<li>[\s\S]*?<\/li>/g, (li) => {
      const p = liKey(li), t = hhmm((/<b>([^<]*)<\/b>/.exec(li) || [])[1]);
      if (p && known.has(p) && !want.has(p + "|" + t)) return "";
      if (p && t) seen.add(p + "|" + t);
      return li;
    });
    for (const [p, e] of elig) for (const s of e.svc) {
      if (seen.has(p + "|" + s.start_time)) continue;
      const li = "<li><b>" + fm(s.start_time) + '</b><span>' + nameOf(e.c, p) + ' <span class="c2q-note">' + esc(s.title || "") + "</span></span></li>";
      const g = bucket(s.start_time), re = new RegExp('(<div class="' + g + '">[\\s\\S]*?<ul>)([\\s\\S]*?)(</ul>)');
      body = body.replace(re, (m, a, b, c) => { const items = (b.match(/<li>[\s\S]*?<\/li>/g) || []).concat(li).map((x) => ({ t: hhmm((/<b>([^<]*)<\/b>/.exec(x) || [])[1]) || "99:99", x })).sort((u, v) => u.t.localeCompare(v.t)); return a + items.map((i) => i.x).join("") + c; });
    }
    out = out.replace(hl[1], () => body);
  }
  // church cards: drop a card for a church that is no longer listed, and show the DB's times on the others
  out = out.replace(/<article class="c2-card"[\s\S]*?<\/article>/g, (card) => {
    const p = hrefPath(card);
    if (!p) {
      // a directory card (no link, "last year's times") for a church the DB now has verified times for: rebuild it as a times card
      const nm = nameKey((/<h3[^>]*>([\s\S]*?)<\/h3>/.exec(card) || [])[1] || "");
      const hit = [...elig.values()].find((e) => nameKey(e.c.name) === nm);
      if (!hit || !/data-f="[^"]*dir/.test(card)) return card;
      const c = hit.c, id = (/ id="(c\d+)"/.exec(card) || [])[1] || "", fam = hit.svc.some((x) => x.family);
      // keep the card's tradition filter word (t-presbyterian ...) so the tradition chips still find it
      const trad = (((/data-f="([^"]*)"/.exec(card) || [])[1] || "").match(/\bt-[a-z-]+/g) || []).map((x) => x + " ").join("");
      const host = String(c.website || "").replace(/^https?:\/\/(www\.)?/, "").replace(/\/.*$/, "");
      const addr = [c.street, c.locality, [c.region, c.postal_code].filter(Boolean).join(" ")].filter(Boolean).join(", ");
      const ts2 = hit.svc.map((x) => x.start_time).sort().map(fm).join(" · ");
      return '<article class="c2-card" id="' + id + '" data-f="' + (fam ? "family " : "") + (hit.svc.some((x) => x.start_time >= "22:00" || x.start_time < "06:00") ? "late " : "") + (hit.svc.some((x) => /livestream/i.test(x.venue_note || "")) ? "live " : "") + trad + 'times" aria-labelledby="' + id + 'h"><div class="c2q-c1"><h3 id="' + id + 'h">' + (c.page_path ? '<a href="' + c.page_path + '">' + esc(c.name) + "</a>" : esc(c.name)) + "</h3><p class=\"c2q-meta\">" + esc(addr) + '</p><p class="c2q-st ok">✓ 2026 times confirmed' + (host ? " · " + esc(host) : "") + '</p></div><div class="c2q-c2"><p class="c2q-tm">' + ts2 + '</p><div class="c2q-acts">' + (c.page_path ? '<a class="c2-btn go" href="' + c.page_path + '">Full details<span class="c2-sr"> ' + esc(c.name) + "</span></a>" : /^https?:\/\//.test(c.website || "") ? '<a class="c2-btn go" href="' + esc(c.website) + '" target="_blank" rel="noopener">Church website<span class="c2-sr"> ' + esc(c.name) + "</span></a>" : "") + "</div></div></article>";
    }
    if (!known.has(p)) return card;
    if (!elig.has(p)) return "";
    const ts = elig.get(p).svc.map((x) => x.start_time).sort().map(fm).join(" · ");
    return card.replace(/(<p class="c2q-tm">)[^<]*(<\/p>)/, (m, x, y) => x + ts + y);
  });
  // a verified church with its own page and no card at all (the hand-built guide never listed it): add its card, ahead of the
  // directory cards ("last year's times"), so the guide lists every church the database has confirmed times for
  {
    const cardsAll = out.match(/<article class="c2-card"[\s\S]*?<\/article>/g) || [];
    const haveP = new Set(cardsAll.map(hrefPath).filter(Boolean)), haveN = new Set(cardsAll.map((c) => nameKey((/<h3[^>]*>([\s\S]*?)<\/h3>/.exec(c) || [])[1] || "")));
    const ids = new Set(cardsAll.map((c) => (/ id="(c\d+)"/.exec(c) || [])[1]));
    let next = 1; const freshId = () => { while (ids.has("c" + next)) next++; ids.add("c" + next); return "c" + next; };
    const add = [...elig.entries()].filter(([p, e]) => !p.startsWith("name:") && !haveP.has(p) && !haveN.has(nameKey(e.c.name))).map(([p, e]) => {
      const c = e.c, id = freshId(), fam = e.svc.some((x) => x.family), late = e.svc.some((x) => x.start_time >= "22:00" || x.start_time < "06:00");
      const trad = c.denomination ? "t-" + String(c.denomination).toLowerCase().replace(/[^a-z]+/g, "-") + " " : "";
      const host = String(c.website || "").replace(/^https?:\/\/(www\.)?/, "").replace(/\/.*$/, "");
      const addr = [c.street, c.locality, [c.region, c.postal_code].filter(Boolean).join(" ")].filter(Boolean).join(", ");
      return '<article class="c2-card" id="' + id + '" data-f="' + (fam ? "family " : "") + (late ? "late " : "") + (e.svc.some((x) => /livestream/i.test(x.venue_note || "")) ? "live " : "") + trad + 'times" aria-labelledby="' + id + 'h"><div class="c2q-c1"><h3 id="' + id + 'h"><a href="' + p + '">' + esc(c.name) + '</a></h3><p class="c2q-meta">' + esc(addr) + '</p><p class="c2q-st ok">✓ 2026 times confirmed' + (host ? " · " + esc(host) : "") + '</p></div><div class="c2q-c2"><p class="c2q-tm">' + e.svc.map((x) => x.start_time).sort().map(fm).join(" · ") + '</p><div class="c2q-acts"><a class="c2-btn go" href="' + p + '">Full details<span class="c2-sr"> ' + esc(c.name) + "</span></a></div></div></article>";
    });
    if (add.length) {
      const firstDir = cardsAll.find((c) => /data-f="[^"]*\bdir\b/.test(c));
      if (firstDir) out = out.replace(firstDir, () => add.join("") + firstDir);
      else if (cardsAll.length) { const last = cardsAll[cardsAll.length - 1]; out = out.replace(last, () => last + add.join("")); }
    }
  }
  // counts in the copy
  if (oldN && String(oldN) !== String(N)) {
    out = out.replace(new RegExp("See all " + oldN + " service times", "g"), "See all " + N + " service times")
      .replace(new RegExp("All " + oldN + " confirmed", "g"), "All " + N + " confirmed")
      .replace(new RegExp("from the " + oldN + " confirmed", "g"), "from the " + N + " confirmed");
  }
  // the headline numbers: confirmed churches, churches listed, first and last service, last verified, the answer paragraph and the meta descriptions
  {
    const cardsNow = out.match(/<article class="c2-card"[\s\S]*?<\/article>/g) || [];
    // churches the database does not know (no page of their own) still count when their card says the 2026 times are confirmed
    const cardKey = (c) => hrefPath(c) || "name:" + nameKey((/<h3[^>]*>([\s\S]*?)<\/h3>/.exec(c) || [])[1] || "");
    const unknownOk = cardsNow.filter((c) => /class="c2q-st ok"/.test(c) && !known.has(cardKey(c)) && !elig.has(cardKey(c))).length;
    const C = elig.size + unknownOk, L = Math.max(C, cardsNow.length);
    const all = [...elig.values()].flatMap((e) => e.svc.map((x) => x.start_time)).sort();
    const vd = services.map((x) => x.verified_on).filter(Boolean).sort().pop();
    const oldC = (/<b>(\d+)<\/b><span>confirmed for 2026/.exec(out) || [])[1], oldL = (/<b>(\d+)<\/b><span>churches listed/.exec(out) || [])[1];
    if (oldC && oldL && C && all.length) {
      const first = fm(all[0]), last = fm(all[all.length - 1]), mon = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], monL = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
      const dsh = vd ? mon[+vd.slice(5, 7) - 1] + " " + +vd.slice(8, 10) : null, dlg = vd ? monL[+vd.slice(5, 7) - 1] + " " + +vd.slice(8, 10) + ", " + vd.slice(0, 4) : null;
      out = out.replace(/(<li><b>)\d+(<\/b><span>confirmed for 2026)/, (m, x, y) => x + C + y)
        .replace(/(<li><b>)\d+(<\/b><span>churches listed)/, (m, x, y) => x + L + y)
        .replace(/(<li><b>)[^<]*(<\/b><span>first and last service)/, (m, x, y) => x + first + " to " + last + y);
      if (dsh) out = out.replace(/(<li><b>)[^<]*(<\/b><span>last verified)/, (m, x, y) => x + dsh + y);
      out = out.replace(/(<p class="c2q-date">[^<]*?· )\d+( churches in [^<]*<\/p>)/, (m, x, y) => x + L + y);
      const mid = [...elig.values()].filter((e) => e.svc.some((x) => x.start_time === "00:00" || x.start_time >= "23:30")).map((e) => e.c.name);
      out = out.replace(/(<p class="c2q-answer">)[\s\S]*?(<\/p>)/, (m, x, y) => {
        const old = m.replace(/<[^>]*>/g, " "), place = (/^\s*\d+ churches in (.*?) have confirmed/.exec(old.trim()) || [])[1] || city.name + " and nearby";
        const rest = L - C;
        return x + C + " churches in " + place + " have confirmed 2026 Christmas Eve times, from " + first + " to " + last + " " + (city.tz === "America/New_York" ? "Eastern" : "local") + " Time." + (mid.length ? " At midnight: " + esc(mid.join(", ")) + "." : "") + (rest > 0 ? " For the other " + rest + ", we show last year's times where we have them, plus each church's website and contact details so you can plan your visit." : "") + (vd ? " Last verified <time datetime=\"" + vd + "\">" + dlg + "</time>." : "") + y;
      });
      out = out.replace(new RegExp("\\b" + oldL + " churches in ([^,\"]+), " + oldC + " with 2026", "g"), (m, pl) => L + " churches in " + pl + ", " + C + " with 2026");
    }
  }
  // the other places the page states how many churches it lists (filter status, "show all" button, the traditions answer)
  {
    const L2 = (out.match(/<article class="c2-card"[\s\S]*?<\/article>/g) || []).length;
    if (L2) out = out.replace(/(data-f="all"[^>]*>All )\d+(<)/g, (m, a, b) => a + L2 + b).replace(/(Showing all |Show all )\d+( churches)/g, (m, a, b) => a + L2 + b).replace(/([Tt]he )\d+( churches on this page)/g, (m, a, b) => a + L2 + b);
  }
  // map pins and JSON-LD for churches that are no longer listed
  const goneNames = gone.map((p) => known.get(p).name);
  let pins = null;
  out = out.replace(/(<script type="application\/json" id="c2-map-data">)([\s\S]*?)(<\/script>)/, (m, a, j, c) => { try { const arr = JSON.parse(j).filter((x) => !goneNames.includes(x.n)); pins = arr.length; return a + JSON.stringify(arr) + c; } catch (e) { return m; } });
  if (pins != null) out = out.replace(/(aria-label="Map of )\d+( church)(es)?/g, (m, a, b) => a + pins + b + (pins === 1 ? "" : "es"));
  // only the entries for churches that are no longer listed are removed (a list, a church or one of its Events); a container such as the ItemList or the @graph is never dropped for holding one
  // an Event on the night itself for a church the database knows, at a time the database does not have (the table row for it was
  // dropped above): the schema must not keep a time the page no longer shows. Christmas Day and other dates are left alone.
  const pathByName = new Map([...known].map(([p, c]) => [nameKey(c.name), p]));
  const staleEvent = (x) => {
    if (x["@type"] !== "Event" || String(x.startDate || "").slice(0, 10) !== EVE) return false;
    const loc = Array.isArray(x.location) ? x.location[0] : x.location, p = loc && pathByName.get(nameKey(loc.name));
    return !!p && !want.has(p + "|" + String(x.startDate).slice(11, 16));
  };
  const isGone = (x) => !!x && typeof x === "object" && !Array.isArray(x) && (
    gone.some((p) => [x.url, x["@id"], x.item && x.item.url, x.item && x.item["@id"]].some((u) => typeof u === "string" && (u.endsWith(p) || u.includes(p + "#") || u.includes(p + '"')))) ||
    (typeof x.name === "string" && goneNames.includes(x.name) && /Church|Cathedral|Chapel|PlaceOfWorship|Place$|Organization/.test(String(x["@type"] || ""))) ||
    (x.item && typeof x.item === "object" && typeof x.item.name === "string" && goneNames.includes(x.item.name)) ||
    (x["@type"] === "Event" && x.location && !Array.isArray(x.location) && goneNames.includes(x.location.name)) ||
    staleEvent(x));
  const prune = (v) => Array.isArray(v) ? v.filter((x) => !isGone(x)).map(prune) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, prune(x)])) : v;
  // every church card on the page is a church in the structured list too (the page says "N churches listed", so the list holds N)
  const cardChurches = [...out.matchAll(/<article class="c2-card"[^>]*>[\s\S]*?<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((m) => {
    const name = plain(m[1]);
    const href = (/href="(\/churches\/[a-z0-9-]+)"/.exec(m[1]) || [])[1];
    return { name, href };
  }).filter((x) => x.name);
  const isChurchList = (v) => v["@type"] === "ItemList" && Array.isArray(v.itemListElement) && v.itemListElement.some((e) => e && e.item && /Church|Cathedral|Chapel|PlaceOfWorship/.test(String(e.item["@type"] || "")));
  let eventsDone = false;
  const addMissing = (g) => {
    const lists = [];
    const walk = (v) => { if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v === "object") { if (isChurchList(v)) lists.push(v); Object.values(v).forEach(walk); } };
    walk(g);
    for (const l of lists) {
      // one entry per church: a name that differs only by an HTML entity or an apostrophe is the same church (keep the fuller entry)
      const seen = new Map();
      for (const e of l.itemListElement) {
        const k = e && e.item && typeof e.item.name === "string" ? nameKey(e.item.name) : null;
        if (!k) { seen.set(Symbol("x"), e); continue; }
        const old = seen.get(k);
        if (!old || Object.keys(e.item).length > Object.keys(old.item).length) { e.item.name = plain(e.item.name); seen.set(k, e); }
      }
      l.itemListElement = [...seen.values()];
      const have = new Set(l.itemListElement.map((e) => e && e.item && typeof e.item.name === "string" ? nameKey(e.item.name) : ""));
      for (const c of cardChurches) {
        if (have.has(nameKey(c.name))) continue;
        const item = { "@type": "Church", name: c.name }; if (c.href) item.url = "https://www.rallytakesthetrain.com" + c.href;
        l.itemListElement.push({ "@type": "ListItem", position: l.itemListElement.length + 1, item });
        have.add(nameKey(c.name));
      }
      l.itemListElement.forEach((e, i) => { if (e && typeof e === "object") e.position = i + 1; });
      if ("numberOfItems" in l) l.numberOfItems = l.itemListElement.length;
    }
    // every verified time in the table has its Event, whether the page came with the row or this layer added it, so the page's schema,
    // its table and the site counts (which read the Events) agree
    const allSvc = [...elig.values()].flatMap((e) => e.svc.map((sv) => ({ c: e.c, s: sv })));
    if (lists.length && !eventsDone && allSvc.length && g && Array.isArray(g["@graph"])) {
      eventsDone = true;
      const haveEv = new Set(g["@graph"].filter((n) => n && n["@type"] === "Event").map((n) => { const loc = Array.isArray(n.location) ? n.location[0] : n.location; return nameKey(loc && loc.name) + "@" + String(n.startDate || "").slice(0, 16); }));
      for (const { c, s: sv } of allSvc) {
        const start = EVE + "T" + sv.start_time + ":00" + offStr(off), k = nameKey(c.name) + "@" + start.slice(0, 16);
        if (haveEv.has(k)) continue;
        haveEv.add(k);
        const li = lists[0].itemListElement.find((e) => e && e.item && nameKey(e.item.name) === nameKey(c.name));
        const loc = li ? Object.fromEntries(Object.entries(li.item).filter(([key]) => ["@type", "name", "address", "geo", "url"].includes(key))) : { "@type": "Church", name: c.name };
        const ev = { "@type": "Event", name: (/christmas eve/i.test(sv.title || "") ? sv.title : "Christmas Eve " + (sv.title || "service")) + ", " + c.name, startDate: start, eventStatus: "https://schema.org/EventScheduled", eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode", location: loc, organizer: { "@type": "Church", name: c.name } };
        if (c.page_path) ev.url = "https://www.rallytakesthetrain.com" + c.page_path; else if (/^https?:\/\//.test(c.website || "")) ev.organizer.url = c.website;
        g["@graph"].push(ev);
      }
    }
    return g;
  };
  out = out.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (m, a, j, c) => { try { return a + JSON.stringify(addMissing(prune(JSON.parse(j)))).replace(/</g, "\\u003c") + c; } catch (e) { return m; } });
  return { html: out, rows: N, was: oldN ? +oldN : null, dropped: gone, added: kept.filter((k) => k.add).length };
}

// The guide page built from the database (Dec 7 2026). Data for one city: every church, every confirmed Dec 24 / Dec 25
// service, the church profiles (tradition, area, streams), and the live-stream module. A tradition page is the same city
// filtered to that tradition.
export async function renderGuidePage(env, city, variant, prof) {
  const db = env.EVENTS_DB;
  // a guide-only city (Brooklyn) also lists the main city's churches in that place, which keep their own pages
  // and a city guide can take in other cities' churches that have confirmed times (NYC: the Brooklyn and Bronx guides' own lists)
  const inc = prof.include || {}, also = JSON.stringify(prof.also_cities || []);
  const IN = "(city_id = ?1 OR (city_id = ?2 AND locality = ?3) OR (city_id IN (SELECT value FROM json_each(?4)) AND church_id IN (SELECT church_id FROM ce_services WHERE season = 2026 AND service_date IN ('2026-12-24', '2026-12-25') AND verified = 1 AND status = 'live')))";
  const [cr, sr, pfr, vr, str] = await db.batch([
    db.prepare("SELECT church_id, name, short_name, page_path, status, street, locality, region, postal_code, website, denomination, area, lat, lng FROM ce_churches WHERE " + IN).bind(city.city_id, inc.city || "", inc.locality || "", also),
    db.prepare("SELECT church_id, service_date, start_time, end_time, title, family, candlelight, language, venue_note, kind, verified_on FROM ce_services WHERE season = 2026 AND service_date IN ('2026-12-24', '2026-12-25') AND status = 'live' AND verified = 1 AND start_time IS NOT NULL AND church_id IN (SELECT church_id FROM ce_churches WHERE " + IN + " AND status = 'live')").bind(city.city_id, inc.city || "", inc.locality || "", also),
    db.prepare("SELECT profile_id, json FROM ce_profiles WHERE kind = 'church' AND profile_id IN (SELECT church_id FROM ce_churches WHERE " + IN + ")").bind(city.city_id, inc.city || "", inc.locality || "", also),
    db.prepare("SELECT church_id, video_id, title, description, published_at, duration_sec, kind, christmas_year, rank FROM ce_videos WHERE status = 'live' AND church_id IN (SELECT church_id FROM ce_churches WHERE city_id = ?1) ORDER BY rank, published_at DESC").bind(city.city_id),
    db.prepare("SELECT church_id, platform, channel_id, channel_url, channel_name FROM ce_streams WHERE church_id IN (SELECT church_id FROM ce_churches WHERE " + IN + ")").bind(city.city_id, inc.city || "", inc.locality || "", also),
  ]);
  const profiles = {}; for (const x of pfr.results || []) { try { profiles[x.profile_id] = JSON.parse(x.json); } catch (e) { } }
  // one church once: the same name listed in both cities keeps the row with a page (or with times)
  const key = (n) => String(n || "").toLowerCase().replace(/&/g, "and").replace(/[\u2018\u2019'`.]/g, "").replace(/\b(the|church|of|roman catholic|rc)\b/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  const timed = new Set((sr.results || []).map((x) => x.church_id)), pick = new Map();
  for (const c of cr.results || []) { const k = key(c.name), o = pick.get(k); if (!o || (!o.page_path && c.page_path) || (!timed.has(o.church_id) && timed.has(c.church_id))) pick.set(k, c); }
  const churches = [...pick.values()].map((c) => Object.assign({}, c, { prof: profiles[c.church_id] || null }));
  const services = sr.results || [];
  const tz = city.tz || "America/New_York", offMin = tzOffsetMinutes(tz, EVE), off = offStr(offMin), tzLabel = (TZ_LABEL[tz] || "").replace(" Time", "") || "local";
  const checked = services.map((s) => s.verified_on).filter(Boolean).sort().pop() || EVE.slice(0, 10);
  // the live-stream module, for the churches on this page
  let watch = null;
  try {
    const keep = new Set(churches.filter((c) => !variant || new RegExp(variant.label, "i").test((c.prof && c.prof.tradition) || c.denomination || "")).map((c) => c.church_id));
    const w = guideWatch({ cityName: prof.crumb_name || city.name, city, churches: churches.filter((c) => keep.has(c.church_id)), services: services.filter((s) => keep.has(s.church_id) && s.service_date === EVE.slice(0, 10)), videos: (vr.results || []).filter((v) => keep.has(v.church_id)), profiles, streams: (str.results || []).filter((x) => keep.has(x.church_id)), date: EVE, off: offMin, tzLabel: TZ_LABEL[tz] || "" });
    if (w) watch = { html: '<style>' + w.css + '</style>' + w.html + '<script type="application/ld+json">' + JSON.stringify(w.ld).replace(/</g, "\\u003c") + "</script>" };
  } catch (e) { console.log("guide watch", e && e.message); }
  const variantPaths = {}; for (const k of prof.guide_variants || []) variantPaths[k] = city.guide_path + "-" + k;
  const assets = await churchAssets(env.RTT_ASSETS);
  return renderGuide({ city, variant, cityProf: prof, churches, services, watch, checked, off, tzLabel, variantPaths, assets });
}

export async function renderStatePage(env, sp) {
  const db = env.EVENTS_DB, ids = JSON.stringify(sp.nyc || ["new-york-ny"]);
  const [cr, sr] = await db.batch([
    db.prepare("SELECT church_id, city_id, name, short_name, page_path, locality FROM ce_churches WHERE status = 'live' AND city_id IN (SELECT value FROM json_each(?1))").bind(ids),
    db.prepare("SELECT church_id, service_date, start_time, title, verified_on FROM ce_services WHERE season = 2026 AND status = 'live' AND verified = 1 AND start_time IS NOT NULL AND (service_date = '2026-12-24' OR (service_date = '2026-12-25' AND start_time < '01:00')) AND church_id IN (SELECT church_id FROM ce_churches WHERE status = 'live' AND city_id IN (SELECT value FROM json_each(?1)))").bind(ids),
  ]);
  const services = sr.results || [];
  const checked = services.map((s) => s.verified_on).filter(Boolean).sort().pop() || EVE.slice(0, 10);
  const assets = await churchAssets(env.RTT_ASSETS);
  return renderState({ prof: sp, churches: cr.results || [], services, checked, assets });
}

// Every other US city guide and tradition page (Dec 21 2026, Matt: "optimize the pages to look like new-york-ny"): the database
// layer runs first; a page it does not build is read from its own body and rendered in the same design. EVE_PAGE_DESIGN = false
// turns this off everywhere; ?rtt-old=1 shows one page in its old design.
export const EVE_PAGE_DESIGN = true;
export async function cityGuideLayer(html, du, env, ctx) {
  const r = await dbGuideLayer(html, du, env, ctx);
  if (!EVE_PAGE_DESIGN || /^(guide-edge|error)/.test(r.how) || du.searchParams.get("rtt-old") === "1") return r;
  const path = du.pathname.replace(/\/+$/, "");
  if (!/^\/christmas-eve-services\/[a-z0-9-]+$/.test(path)) return r;
  try {
    const g = await guideFromPage(r.html, path, env);
    if (!g) return r;
    let xh = ""; if (!/<style id="rtt-xh-css"/.test(r.html)) try { xh = await bannerCode(du, typeof caches !== "undefined" ? caches.default : null, ctx); } catch (e) { }
    const out = applyChurchPage(r.html, g, xh);
    return out ? { html: out, how: "page-edge " + g.count.confirmed + "/" + g.count.churches } : r;
  } catch (e) { console.log("guide from page", path, e && e.message); return r; }
}

async function dbGuideLayer(html, du, env, ctx) {
  const path = du.pathname.replace(/\/+$/, "");
  if (!/^\/christmas-eve-services\/[a-z0-9-]+$/.test(path) || !env || !env.EVENTS_DB) return { html, how: "skip" };
  try {
    const db = env.EVENTS_DB;
    const preview = du.searchParams.get("rtt-edge") === "1";
    let city = await db.prepare("SELECT * FROM ce_cities WHERE guide_path = ?1").bind(path).first(), variant = null;
    // a tradition page: /christmas-eve-services/<city>-catholic is the city's guide, Catholic churches only
    if (!city) {
      const m = /^(.*)-([a-z]+)$/.exec(path);
      if (m && GUIDE_TRADITIONS[m[2]]) { city = await db.prepare("SELECT * FROM ce_cities WHERE guide_path = ?1").bind(m[1]).first(); if (city) variant = { key: m[2], label: GUIDE_TRADITIONS[m[2]], path }; }
    }
    // the New York state page: built from the same rows (NYC, Brooklyn, Bronx) plus its list of city guides
    if (!city && path === "/christmas-eve-services/new-york") {
      let sp = {}; try { sp = JSON.parse(((await db.prepare("SELECT json FROM ce_profiles WHERE profile_id = 'city:state-ny'").first()) || {}).json || "{}"); } catch (e) { }
      if (sp.cities && (preview || sp.guide_design === "edge1")) {
        const r = await renderStatePage(env, sp);
        let xh = ""; try { xh = await bannerCode(du, typeof caches !== "undefined" ? caches.default : null, ctx); } catch (e) { }
        const out = r && applyChurchPage(html, r, xh);
        if (out) return { html: out, how: "guide-edge:state " + r.count.churches, preview: preview && sp.guide_design !== "edge1" };
      }
      return { html, how: "skip" };
    }
    if (!city) return { html, how: "skip" };
    let gprof = {}; try { gprof = JSON.parse(((await db.prepare("SELECT json FROM ce_profiles WHERE profile_id = ?1").bind("city:" + city.city_id).first()) || {}).json || "{}"); } catch (e) { }
    // the database-built guide: for a city switched to it (guide_design "edge1"; a tradition page only when listed in
    // guide_variants), or any guide with ?rtt-edge=1 to preview. A preview is served noindex.
    const listed = !variant || (gprof.guide_variants || []).includes(variant.key);
    if ((preview || gprof.guide_design === "edge1") && listed) {
      const r = await renderGuidePage(env, city, variant, gprof);
      // the night-sky banner that holds the page's one h1 (the same banner as the church pages): without its style and script the
      // title fell back to Squarespace's plain heading (Dec 7 2026)
      let xh = ""; try { xh = await bannerCode(du, typeof caches !== "undefined" ? caches.default : null, ctx); } catch (e) { }
      const out = r && applyChurchPage(html, r, xh);
      if (out) return { html: out, how: "guide-edge" + (variant ? ":" + variant.key : "") + " " + r.count.confirmed + "/" + r.count.churches, preview: preview && gprof.guide_design !== "edge1" };
    }
    if (variant) return { html, how: "skip" };
    const [pr, cr, sr] = await db.batch([
      db.prepare("SELECT json FROM ce_profiles WHERE profile_id = ?1").bind("city:" + city.city_id),
      db.prepare("SELECT church_id, name, page_path, status, street, locality, region, postal_code, website, denomination FROM ce_churches WHERE city_id = ?1").bind(city.city_id),
      db.prepare("SELECT church_id, start_time, title, family, venue_note, verified_on FROM ce_services WHERE season = ?2 AND service_date = ?3 AND status = 'live' AND verified = 1 AND start_time IS NOT NULL AND church_id IN (SELECT church_id FROM ce_churches WHERE city_id = ?1)").bind(city.city_id, SEASON, EVE),
    ]);
    let prof = {}; try { prof = JSON.parse((pr.results[0] || {}).json || "{}"); } catch (e) { }
    if (!prof.guide_sync) return { html, how: "skip" };
    const r = syncGuideHtml(html, city, cr.results || [], sr.results || [], city.tz);
    if (!r) return { html, how: "skip" };
    let out = r.html, wl = "";
    if (prof.guide_watch !== false) {
      // "Watch Christmas Eve live": the same videos and stream data the church pages use. Kept apart so a failure here
      // never costs the guide its synced times.
      try {
        const [vr, pfr, str] = await db.batch([
          db.prepare("SELECT church_id, video_id, title, description, published_at, duration_sec, kind, christmas_year, rank FROM ce_videos WHERE status = 'live' AND church_id IN (SELECT church_id FROM ce_churches WHERE city_id = ?1) ORDER BY rank, published_at DESC").bind(city.city_id),
          db.prepare("SELECT profile_id, json FROM ce_profiles WHERE kind = 'church' AND profile_id IN (SELECT church_id FROM ce_churches WHERE city_id = ?1)").bind(city.city_id),
          db.prepare("SELECT church_id, platform, channel_id, channel_url, channel_name FROM ce_streams WHERE church_id IN (SELECT church_id FROM ce_churches WHERE city_id = ?1)").bind(city.city_id),
        ]);
        const profiles = {}; for (const x of pfr.results || []) { try { profiles[x.profile_id] = JSON.parse(x.json); } catch (e) { } }
        const tz = city.tz || "America/New_York";
        const w = guideWatch({ cityName: prof.crumb_name || city.name, city, churches: cr.results || [], services: sr.results || [], videos: vr.results || [], profiles, streams: str.results || [], date: EVE, off: tzOffsetMinutes(tz, EVE), tzLabel: TZ_LABEL[tz] || tz.split("/").pop().replace(/_/g, " ") });
        if (w) { out = injectGuideWatch(out, w); wl = " watch:" + w.count.streams + "/" + w.count.videos; }
      } catch (e) { console.log("guide watch", e && e.message); }
    }
    return { html: out, how: "sync:" + r.was + ">" + r.rows + " -" + r.dropped.length + " +" + r.added + wl };
  } catch (e) { console.log("city guide", e && e.message); return { html, how: "error" }; }
}

// Every guide page connected to New York City (the city, its boroughs, the state and their tradition pages), whatever its
// design: the blog post's date and author line, its Previous / Next footer and its Article schema go; the page keeps its
// own title as the one h1 in the banner. (Dec 7 2026: "no Squarespace h1 or footers to next blog")
export const NYC_GUIDE = /^\/christmas-eve-services\/(new-york|new-york-ny|brooklyn-ny|bronx-ny|queens-ny|staten-island-ny)(-[a-z]+)?\/?$/;
export function tidyGuidePost(html) {
  const m = /<div class="blog-item-top-wrapper">[\s\S]*?<h1 class="entry-title[^>]*>([\s\S]*?)<\/h1>/.exec(html);
  const h1 = m ? plain(m[1]).replace(/\s+/g, " ").trim() : null;
  return h1 ? dropPostHeader(html, h1) : html;
}
