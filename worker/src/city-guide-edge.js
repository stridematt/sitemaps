// City guide pages kept in step with the database (Dec 4 2026). /christmas-eve-services/<city> is a hand-built Squarespace
// page: a highlights list, a full table, map pins and JSON-LD. For a city that opts in (ce_profiles "city:<id>" has
// "guide_sync": true) this layer makes the DB the truth for every church that has a row in ce_churches:
//   - a church that is not live, or has no verified Dec 24 service, is dropped from the list, table, map and JSON-LD;
//   - a time the page shows that the DB does not have is dropped, and a verified DB time the page lacks is added;
//   - the counts in the copy are recounted from the table.
// Churches that are not in ce_churches are left exactly as they are. Any surprise returns the page unchanged.
import { fm, esc } from "./church-page.js";
import { EVE, tzOffsetMinutes } from "./church-edge.js";

const SEASON = 2026;
const hhmm = (t) => { t = String(t || "").trim(); if (/^noon$/i.test(t)) return "12:00"; if (/^midnight$/i.test(t)) return "00:00"; const m = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(t); if (!m) return null; let h = +m[1] % 12; if (/pm/i.test(m[3])) h += 12; return String(h).padStart(2, "0") + ":" + m[2]; };
const bucket = (t) => (t < "17:00" && t >= "06:00" ? "g2" : t >= "22:00" || t < "06:00" ? "g4" : "g3");
const offStr = (m) => { const s = m < 0 ? "-" : "+", a = Math.abs(m); return s + String(Math.floor(a / 60)).padStart(2, "0") + ":" + String(a % 60).padStart(2, "0"); };

