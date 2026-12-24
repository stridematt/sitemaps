/* Dec 24 2026 (Matt: "check to make sure all of the information is right on the rest of the christmas eve services pages"):
   church pages in France, the UK, Sweden, the US and Canada compared that morning with the public calendars they were built from
   (messes.info, achurchnearyou.com, svenskakyrkan.se) or, in the US and Canada, with the church's own page. eve-times-data.js holds only the churches that differ:
     n name   m a service that starts at another time   a a service the page did not have   o a time the calendar no longer has
     s names of the moved services
     h nothing the page lists is in the calendar any more: the page keeps its old check date and says to ask the church first
   Times are "24T17:00" (day of December, local time). The church's own page gets its answer, When line, table, first question,
   title and description written again from the corrected list; other questions that quote a time that went are left out. Pages
   that list the church get moved times changed and times that went struck through. A page whose times are not the ones that
   were compared is left alone. Germany has its own file (kirchen-times.js). test/evetimes.test.mjs */
import { EVE_TIMES } from "./eve-times-data.js";
import { wrongTownPage, wrongTownGuide } from "./church-wrong-town.js";
const DIRS = /^\/(eglises-france|churches-uk|kyrkor-sverige|churches|churches-canada)\/([a-z0-9-]+)$/;
const PAGES = /^\/(eglises-france|messes-de-noel-france|churches-uk|christmas-eve-services-uk|kyrkor-sverige|gudstjanst-julafton-sverige|churches|churches-canada|christmas-eve-services|christmas-eve-services-canada)(-\d+)?(\/|$)/;
const list = (a, and) => (a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " " + and + " " + a[a.length - 1]);
const hm = (t) => [+t.slice(3, 5), t.slice(6, 8)];
export const TONGUE = {
  "eglises-france": {
    off: "+01:00", and: "et", f: (t) => { const [h, m] = hm(t); return h === 0 && m === "00" ? "minuit" : h + " h" + (m === "00" ? "" : " " + m); },
    day: (d) => (d === "24" ? "jeudi" : "vendredi") + " " + d + " décembre 2026", short: (d) => d + " décembre 2026", n: (n) => n + " célébration" + (n > 1 ? "s" : ""),
    when: (d, ts) => "le " + d + " à " + ts, tz: " (heure de Paris)", ans: (nm, n, w) => nm + " : " + n + ", " + w + ".", chk: "Horaires vérifiés le ", today: "24 décembre 2026", noun: /\b\d+ célébrations?\b/g,
    stand: "Vérifié le 24 décembre.", mv: (x, a, b) => x + " : à " + b + ", et non à " + a + ".", add: (l) => "Le calendrier indique aussi : " + l + ".", at: (x, t) => x + " à " + t,
    gone: (l, n) => (n > 1 ? "Les célébrations de " : "La célébration de ") + l + (n > 1 ? " ne figurent" : " ne figure") + " plus au calendrier. Renseignez-vous auprès de la paroisse avant de vous déplacer.", ask: "À confirmer auprès de la paroisse avant de vous déplacer", near: /^\s*À proximité/, cap: (w) => w + ". Horaires tirés de la page de l’église, heure de Paris."
  },
  "churches-uk": {
    off: "+00:00", and: "and", f: (t) => { const [h, m] = hm(t); return h === 0 && m === "00" ? "midnight" : ((h % 12) || 12) + (m === "00" ? "" : "." + m) + (h < 12 ? "am" : "pm"); },
    day: (d) => (d === "24" ? "Thursday" : "Friday") + " " + d + " December 2026", short: (d) => d + " December 2026", n: (n) => n + " service" + (n > 1 ? "s" : ""),
    when: (d, ts) => "on " + d + ", at " + ts, tz: " UK time (GMT)", ans: (nm, n, w) => nm + " holds " + n.replace(/ service/, " Christmas service") + " " + w + ".", chk: "Times checked on ", today: "24 December 2026", noun: /\b\d+ services?\b/g,
    stand: "Checked 24 December.", mv: (x, a, b) => x + " is at " + b + ", not " + a + ".", add: (l) => "The calendar also lists " + l + ".", at: (x, t) => x + " at " + t,
    gone: (l, n) => "The " + l + (n > 1 ? " services are" : " service is") + " no longer on the church's calendar page. Please check with the church before you travel.", ask: "Please check with the church before you travel", near: /^\s*Nearby/, cap: (w) => w + ". Times from the church's own page, in UK time (GMT)."
  },
  "kyrkor-sverige": {
    off: "+01:00", and: "och", f: (t) => { const [h, m] = hm(t); return h + "." + m; },
    day: (d) => (d === "24" ? "torsdag" : "fredag") + " " + d + " december 2026", short: (d) => d + " december 2026", n: (n) => n + (n > 1 ? " gudstjänster" : " gudstjänst"),
    when: (d, ts) => d + " kl. " + ts, tz: " (svensk tid)", ans: (nm, n, w) => nm + ": " + n + ", " + w + ".", chk: "Tiderna kontrollerade ", today: "24 december 2026", noun: /\b\d+ gudstjänst(?:er)?\b/g,
    stand: "Kontrollerat 24 december.", mv: (x, a, b) => x + " börjar kl. " + b + ", inte kl. " + a + ".", add: (l) => "I kalendern finns också " + l + ".", at: (x, t) => x + " kl. " + t,
    gone: (l, n) => (n > 1 ? "Tiderna " : "Tiden ") + l + " finns inte längre i kyrkans kalender. Fråga gärna församlingen innan du åker.", ask: "Fråga gärna församlingen innan du åker", near: /^\s*I närheten/, cap: (w) => w[0].toUpperCase() + w.slice(1) + ". Tider från kyrkans egen sida, svensk tid."
  }
};
// the United States and Canada: each page has its own zone and its own way to write a time, read off its table (tongueOf)
const AMERICA = (c) => ({
  off: "-05:00", and: "and", dots: c, f: (t) => { const [h, m] = hm(t); return ((h % 12) || 12) + (c && m === "00" ? "" : ":" + m) + (c ? (h < 12 ? " a.m." : " p.m.") : h < 12 ? " AM" : " PM"); },
  day: (d) => (d === "24" ? "Thursday" : "Friday") + ", December " + d + ", 2026", short: (d) => "December " + d, n: (n) => n + " service" + (n > 1 ? "s" : ""),
  when: (d, ts) => "on " + d + ", at " + ts, tz: "", ans: (nm, n, w) => nm + " holds " + n.replace(/^1 service/, "one service").replace(/ service/, " Christmas service") + " " + w + ".", chk: "Times checked on ", today: "December 24, 2026", noun: /\b\d+ services?\b/g,
  stand: "Checked December 24.", mv: (x, a, b) => x + " is at " + b + ", not " + a + ".", add: (l) => "The church also lists " + l + ".", at: (x, t) => x + " at " + t,
  gone: (l, n) => "The " + l + (n > 1 ? " services are" : " service is") + " no longer on the church's own page. Please check with the church before you go.", ask: "Please check with the church before you go", near: /^\s*Nearby/, cap: (w) => w[0].toUpperCase() + w.slice(1) + ". Times from the church's own page."
});
TONGUE.churches = AMERICA(false); TONGUE["churches-canada"] = AMERICA(true);
export function tongueOf(dir, table) {
  const L = TONGUE[dir]; if (!/^churches(-canada)?$/.test(dir)) return L;
  const m = /<time datetime="2026-12-2[45]T\d\d:\d\d:00([+-]\d\d:\d\d)">([^<]*)</.exec(table) || [], z = (/in (\w+ Time)\b/.exec(table) || [])[1];
  return { ...AMERICA(/[ap]\.m\./.test(m[2] || "")), off: m[1] || L.off, tz: z ? " " + z : "", cap: (w) => w[0].toUpperCase() + w.slice(1) + ". Times from the church's own page" + (z ? ", in " + z : "") + "." };
}
const TIME = /<time datetime="2026-12-(2[45]T\d\d:\d\d)[^"]*">([^<]*)<\/time>/g, esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const tag = (L, t) => `<time datetime="2026-12-${t}:00${L.off}">${L.f(t)}</time>`;
const when = (L, ts, f) => list([...new Set(ts.map((t) => t.slice(0, 2)))].map((d) => L.when(L.day(d), list(ts.filter((t) => t.startsWith(d)).map(f), L.and))), L.and);

