import { TIMES_DE } from "./kirchen-times-de.js";
/* Dec 24 2026: Mecklenburg-Vorpommern church pages checked against the state church's calendar on the morning of Christmas Eve
   (kirche-mv.de, 708 services exported). 198 of the 219 pages that use it matched for Dec 24. These are the ones that did not.
     move  a service that starts at another time now: { "old": "new" }
     add   a service the page did not have
     hold  something on the page is no longer in the calendar: the page keeps its old check date and says to ask first
     off   a service the calendar says is cancelled: taken off the page (last: the last service that is left)
     note  a sentence under the answer, in German
   Applied to the church's own page (times, table, questions, structured data, count) and to every page that lists it
   (city guides, small towns, churches nearby: moved times only). test/kirchentimes.test.mjs */
const DAY = "2026-12-24", DIR = "/kirchen-in-deutschland/";
export const TIMES = {
  "dorfkirche-basse-luhburg-de": { name: "Dorfkirche Basse", move: { "14:00": "15:00" }, note: "Neue Uhrzeit: 15:00 Uhr, nicht 14:00 Uhr." },
  "kirche-dorf-mecklenburg-de": { name: "Kirche Dorf Mecklenburg", move: { "15:30": "15:00", "17:00": "16:30" }, note: "Beide Gottesdienste beginnen eine halbe Stunde früher als bisher hier angegeben: um 15:00 Uhr mit Krippenspiel und um 16:30 Uhr." },
  "st-johanniskirche-neubrandenburg-de": { name: "St. Johanniskirche", move: { "14:00": "14:30" }, add: [["21:30", "Christnacht"]], note: "Das Krippenspiel beginnt um 14:30 Uhr, nicht um 14:00 Uhr. Neu im Kalender ist die Christnacht um 21:30 Uhr." },
  "st-petri-kirche-wolgast-de": { name: "St. Petri Kirche Wolgast", move: { "23:00": "22:00" }, note: "Die Christmette mit Chor beginnt um 22:00 Uhr, nicht um 23:00 Uhr." },
  "st-marienkirche-stralsund-de": { name: "St. Marienkirche Stralsund", add: [["22:00", "Konzert: Musikalische Vesper zur Heiligen Nacht"]], note: "Neu im Kalender: um 22:00 Uhr ein Weihnachtskonzert an der historischen Stellwagen-Orgel." },
  "stadtkirche-laage-de": { name: "Stadtkirche Laage", add: [["15:30", "Gottesdienst mit Krippenspiel"]], note: "Neu im Kalender: um 15:30 Uhr ein Gottesdienst mit Krippenspiel." },
  "dom-schwerin-de": { name: "Dom Schwerin", note: "Die Christvesper um 16:00 Uhr ist in der Thomaskapelle des Doms, Zugang vom Kreuzgang." },
  "kirche-baumgarten-de": { name: "Kirche Baumgarten", hold: 1, note: "Der Gottesdienst um 18:30 Uhr steht nicht mehr im Kalender der Landeskirche. Sicher gelistet ist nur 17:00 Uhr, frag für später bitte vorher bei der Gemeinde nach." },
  "dorfkirche-pasenow-woldegk-de": { name: "Dorfkirche Pasenow", hold: 1, note: "Diese Andacht steht nicht mehr im Kalender der Landeskirche. Bitte frag vor der Fahrt bei der Gemeinde nach." },
  ...TIMES_DE
};
const tag = (t) => `<time datetime="${DAY}T${t}:00+01:00">${t} Uhr</time>`;
const say = (a, f, und = " und ") => a.length < 2 ? a.map(f).join("") : a.slice(0, -1).map(f).join(", ") + und + f(a[a.length - 1]);
const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const TAGGED = new RegExp(`<time datetime="${DAY}T(\\d\\d:\\d\\d):00\\+01:00">\\1 Uhr</time>`, "g");
const LIST = (one) => new RegExp(`${one}(?:(?:, | und )${one})*`, "g");
const T1 = `<time datetime="${DAY}T\\d\\d:\\d\\d:00\\+01:00">\\d\\d:\\d\\d Uhr</time>`, P1 = "(?<![\\d>])\\d\\d:\\d\\d Uhr(?!</time>)";
const moveIn = (h, mv) => h.replace(TAGGED, (a, t) => mv[t] ? tag(mv[t]) : a).replace(new RegExp(P1, "g"), (a) => mv[a.slice(0, 5)] ? mv[a.slice(0, 5)] + " Uhr" : a);

