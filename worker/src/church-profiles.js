// What a person found on each church's own website, for pages the Worker reads from their Squarespace body (Dec 21 2026,
// Matt: "audit all 200 and make sure they are as fully researched as trinity in new york and high quality").
// The profiles live in tools/ce/church-profiles/<church_id>.json, one per church, every fact with the page it came from.
// tools/ce/church_profiles_build.py checks them and writes church-profiles-list.js. A profile may:
//   - add the story, before you go, families, service notes, other Christmas events, questions and parking the page never had
//   - replace the Dec 24 services when the church's site gives different times today, and move the "checked" date
//   - correct an address, website, town, state or time zone the page has wrong
import { PROFILES as LIST } from "./church-profiles-list.js";
import { WRONG_TOWN, rightTown } from "./church-wrong-town.js";
const PROFILES = { ...LIST };
for (const id of Object.keys(WRONG_TOWN)) PROFILES[id] = { ...rightTown(id), ...PROFILES[id] };

const EVE = "2026-12-24";
const fm = (t) => { const [h, m] = t.split(":").map(Number); return ((h + 11) % 12 + 1) + ":" + String(m).padStart(2, "0") + " " + (h < 12 ? "AM" : "PM"); };
const CLOCK = /\b\d{1,2}(?:[:.]\d{2})?\s*[ap]\.?m\b|\bmidnight\b|\bnoon\b/i;
const key = (q) => String(q).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

export const profileOf = (id) => PROFILES[id] || null;
// Dec 24 times for a church whose page is out of date: guides and "churches nearby" lists show the same times its own page does
export const eveTimes = (id) => { const p = PROFILES[id]; return p && p.services ? p.services.map((s) => fm(s.time)) : null; };

// services in the shape the renderer wants; a livestream the page already named for that time is kept
export function servicesOf(id, old) {
  const p = PROFILES[id];
  if (!p || !p.services) return old;
  return p.services.map((s) => { const o = (old || []).find((x) => x.time === s.time); return { date: EVE, time: s.time, end: s.end || (o && o.end) || undefined, name: s.name, tags: s.tags || [], note: s.note || "", lang: s.lang && s.lang !== "English" ? s.lang : undefined, online: !!(o && (o.online || o.stream)) }; });
}

export function withProfile(input) {
  const p = input && PROFILES[input.churchId];
  if (!p) return input;
  const prof = input.prof, moved = !!p.changed;
  input.ov.services = servicesOf(input.churchId, input.ov.services);
  if (p.checked && p.services) input.checked = p.checked;
  for (const k of ["tradition", "area", "transit", "svc_notes", "story", "know", "families", "ready", "address_line", "contact"]) if (p[k]) prof[k] = p[k];
  if (p.services && p.source_url) prof.church_page = p.source_url;
  if (p.website_label) prof.website_label = p.website_label;
  // address, town and zone corrections (place, city, zone) are applied by the reader, before it works anything out from them
  // The page's own notes and questions stay only where the profile has none of its own, and never
  // a line that states a time when the times moved: an old note may no longer be true
  const stale = (t) => moved && CLOCK.test(t);
  prof.notes = p.know || p.families ? [] : (prof.notes || []).filter((t) => !stale(t));
  const extra = (p.faq_extra || []).slice(), seen = new Set(extra.map((q) => key(q[0])));
  if (extra.length < 3) for (const q of prof.faq_extra || []) if (extra.length < 6 && !seen.has(key(q[0])) && !stale(q[0] + " " + q[1])) { seen.add(key(q[0])); extra.push(q); }
  prof.faq_extra = extra;
  if (p.also && p.also.length) prof.also = p.also;
  const langs = input.ov.services.map((s) => s.lang).filter(Boolean);
  prof.languages = [...new Set(["English", ...langs])];
  input.near = (input.near || []).map((n) => { const t = eveTimes(n.slug); return t ? Object.assign({}, n, { times: t }) : n; });
  return input;
}