export function syncGuideHtml(html, city, churches, services, tz) {
  const elig = new Map();
  for (const s of services) { const c = churches.find((x) => x.church_id === s.church_id); if (c && c.status === "live" && c.page_path) { if (!elig.has(c.page_path)) elig.set(c.page_path, { c, svc: [] }); elig.get(c.page_path).svc.push(s); } }
  const known = new Map(churches.filter((c) => c.page_path).map((c) => [c.page_path, c]));
  const gone = [...known.keys()].filter((p) => !elig.has(p));
  const want = new Set(); for (const [p, e] of elig) for (const s of e.svc) want.add(p + "|" + s.start_time);
  const hrefPath = (frag) => { const m = /href="(\/churches\/[a-z0-9-]+)"/.exec(frag); return m ? m[1] : null; };
  const off = tzOffsetMinutes(tz || "America/New_York", EVE);
  let out = html;
  // the table: keep rows the DB agrees with (or churches it does not know), add the missing ones in time order
  const tb = /(<details class="c2q-all"[\s\S]*?<tbody>)([\s\S]*?)(<\/tbody>)/.exec(out);
  if (!tb) return null;
  const rows = tb[2].match(/<tr>[\s\S]*?<\/tr>/g) || [];
  const have = new Set(), kept = [];
  for (const r of rows) {
    const p = hrefPath(r), t = (/datetime="[^T"]+T(\d\d:\d\d)/.exec(r) || [])[1];
    if (p && known.has(p) && !want.has(p + "|" + t)) continue;
    if (p && t) have.add(p + "|" + t);
    kept.push({ t, h: r });
  }
  for (const [p, e] of elig) for (const s of e.svc) {
    if (have.has(p + "|" + s.start_time)) continue;
    const note = [s.family ? "family service" : "", s.venue_note || ""].filter(Boolean).join("; ");
    kept.push({ t: s.start_time, h: '<tr><td class="tm"><time datetime="' + EVE + "T" + s.start_time + ":00" + offStr(off) + '">' + fm(s.start_time) + '</time></td><th scope="row"><a href="' + p + '">' + esc(e.c.name) + "</a></th><td>" + esc(s.title || "Christmas Eve service") + "</td><td>" + esc(city.name) + '</td><td class="n">' + esc(note) + "</td></tr>", add: true });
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
      const p = hrefPath(li), t = hhmm((/<b>([^<]*)<\/b>/.exec(li) || [])[1]);
      if (p && known.has(p) && !want.has(p + "|" + t)) return "";
      if (p && t) seen.add(p + "|" + t);
      return li;
    });
    for (const [p, e] of elig) for (const s of e.svc) {
      if (seen.has(p + "|" + s.start_time)) continue;
      const li = "<li><b>" + fm(s.start_time) + '</b><span><a href="' + p + '">' + esc(e.c.name) + '</a> <span class="c2q-note">' + esc(s.title || "") + "</span></span></li>";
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
      const nm = ((/<h3[^>]*>([\s\S]*?)<\/h3>/.exec(card) || [])[1] || "").replace(/<[^>]*>/g, "").trim();
      const hit = [...elig.values()].find((e) => e.c.name === nm);
      if (!hit || !/data-f="[^"]*dir/.test(card)) return card;
      const c = hit.c, id = (/ id="(c\d+)"/.exec(card) || [])[1] || "", fam = hit.svc.some((x) => x.family);
      const host = String(c.website || "").replace(/^https?:\/\/(www\.)?/, "").replace(/\/.*$/, "");
      const addr = [c.street, c.locality, [c.region, c.postal_code].filter(Boolean).join(" ")].filter(Boolean).join(", ");
      const ts2 = hit.svc.map((x) => x.start_time).sort().map(fm).join(" · ");
      return '<article class="c2-card" id="' + id + '" data-f="' + (fam ? "family " : "") + 'times" aria-labelledby="' + id + 'h"><div class="c2q-c1"><h3 id="' + id + 'h"><a href="' + c.page_path + '">' + esc(c.name) + "</a></h3><p class=\"c2q-meta\">" + esc(addr) + '</p><p class="c2q-st ok">✓ 2026 times confirmed' + (host ? " · " + esc(host) : "") + '</p></div><div class="c2q-c2"><p class="c2q-tm">' + ts2 + '</p><div class="c2q-acts"><a class="c2-btn go" href="' + c.page_path + '">Full details<span class="c2-sr"> ' + esc(c.name) + "</span></a></div></div></article>";
    }
    if (!known.has(p)) return card;
    if (!elig.has(p)) return "";
    const ts = elig.get(p).svc.map((x) => x.start_time).sort().map(fm).join(" · ");
    return card.replace(/(<p class="c2q-tm">)[^<]*(<\/p>)/, (m, x, y) => x + ts + y);
  });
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
    const unknownOk = cardsNow.filter((c) => /class="c2q-st ok"/.test(c) && !known.has(hrefPath(c) || "")).length;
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
  // map pins and JSON-LD for churches that are no longer listed
  const goneNames = gone.map((p) => known.get(p).name);
  out = out.replace(/(<script type="application\/json" id="c2-map-data">)([\s\S]*?)(<\/script>)/, (m, a, j, c) => { try { const arr = JSON.parse(j).filter((x) => !goneNames.includes(x.n)); return a + JSON.stringify(arr) + c; } catch (e) { return m; } });
  // only the entries for churches that are no longer listed are removed (a list, a church or one of its Events); a container such as the ItemList or the @graph is never dropped for holding one
  const isGone = (x) => !!x && typeof x === "object" && !Array.isArray(x) && (
    gone.some((p) => [x.url, x["@id"], x.item && x.item.url, x.item && x.item["@id"]].some((u) => typeof u === "string" && (u.endsWith(p) || u.includes(p + "#") || u.includes(p + '"')))) ||
    (typeof x.name === "string" && goneNames.includes(x.name) && /Church|Cathedral|Chapel|PlaceOfWorship|Place$|Organization/.test(String(x["@type"] || ""))) ||
    (x.item && typeof x.item === "object" && typeof x.item.name === "string" && goneNames.includes(x.item.name)) ||
    (x["@type"] === "Event" && x.location && !Array.isArray(x.location) && goneNames.includes(x.location.name)));
  const prune = (v) => Array.isArray(v) ? v.filter((x) => !isGone(x)).map(prune) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, prune(x)])) : v;
  // every church card on the page is a church in the structured list too (the page says "N churches listed", so the list holds N)
  const cardChurches = [...out.matchAll(/<article class="c2-card"[^>]*>[\s\S]*?<h3[^>]*>([\s\S]*?)<\/h3>/g)].map((m) => {
    const name = m[1].replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&#0?39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();
    const href = (/href="(\/churches\/[a-z0-9-]+)"/.exec(m[1]) || [])[1];
    return { name, href };
  }).filter((x) => x.name);
  const addMissing = (g) => {
    const lists = [];
    const walk = (v) => { if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v === "object") { if (v["@type"] === "ItemList" && Array.isArray(v.itemListElement) && v.itemListElement.some((e) => e && e.item && /Church|Cathedral|Chapel|PlaceOfWorship/.test(String(e.item["@type"] || "")))) lists.push(v); Object.values(v).forEach(walk); } };
    walk(g);
    for (const l of lists) {
      const have = new Set(l.itemListElement.map((e) => e && e.item && e.item.name));
      for (const c of cardChurches) {
        if (have.has(c.name)) continue;
        const item = { "@type": "Church", name: c.name }; if (c.href) item.url = "https://www.rallytakesthetrain.com" + c.href;
        l.itemListElement.push({ "@type": "ListItem", position: l.itemListElement.length + 1, item });
        have.add(c.name);
      }
      l.itemListElement.forEach((e, i) => { if (e && typeof e === "object") e.position = i + 1; });
      if ("numberOfItems" in l) l.numberOfItems = l.itemListElement.length;
    }
    return g;
  };
  out = out.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (m, a, j, c) => { try { return a + JSON.stringify(addMissing(prune(JSON.parse(j)))).replace(/</g, "\\u003c") + c; } catch (e) { return m; } });
  return { html: out, rows: N, was: oldN ? +oldN : null, dropped: gone, added: kept.filter((k) => k.add).length };
}