export function noteOf(L, c, names) {
  const nm = (t) => names[t] || "", g = c.o || [];
  return Object.entries(c.m || {}).map(([a, b]) => L.mv(nm(a), L.f(a), L.f(b))).concat(c.a ? [L.add(list(c.a.map(([t, x]) => L.at(x, L.f(t)) + (t.startsWith("25") ? " (" + L.short("25") + ")" : "")), L.and))] : [], g.length ? [L.gone(list(g.map(L.f), L.and), g.length)] : []).join(" ");
}
const FIRSTLAST = /premi[eè]re|derni[eè]re|\bfirst\b|\blast\b|earliest|latest|första|sista|tidigaste|senaste/i;
const NOTE = (L, c, names) => `<p id="kt-note" style="margin:14px 0 0;padding:11px 14px;border-left:4px solid #f2c14e;background:#fff8e2;color:#2b2622;border-radius:0 12px 12px 0;font-size:16px;line-height:1.5"><b>${L.stand}</b> ${noteOf(L, c, names)}</p>`;
export function ownTimes(html, dir, c) {
  const i = html.indexOf('<div class="cev2'), tb = html.indexOf('<table class="times">', i), te = html.indexOf("</table>", tb), nr = html.indexOf('id="ch-near"', i);
  if (i < 0 || tb < 0 || te < 0 || html.includes('id="kt-note"')) return html;
  const L = tongueOf(dir, html.slice(tb, te));
  const cut = nr > 0 ? html.lastIndexOf("<section", nr) : html.indexOf("</section>", html.indexOf('id="ch-faq"', te)) + 10; if (cut < te) return html;
  const rows = [...html.slice(tb, te).matchAll(/<tr><th scope="row"><time datetime="2026-12-(2[45]T\d\d:\d\d)[^"]*">[\s\S]*?<\/th>(<td>([\s\S]*?)<\/td>[\s\S]*?)<\/tr>/g)].map((m) => ({ t: m[1], td: m[2], x: m[3].replace(/<[^>]+>/g, "").trim() }));
  const mv = c.m || {}, off = c.o || [], had = rows.map((r) => r.t), names = Object.fromEntries(rows.map((r) => [r.t, r.x]));
  if (!rows.length || !Object.keys(mv).concat(off).every((t) => had.includes(t)) || (c.a || []).some((a) => had.includes(a[0]))) return html;   // changed since: leave it
  const note = NOTE(L, c, names);
  const put = (b) => b.replace(/<p class="ans" id="ch-answer">[\s\S]*?<\/p>/, (m) => m + note);
  if (c.h) return html.slice(0, i) + put(html.slice(i, cut)).replace(/<p class="ok">[\s\S]*?<\/p>/, `<p>${L.ask}</p>`) + html.slice(cut);
  const now = rows.filter((r) => !off.includes(r.t)).map((r) => ({ ...r, t: mv[r.t] || r.t })).concat((c.a || []).map(([t, x]) => ({ t, td: `<td>${esc(x)}</td><td></td>` }))).sort((a, b) => (a.t < b.t ? -1 : 1));
  if (!now.length) return html;
  const ts = [...new Set(now.map((r) => r.t))], days = [...new Set(ts.map((t) => t.slice(0, 2)))], gone = Object.keys(mv).concat(off), T = (t) => tag(L, t), nm = esc(c.n), n = L.n(now.length);
  const old = (x) => [...x.matchAll(TIME)].some((m) => gone.includes(m[1]));
  let b = html.slice(i, cut).replace(/<p class="ans" id="ch-answer">[\s\S]*?<\/p>/, `<p class="ans" id="ch-answer">${L.ans(nm, n, when(L, ts, T) + L.tz)} ${L.chk}<time datetime="2026-12-24">${L.today}</time>.</p>`);
  const own = (x) => x.replace(/\b(?:1[5-9]|2\d)[\s\u00a0](?:novembre|November|november)[\s\u00a0]2026|\bNovember (?:1[5-9]|2\d), 2026/g, L.today).replace(/datetime="2026-11-\d\d"/g, 'datetime="2026-12-24"');
  b = own(put(b)).replace(/(<aside class="glance"[\s\S]*?<tbody>)([\s\S]*?)(<\/tbody>)/, (m, a, r, z) => a + (r.match(/<tr>[\s\S]*?<\/tr>/g) || []).map((x, k) => (k === 0 ? x.replace(/<td>[\s\S]*<\/td>/, `<td>${list(ts.map(T), L.and)}${days.length === 1 ? " · " + L.day(days[0]) : ""}</td>`) : old(x) ? "" : x)).join("") + z);
  b = b.replace(/<table class="times">[\s\S]*?<\/table>/, (m) => m.replace(/<caption>[\s\S]*?<\/caption>/, `<caption>${L.cap(list(days.map(L.day), L.and))}</caption>`).replace(/<tbody>[\s\S]*?<\/tbody>/, "<tbody>" + now.map((r) => `<tr><th scope="row">${T(r.t)}${days.length > 1 ? ` <span class="d">(${L.short(r.t.slice(0, 2))})</span>` : ""}</th>${r.td}</tr>`).join("") + "</tbody>"));
  let k = 0;
  b = b.replace(/(<div class="qa">)([\s\S]*?<\/div>)(\s*<\/div>\s*<\/section>)/, (m, a, q, z) => a + q.replace(/<div><h3>[\s\S]*?<\/h3><p>([\s\S]*?)<\/p><\/div>/g, (d, p) => (FIRSTLAST.test((d.match(/<h3>[^<]*/) || [""])[0]) ? "" : k++ === 0 ? d.replace(/<p>[\s\S]*<\/p>/, () => { const w = when(L, ts, T) + L.tz + "."; return "<p>" + w[0].toUpperCase() + w.slice(1) + "</p>"; }) : !L.near.test(p) && old(p) ? "" : d)) + z);
  const desc = esc(L.ans(c.n, n, when(L, ts, L.f) + L.tz) + " " + L.chk + L.today + ".");
  const head = html.slice(0, i).replace(/<title>[^<]*<\/title>|<meta\s+(?:name|property|itemprop)="(?:description|name|og:title|og:description|twitter:title|twitter:description)"[^>]*>/g, (m) => (/description"/.test(m) ? m.replace(/content="[^"]*"/, () => `content="${desc}"`) : m.replace(L.noun, n)));
  return ldTimes(head + b + html.slice(cut), dir, now.map((x) => x.t), { n, desc: L.ans(c.n, n, when(L, ts, L.f) + L.tz) + " " + L.chk + L.today + ".", first: when(L, ts, L.f) + L.tz + ".", gone }, c, L);
}
// structured data of the church's own page: moved, added and gone services, the page's name and description, the questions
function ldTimes(html, dir, all, w, c, L) {
  return html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (whole, j) => {
    if (!/"FAQPage"|"Event"/.test(j)) return whole;
    try {
      const d = JSON.parse(j), g = d["@graph"]; if (!Array.isArray(g)) return whole;
      const ev = g.find((x) => x["@type"] === "Event");
      const out = (c.a && ev ? c.a : []).map(([t, x], k) => { const e = { ...ev, "@id": String(ev["@id"]).replace(/#.*/, "") + "#event-add-" + (k + 1), name: x + ", " + c.n, startDate: "2026-12-" + t + ":00" + L.off, description: x + " · " + c.n }; delete e.endDate; return e; });
      d["@graph"] = g.filter((x) => !(x["@type"] === "Event" && (c.o || []).includes(String(x.startDate).slice(8, 16)))).concat(out);
      for (const x of d["@graph"]) {
        const t = x["@type"] === "Event" && (c.m || {})[String(x.startDate).slice(8, 16)];
        if (t && !String(x["@id"]).includes("#event-add-")) { x.startDate = "2026-12-" + t + ":00" + L.off; delete x.endDate; }
        if (x["@type"] === "WebPage") { x.dateModified = "2026-12-24"; if (x.name) x.name = x.name.replace(L.noun, w.n); if (x.description) x.description = w.desc; }
        if (x["@type"] === "FAQPage" && Array.isArray(x.mainEntity)) x.mainEntity = x.mainEntity.filter((q, k) => { const a = q.acceptedAnswer; if (!a) return true; if (!k) { a.text = w.first[0].toUpperCase() + w.first.slice(1); return true; } a.text = a.text.replace(/\b(?:1[5-9]|2\d)[\s\u00a0](?:novembre|November|november)[\s\u00a0]2026|\bNovember (?:1[5-9]|2\d), 2026/g, L.today); return !FIRSTLAST.test(q.name) && (L.near.test(a.text) || !w.gone.some((o) => a.text.replace(/\u00a0/g, " ").includes(L.f(o)))); });
      }
      return '<script type="application/ld+json">' + JSON.stringify(d).replace(/</g, "\\u003c") + "</script>";
    } catch (e) { return whole; }
  });
}
// the UK pages in the New York design (church-edge.js reads the corrected post, but not the note): the note under their answer
export function eveTimesNote(html, path) {
  const m = DIRS.exec(String(path || "").replace(/\/+$/, "")), c = m && Object.hasOwn(EVE_TIMES, m[1] + "/" + m[2]) ? EVE_TIMES[m[1] + "/" + m[2]] : null;
  if (!c || html.includes('id="kt-note"')) return html;
  return html.replace(/<p class="cp-answer">[\s\S]*?<\/p>/, (x) => x + NOTE(TONGUE[m[1]], c, c.s || {}));
}
// pages that list the church: the piece that links to it, and "Name at 5pm" in a sentence
export function listedTimes(html, path) {
  for (const key of new Set(html.match(/(?<=href="\/)(?:eglises-france|churches-uk|kyrkor-sverige|churches|churches-canada)\/[a-z0-9-]+(?=")/g) || [])) {
    const c = Object.hasOwn(EVE_TIMES, key) ? EVE_TIMES[key] : null; if (!c || c.h || !(c.m || c.o) || "/" + key === path) continue;
    const L = TONGUE[key.split("/")[0]], mv = c.m || {}, off = c.o || [], at = `href="/${key}"`;
    const fix = (x) => x.replace(TIME, (m, t) => (mv[t] ? tag(tongueOf(key.split("/")[0], m), mv[t]) : off.includes(t) ? `<s>${m}</s>` : m));
    html = html.replace(/<article class="c2-card"[\s\S]*?<\/article>|<tr>[\s\S]*?<\/tr>|<li>(?:(?!<li>)[\s\S])*?<\/li>|<a href="[^"]*"[^>]*>(?:(?!<\/a>)[\s\S])*<\/a>/g, (m) => (m.includes(at) && !m.includes("<s><time") ? fix(m) : m));
  }
  // the events of a list carry the church's page as their place
  html = html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (whole, j) => {
    if (!/"Event"/.test(j) || !/(?:eglises-france|churches-uk|kyrkor-sverige|churches|churches-canada)\/[a-z0-9-]+#church/.test(j)) return whole;
    try {
      const d = JSON.parse(j), g = d["@graph"]; if (!Array.isArray(g)) return whole; let n = 0;
      d["@graph"] = g.filter((e) => {
        if (e["@type"] !== "Event") return true;
        const k = (/\/((?:eglises-france|churches-uk|kyrkor-sverige|churches|churches-canada)\/[a-z0-9-]+)#church$/.exec(String((e.location || {})["@id"])) || [])[1], c = k && "/" + k !== path && Object.hasOwn(EVE_TIMES, k) ? EVE_TIMES[k] : null, t = String(e.startDate).slice(8, 16);
        if (!c || c.h) return true; if ((c.o || []).includes(t)) { n++; return false; }
        if ((c.m || {})[t]) { n++; e.startDate = "2026-12-" + c.m[t] + e.startDate.slice(16); delete e.endDate; } return true;
      });
      return n ? '<script type="application/ld+json">' + JSON.stringify(d).replace(/</g, "\\u003c") + "</script>" : whole;
    } catch (e) { return whole; }
  });
  return html;
}
// church pages outside British Columbia that called their time Pacific (the hour itself is right). Alberta stays on UTC-6 since 2026
const ZONED = { "Mountain Time": ["-06:00", "bowden-evangelical-missionary-fellowship-bowden|city-life-church-leduc|manor-gospel-church-kneehill-county|st-michael-anglican-church-canmore|st-pauls-presbyterian-church-banff|st-peters-evangelical-lutheran-church-of-saint-albert-st-albert"],
  "Central Time": ["-06:00", "st-philip-neri-parish-saskatoon-sk"],
  "Eastern Time": ["-05:00", "blessed-sacrament-church-kitchener|boston-baptist-church-waterford|emmanuel-baptist-church-of-windsor-oldcastle|parish-of-the-epiphany-gloucester|roseville-church-ayr|spring-garden-church-willowdale-toronto|st-andrews-kitchener|the-salvation-army-barrhaven-church-nepean|trinity-united-church-listowel|trinity-united-church-napanee|zion-presbyterian-church-knox-zion-presbyterian-churches-torrance"] };
const ZONE_OF = Object.fromEntries(Object.entries(ZONED).flatMap(([z, [off, l]]) => l.split("|").map((k) => ["/churches-canada/" + k + "-en", [z, off]])));
export const rightZone = (html, p) => (Object.hasOwn(ZONE_OF, p) ? html.replace(/Pacific Time/g, ZONE_OF[p][0]).replace(/(2026-12-2[3-7]T\d\d:\d\d(?::\d\d)?)-0[78]:00/g, "$1" + ZONE_OF[p][1]) : html);
export function eveTimes(html, path) {
  const p = String(path || "").replace(/\/+$/, ""); if (!PAGES.test(p)) return html;
  html = wrongTownGuide(rightZone(html, p), p); if (/^\/churches\//.test(p)) html = wrongTownPage(html, p.slice(10));
  const m = DIRS.exec(p), key = m && m[1] + "/" + m[2], out = listedTimes(html, p);
  return key && Object.hasOwn(EVE_TIMES, key) ? ownTimes(out, m[1], EVE_TIMES[key]) : out;
}