// a piece of the church's own page: times moved, full lists of the day's times rebuilt with the added ones, first service of the day
function own(h, c, before, after) {
  const mv = c.move || {}, full = (a) => before.length === a.length && before.every((t) => a.includes(t));
  const redo = (x, f) => { const a = (x.match(/\d\d:\d\d(?= Uhr)/g) || []); return full(a) ? say(after, f) : null; };
  let out = h.replace(LIST(T1), (x, i) => { const r = redo(x, tag); return r == null ? moveIn(x, mv) : / und <time/.test(h.slice(i + x.length, i + x.length + 10)) ? say(after, tag, ", ") : r; });
  // first and last service of the day, when an added or cancelled one changes them
  const A = c.add || [], z = after[after.length - 1], last = A.find((a) => a[0] === z) || c.last, put = (t, m) => m.includes("<time") ? tag(t) : t + " Uhr";
  if (A[0] && A[0][0] === after[0]) out = out.replace(/(Der früheste Gottesdienst: )[^:<"]*? um (?:<time[^>]*>)?\d\d:\d\d Uhr(?:<\/time>)?/g, (m, a) => a + A[0][1] + " um " + put(after[0], m));
  if (last) out = out.replace(/(Der späteste Gottesdienst: )[^:<"]*? um (?:<time[^>]*>)?\d\d:\d\d Uhr(?:<\/time>)?/g, (m, a) => a + last[1] + " um " + put(z, m))
    .replace(/(Der letzte Gottesdienst beginnt um )(?:<time[^>]*>)?\d\d:\d\d Uhr(?:<\/time>)? \([^()]*(?:\([^()]*\)[^()]*)*\)/g, (m, a) => a + put(z, m) + " (" + last[1] + ")");
  return out;
}
function plain(h, c, before, after) {
  const mv = c.move || {};
  return h.replace(LIST(P1), (x) => { const a = x.match(/\d\d:\d\d/g); return before.length === a.length && before.every((t) => a.includes(t)) ? say(after, (t) => t + " Uhr") : x.replace(/\d\d:\d\d/g, (t) => mv[t] || t); })
    .replace(/\d\d:\d\d(?= Uhr bis )/, (t) => (c.add && t === before[0] ? after[0] : t))
    .replace(/( Uhr bis )(\d\d:\d\d)(?= Uhr(?:, 24\. Dezember| \(Mittel))/, (m, a, t) => a + (t === before[before.length - 1] ? after[after.length - 1] : t));
}

export function ownPage(html, slug) {
  const c = TIMES[slug], i = html.indexOf('<div class="cev2'), n = html.indexOf('id="ch-near"', i), tb = html.indexOf('<table class="times">', i);
  if (i < 0 || tb < 0 || html.includes('id="kt-note"')) return html;
  const cut = n > 0 ? html.lastIndexOf("<section", n) : html.indexOf('<section class="blog-item-comments">', i), mv = c.move || {}, add = c.add || [], off = c.off || [];
  const table = html.slice(tb, html.indexOf("</table>", tb)), before = [...table.matchAll(TAGGED)].map((m) => m[1]);
  const after = before.filter((t) => !off.includes(t)).map((t) => mv[t] || t).concat(add.map((a) => a[0])).sort();
  if (!Object.keys(mv).concat(off).every((t) => before.includes(t)) || add.some((a) => before.includes(a[0]))) return html;   // the page has changed since: leave it alone
  let b = html.slice(i, cut).replace(/<section class="book"[\s\S]*$/, (x) => "\u0000" + x), rest = "";
  { const k = b.indexOf("\u0000"); if (k > -1) { rest = b.slice(k + 1); b = b.slice(0, k); } }
  // rows first, in time order
  b = b.replace(/(<table class="times">[\s\S]*?<tbody>)([\s\S]*?)(<\/tbody>)/, (m, a, rows, z) => {
    const day = /class="d"/.test(rows) ? ' <span class="d">(24. Dezember 2026)</span>' : "";
    const l = (rows.match(/<tr>[\s\S]*?<\/tr>/g) || []).filter((r) => !off.some((t) => r.includes(tag(t)))).map((r) => moveIn(r, mv)).concat(add.map(([t, nm]) => `<tr><th scope="row">${tag(t)}${day}</th><td>${nm}</td><td></td></tr>`));
    const key = (r) => (/datetime="([^"]+)"/.exec(r) || [])[1] || "";
    return a + "\u0001" + l.sort((x, y) => (key(x) < key(y) ? -1 : key(x) > key(y) ? 1 : 0)).join("") + "\u0001" + z;
  });
  b = b.split("\u0001").map((x, k) => k === 1 ? x : x.replace(/<p>In der Nähe:[\s\S]*?<\/p>|((?:(?!<p>In der Nähe:)[\s\S])+)/g, (m, q) => q ? own(q, c, before, after) : m)).join("");
  const grow = (s) => add.length + off.length ? s.replace(/\b(\d{1,2}) Gottesdienst(e?)\b/g, (m, q) => +q + add.length - off.length + " Gottesdienste").replace("gibt es 1 ", "gibt es ") : s;
  const fresh = (s) => c.hold ? s : s.replace(/19\. November 2026/g, "24. Dezember 2026").replace(/datetime="2026-11-19"/g, 'datetime="2026-12-24"');
  if (c.hold) b = b.replace(/<p class="ok">[\s\S]*?<\/p>/, "<p>Bitte vor der Fahrt bei der Gemeinde nachfragen</p>");
  b = fresh(grow(b)).replace(/(<p class="ans" id="ch-answer">[\s\S]*?<\/p>)/, (m) => m + `<p id="kt-note" style="margin:14px 0 0;padding:11px 14px;border-left:4px solid #f2c14e;background:#fff8e2;border-radius:0 12px 12px 0;font-size:16px;line-height:1.5"><b>Stand 24. Dezember:</b> ${c.note}</p>`);
  const ld = (s) => s.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (all, j) => {
    if (!j.includes(slug)) return all;
    try {
      const d = JSON.parse(j), g = d["@graph"]; if (!Array.isArray(g)) return all;
      const ev = g.filter((x) => x["@type"] === "Event");
      if (off.length) d["@graph"] = g.filter((e) => !(e["@type"] === "Event" && off.some((t) => String(e.startDate).startsWith(DAY + "T" + t))));
      for (const e of ev) { const t = String(e.startDate).slice(11, 16); if (String(e.startDate).startsWith(DAY) && mv[t]) { e.startDate = e.startDate.replace("T" + t, "T" + mv[t]); delete e.endDate; } }
      if (ev[0]) add.forEach(([t, nm], k) => { const e = Object.assign({}, ev[0], { "@id": String(ev[0]["@id"]).replace(/#.*/, "") + "#event-add-" + (k + 1), name: nm + ", " + c.name, startDate: DAY + "T" + t + ":00+01:00", description: nm + " · " + c.name }); delete e.endDate; g.splice(g.indexOf(ev[ev.length - 1]) + 1, 0, e); });
      for (const x of g) {
        if (x["@type"] === "WebPage") { if (!c.hold) x.dateModified = DAY; for (const k of ["name", "description"]) if (x[k]) x[k] = fresh(grow(plain(x[k], c, before, after))); }
        if (x["@type"] === "FAQPage") for (const q of x.mainEntity || []) { const a = q.acceptedAnswer; if (a && !/^In der Nähe/.test(a.text)) a.text = fresh(grow(plain(own(a.text, Object.assign({}, c, { move: {} }), [], after), c, before, after))); }
      }
      return '<script type="application/ld+json">' + JSON.stringify(d).replace(/</g, "\\u003c") + "</script>";
    } catch (e) { return all; }
  });
  const head = html.slice(0, i).replace(/<title>[^<]*<\/title>|<meta\s+(?:name|property)="(?:description|og:title|og:description|twitter:title|twitter:description)"[^>]*>/g, (m) => fresh(grow(plain(m, c, before, after))));
  return head + b + rest + ld(html.slice(cut));
}

// "Google" and "Apple oder Outlook" buttons carry the time in UTC (an hour behind)
const two = (n) => String(n).padStart(2, "0"), mins = (t) => +t.slice(0, 2) * 60 + +t.slice(-2);
const calIn = (h, mv) => h.replace(/20261224T(\d{4})00Z([^Z]{1,60}?)20261224T(\d{4})00Z/g, (m, a, sep, b) => {
  const old = mins(a) + 60, to = mv[two(Math.floor(old / 60)) + ":" + two(old % 60)]; if (!to) return m;
  const f = (x) => { const n = mins(x) + mins(to) - old; return "20261224T" + two(Math.floor(n / 60)) + two(n % 60) + "00Z"; };
  return f(a) + sep + f(b);
});

// other pages: only the pieces that link to the church, and its structured events
export function listed(html, path) {
  const linked = new Set(html.match(/(?<=href="\/kirchen-in-deutschland\/)[a-z0-9-]+(?=")/g) || []);
  for (const slug of linked) {
    const c = Object.hasOwn(TIMES, slug) ? TIMES[slug] : null, at = `href="${DIR}${slug}"`; if (!c || !c.move) continue;
    html = html.replace(/<article class="c2-card"[\s\S]*?<\/article>|<tr>[\s\S]*?<\/tr>|<li>(?:(?!<li>)[\s\S])*?<\/li>|<a href="[^"]*"[^>]*>(?:(?!<\/a>)[\s\S])*<\/a>/g, (m) => m.includes(at) ? calIn(moveIn(m, c.move), c.move) : m);
    // "Kirche Dorf Mecklenburg um 15:30 Uhr und 17:00 Uhr" in an answer
    html = html.replace(new RegExp(reEsc(c.name) + ` um (?:${T1}|\\d\\d:\\d\\d Uhr)(?:(?:, | und )(?:${T1}|\\d\\d:\\d\\d Uhr)(?!\\w))*`, "g"), (m) => moveIn(m, c.move));
    html = html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (all, j) => {
      if (!/"Event"/.test(j) || !j.includes(c.name)) return all;
      try {
        const d = JSON.parse(j); let n = 0;
        for (const e of d["@graph"] || []) { const t = String(e.startDate).slice(11, 16); if (e["@type"] === "Event" && String(e.name).endsWith(c.name) && String(e.startDate).startsWith(DAY) && c.move[t]) { e.startDate = e.startDate.replace("T" + t, "T" + c.move[t]); delete e.endDate; n++; } }
        return n ? '<script type="application/ld+json">' + JSON.stringify(d).replace(/</g, "\\u003c") + "</script>" : all;
      } catch (e) { return all; }
    });
  }
  return html;
}
export function kirchenTimes(html, path) {
  const p = String(path || "").replace(/\/+$/, ""), slug = p.startsWith(DIR) ? p.slice(DIR.length) : "";
  const h = listed(html, p);
  return Object.hasOwn(TIMES, slug) ? ownPage(h, slug) : h;
}