// A city guide read from its own body: the same corrected services, church by church
export function guideServices(churches, services, guidePath) {
  let out = services;
  // a church filed under the wrong town leaves that town's guide (away: the address on its card is a town of that name in another state)
  for (let i = churches.length - 1; i >= 0; i--) {
    const c = churches[i], p = c.page_path && PROFILES[c.page_path.replace(/^.*\//, "")];
    if (((p && p.city && guidePath && p.city.path !== guidePath) || c.away) && churches.length > 1) { churches.splice(i, 1); out = out.filter((s) => s.church_id !== c.church_id); }
  }
  for (const c of churches) {
    const id = c.page_path ? c.page_path.replace(/^.*\//, "") : "", p = PROFILES[id];
    if (!p || !p.services) continue;
    const old = out.filter((s) => s.church_id === c.church_id && s.service_date === EVE);
    out = out.filter((s) => old.indexOf(s) < 0).concat(p.services.map((s) => {
      const o = old.find((x) => x.start_time === s.time), t = s.tags || [];
      return { church_id: c.church_id, service_date: EVE, start_time: s.time, end_time: s.end || null, title: s.name, family: t.includes("family") ? 1 : 0, candlelight: t.includes("candlelight") ? 1 : 0, language: s.lang === "Spanish" ? "es" : s.lang && s.lang !== "English" ? s.lang : "en", venue_note: s.note || "", online: o ? o.online : 0, verified_on: null };
    }));
    if (p.place) for (const [a, b] of [["street", "street"], ["locality", "locality"], ["region", "region"], ["postal_code", "postal"]]) if (p.place[b] !== undefined) c[a] = p.place[b];
  }
  return out;
}

// City guides outside the United States still use the older design and carry the times in their own body. When a church's times
// have changed, its card, its lines in the quick list and its rows in the full table are rewritten; nothing else is touched.
const GUIDE_ABROAD = /^\/christmas-eve-services-(uk|canada|australia|new-zealand|ireland)\/[a-z0-9-]+\/?$/;
const xe = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");
export function patchAbroadGuide(html, path) {
  if (!GUIDE_ABROAD.test(path) || !/class="c2-card"/.test(html)) return html;
  const ca = /-canada\//.test(path);
  const say = (t) => { const [h, m] = t.split(":").map(Number), a = h < 12 ? "a" : "p"; return ca ? ((h + 11) % 12 + 1) + (m ? ":" + String(m).padStart(2, "0") : "") + " " + a + ".m." : ((h + 11) % 12 + 1) + (m ? "." + String(m).padStart(2, "0") : "") + a + "m"; };
  const done = [];
  html = html.replace(/<article class="c2-card"[\s\S]*?<\/article>/g, (card) => {
    const m = /<h3[^>]*><a href="(\/churches-[a-z-]+\/([a-z0-9-]+))">([\s\S]*?)<\/a>/.exec(card), p = m && PROFILES[m[2]];
    if (!p || !p.changed) return card;
    done.push({ link: m[1], name: m[3], s: p.services });
    return card.replace(/<p class="c2q-tm">[\s\S]*?<\/p>/, () => '<p class="c2q-tm">' + p.services.map((s) => say(s.time) + " " + xe(s.name)).join(" · ") + "</p>")
      .replace(/<p class="c2q-st[^"]*">[\s\S]*?<\/p>/, () => '<p class="c2q-st ok">✓ 2026 times confirmed · ' + xe(p.website_label) + ', <time datetime="' + p.checked + '">' + +p.checked.slice(8) + " Dec</time></p>")
      .replace(/<button[^>]*data-gate="cal"[\s\S]*?<\/button>/, "").replace(/<div class="c2-cal"[\s\S]*?<\/div>/, "");
  });
  for (const c of done) {
    const at = 'href="' + c.link + '"';
    html = html.replace(/<div class="g(\d)"><h3>([^<]*)<\/h3><ul>([\s\S]*?)<\/ul><\/div>/g, (all, n, h, ul) => {
      const lis = (ul.match(/<li>[\s\S]*?<\/li>/g) || []).filter((l) => !l.includes(at));
      const mine = c.s.filter((s) => { const q = +s.time.slice(0, 2); return /late/i.test(h) ? q >= 21 : /evening/i.test(h) ? q >= 17 && q < 21 : /afternoon/i.test(h) ? q >= 12 && q < 17 : /morning/i.test(h) ? q < 12 : false; });
      return '<div class="g' + n + '"><h3>' + h + "</h3><ul>" + lis.concat(mine.map((s) => "<li><b>" + say(s.time) + "</b><span><a " + at + ">" + c.name + '</a> <span class="c2q-note">' + xe(s.name) + "</span></span></li>")).join("") + "</ul></div>";
    });
    html = html.replace(/(<table class="c2q-t">[\s\S]*?<tbody>)([\s\S]*?)(<\/tbody>)/, (all, a, body, z) => {
      const rows = (body.match(/<tr>[\s\S]*?<\/tr>/g) || []), off = (/T\d\d:\d\d:\d\d([+-]\d\d:\d\d)"/.exec(body) || [])[1] || "";
      const keep = rows.filter((r) => !(r.includes(at) && r.includes('datetime="2026-12-24'))), key = (r) => (/datetime="([\dT:-]{16})/.exec(r) || [])[1] || "";
      const mine = c.s.map((s) => '<tr><td class="tm"><time datetime="2026-12-24T' + s.time + ":00" + off + '">' + say(s.time) + '</time></td><th scope="row"><a ' + at + ">" + c.name + "</a></th><td>" + xe(s.name) + '</td><td></td><td class="n">' + xe(s.note || "") + "</td></tr>");
      return a + keep.concat(mine).sort((x, y) => (key(x) < key(y) ? -1 : key(x) > key(y) ? 1 : 0)).join("") + z;
    });
    // the structured events with the old times go: better none than a wrong one
    html = html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (all, j) => {
      if (!/"Event"/.test(j)) return all;
      try {
        const d = JSON.parse(j), g = d["@graph"]; if (!Array.isArray(g)) return all;
        const plain = c.name.replace(/&#x27;/g, "'").replace(/&amp;/g, "&"), k = g.filter((n) => !(n["@type"] === "Event" && String(n.startDate).startsWith(EVE) && String(n.name).endsWith(plain)));
        return k.length === g.length ? all : '<script type="application/ld+json">' + JSON.stringify(Object.assign(d, { "@graph": k })).replace(/</g, "\\u003c") + "</" + "script>";
      } catch (e) { return all; }
    });
  }
  if (done.length) html = html.replace(/(See all |All )\d+( (?:confirmed Christmas Eve 2026 )?service times)/g, (all, a, b) => { const t = /<table class="c2q-t">[\s\S]*?<\/table>/.exec(html); return t ? a + (t[0].match(/datetime="2026-12-24T/g) || []).length + b : all; });
  return html;
}