export async function cityGuideLayer(html, du, env) {
  const path = du.pathname.replace(/\/+$/, "");
  if (!/^\/christmas-eve-services\/[a-z0-9-]+$/.test(path) || !env || !env.EVENTS_DB) return { html, how: "skip" };
  try {
    const db = env.EVENTS_DB;
    const city = await db.prepare("SELECT * FROM ce_cities WHERE guide_path = ?1").bind(path).first();
    if (!city) return { html, how: "skip" };
    const [pr, cr, sr] = await db.batch([
      db.prepare("SELECT json FROM ce_profiles WHERE profile_id = ?1").bind("city:" + city.city_id),
      db.prepare("SELECT church_id, name, page_path, status, street, locality, region, postal_code, website FROM ce_churches WHERE city_id = ?1").bind(city.city_id),
      db.prepare("SELECT church_id, start_time, title, family, venue_note, verified_on FROM ce_services WHERE season = ?2 AND service_date = ?3 AND status = 'live' AND verified = 1 AND start_time IS NOT NULL AND church_id IN (SELECT church_id FROM ce_churches WHERE city_id = ?1)").bind(city.city_id, SEASON, EVE),
    ]);
    let prof = {}; try { prof = JSON.parse((pr.results[0] || {}).json || "{}"); } catch (e) { }
    if (!prof.guide_sync) return { html, how: "skip" };
    const r = syncGuideHtml(html, city, cr.results || [], sr.results || [], city.tz);
    if (!r) return { html, how: "skip" };
    return { html: r.html, how: "sync:" + r.was + ">" + r.rows + " -" + r.dropped.length + " +" + r.added };
  } catch (e) { console.log("city guide", e && e.message); return { html, how: "error" }; }
}
