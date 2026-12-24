// The New York design for every Christmas Eve page that has no database rows (Dec 21 2026).
// /christmas-eve-services/<city>, its tradition pages and /churches/<church> are hand-built Squarespace bodies that already
// carry everything the design needs: the churches, their addresses, each confirmed time, who confirmed it and when. This
// file reads those facts off the page and hands them to the same renderers New York uses (renderGuide, renderChurch).
// Nothing is inferred: a fact the page does not state is left out. Every reader returns null when the page is not the shape
// it expects, and the caller then serves the Squarespace page unchanged.
import { renderGuide, GUIDE_TRADITIONS } from "./guide-page.js";
import { renderChurch } from "./church-page.js";
import { churchAssets, crumbsFor, US_STATES } from "./church-edge.js";
import { withVideos } from "./church-videos.js";
import { rightTown } from "./church-wrong-town.js";
import { withProfile, guideServices, profileOf } from "./church-profiles.js";

const ORIGIN = "https://www.rallytakesthetrain.com";
const EVE = "2026-12-24", DAY = "2026-12-25";
const NAMED = { amp: "&", apos: "'", quot: '"', lt: "<", gt: ">", nbsp: " ", rsquo: "\u2019", lsquo: "\u2018", ldquo: "\u201c", rdquo: "\u201d", ndash: "\u2013", mdash: "\u2014", eacute: "\u00e9", ntilde: "\u00f1", middot: "\u00b7" };
const decode = (t) => String(t || "").replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => e[0] === "#" ? String.fromCodePoint(/^#x/i.test(e) ? parseInt(e.slice(2), 16) : +e.slice(1)) : NAMED[e.toLowerCase()] || m);
const text = (h) => decode(String(h || "").replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").replace(/ ([,.;:])/g, "$1").trim();
const nameKey = (n) => String(n || "").toLowerCase().replace(/[\u2018\u2019'`]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const slugify = (n) => nameKey(n).replace(/ /g, "-");
const one = (re, h) => (re.exec(h) || [])[1] || "";
const MONTH = { january: 1, february: 2, march: 3, april: 4, may: 5, june: 6, july: 7, august: 8, september: 9, october: 10, november: 11, december: 12 };
const isoDate = (t) => { const m = /([A-Z][a-z]+) (\d{1,2}), (\d{4})/.exec(t || ""); return m && MONTH[m[1].toLowerCase()] ? m[3] + "-" + String(MONTH[m[1].toLowerCase()]).padStart(2, "0") + "-" + m[2].padStart(2, "0") : ""; };
const hhmm = (t) => { if (/^noon$/i.test(t)) return "12:00"; if (/^midnight$/i.test(t)) return "00:00"; const m = /^(\d{1,2}):(\d{2})\s*([AP])M$/i.exec(t); if (!m) return null; let h = +m[1] % 12; if (/p/i.test(m[3])) h += 12; return String(h).padStart(2, "0") + ":" + m[2]; };
// "4pm", "8.30pm", "7:30 p.m." as the pages outside the United States print them -> "4:00 PM", like the rest of the design
const clock = (t) => { const m = /^(\d{1,2})(?:[.:](\d{2}))?\s*([ap])\.?m\.?$/i.exec(t); return m ? m[1] + ":" + (m[2] || "00") + " " + m[3].toUpperCase() + "M" : t; };
const web = (u) => (/^https?:\/\//.test(u || "") ? u : "");

// The post body, between Squarespace's content div and its comments section (the same markers applyChurchPage uses).
export function pageBody(html) {
  const o = /<div class="blog-item-content e-content"[^>]*>/.exec(html);
  if (!o) return null;
  const s = o.index + o[0].length, e = html.indexOf('<section class="blog-item-comments">', s);
  return e < 0 ? null : html.slice(s, e);
}
function graphOf(body) {
  const out = [];
  for (const m of body.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try { const j = JSON.parse(m[1]); out.push(...(Array.isArray(j["@graph"]) ? j["@graph"] : [j])); } catch (e) { return null; }
  }
  return out;
}
const pathOf = (u) => String(u || "").replace(ORIGIN, "").replace(/[?#].*$/, "") || "/";

// A state's time zone in December, for a page with no timed service to read an offset from. States with two zones use the
// one most of their people live in; a page with a timed service always uses the page's own offset instead.
const ZONE = { Eastern: ["-05:00", "America/New_York"], Central: ["-06:00", "America/Chicago"], Mountain: ["-07:00", "America/Denver"], Pacific: ["-08:00", "America/Los_Angeles"], Alaska: ["-09:00", "America/Anchorage"], Hawaii: ["-10:00", "Pacific/Honolulu"] };
const CENTRAL = "AL AR IA IL KS LA MN MO MS ND NE OK SD TN TX WI".split(" "), MOUNTAIN = "AZ CO ID MT NM UT WY".split(" "), PACIFIC = "CA NV OR WA".split(" ");
const zoneOf = (st) => CENTRAL.includes(st) ? "Central" : MOUNTAIN.includes(st) ? "Mountain" : PACIFIC.includes(st) ? "Pacific" : st === "AK" ? "Alaska" : st === "HI" ? "Hawaii" : "Eastern";
const zoneByOffset = (off) => Object.keys(ZONE).find((z) => ZONE[z][0] === off) || null;

// "family service; no childcare" -> { family: true, note: "no childcare" }. Only words the page prints are read.
function readNote(title, note) {
  let bits = String(note || "").split(/;\s*/).map((x) => x.trim()).filter(Boolean);
  const all = title + " " + bits.join(" ");
  const family = /family|famil(y|ies)|children|pageant|\bkids?\b/i.test(all) && !/no (family|children)/i.test(all);
  const online = bits.some((b) => /^livestream/i.test(b)) || /livestream/i.test(title);
  const candlelight = /candle/i.test(all);
  const spanish = /\ben espa[nñ]ol\b|\bin spanish\b|\bmisa\b/i.test(all) || bits.some((b) => /^(in )?spanish$/i.test(b));
  // notes the tags already say, and a broken language code left by an old import ("In en+"), are not repeated
  bits = bits.filter((b) => !/^(family service|livestream(ed)?|(in )?spanish|candlelight|communion|carols|in [a-z]{2}\+?)$/i.test(b)).map((b) => b.replace(/^family service, /i, ""));
  return { family, online, candlelight, language: spanish ? "es" : "en", note: bits.join("; ") };
}

function traditionOf(flags, label) {
  const key = one(/\bt-([a-z-]+)/, flags);
  return { denomination: GUIDE_TRADITIONS[key] ? key : "", tradition: GUIDE_TRADITIONS[key] || label || (key ? key.replace(/-/g, " ").replace(/\b[a-z]/g, (c) => c.toUpperCase()) : "") };
}

// ---------- a city guide, or a city's tradition page ----------
export function readCityPage(html, path) {
  const body = pageBody(html);
  const isCards = body && body.includes('<article class="c2-card"'), isList = body && !isCards && /<div class="ch" id="c\d+"/.test(body);
  if (!isCards && !isList) return null;
  const g = graphOf(body);
  if (!g) return null;
  const crumbs = ((g.find((n) => n["@type"] === "BreadcrumbList") || {}).itemListElement || []).map((c) => [c.name, String(c.item && c.item["@id"] || c.item || "")]);
  // Home > Christmas Eve services > United States > state > city (> tradition)
  if (crumbs.length < 5 || crumbs[2][0] !== "United States") return null;
  const cityCrumb = crumbs[4], tradCrumb = crumbs[5];
  const guidePath = pathOf(tradCrumb ? cityCrumb[1] : path);
  const id = one(/^\/christmas-eve-services\/([a-z0-9-]+)$/, guidePath);
  if (!id) return null;
  const region = Object.keys(US_STATES).find((k) => US_STATES[k] === crumbs[3][0]) || (/washington/i.test(crumbs[3][0]) ? "DC" : "");
  if (!region) return null;
  crumbs.forEach((c, i) => { c[1] = i === crumbs.length - 1 ? ORIGIN + path : ORIGIN + pathOf(c[1]); });
  // facts the structured list holds for each church: address parts and map position
  const facts = new Map();
  const list = g.find((n) => n["@type"] === "ItemList");
  for (const e of (list && list.itemListElement) || []) { const x = e.item && typeof e.item === "object" ? e.item : e; if (x && x.name) facts.set(nameKey(decode(x.name)), x); }

  const churches = [], services = [], byKey = new Map();
  let checked = "", off = "";
  const addChurch = (name, o) => {
    const k = nameKey(name);
    if (!k || byKey.has(k)) return byKey.get(k) || null;
    const f = facts.get(k) || {}, a = f.address || {};
    // the page prints one address line; the structured parts are used when the list has them
    const m = /^(.*?),\s*([^,]+),\s*([A-Z]{2})\s+(\d{5})/.exec(o.address || "");
    const c = { church_id: o.page ? o.page.replace(/^.*\//, "") : slugify(name) + "-" + id, name, short_name: null, page_path: o.page || null, status: "live", street: a.streetAddress && a.addressLocality ? a.streetAddress : m ? m[1] : a.streetAddress || o.address || "", locality: a.addressLocality || (m ? m[2] : cityCrumb[0]), region: a.addressRegion || (m ? m[3] : region), postal_code: a.postalCode || (m ? m[4] : ""), website: web(o.website) || web(f.url && !String(f.url).startsWith(ORIGIN) ? f.url : ""), area: o.area && o.area !== cityCrumb[0] ? o.area : "", lat: f.geo ? f.geo.latitude : null, lng: f.geo ? f.geo.longitude : null, denomination: o.denomination, prof: { tradition: o.tradition }, last: o.last || "", directions: o.address || "" };
    if (m && m[3] !== region && US_STATES[m[3]] && nameKey(m[2]) === nameKey(cityCrumb[0])) c.away = true;
    churches.push(c); byKey.set(k, c); return c;
  };
  const addService = (c, date, time, title, note, iso) => {
    if (!c || !time || (date !== EVE && date !== DAY)) return;
    if (services.some((s) => s.church_id === c.church_id && s.service_date === date && s.start_time === time && s.title === title)) return;
    const n = readNote(title, note);
    services.push({ church_id: c.church_id, service_date: date, start_time: time, end_time: null, title, family: n.family ? 1 : 0, candlelight: n.candlelight ? 1 : 0, language: n.language, venue_note: n.note, online: n.online, verified_on: null });
    if (iso && !off) off = iso;
  };

  if (isCards) {
    for (const m of body.matchAll(/<article class="c2-card"([^>]*)>([\s\S]*?)<\/article>/g)) {
      const flags = one(/data-f="([^"]*)"/, m[1]), h3 = one(/<h3[^>]*>([\s\S]*?)<\/h3>/, m[2]), name = text(h3);
      if (!name) return null;
      const meta = text(one(/<p class="c2q-meta">([\s\S]*?)<\/p>/, m[2])).split(" · ");
      // "United Methodist · Brownsboro Road · 4614 Brownsboro Road ..." : tradition, area, address. With no tradition word on the
      // card, a single leading part is the area
      const address = meta.pop() || "", hasTrad = (/\bt-/.test(flags) && meta.length > 0) || meta.length > 1;
      const tr = traditionOf(flags, hasTrad ? meta[0] : ""), area = (hasTrad ? meta.slice(1) : meta).join(" · ").replace(/^Nearby: /, "Near ");
      const st = /<p class="c2q-st ?([^"]*)">([\s\S]*?)<\/p>/.exec(m[2]) || [], when = one(/datetime="(\d{4}-\d{2}-\d{2})"/, st[2] || "");
      if (when > checked) checked = when;
      const tm = text(one(/<p class="c2q-tm">([\s\S]*?)<\/p>/, m[2]));
      addChurch(name, { page: one(/href="(\/churches\/[a-z0-9-]+)"/, h3), address, area, website: decode(one(/<a[^>]*href="([^"]+)"[^>]*data-c2-out="church_site"/, m[2])), ...tr, last: st[1] !== "ok" && /^\d/.test(tm) ? tm : "" });
    }
    const table = one(/<details class="c2q-all"[\s\S]*?<tbody>([\s\S]*?)<\/tbody>/, body);
    for (const r of table.match(/<tr>[\s\S]*?<\/tr>/g) || []) {
      const iso = /<time datetime="(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})(?::\d{2})?([+-]\d{2}:\d{2})?"/.exec(r);
      const tds = [...r.matchAll(/<td(?: class="([^"]*)")?>([\s\S]*?)<\/td>/g)].map((x) => [x[1] || "", text(x[2])]);
      const c = byKey.get(nameKey(text(one(/<th[^>]*>([\s\S]*?)<\/th>/, r))));
      const title = (tds.find((x) => x[0] === "") || [])[1] || "";
      if (!iso || !c) return null;   // a time whose church is not on the page: this page needs a person, not a guess
      addService(c, iso[1], iso[2], title, (tds.find((x) => x[0] === "n") || [])[1], iso[3]);
    }
    // a card that says "confirmed" must have its time in the table, or the new page would show less than the old one
    const okCards = (body.match(/<p class="c2q-st ok">/g) || []).length;
    if (okCards && !services.length) return null;
  } else {
    const starts = [...body.matchAll(/<div class="ch" id="c\d+"[^>]*>/g)];
    for (let i = 0; i < starts.length; i++) {
      const seg = body.slice(starts[i].index, i + 1 < starts.length ? starts[i + 1].index : body.indexOf("</section>", starts[i].index));
      const flags = one(/data-f="([^"]*)"/, starts[i][0]), h3 = one(/<h3[^>]*>([\s\S]*?)<\/h3>/, seg), name = text(h3), sub = one(/<p class="sub">([\s\S]*?)<\/p>/, seg);
      if (!name) return null;
      const when = isoDate(text(one(/checked ([A-Z][a-z]+ \d{1,2}, \d{4})/, seg))); if (when > checked) checked = when;
      const address = text(one(/<p class="addr">([\s\S]*?)(?: · <a|<\/p>)/, seg));
      const c = addChurch(name, { page: one(/href="(\/churches\/[a-z0-9-]+)"/, seg), address, area: text(sub.replace(/<span class="lab">[\s\S]*?<\/span>/, "")), website: decode(one(/Source: <a href="([^"]+)"/, seg)), ...traditionOf(flags, text(one(/<span class="lab">([\s\S]*?)<\/span>/, sub))) });
      for (const li of one(/<ul>([\s\S]*?)<\/ul>/, seg).match(/<li>[\s\S]*?<\/li>/g) || []) {
        const t = /<span class="tm">([^<(]*?)\s*(\(Dec (\d+)\))?<\/span>([\s\S]*?)(?:<br>|<\/li>)/.exec(li);
        if (!t) return null;
        const full = text(t[4]), par = /^(.*?)\s*\(([^()]*)\)$/.exec(full), tags = [...li.matchAll(/<span class="tag">([\s\S]*?)<\/span>/g)].map((x) => text(x[1]).toLowerCase());
        const time = hhmm(t[1].trim());
        if (!time) return null;
        addService(c, t[3] ? "2026-12-" + t[3].padStart(2, "0") : EVE, time, par ? par[1] : full, [par ? par[2] : "", tags.includes("family") ? "family service" : "", tags.includes("livestream") ? "livestream" : ""].filter(Boolean).join("; "), null);
      }
    }
    const ev = g.find((n) => n["@type"] === "Event" && /[+-]\d{2}:\d{2}$/.test(String(n.startDate || "")));
    if (ev) off = String(ev.startDate).slice(-6);
  }
  if (!churches.length) return null;
  const zone = zoneByOffset(off) || zoneOf(region);
  // nearby cities, with the distance the page gives
  const near = [...one(/<ul class="c2q-near">([\s\S]*?)<\/ul>/, body).matchAll(/<a href="(\/christmas-eve-services\/[a-z0-9-]+)"><b>([\s\S]*?)<\/b>(?:<small>([\s\S]*?)<\/small>)?/g)].map((m) => ({ path: m[1], name: text(m[2]), note: text(m[3]) }));
  const variants = {};
  for (const m of body.matchAll(/href="\/christmas-eve-services\/([a-z0-9-]+)"/g)) { const k = m[1].startsWith(id + "-") ? m[1].slice(id.length + 1) : ""; if (GUIDE_TRADITIONS[k]) variants[k] = "/christmas-eve-services/" + m[1]; }
  const events = one(/href="(\/christmas-events\/[a-z0-9-]+)"/, body);
  let variant = null;
  if (tradCrumb) { const key = Object.keys(GUIDE_TRADITIONS).find((k) => GUIDE_TRADITIONS[k] === tradCrumb[0]) || slugify(tradCrumb[0]); variant = { key, label: tradCrumb[0], path }; for (const c of churches) { c.denomination = GUIDE_TRADITIONS[key] ? key : ""; c.prof.tradition = tradCrumb[0]; } }
  return { city: { city_id: id, name: cityCrumb[0], region, country: "US", guide_path: guidePath }, variant, churches, services, crumbs, near, state: { name: crumbs[3][0], path: pathOf(crumbs[3][1]) }, variants, events, checked: checked || "2026-11-07", off: off || ZONE[zone][0], tzLabel: zone };
}

export async function guideFromPage(html, path, env) {
  const p = readCityPage(html, path);
  if (!p) return null;
  const assets = await churchAssets(env && env.RTT_ASSETS);
  return renderGuide({ page: p, city: p.city, variant: p.variant, cityProf: {}, churches: p.churches, services: guideServices(p.churches, p.services, p.city.guide_path), watch: null, checked: p.checked, off: p.off, tzLabel: p.tzLabel, variantPaths: p.variants, assets });
}

// ---------- a church page ----------
// The church sections outside the United States: country, distance unit and the zones a page's own offset can mean there.
const ABROAD = {
  "churches-ireland": { country: "IE", tz: () => "Europe/Dublin" },
  "churches-uk": { country: "GB", tz: () => "Europe/London" },
  "churches-new-zealand": { country: "NZ", tz: () => "Pacific/Auckland" },
  "churches-canada": { country: "CA", tz: (st) => ({ bc: "America/Vancouver", ab: "America/Edmonton", sk: "America/Regina", mb: "America/Winnipeg", on: "America/Toronto", qc: "America/Toronto", nb: "America/Moncton", ns: "America/Halifax", pe: "America/Halifax", nl: "America/St_Johns", yt: "America/Whitehorse", nt: "America/Yellowknife" })[st] },
  "churches-australia": { country: "AU", tz: (st) => ({ nsw: "Australia/Sydney", act: "Australia/Sydney", vic: "Australia/Melbourne", tas: "Australia/Hobart", qld: "Australia/Brisbane", sa: "Australia/Adelaide", nt: "Australia/Darwin", wa: "Australia/Perth" })[st] },
};
export const CHURCH_PATH = /^\/(churches(?:-ireland|-uk|-new-zealand|-canada|-australia)?)\/([a-z0-9-]+)\/?$/;
const offHours = (o) => { const m = /^([+-])(\d{2}):(\d{2})$/.exec(o); return m ? (m[1] === "-" ? -1 : 1) * (+m[2] + +m[3] / 60) : 0; };
export function readChurchPage(html, churchId, folder = "churches") {
  const abroad = ABROAD[folder] || null, P = profileOf(churchId) || {};
  const body = pageBody(html);
  if (!body || !body.includes("data-church=") || !/<table class="times"/.test(body)) return null;
  const g = graphOf(body), ch = g && g.find((n) => n["@type"] === "Church"), page = g && g.find((n) => n["@type"] === "WebPage");
  // a profile can correct what the page has wrong: the address, the town whose guide it belongs to, the time zone
  const a = Object.assign({}, (ch && ch.address) || {}, Object.fromEntries([["streetAddress", "street"], ["addressLocality", "locality"], ["addressRegion", "region"], ["postalCode", "postal"]].filter((k) => P.place && P.place[k[1]] !== undefined).map((k) => [k[0], P.place[k[1]]]))), bc = g && ((g.find((n) => n["@type"] === "BreadcrumbList") || {}).itemListElement || []);
  if (!ch || !a.addressLocality || (a.addressCountry ? a.addressCountry !== (abroad ? abroad.country : "US") : abroad)) return null;
  const city = P.city ? [P.city.name, P.city.path] : bc.map((c) => [c.name, pathOf(c.item && c.item["@id"] || c.item)]).find((c) => abroad ? /^\/(christmas-eve-services-[a-z-]+\/[a-z0-9-]+-[a-z]{2,3}|churches-[a-z-]+\/smaller-towns-[a-z0-9-]+)$/.test(c[1]) : /^\/(christmas-eve-services\/[a-z0-9-]+-[a-z]{2}|churches\/smaller-towns-[a-z]{2}(-\d+)?)$/.test(c[1]));
  if (!city) return null;
  const town = !abroad && /smaller-towns-([a-z]{2})/.exec(city[1]);
  const cityId = abroad || town ? one(/data-cev-church="([a-z0-9-]+)"/, body) || city[1].replace(/^.*\//, "") : city[1].replace(/^.*\//, ""), cityState = (town ? town[1] : cityId.slice(-2)).toUpperCase();
  if (!abroad && !US_STATES[cityState]) return null;
  city[0] = town ? "Smaller " + US_STATES[cityState] + " towns" : String(city[0]).replace(/^.*smaller towns: /i, "");
  let line = "";
  if (!abroad && !a.streetAddress) {
    // the page gives only the town: the town is what it shows, and directions search for the church by name
    if (a.addressRegion && a.addressRegion !== cityState) return null;
    line = decode(a.addressLocality) + ", " + cityState;
    Object.assign(a, { streetAddress: line, addressRegion: cityState });
  } else if (!abroad && !US_STATES[a.addressRegion]) {
    // one address line with no state field. Five shapes are read, each only when it names this page's own state:
    //   "2655 Fifth Street NW, New Brighton, Minnesota 55112"   "715 Nazareth Street, Raleigh, NC"   "20 East Ridgely Road, Timonium 21093"
    //   "Trinity Lutheran, 1211, Pine Street, Boulder, Boulder County, Colorado, 80302, United States"
    const raw = decode(a.streetAddress).trim(), st = US_STATES[cityState];
    const m = /^(\d[^,]*),\s*(?:([^,\d]+),\s*)?(?:[A-Z][A-Za-z. ]+\s)?(\d{5})$/.exec(raw), noZip = /^(\d.*?),\s*([^,\d]+),\s*([A-Z]{2})$/.exec(raw);
    const zipped = /^(\d.*?),\s*([^,\d]+?),?\s+([A-Z]{2})\s+(\d{5})(?:-\d{4})?$/.exec(raw);   // "1201 N Delaware St, Indianapolis IN 46202-2558"
    const osm = /(?:^|, )(\d+[A-Za-z]?), ([^,]+), (?:[^,]+, )*?([^,]+), [^,]+ County, ([A-Z][A-Za-z ]+), (\d{5}), United States$/.exec(raw);
    if (osm && osm[4] === st) Object.assign(a, { streetAddress: osm[1] + " " + osm[2], addressLocality: osm[3], addressRegion: cityState, postalCode: osm[5] });
    else if (noZip && noZip[3] === cityState) { Object.assign(a, { streetAddress: noZip[1], addressLocality: noZip[2], addressRegion: cityState, postalCode: "" }); line = raw; }
    else if (zipped && zipped[3] === cityState) Object.assign(a, { streetAddress: zipped[1], addressLocality: zipped[2], addressRegion: cityState, postalCode: zipped[4] });
    else if (m) Object.assign(a, { streetAddress: m[1], addressLocality: m[2] || a.addressLocality, addressRegion: cityState, postalCode: m[3] });
    else return null;
  }
  const services = [], also = [], extra = []; let off = "";
  for (const r of one(/<table class="times"[\s\S]*?<tbody>([\s\S]*?)<\/tbody>/, body).match(/<tr>[\s\S]*?<\/tr>/g) || []) {
    const t = /<time datetime="(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})(?::\d{2})?([+-]\d{2}:\d{2})"[^>]*>([\s\S]*?)<\/time>/.exec(r);
    if (!t) return null;
    const td = [...r.matchAll(/<td>([\s\S]*?)<\/td>/g)].map((x) => text(x[1])), title = td[0] || "Christmas Eve service", raw = td[1] || "", n = readNote(title, raw);
    off = off || t[3];
    if (t[1] === EVE) {
      const end = /\bEnds (\d{1,2}:\d{2} [AP]M)/i.exec(raw), note = n.note.split("; ").filter((x) => x && !/^Ends /i.test(x)).join("; ");
      services.push({ date: EVE, time: t[2], end: end ? hhmm(end[1]) : undefined, name: title, tags: [n.family ? "family" : "", n.candlelight ? "candlelight" : "", /communion/i.test(raw) ? "communion" : ""].filter(Boolean), note, lang: n.language === "es" ? "Spanish" : undefined, stream: n.online });
    } else if (t[1] === DAY) {
      const night = t[2] < "01:00";
      also.push({ when: night ? "Christmas Eve night · midnight" : "Fri, Dec 25 · " + text(t[4]), what: title, where: decode(ch.name), note: n.note });
      if (night) extra.push(["Is there a midnight " + (/mass/i.test(title) ? "Mass" : "service") + " at " + decode(ch.name) + "?", "Yes. " + title + " starts at midnight, as Christmas Eve ends."]);
    }
  }
  // a page that lists only Christmas Day can still carry Dec 24 times found since on the church's own site
  if (!services.length && !P.services) return null;
  // abroad, the zone's name is the one the page prints under its times ("in Irish time (GMT).")
  if (P.zone) off = P.zone.off;
  const tzid = P.zone ? P.zone.tzid : abroad ? abroad.tz(one(/-([a-z]+)$/, churchId)) : "", zone = P.zone ? P.zone.label : abroad ? tzid && text(one(/<table class="times"[^>]*><caption>[\s\S]*?, in ([^<]*?)\.?<\/caption>/, body)) : zoneByOffset(off);
  if (!zone) return null;
  const checked = one(/<p class="src" id="ch-source">[\s\S]*?checked <time datetime="(\d{4}-\d{2}-\d{2})"/, body) || String((page && page.dateModified) || "").slice(0, 10);
  if (!checked) return null;
  const site = web(ch.url && !String(ch.url).startsWith(ORIGIN) ? ch.url : decode(one(/<p class="src" id="ch-source">Source: <a href="([^"]+)"/, body)));
  if (!site) return null;
  // questions the church's own page answers (childcare, tickets, access ...); the ones the design writes itself are skipped
  const SKIP = /^(what time|what is the address|which other churches|where do these times|which is the (earliest|latest)|is there a family service|how do i contact|is the church on social|is there a late evening|is there a christmas (eve )?service in|is it livestreamed)/i;
  const faqNode = g.find((n) => n["@type"] === "FAQPage");
  for (const q of (faqNode && faqNode.mainEntity) || []) { const n = text(q.name), t = text(q.acceptedAnswer && q.acceptedAnswer.text); if (n && t && !SKIP.test(n)) extra.push([n, t]); }
  const facts = [...one(/<ul class="facts">([\s\S]*?)<\/ul>/, body).matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => text(m[1])).filter(Boolean);
  const near = [];
  if (!P.city) for (const m of one(/<div class="near">([\s\S]*?)<\/div>/, body).matchAll(/<a href="(\/churches(?:-[a-z-]+)?\/[a-z0-9-]+)"[^>]*><b>([\s\S]*?)<\/b>([\s\S]*?)<\/a>/g)) {
    const km = /([\d.]+) km away/.exec(m[3]), times = [...new Set([...m[3].matchAll(/<time datetime="2026-12-24T[^"]*">([^<]*)<\/time>/g)].map((x) => abroad ? clock(text(x[1])) : text(x[1])))];
    if (rightTown(m[1].replace(/^.*\//, ""))) continue;   // a church of that town's name in another state (church-wrong-town.js)
    near.push({ slug: m[1].replace(/^.*\//, ""), name: text(m[2]), page: m[1], km: km ? +km[1] : null, times });
  }
  const sub = text(one(/<p class="sub">([\s\S]*?)<\/p>/, body)).split(" · "), trad = text(one(/<th scope="row">Tradition<\/th><td>([\s\S]*?)<\/td>/, body));
  const areaBits = (sub[sub.length - 1] || "").split(/,\s*/), area = areaBits.length > 1 && areaBits[0] !== trad ? areaBits[0] : a.addressLocality;
  const watch = web(decode(one(/<th scope="row">Watch online<\/th><td><a href="([^"]+)"/, body))), yt = /youtube\.com/.test(watch);
  const label = (() => { try { return new URL(site).hostname.replace(/^www\./, ""); } catch (e) { return "the church's website"; } })();
  const name = decode(ch.name);
  const prof = {
    from_page: true, city_id: cityId, city_name: city[0], city_path: city[1], tradition: trad || "", area,
    tzid: abroad || P.zone ? tzid : ZONE[zone][1], tz_label: zone, tz_hours: offHours(off), tz_offset: off,
    ...(abroad ? { base_path: "/" + folder + "/", country: abroad.country, address_line: text(one(/<th scope="row">Where<\/th><td>([\s\S]*?)<\/td>/, body)) || [a.streetAddress, a.addressLocality, a.postalCode].filter(Boolean).join(", ") } : line ? { address_line: line } : {}),
    languages: ["English"].concat(services.some((s) => s.lang) ? ["Spanish"] : []), church_page: site, website_label: label,
    crumbs: abroad ? [{ name: "Christmas Eve services", path: "/christmas-eve-services-near-me" }].concat(bc.map((c) => ({ name: c.name, path: pathOf(c.item && c.item["@id"] || c.item) })).filter((c, i) => c.path !== "/" && c.path !== "/christmas-eve-services-near-me" && i < bc.length - 1)) : crumbsFor({ name: city[0], guide_path: city[1], region: cityState, country: "US" }), nearby_events: [], trains: [], hubs: [],
    faq_extra: extra.slice(0, 6), notes: facts, also,
    contact: { phone: ch.telephone || "", email: ch.email || "", social: (Array.isArray(ch.sameAs) ? ch.sameAs : ch.sameAs ? [ch.sameAs] : []).filter(web) },
  };
  if (watch) prof.stream = { channel_url: yt ? watch.replace(/\/(streams|live|videos)\/?$/, "") : watch, videos_url: watch, videos_label: yt ? "Past livestreams" : undefined, services: services.filter((s) => s.stream).map((s) => s.time), basis: "", regular: "" };
  for (const s of services) { s.online = !!(s.stream && prof.stream); delete s.stream; }
  const geo = P.place && P.place.lat !== undefined ? (P.place.lat != null ? { latitude: P.place.lat, longitude: P.place.lng } : null) : ch.geo && ch.geo.latitude != null ? ch.geo : null;
  return { churchId, prof, checked, near: near.slice(0, 4), ch: { name, short_name: null, phone: ch.telephone || undefined, street: decode(a.streetAddress || a.addressLocality), locality: decode(a.addressLocality), region: abroad ? "" : a.addressRegion, postal: a.postalCode || "", lat: geo ? +geo.latitude : null, lng: geo ? +geo.longitude : null, slug: churchId }, ov: { services } };
}

export async function churchFromPage(html, churchId, env, folder) {
  const input = withVideos(withProfile(readChurchPage(html, churchId, folder)));
  if (!input) return null;
  const assets = await churchAssets(env && env.RTT_ASSETS);
  return renderChurch(Object.assign(input, { assets }));
}
