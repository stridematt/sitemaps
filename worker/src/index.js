var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { runScheduler, schedulerStatus, STATUS_PATH } from "./scheduler.js";
import { frMdJs, frRail, frWkJs, swapAll } from "./fr-client.js";
import { deMdJs, deRail, deWkJs } from "./de-client.js";
import { nlMdJs, nlRail, nlWkJs } from "./nl-client.js";
import { itMdJs, itRail, itWkJs } from "./it-client.js";

// src/heal.js
var num = /* @__PURE__ */ __name((n) => Number(n).toLocaleString("en-US"), "num");
var plural = /* @__PURE__ */ __name((n, one, many) => `${num(n)} ${n === 1 ? one : many}`, "plural");
var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
function dateLabel(iso, short) {
  const [y, m, d] = iso.split("-").map(Number);
  return short ? `${MONTHS[m - 1].slice(0, 3)} ${d}` : `${MONTHS[m - 1]} ${d}, ${y}`;
}
__name(dateLabel, "dateLabel");
function refToday(now = Date.now()) {
  return new Date(now - 12 * 3600 * 1e3).toISOString().slice(0, 10);
}
__name(refToday, "refToday");
var esc = /* @__PURE__ */ __name((s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"), "esc");
var LANG_PREFIX = [
  ["navidad-con-ninos-", "es"],
  ["natal-com-criancas-", "pt"],
  ["noel-avec-les-enfants-", "fr"],
  ["activites-de-noel-pour-enfants-", "fr"],
  ["weihnachten-mit-kindern-", "de"],
  ["natale-con-i-bambini-", "it"],
  ["kerst-met-kinderen-", "nl"],
  ["kodomo-christmas-", "ja"]
];
var pageRef = /* @__PURE__ */ __name((p) => {
  const s = String(p).replace(/^\/christmas-events\//, "");
  return `${(LANG_PREFIX.find(([pre]) => s.startsWith(pre)) || [0, "en"])[1]}:${s}`;
}, "pageRef");
var escText = /* @__PURE__ */ __name((s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), "escText");
var escAttr = /* @__PURE__ */ __name((s) => escText(s).replace(/"/g, "&quot;"), "escAttr");
var GROUP = {};
for (const n of ["Argentina", "Bolivia", "Brazil", "Chile", "Colombia", "Ecuador", "Paraguay", "Peru", "Uruguay", "Venezuela", "Mexico", "Canada", "United States", "Dominican Republic", "Puerto Rico", "Cuba", "Jamaica", "Trinidad and Tobago"]) GROUP[n] = "The Americas";
for (const n of ["Belize", "Costa Rica", "El Salvador", "Guatemala", "Honduras", "Nicaragua", "Panama"]) GROUP[n] = "Central America";
for (const n of ["South Africa", "Kenya", "Nigeria", "Ghana", "Egypt", "Morocco", "Ethiopia", "Madagascar", "Tanzania", "Uganda", "Israel", "Lebanon", "Jordan", "United Arab Emirates", "Qatar", "Saudi Arabia", "Bahrain", "Kuwait", "Oman"]) GROUP[n] = "Africa and the Middle East";
for (const n of ["Australia", "New Zealand", "Japan", "South Korea", "Philippines", "Singapore", "Hong Kong", "India", "Indonesia", "Malaysia", "Thailand", "Vietnam", "Taiwan", "China", "Fiji"]) GROUP[n] = "Asia and the Pacific";
for (const n of ["Albania", "Andorra", "Austria", "Belgium", "Bosnia and Herzegovina", "Bulgaria", "Croatia", "Cyprus", "Czech Republic", "Denmark", "Estonia", "Finland", "France", "Germany", "Greece", "Hungary", "Iceland", "Ireland", "Italy", "Latvia", "Liechtenstein", "Lithuania", "Luxembourg", "Malta", "Monaco", "Montenegro", "Netherlands", "North Macedonia", "Norway", "Poland", "Portugal", "Romania", "Serbia", "Slovakia", "Slovenia", "Spain", "Sweden", "Switzerland", "Ukraine", "United Kingdom"]) GROUP[n] = "Europe";
for (const n of ["The Bahamas", "Bahamas", "Barbados", "Bermuda", "Cayman Islands", "Guyana", "Grenada", "Saint Lucia", "Saint Kitts and Nevis", "Saint Vincent and the Grenadines", "Antigua and Barbuda", "Turks and Caicos Islands", "US Virgin Islands", "British Virgin Islands", "Republica Dominicana", "Haiti", "Suriname", "Dominica", "Aruba", "Curacao", "Anguilla", "Montserrat", "Sint Maarten", "Greenland"]) GROUP[n] = "The Americas";
for (const n of ["The Gambia", "Gambia", "Sierra Leone", "Liberia", "Mauritius", "Rwanda", "Zambia", "Zimbabwe", "Namibia", "Botswana", "Malawi", "Senegal", "Cameroon", "Angola", "Mozambique", "Seychelles", "Cape Verde", "Equatorial Guinea", "Tunisia", "Algeria", "Ivory Coast", "Lesotho", "Eswatini", "South Sudan", "Turkey", "Palestine", "Iraq", "Syria"]) GROUP[n] = "Africa and the Middle East";
for (const n of ["Cambodia", "Bangladesh", "Sri Lanka", "Pakistan", "Guam", "Vanuatu", "Samoa", "Tonga", "Papua New Guinea", "Solomon Islands", "Nepal", "Mongolia", "Laos", "Myanmar", "Brunei", "Macau", "Kazakhstan", "Uzbekistan", "Kyrgyzstan", "Northern Mariana Islands", "New Caledonia", "French Polynesia"]) GROUP[n] = "Asia and the Pacific";
for (const n of ["Gibraltar", "Guernsey", "Jersey", "Isle of Man", "Czechia", "Armenia", "Georgia", "Moldova", "Belarus", "San Marino", "Faroe Islands", "Kosovo", "Russia"]) GROUP[n] = "Europe";
var US_CODES = new Set("AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY".split(" "));
function healHub(html, live, opts = {}) {
  if (!live || !live.total || !html.includes('id="xn-data"')) return null;
  const T = live.total;
  const day = opts.day || live.today; const CW = T.cities_with_events || T.cities, TC = Object.values(live.countries || {}).filter((g) => g.events > 0).length || T.countries; /* event totals are stated with the cities and countries that have events; T.cities and T.countries stay for coverage */
  let out = html;
  const rep = /* @__PURE__ */ __name((re, fn) => {
    out = out.replace(re, fn);
  }, "rep");
  const rounded = `${num(Math.floor(T.events / 1e3) * 1e3)}+`;
  const dataRe = /(<script type="application\/json" id="xn-data">)([\s\S]*?)(<\/script>)/;
  const m = out.match(dataRe);
  let mapped = 0;
  let onMap = 0;
  if (m) {
    let D;
    try {
      D = JSON.parse(m[2]);
    } catch (e) {
      D = null;
    }
    if (D && Array.isArray(D.c) && Array.isArray(D.p)) {
      const byPath = /* @__PURE__ */ new Map();
      for (const [p, c] of Object.entries(live.cities || {})) {
        byPath.set(p, c);
        for (const a of c[6] || []) byPath.set(a, c);
      }
      for (const a of D.p) {
        const slugs = String(a[6] || "").split(",").map((x) => x.slice(x.indexOf(":") + 1));
        const c = slugs.map((s) => byPath.get("/christmas-events/" + s)).find(Boolean);
        if (c) {
          a[5] = c[0];
          mapped++;
        }
        if (a[7] != null) onMap++;
      }
      for (const c of D.c) {
        const g = (live.countries || {})[c[1]];
        if (!g) continue;
        c[5] = g.cities;
        c[6] = g.cities_with_events;
        c[7] = g.events;
      }
      const cIdx = new Map(D.c.map((c, i) => [c[1], i]));
      for (const [name, g] of Object.entries(live.countries || {})) {
        if (cIdx.has(name) || !g.guide || !/^[A-Z]{2}$/.test(g.cc || "")) continue;
        D.c.push([g.cc, name, "", "", pageRef(g.guide), g.cities, g.cities_with_events, g.events]);
        cIdx.set(name, D.c.length - 1);
      }
      const known = /* @__PURE__ */ new Set();
      for (const a of D.p) for (const x of String(a[6] || "").split(",")) known.add("/christmas-events/" + x.slice(x.indexOf(":") + 1));
      for (const [p, c] of Object.entries(live.cities || {})) {
        if (c[3] === "Canada" || !cIdx.has(c[3])) continue;
        if (known.has(p) || (c[6] || []).some((q) => known.has(q))) continue;
        let st = "";
        if (c[3] === "United States") {
          const code = (p.match(/-([a-z]{2})$/) || [])[1];
          if (!code || !US_CODES.has(code.toUpperCase())) continue;
          st = code.toUpperCase();
        }
        D.p.push([c[2], "", "", cIdx.get(c[3]), st, c[0], [p].concat(c[6] || []).map(pageRef).join(","), typeof c[7] === "number" ? c[7] : null, typeof c[8] === "number" ? c[8] : null, 0]);
      }
      for (const cc of Object.keys(D.r || {})) {
        for (const r of D.r[cc][1] || []) {
          const g = (live.regions || {})[`${cc}-${r[0]}`];
          if (!g) continue;
          r[3] = g.events;
          r[4] = g.cities;
        }
      }
      const json = JSON.stringify(D).replace(/</g, "\\u003c");
      out = out.replace(dataRe, (_, a, __, b) => a + json + b);
    }
  }
  if (!mapped) return null;
  out = out.replace(
    "cities: a[5], live: a[6], regs: [], list: []}",
    "cities: a[5], live: a[6], events: a[7] || 0, regs: [], list: []}"
  );
  out = out.replace(
    "sub || (x.t === 'r' && q ? x.c.name : ''), plural(n, 'city', 'cities'), 'xn-cta--place');",
    "sub || (x.t === 'r' && q ? x.c.name : ''), (x.events > 0 ? plural(x.events, 'event', 'events') : plural(n, 'city', 'cities')), 'xn-cta--place');"
  );
  const cc2name = {};
  if (m) {
    try {
      for (const c of JSON.parse(m[2]).c) cc2name[c[0]] = c[1];
    } catch (e) {
    }
  }
  rep(
    /(<a class="xn-row" href="[^"]*" data-xn-cc="([A-Z]{2})"[^>]*>[\s\S]*?<span class="rtt-sr">, )([\d,]+ cit(?:y|ies))(<\/span><\/a><\/span><span class="xn-cta xn-cta--place" aria-hidden="true">)([\d,]+ cit(?:y|ies))/g,
    (all, a, cc, _s, b) => {
      const g = (live.countries || {})[cc2name[cc]];
      if (!g) return all;
      const cities = plural(g.cities, "city", "cities");
      if (!(g.events > 0)) return `${a}${cities}${b}${cities}`;
      const label = plural(g.events, "event", "events");
      return `${a}${label} in ${cities}${b}${label}`;
    }
  );
  // City-state rows (Singapore, Hong Kong...) say only "N events", and some rows were written as "N events in N cities": keep them on the same count.
  rep(
    /(<a class="xn-row" href="[^"]*" data-xn-cc="([A-Z]{2})"[^>]*>(?:(?!<\/a>)[\s\S])*?<span class="rtt-sr">, )([\d,]+ events?)((?: in [\d,]+ cit(?:y|ies))?<\/span><\/a><\/span><span class="xn-cta xn-cta--place" aria-hidden="true">)([\d,]+ events?)/g,
    (all, a, cc, _s, b) => {
      const g = (live.countries || {})[cc2name[cc]];
      if (!g || !(g.events > 0)) return all;
      const label = plural(g.events, "event", "events");
      return `${a}${label}${b}${label}`;
    }
  );
  rep(/(<summary>Christmas events for kids in (?:the )?([^<]+)<span>)([\d,]+ events?)(<\/span><\/summary>)/g, (all, a, name, _c, b) => {
    const g = (live.countries || {})[name];
    return g && g.events > 0 ? a + plural(g.events, "event", "events") + b : all;
  });
  rep(/(<a class="xn-row" href="[^"]*" data-xn-cc="([A-Z]{2})"[^>]*>(?:(?!<\/a>)[\s\S])*?<span class="rtt-sr">, [\d,]+ events? in )[\d,]+ cit(?:y|ies)/g, (all, a, cc) => { const g = (live.countries || {})[cc2name[cc]]; return g && g.cities_with_events > 0 ? a + plural(g.cities_with_events, "city", "cities") : all; }); const svg = (out.match(/<span class="xn-cta xn-cta--place" aria-hidden="true">[^<]*(<svg class="xn-cta__ic"[\s\S]*?<\/svg>)/) || [])[1] || "";
  const listed = new Set([...out.matchAll(/<a class="xn-row" href="[^"]*" data-xn-cc="[A-Z]{2}"[^>]*><span class="xn-row__n">([^<]+?)\s*(?:<|<\/span>)/g)].map((x) => x[1].trim()));
  const extra = {};
  for (const [name, g] of Object.entries(live.countries || {})) {
    if (listed.has(name) || !g.guide || !GROUP[name] || !/^[A-Z]{2}$/.test(g.cc || "")) continue;
    const cities = plural(g.cities, "city", "cities");
    const label = g.events > 0 ? plural(g.events, "event", "events") : cities;
    const sr = g.events > 0 ? `${label} in ${plural(g.cities_with_events || g.cities, "city", "cities")}` : cities;
    (extra[GROUP[name]] = extra[GROUP[name]] || []).push([
      name,
      `<li class="xn-item xn-item--place"><span class="xn-row__t"><a class="xn-row" href="${escAttr(g.guide)}" data-xn-cc="${g.cc}"><span class="xn-row__n">${escText(name)}</span><span class="rtt-sr">, ${sr}</span></a></span><span class="xn-cta xn-cta--place" aria-hidden="true">${label}${svg}</span></li>`
    ]);
  }
  rep(/(<h3 class="xn-grp">)([^<]+?)(\s*<span class="xn-grp__n">\()\d+( countr(?:y|ies)\)<\/span><\/h3><ul class="xn-list" role="list">)([\s\S]*?)(<\/ul>)/g, (all, a, grp, b, c, body, d) => {
    let rows = [...body.matchAll(/<li class="xn-item xn-item--place">[\s\S]*?<\/li>(?=<li class="xn-item|$)/g)].map((x) => x[0]);
    if (!rows.length) return all;
    const name = /* @__PURE__ */ __name((r) => ((r.match(/<span class="xn-row__n">([^<]+)/) || [])[1] || "").trim(), "name");
    const add = extra[grp.trim()] || [];
    if (add.length) rows = rows.concat(add.map((x) => x[1])).sort((x, y) => name(x).localeCompare(name(y)));
    const n = rows.length;
    return `${a}${grp}${b}${n}${c.replace(/countr(?:y|ies)/, n === 1 ? "country" : "countries")}${rows.join("")}${d}`;
  });
  rep(/setHead\('Christmas around the world', [^;]*?\);/, () => `setHead('Christmas around the world', ${JSON.stringify(`${num(T.events)} Christmas events in ${num(CW)} cities across ${TC} countries. Type your city above, start near you, or browse every country below.`)});`);
  const listNames = /* @__PURE__ */ __name((txt) => txt.split(/, | and /).map((x) => x.trim()).filter(Boolean), "listNames");
  const joinNames = /* @__PURE__ */ __name((a) => a.length > 1 ? `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}` : a.join(""), "joinNames");
  const allCountries = Object.keys(live.countries || {});
  rep(/((?:<summary>|"name":")Which countries have Christmas events for kids in the guide\?(?:<\/summary><p>|","acceptedAnswer":\{"@type":"Answer","text":"))([^<"]+?)(\. Choose any country)/g, (all, a, list, b) => {
    const names2 = new Set(listNames(list));
    if (!names2.size) return all;
    for (const n of allCountries) names2.add(n);
    return a + joinNames([...names2].sort((x, y) => x.localeCompare(y))) + b;
  });
  if (T.languages > 0) rep(/(Merry Christmas in )\d+( languages)/g, (_, a, b) => `${a}${T.languages}${b}`);
  const names = Object.keys(live.countries || {});
  rep(/(<summary>Christmas events for kids in (?:the )?([^<]+)<span>)([\d,]+ cit(?:y|ies))(<\/span><\/summary>)/g, (all, a, name, _c, b) => {
    const g = (live.countries || {})[name];
    if (!g) return all;
    return `${a}${g.events > 0 ? plural(g.events, "event", "events") + " \xB7 " : ""}${plural(g.cities, "city guide", "city guides")}${b}`;
  });
  const missing = {};
  for (const [p, c] of Object.entries(live.cities || {})) {
    if (c[5]) continue;
    const key = c[3] === "United States" ? "st:" + c[4] : "co:" + c[3];
    (missing[key] = missing[key] || []).push([c[2], p]);
  }
  const addLis = /* @__PURE__ */ __name((ul, list) => {
    const items = ul.match(/<li>[\s\S]*?<\/li>/g) || [];
    const all = items.map((li) => [((li.match(/>([^<]+)<\/a>/) || [])[1] || "").toLowerCase(), li]);
    for (const [n, p] of list) {
      if (ul.includes(`href="${p}"`)) continue;
      all.push([n.toLowerCase(), `<li><a href="${p}">${esc(n)}</a></li>`]);
    }
    all.sort((x, y) => x[0].localeCompare(y[0]));
    return all.map((x) => x[1]).join("");
  }, "addLis");
  rep(/(<h4 class="xn-az__st" id="st-[a-z]+"><a href="([^"]+)">[^<]*<\/a><\/h4><ul class="xn-az__l" role="list">)([\s\S]*?)(<\/ul>)/g, (all, a, statePath, ul, b) => {
    const list = missing["st:" + statePath];
    return list ? a + addLis(ul, list) + b : all;
  });
  rep(/(<details class="xn-az__c" id="az-[a-z]+"><summary>Christmas events for kids in (?:the )?([^<]+)<span>[\s\S]*?<\/summary>[\s\S]*?<ul class="xn-az__l" role="list">)([\s\S]*?)(<\/ul><\/div><\/details>)/g, (all, a, name, ul, b) => {
    const list = missing["co:" + name];
    return list && name !== "United States" ? a + addLis(ul, list) + b : all;
  });
  rep(
    /<ul class="xn-stat" id="xn-stat" role="list">[\s\S]*?<\/ul>/,
    () => `<ul class="xn-stat" id="xn-stat" role="list"><li><b>${num(T.events)}</b>Christmas events</li><li><b>${num(CW)}</b>cities</li><li><b>${num(TC)}</b>countries</li></ul>`
  );
  const adding = Math.max(0, T.cities - T.cities_with_events);
  const evLine = `${num(T.events)} Christmas events for kids in ${num(CW)} cities across ${TC} countries`;
  rep(/(<p class="rtt-lp__lede">)[\s\S]*?(<\/p>)/, (_, a, b) => `${a}${evLine}: Santa visits, story times, tree lightings, markets and holiday shows. Every guide has dates, times, costs and a link straight to the host.${b}`);
  rep(/(<p class="xn-res__sub" id="xn-sub">)[\s\S]*?(<\/p>)/, (_, a, b) => `${a}${num(T.events)} Christmas events in ${num(CW)} cities across ${TC} countries. Type your city above, start near you, or browse every country below.${b}`);
  rep(/(<h2 class="xn-map__h" id="xn-map-h">)[\s\S]*?(<\/h2>)/, (_, a, b) => `${a}${num(T.events)} Christmas events for kids <em>around the world</em>${b}`);
  rep(/(<p class="xn-map__p">)[\s\S]*?(<\/p>)/, (_, a, b) => `${a}Every gold light is a city with confirmed Christmas events for kids, and the bigger the light, the more events it has. Gray lights are cities we are actively adding as hosts post their dates. Tap any part of the map to see the guides closest to that spot.${b}`);
  rep(/(<canvas class="xn-map__c" id="xn-map-c" role="img" aria-label=")[^"]*(")/, (_, a, b) => `${a}World map of ${num(T.events)} Christmas events for kids: gold lights for the ${num(T.cities_with_events)} cities with confirmed events, gray lights for ${num(adding)} cities we are adding. Use the search box or the Find guides near me button to reach the same guides.${b}`);
  rep(/(<ul class="xn-map__legend" role="list"><li><i aria-hidden="true"><\/i>)[^<]*(<\/li><li><i aria-hidden="true"><\/i>)[^<]*(<\/li>)/, (_, a, b, c) => `${a}${num(T.events)} Christmas events in ${plural(T.cities_with_events, "city", "cities")}${b}${plural(adding, "city", "cities")} we&rsquo;re actively adding${c}`);
  rep(/fillStyle = dim \? 'rgba\(214,226,246,\.14\)' : 'rgba\(214,226,246,\.55\)'/, () => "fillStyle = dim ? 'rgba(170,176,186,.16)' : 'rgba(170,176,186,.62)'");
  rep(/(\.xn-map__legend li\+li i\{width:8px;height:8px;background:)rgba\(214,226,246,\.7\)/, (_, a) => a + "rgba(170,176,186,.85)");
  rep(/(Choose a country to see every city we cover there\. )[\d,]+( cities already have confirmed 2026 events)/, (_, a, b) => a + num(T.cities_with_events) + b);
  rep(/(Christmas 2026 in )\d+( countries)/g, (_, a, b) => a + TC + b);
  rep(/The guide covers [\d,]+ cities in \d+ countries/g, () => `The guide covers ${num(T.cities)} cities in ${T.countries} countries`);
  rep(
    /[\d,]+ of those cities already have confirmed 2026 events, and together the guides answer [\d,]+ questions/g,
    () => `${num(T.cities_with_events)} of those cities already have confirmed 2026 events (${num(T.events)} events in all), and together the guides answer ${num(T.faq)} questions`
  );
  rep(/\b[\d,]+( cities across )\d+( countries)/g, (_, a, b) => num(CW) + a + TC + b);
  rep(/\b[\d,]+( city guides in )\d+( countries)/g, (_, a, b) => num(T.cities) + a + T.countries + b);
  rep(/(All )[\d,]+( cities in one place)/g, (_, a, b) => a + num(T.cities) + b);
  rep(/Christmas events for kids in [\d,]+ cities and \d+ countries/g, () => `Christmas events for kids in ${num(CW)} cities and ${TC} countries`); /* "how many events" is answered first, with the same totals as the headline */ rep(/("description":")Christmas events for kids in ([\d,]+ cities and \d+ countries)/g, (_, a, b) => `${a}${num(T.events)} Christmas events for kids in ${b}`); rep(/How many cities and countries does this Christmas guide cover\?/g, () => "How many Christmas events and cities does this guide cover?"); rep(/The guide covers ([\d,]+) cities in (\d+) countries across ([^.<"]+?)\. [\d,]+ of those cities already have confirmed 2026 events \([\d,]+ events in all\), and together the guides answer ([\d,]+) questions/g, (_, c, k, where, q) => `The guide lists ${num(T.events)} Christmas events for kids confirmed for 2026, in ${num(CW)} cities across ${TC} countries. It has city guides for ${c} cities in ${k} countries across ${where}, and together they answer ${q} questions`);
  rep(/(Last updated )[A-Z][a-z]+ \d{1,2}, \d{4}/, (_, a) => a + dateLabel(day));
  rep(/(Christmas Events for Kids Near Me 2026: )[\d,]+\+?( Events)/g, (_, a, b) => a + num(T.events) + b);
  rep(
    /Updated [A-Z][a-z]{2} \d{1,2}: [\d,]+\+? Christmas events for kids, ([^"]*?) in [\d,]+ cities across \d+ countries\./g,
    (_, mid) => `${num(T.events)} Christmas events for kids in ${num(CW)} cities across ${TC} countries: Santa visits, tree lightings, markets and holiday shows. Updated ${dateLabel(opts.mod || day, true)}.`
  );
  rep(/("name":"Christmas events for kids in (?:the )?([^"]+)","about":\{"@id":"#c-[a-z]+"\},"description":")[\d,]+ city guides?, [\d,]+ with confirmed 2026 events"/g, (all, a, name) => {
    const g = (live.countries || {})[name];
    return g ? `${a}${plural(g.cities, "city guide", "city guides")}, ${num(g.cities_with_events)} with confirmed 2026 events, ${plural(g.events, "event", "events")}"` : all;
  });
  return out === html ? null : out;
}
__name(healHub, "healHub");
var PAGE_TYPES = /* @__PURE__ */ new Set(["Article", "BlogPosting", "NewsArticle", "CollectionPage", "WebPage"]);
function freshen(html, mod) {
  if (!html || !/^\d{4}-\d\d-\d\d$/.test(mod || "")) return html;
  const sq = (html.match(/<meta itemprop="dateModified" content="([^"]+)"/) || [])[1] || "";
  const target = sq && sq.slice(0, 10) >= mod ? sq : mod;
  let out = html;
  if (sq && target === mod) out = out.replace(/(<meta itemprop="dateModified" content=")[^"]+"/, `$1${mod}"`);
  out = out.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (all, o, js, c) => {
    if (!js.includes('"dateModified"') && !js.includes('"datePublished"')) return all;
    let J;
    try {
      J = JSON.parse(js);
    } catch (e) {
      return all;
    }
    let hit = false;
    const nodes = Array.isArray(J) ? J : J["@graph"] || [J];
    for (const n of nodes) {
      const t = n && n["@type"];
      if (!(Array.isArray(t) ? t.some((x) => PAGE_TYPES.has(x)) : PAGE_TYPES.has(t))) continue;
      if (!n.dateModified && !n.datePublished) continue;
      const cur = String(n.dateModified || "");
      if (cur.slice(0, 10) >= target.slice(0, 10)) continue;
      n.dateModified = target;
      hit = true;
    }
    return hit ? o + JSON.stringify(J).replace(/<\//g, "<\\/") + c : all;
  });
  return out;
}
__name(freshen, "freshen");
var EVENT_WORDS = [
  "events?",
  "Events?",
  "Christmas events?",
  "family events?",
  "kids events?",
  "kids Christmas events?",
  "confirmed events?", "dogodkov", "bo.i.nih dogodkov", "doga.anja", "bo.i.nih doga.anja",
  "activit\xE9s?",
  "sorties",
  "Veranstaltungen",
  "Tipps",
  "gepr\xFCfte Tipps",
  "Ausflugstipps",
  "Termine",
  "uitjes",
  "uitstappen",
  "activiteiten",
  "planes",
  "eventos",
  "actividades",
  "eventi",
  "programas",
  "programmi",
  "atividades",
  "juleaktiviteter",
  "aktiviteter",
  "julevenemang",
  "evenemang",
  "arrangementer",
  "joulutapahtumaa",
  "tapahtumaa",
  "kar\xE1csonyi programot?",
  "programot?",
  "programok",
  "wydarze\u0144",
  "wydarzenia",
  "imprez",
  "evenimente",
  "\u043F\u043E\u0434\u0456\u0457",
  "\u043F\u043E\u0434\u0456\u0439",
  "\u043F\u043E\u0434\u0456\u0457",
  "\u03B5\u03BA\u03B4\u03B7\u03BB\u03CE\u03C3\u03B5\u03B9\u03C2",
  "\u03B5\u03BA\u03B4\u03AE\u03BB\u03C9\u03C3\u03B7",
  "Weihnachtsveranstaltungen",
  "Weihnachtsaktivit\xE4ten",
  "Aktivit\xE4ten",
  "id\xE9es",
  "ideas",
  "Ideas",
  "Ideen",
  "Weihnachtsangebote",
  "Advent- und Weihnachtsangebote",
  "Angebote",
  "idee",
  "id\xE9ias",
  "ideias",
  "doga\u0111anja",
  "s\xFCndmust",
  "pas\u0101kumi",
  "rengini\u0173",
  "renginiai",
  "podujat\xED",
  "prireditev",
  "vi\xF0bur\xF0ir",
  "vi\xF0bur\xF0i",
  "akc\xED",
  "akce",
  "akci",
  "ud\xE1lost\xED",
  "\u0641\u0639\u0627\u0644\u064A\u0629",
  "\u0641\u0639\u0627\u0644\u064A\u0627\u062A"
];
var FREE_AFTER = [
  "free",
  "Free",
  "sont gratuites?",
  "sont gratuits",
  "son gratuitos",
  "son gratuitas",
  "sono gratuiti",
  "s\xE3o gratuitos",
  "s\xE3o gratuitas",
  "zijn gratis",
  "sind kostenlos",
  "er gratis",
  "\xE4r gratis",
  "kostenlos",
  "gratis",
  "gratuites?",
  "gratuits?",
  "gratuitos",
  "gratuitas",
  "gratuiti",
  "gratuite",
  "ingyenes",
  "maksuttomia",
  "bezp\u0142atnych",
  "bezp\u0142atne",
  "darmowych",
  "\u0431\u0435\u0437\u043A\u043E\u0448\u0442\u043E\u0432\u043D\u0438\u0445",
  "\u0431\u0435\u0437\u043A\u043E\u0448\u0442\u043E\u0432\u043D\u0456",
  "\u03B4\u03C9\u03C1\u03B5\u03AC\u03BD",
  "besplatnih",
  "tasuta",
  "bezmaksas",
  "nemokam\u0173",
  "zadarmo",
  "brezpla\u010Dnih",
  "\xF3keypis",
  "free events?",
  "zdarma",
  "\u0645\u062C\u0627\u0646\u064A\u0629",
  "\u0645\u062C\u0627\u0646\u064B\u0627",
  "\u0645\u062C\u0627\u0646\u0627"
];
var SP = "[\\s\\u00a0\\u202f]+";
var NUM = "(\\d{1,3}(?:[,.\\u00a0\\u202f]\\d{3})+|\\d+)";
var ADJ = `(?:(?:confirmed|verified|family|Christmas|holiday|festive|kids|gepr\xFCfte|best\xE4tigte|weihnachtliche|lasten|vahvistettua|barnens|gyerek|bekreftede|bekr\xE4ftade|bekr\xE6ftede|bevestigde|confirmados|confirmadas|confirm\xE9es|confermati|v\xE1no\u010Dn\xEDch|adventn\xEDch|ov\u011B\u0159en\xFDch)${SP}){0,2}`;
var E_RE = new RegExp(`(^|[^\\d.,:/-])${NUM}(?=${SP}${ADJ}(?:${EVENT_WORDS.join("|")})(?![\\w-]))`, "g");
var F_RE = new RegExp(`(^|[^\\d.,:/-])${NUM}(?=${SP}(?:${FREE_AFTER.join("|")})(?![\\w-]))`, "g");
var FREE_BEFORE = [
  "joista maksuttomia",
  "joista ilmaisia",
  "varav gratis",
  "hvorav gratis",
  "heraf gratis",
  "davon kostenlos",
  "davon gratis",
  "w tym bezp\u0142atnych",
  "ebb\u0151l ingyenes",
  "of which free",
  "dont gratuites"
];
var FB_RE = new RegExp(`((?:${FREE_BEFORE.join("|")}):?${SP})${NUM}(?![\\d]|[.,]\\d)`, "g");
var FOUND_RE = /(\b(?:We|we|Rally) found )(\d[\d,]*)( for (?:kids|20\d\d))/g;
var ARE_FREE_RE = /(^|[^\d.,:\/-])(\d+)(?= (?:are|is) free)/g;
var THEM_RE = /(^|[^\d.,:\/-])(\d+)(?= of them (?:are |is )?free)/g;
var OF_WORDS = "(?:of(?: the)?|von|de|sur|van|van de|di|av|af|z|din|\u03B1\u03C0\u03CC|od|i\u0161|\u0438\u0437|\u0437|af|af de)";
var OF_RE = new RegExp(`(^|[^\\d.,:/-])(\\d+)(${SP}${OF_WORDS}${SP})(\\d+)(?=${SP}(?:are free|is free|${EVENT_WORDS.join("|")})(?![\\w-]))`, "g");
var JA_RE = /(\d+)件/g;
var JA_FREE_RE = /(無料|무료\s?)(\d+)(件|개)/g;
var KO_RE = /(행사\s?)(\d+)(개)/g;
var FMT_SEP = ""; function fmtLike(old, n) {
  const sep = (old.match(/[,.  ]/) || [""])[0];
  const s = String(n);
  const sp = sep || FMT_SEP; return sp && n >= 1e3 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, sp) : s;
}
__name(fmtLike, "fmtLike");
var toInt = /* @__PURE__ */ __name((s) => parseInt(String(s).replace(/[^\d]/g, ""), 10), "toInt");
var PAID_RE = /(^|[^\d.,:\/-])(\d+)(?= (?:are|is) (?:ticketed|paid))/g;
var FREE_HINT = /\b(?:free|kostenlos|gratis|gratuit|gratuites?|gratuitos?|gratuiti|ingyenes|maksuttom|bezpłatn|δωρεάν|tasuta|bezmaksas|nemokam|zadarmo|brezplačn|ókeypis)/i;
var PAID_HINT = /\b(?:tickets?|ticketed|paid|sign up ahead|book ahead|kostenpflichtig|payant|payantes?|de pago|a pagamento|pagos)/i;
var FAQ_TOTAL_RE = /(has confirmed )(\d[\d,]*)( Christmas events? for kids in [^.<>"]{1,80}? for the \d{4} season, and )(\d[\d,]*)( of them (?:are|is) free)/g; function healFaqTotals(text, N2, F) { const t = text.replace(FAQ_TOTAL_RE, (all, a, n, b, f, c) => a + fmtLike(n, N2) + b + fmtLike(f, F) + c); return t === text ? t : englishGrammar(t); } __name(healFaqTotals, "healFaqTotals"); function rewriteCounts(text, N2, F, only, base) {
  if (!text || !/\d/.test(text)) return text;
  const P = N2 - F;
  const ok = /* @__PURE__ */ __name((v, kind) => !only || only[kind].has(v), "ok");
  let t = text.replace(OF_RE, (all, pre, a, mid, b, off, str) => {
    const va = toInt(a), vb = toInt(b);
    if (!ok(vb, "e")) return all;
    const rest = str.slice(off + all.length, off + all.length + 160).split(/[.!?。]/)[0];
    const lead = str.slice(Math.max(0, off - 60), off);
    let x = a;
    const paid = PAID_HINT.test(rest) || !FREE_HINT.test(rest) && PAID_HINT.test(lead);
    const free = !paid && (FREE_HINT.test(rest) || FREE_HINT.test(lead));
    if (paid) x = only && !only.p.has(va) ? a : fmtLike(a, P);
    else if (free) x = ok(va, "f") ? fmtLike(a, F) : a;
    return pre + x + mid + fmtLike(b, N2);
  });
  t = t.replace(PAID_RE, (all, pre, n) => !only || only.p.has(toInt(n)) ? pre + fmtLike(n, P) : all);
  t = t.replace(F_RE, (all, pre, n, off, str) => ok(toInt(n), "f") && !notCount(str, off + pre.length) ? pre + fmtLike(n, F) : all);
  t = t.replace(FB_RE, (all, pre, n) => ok(toInt(n), "f") ? pre + fmtLike(n, F) : all);
  t = t.replace(THEM_RE, (all, pre, n) => ok(toInt(n), "f") ? pre + fmtLike(n, F) : all);
  t = t.replace(FOUND_RE, (all, a, n, b) => ok(toInt(n), "e") ? a + fmtLike(n, N2) + b : all);
  t = t.replace(ARE_FREE_RE, (all, pre, n, off, str) => {
    if (/\b(?:of|von|de|sur|van|di) (?:the )?$/.test(str.slice(Math.max(0, off - 8), off + pre.length)) || notCount(str, off + pre.length)) return all;
    return ok(toInt(n), "f") ? pre + fmtLike(n, F) : all;
  });
  t = t.replace(E_RE, (all, pre, n, off, str) => ok(toInt(n), "e") && !notCount(str, off + pre.length) && !/^[\s\u00a0\u202f]+Termine(?![\w-])/.test(str.slice(off + all.length, off + all.length + 12)) ? pre + fmtLike(n, N2) : all);
  if (base) {
    t = t.replace(JA_FREE_RE, (all, a, n, b) => toInt(n) === base.f ? a + F + b : all);
    t = t.replace(/(\d+)(件が無料)/g, (all, n, b) => toInt(n) === base.f ? F + b : all);
    t = t.replace(KO_RE, (all, a, n, b) => toInt(n) === base.e ? a + N2 + b : all);
    t = t.replace(JA_RE, (all, n, off, str) => str.slice(Math.max(0, off - 3), off).includes("\u7121\u6599") || toInt(n) !== base.e ? all : N2 + "\u4EF6");
  }
  return t === text ? t : englishGrammar(t);
}
__name(rewriteCounts, "rewriteCounts");
function englishGrammar(t) {
  return t.replace(/\b1 ((?:(?:confirmed|verified|family|Christmas|holiday|kids|free) )*)events\b/g, "1 $1event").replace(/\b1 ((?:(?:Christmas|Holiday) )*)Events\b/g, "1 $1Event").replace(/\b1 of them are free\b/g, "1 of them is free").replace(/\b([2-9]|\d{2,}) of them is free\b/g, "$1 of them are free").replace(/, 0 of them free\b/g, ", none of them free").replace(/\band 0 of them (?:are|is) free\b/g, "and none of them are free").replace(/\b0 free events?\b/g, "no free events").replace(/\bAll 1 events\b/g, "1 event").replace(/(^|[.!?] )0 of the (\d+)/g, "$1None of the $2").replace(/\b1 planes\b/g, "1 plan").replace(/\b1 activités\b/g, "1 activit\xE9").replace(/\b1 sorties\b/g, "1 sortie").replace(/\b1 Ausflugstipps\b/g, "1 Ausflugstipp").replace(/\b1 Tipps\b/g, "1 Tipp").replace(/\b1 Veranstaltungen\b/g, "1 Veranstaltung").replace(/\b1 geprüfte Tipps\b/g, "1 gepr\xFCfter Tipp").replace(/\b1 uitjes\b/g, "1 uitje").replace(/\b1 uitstappen\b/g, "1 uitstap").replace(/\b1 eventi\b/g, "1 evento").replace(/\b1 programas\b/g, "1 programa").replace(/\b1 atividades\b/g, "1 atividade").replace(/\b1 eventos\b/g, "1 evento").replace(/\b1 gratuitos\b/g, "1 gratuito").replace(/\b1 gratuitas\b/g, "1 gratuita").replace(/\b1 gratuites\b/g, "1 gratuite").replace(/\b1 gratuiti\b/g, "1 gratuito").replace(/\b1 actividades\b/g, "1 actividad");
}
__name(englishGrammar, "englishGrammar");
function claimedCounts(text) {
  const e = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Set();
  if (!text) return { e, f };
  for (const m of text.matchAll(OF_RE)) e.add(toInt(m[4]));
  for (const m of text.matchAll(F_RE)) f.add(toInt(m[2]));
  for (const m of text.matchAll(FB_RE)) f.add(toInt(m[2]));
  for (const m of text.matchAll(ARE_FREE_RE)) {
    if (/\b(?:of|von|de|sur|van|di) (?:the )?$/.test(text.slice(Math.max(0, m.index - 8), m.index + m[1].length))) continue;
    f.add(toInt(m[2]));
  }
  for (const m of text.matchAll(THEM_RE)) f.add(toInt(m[2]));
  for (const m of text.matchAll(FOUND_RE)) e.add(toInt(m[2]));
  for (const m of text.matchAll(E_RE)) e.add(toInt(m[2]));
  return { e, f };
}
__name(claimedCounts, "claimedCounts");
function healCityLinks(html, pages, self, mask) {
  return html.replace(/<a href="(\/christmas-events\/[a-z0-9-]+)"([^>]*)>([\s\S]*?)<\/a>/g, (all, p, attrs, inner) => {
    if (p === self || !/\d/.test(inner)) return all;
    const c = pages && pages[p];
    return mask(c && (c[0] || c[0] === 0) ? `<a href="${p}"${attrs}>${rewriteCounts(inner, c[0], c[1] || 0).replace(/\b0 event\b(?!s)/g, "0 events")}</a>` : all); /* a city whose page now shows no events says 0, not its old count */
  });
}
__name(healCityLinks, "healCityLinks");

// ---- Nov 28 2026: page UI counters (jump links, unlock chips, "and N more", Squarespace site title) ----
var JUMP_RE = /(<a href="#(free|paid)-events"[^>]*>(?:(?!<\/a>)[\s\S])*?<b>)([\d,.]+)(<\/b>)/g;
var CHIP_RE = /<li data-(k|f)="([^"]*)">((?:(?!<\/li>)[\s\S])*?<b>)(\d+)(<\/b>(?:(?!<\/li>)[\s\S])*?<\/li>)/g;
function cardHas(live, attr, v) { return live.filter((c) => c[attr].includes(v)).length; }
__name(cardHas, "cardHas");
function cityUiStale(html, live) {
  const F = cardHas(live, "fl", "free"), P = live.length - F;
  for (const m of html.matchAll(JUMP_RE)) if (toInt(m[3]) !== (m[2] === "free" ? F : P)) return true;
  for (const m of html.matchAll(CHIP_RE)) if (toInt(m[4]) !== cardHas(live, m[1] === "k" ? "ty" : "fl", m[2])) return true;
  if (/"fullSiteTitle":"[^"]*\d/.test(html)) {
    const t = (html.match(/<title>([^<]*)<\/title>/) || [])[1], f = (html.match(/"fullSiteTitle":"([^"]*)"/) || [])[1];
    if (t && f && t.trim() !== f.trim()) return true;
  }
  return MORE_RE.test(html);
}
__name(cityUiStale, "cityUiStale");
var MORE_RE = /\b(?:and|et|und|y|en) \d+ (?:more|autres?|weitere|más|andere)\b/;
var NAME_TY = new Map();
function cardNames(html) {
  const names = new Set();
  NAME_TY = new Map();
  for (const m of html.matchAll(/<section class="rtt-pe-ride[^>]*data-cal="([^"]*)"/g)) {
    try {
      const n = JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&")).n;
      if (n && n.length > 3) { names.add(n); NAME_TY.set(n, attrOf(m[0], "data-xf-ty").split(" ").filter(Boolean)); }
    } catch (e) {}
  }
  return [...names].sort((a, b) => b.length - a.length);
}
__name(cardNames, "cardNames");
function listedCount(seg, names) {
  return listedNames(seg, names).length;
}
__name(listedCount, "listedCount");
function listedNames(seg, names) {
  const taken = [], found = [];
  for (const nm of names) {
    for (const v of [nm, nm.replace(/&/g, "&amp;"), nm.replace(/'/g, "&#x27;"), nm.replace(/'/g, "’")]) {
      let i = seg.indexOf(v);
      while (i >= 0) {
        if (!taken.some(([a, b]) => i < b && i + v.length > a)) { taken.push([i, i + v.length]); found.push(nm); }
        i = seg.indexOf(v, i + v.length);
      }
    }
  }
  return found;
}
__name(listedNames, "listedNames");
// "Yes, 8 of the 25 events here are free: A, B, C and 8 more." -> the "more" matches the stated total
function fixMore(text, names, N2, F, live) {
  if (!MORE_RE.test(text)) return text;
  return text.split(/(?<!\b(?:St|Ste|Mt|Ft|Dr|Mr|Mrs|Ms|Jr|Sr|No|Ave|Rd)\.)(?<=[.?!])(\s+)/).map((s) => fixMoreSentence(s, names, N2, F, live)).join("");
}
__name(fixMore, "fixMore");
function fixMoreSentence(text, names, N2, F, live) {
  // No number in the sentence ("Where to see Santa: A, B, C and 7 more"): count the type all listed events share.
  const head = text.split(/\b(?:and|et|und|y|en) \d+ (?:more|autres?|weitere|más|andere)\b/)[0];
  if (live && !/\d/.test(head)) {
    return text.replace(/^([\s\S]*?) (and|et|und|y|en) (\d+) (more|autres?|weitere|más|andere)\b/, (all, list, conj, n, word) => {
      const found = listedNames(list, names);
      if (!found.length) return all;
      let common = null;
      for (const nm of found) { const t = new Set(NAME_TY.get(nm) || []); common = common ? new Set([...common].filter((x) => t.has(x))) : t; }
      if (!common || common.size !== 1) return all;
      const ty = [...common][0];
      const want = live.filter((c) => c.ty.includes(ty)).length - found.length;
      if (want === toInt(n)) return all;
      return want <= 0 ? list : `${list} ${conj} ${want} ${word}`;
    });
  }
  return text.replace(/([\s\S]*?)\b(\d[\d,.]*)( (?:of the \d[\d,.]* )?(?:[A-Za-zÀ-ÿ]+ ){0,4}?)([\s\S]*?) (and|et|und|y|en) (\d+) (more|autres?|weitere|más|andere)\b/g, (all, pre, total, mid, list, conj, n, word) => {
    const listed = listedCount(list, names);
    if (!listed) return all;
    const isFree = FREE_HINT.test(pre + total + mid + list.split(":")[0]);
    const want = (isFree ? F : N2) - listed;
    if (want === toInt(n)) return all;
    if (want <= 0) return `${pre}${total}${mid}${list}`;
    return `${pre}${total}${mid}${list} ${conj} ${want} ${word}`;
  });
}
__name(fixMoreSentence, "fixMoreSentence");
/* ---- Nov 28 2026 (b): template sentences always take their counts from the cards the page shows ---- */ function tplGrammar(t) { return englishGrammar(t).replace(/\b([2-9]|\d{2,}) ((?:(?:free|Christmas|family) )*)event\b(?!s)/g, "$1 $2events").replace(/(^|[.!?>] ?)0 of them (?:are|is) free/g, "$1None of them are free").replace(/Yes\. (?:0|None) of the (\d+)/g, "No. None of the $1"); } __name(tplGrammar, "tplGrammar"); /* a number right after a month, "under", "ages" or a currency sign is a date, an age or a price, never a count of events */ function notCount(str, at) { return /(?:\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]*\.?|\b(?:under|to|through|age|ages|aged)|[$\u20ac\u00a3]) ?$/i.test(str.slice(Math.max(0, at - 14), at)); } __name(notCount, "notCount"); /* swap every event card for a placeholder, so page-level rewriting can never touch the text of a card */ function maskCards(html) { const keep = []; let out = "", last = 0; for (const m of html.matchAll(CARD_RE)) { if (m.index < last) continue; const end = sectionEnd(html, m.index); if (end < 0) continue; out += html.slice(last, m.index) + "\u0001" + String(keep.push(html.slice(m.index, end)) - 1).replace(/\d/g, (d) => "abcdefghij"[d]) + "\u0001"; last = end; } out += html.slice(last); return { out, restore: (s) => s.replace(/\u0001([a-j]+)\u0001/g, (m0, k) => keep[+k.replace(/[a-j]/g, (c) => "abcdefghij".indexOf(c))]) }; } __name(maskCards, "maskCards"); function ruEnd(n) { const a = n % 10, b = n % 100; return a === 1 && b !== 11 ? "\u0435" : a >= 2 && a <= 4 && (b < 12 || b > 14) ? "\u044f" : "\u0439"; } __name(ruEnd, "ruEnd"); /* totals the page states in its own counters: stale copies of these may be rewritten anywhere on the page */ function tplClaims(html) { const e = [], f = []; const add = (arr, re) => { const m = html.match(re); if (m) arr.push(toInt(m[1])); }; add(e, /data-xf-total="(\d+)"/); add(e, /<p class="rtt-xf__count"[^>]*>[^<\d]*(\d+)/); add(e, /"c_pg": "[^"]*\D(\d+)[^"\d]*\{fr\}/); add(e, /<li>\s*<strong>(\d+) Christmas events? for kids<\/strong>/); add(f, /<a href="#free-events"[^>]*>\s*<strong>[^<\d]*(\d+)/); add(f, /"c_pg": "[^"]*"(?:, "[a-z_0-9]+": "[^"]*"){0,12}?, "fr": "[^"\d]*(\d+)/); return { e: e.filter((v) => v > 0), f: f.filter((v) => v > 0) }; } __name(tplClaims, "tplClaims"); function healTemplates(html) { const [N2, F] = pageCountsOf(html); if (!N2) return html; const evs = N2 === 1 ? "event" : "events"; const cm = maskCards(html); let out = cm.out; out = out.replace(/(<p class="rtt-post__lede">)([\s\S]*?)(<\/p>)/, (all, a, t, b) => { t = t.replace(/(\b(?:Rally|We|we) found )(\d[\d,]*)(?= for (?:kids|20\d\d))/g, (m, x) => x + N2).replace(/(found: )(\d[\d,]*)(?= family events?\b)/g, (m, x) => x + N2); if (!F) t = t.replace(/\s*(?:<[^>]+>)?\b\d+ of them (?:are|is) free\./g, ""); t = t.replace(/(^|[^\d.,:\/-])(\d+)(?= of them (?:are |is )?free)/g, (m, pre) => pre + F); return a + tplGrammar(t) + b; }); out = out.replace(/(<div class="rtt-post__tldr">)([\s\S]*?)(<\/div>)/, (all, a, body, b) => { body = body.replace(/<li>\s*<a href="#free-events"[^>]*>\s*<strong>([^<]*)<\/strong>\s*<\/a>(?:(?!<\/li>)[\s\S])*<\/li>/g, (li, s) => { if (!/\d/.test(s)) return li; if (!F) return ""; return li.replace(/(<strong>)([^<]*)(<\/strong>)/, (m, x, t, y) => x + tplGrammar(t.replace(/\d[\d,.]*/, String(F))) + y); }); body = body.replace(/<li>\s*(?:<a [^>]*>\s*)?<strong>All \d+ are free(?: to attend)?<\/strong>(?:(?!<\/li>)[\s\S])*<\/li>/g, (li) => F === N2 ? li.replace(/(<strong>All )\d+/, (m, x) => x + N2) : !F ? "" : li.replace(/(<strong>)All \d+ are free/, (m, x) => x + F + " of " + N2 + (F === 1 ? " is free" : " are free"))); body = body.replace(/(<li>\s*(?:<a (?!href="#free-events")[^>]*>\s*)?<strong>)\d+( Christmas events? for kids<\/strong>)/g, (m, x, y) => x + tplGrammar(N2 + y)); body = body.replace(/(<li>\s*(?:<a (?!href="#free-events")[^>]*>\s*)?<strong>)\d+( \u0441\u043e\u0431\u044b\u0442\u0438)[\u0435\u044f\u0439]( \u0434\u043b\u044f \u0434\u0435\u0442\u0435\u0439<\/strong>)/g, (m, x, w, y) => x + N2 + w + ruEnd(N2) + y); body = body.replace(/<li>\s*(?:<a (?!href="#free-events")[^>]*>\s*)?<strong>(?:\d+ free (?:Christmas )?events?(?: for kids)?|\d+ (?:is|are) free|(?:Gratis|Free|Kostenlos|Gratuit|\u0411\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u043e): \d+)<\/strong>(?:(?!<\/li>)[\s\S])*<\/li>/g, (li) => !F ? "" : li.replace(/(<strong>)([^<]*)(<\/strong>)/, (m, x, t, y) => x + tplGrammar(t.replace(/\d+/, String(F))).replace(/^(\d+) (?:is|are) free$/, (z, n) => n + (n === "1" ? " is free" : " are free")) + y)); return a + body + b; }); out = out.replace(/(<p class="rtt-post__lede">)([\s\S]*?)(<\/p>)/, (all, a, t, b) => { t = t.replace(/(: )\d+( \u0441\u043e\u0431\u044b\u0442\u0438)[\u0435\u044f\u0439](?= \u0434\u043b\u044f \u0441\u0435\u043c\u0435\u0439)/g, (m, x, w) => x + N2 + w + ruEnd(N2)); t = F ? t.replace(/(\u0438\u0437 \u043d\u0438\u0445 \u0431\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u043e )\d+/g, (m, x) => x + F) : t.replace(/, \u0438\u0437 \u043d\u0438\u0445 \u0431\u0435\u0441\u043f\u043b\u0430\u0442\u043d\u043e \d+/g, ""); return a + t + b; }); out = out.replace(/(^|[^\d.,:\/-])\d+( \u0438\u0437 )\d+(?= \u0441\u043e\u0431\u044b\u0442\u0438\u0439 \u043d\u0430 \u044d\u0442\u043e\u0439 \u0441\u0442\u0440\u0430\u043d\u0438\u0446\u0435 \u0431\u0435\u0441\u043f\u043b\u0430\u0442\u043d)/g, (m, pre, mid) => pre + F + mid + N2); out = out.replace(/<dd>Yes\. \d+ of the \d+ events? on this page (?:are|is) free(?:, and they are listed first)?\.(?: <a href="#free-events">[^<]*<\/a>\.)?<\/dd>/g, (m) => F ? m : "<dd>Not this year so far. " + (N2 === 1 ? "The event" : "Each of the " + N2 + " events") + " on this page has a ticket or admission price, shown on its card.</dd>"); out = out.replace(/<dd>Not this year so far\. (?:The event|Each of the \d+ events?) on this page has a ticket or admission price, shown on its card\.<\/dd>/g, (m) => !F ? m : "<dd>Yes. " + F + " of the " + N2 + " " + evs + " on this page " + (F === 1 ? "is" : "are") + " free.</dd>"); out = out.replace(/(^|[^\d.,:\/-])(\d+)( of the )(\d+) events? on this page (?:are|is) free/g, (m, pre, f, mid) => pre + F + mid + N2 + " " + evs + " on this page " + (F === 1 ? "is" : "are") + " free"); out = out.replace(/(Each of the )(\d+)(?= events? on this page has a ticket)/g, (m, x) => x + N2); out = out.replace(/(^|[^\d.,:\/-])(\d+)( of the )(\d+)(?= Christmas events? for kids in [^.<>"]{1,80}? confirmed for 20\d\d (?:are|is) free)/g, (m, pre, f, mid) => pre + F + mid + N2); out = out.replace(/(\bFor \d+ of the )(\d+)(?= Christmas events? for kids in [^.<>"]{1,80}?, yes: they sell tickets)/g, (m, x) => x + N2); out = healFaqTotals(out, N2, F); out = out.replace(/(has confirmed )(\d[\d,]*)(?= Christmas events? for kids in [^.<>"]{1,80}? for 20\d\d[:.])/g, (m, x) => x + N2); out = out.replace(/(has confirmed )(\d[\d,]*)(?= free Christmas events? for kids in [^.<>"]{1,80}? for 20\d\d[:.])/g, (m, x) => x + F); out = out.replace(/Yes\. 0 of the (\d+)/g, "No. None of the $1"); out = out.replace(/(^|[^\d.,:\/-])(\d+) (?:is|are)(?= free, and every date was checked)/g, (m, pre, n) => pre + n + (n === "1" ? " is" : " are")); out = out.replace(/<nav id="rtt-big"[\s\S]*?<\/nav>/, (nav) => { const at = nav.search(/>\s*The \d+ events? [^<]*look for first/); if (at < 0) return nav; const list = nav.slice(at).match(/<(ul|ol)\b[\s\S]*?<\/\1>/); const k = list ? (list[0].match(/<li\b/g) || []).length : 0; return k ? nav.slice(0, at) + nav.slice(at).replace(/(>\s*The )\d+ events?/, (m, x) => x + k + (k === 1 ? " event" : " events")) : nav; }); out = out.replace(/("c_pg": "[^"]*\D)(\d+)([^"\d]*\{fr\})/g, (m, a, n, b) => (a + N2 + b).replace(/\bThere (?:are|is) (\d+) Christmas events? for kids\b/, (x, k) => k === "1" ? "There is 1 Christmas event for kids" : "There are " + k + " Christmas events for kids")); out = out.replace(/("c_pg": "[^"]*"(?:, "[a-z_0-9]+": "[^"]*"){0,12}?, "fr": ")([^"]*)(")/, (m, a, t, b) => !t ? m : !F ? a + b : /\d/.test(t) ? a + tplGrammar(t.replace(/\d+/, String(F))) + b : m); return cm.restore(out); } __name(healTemplates, "healTemplates"); function healCityUi(out, live, N2, F) {
  const P = N2 - F;
  out = out.replace(JUMP_RE, (all, a, kind, n, b) => a + (kind === "free" ? F : P) + b);
  out = out.replace(CHIP_RE, (all, kind, v, a, n, b) => {
    const c = cardHas(live, kind === "k" ? "ty" : "fl", v);
    return c ? `<li data-${kind}="${v}">${a}${c}${b}` : "";
  });
  const title = (out.match(/<title>([^<]*)<\/title>/) || [])[1];
  if (title) out = out.replace(/("fullSiteTitle":")([^"]*)(")/g, (all, a, t, b) => a + title.trim().replace(/"/g, '\\"') + b);
  const names = cardNames(out);
  if (names.length) {
    const head = out.indexOf("</head>");
    out = out.slice(0, head) + out.slice(head).replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)|(<(?:p|div|dd|span)\b[^>]*>)([^<]*\d[^<]*)(?=<)/g, (all, a, body, b, tag, txt) => {
      if (a) return a + body.replace(/("text":")((?:[^"\\]|\\.)*)(")/g, (m0, x, t, y) => x + fixMore(t, names, N2, F, live) + y) + b;
      return tag + fixMore(txt, names, N2, F, live);
    });
  }
  return out;
}
__name(healCityUi, "healCityUi");

// ---- Nov 28 2026: every card on a city page is checked against the rally-events database ----
// In the database and live: shown, with the database's free/paid answer (free only when is_free=1).
// In the database but gone or over: hidden. A second card for the same event (same event_id): hidden.
// Not in the database at all: kept as it is and reported (rtt_page_counts.missing) so it gets added.
function cardSlug(html, at) {
  const m = html.slice(at, at + 8000).match(/data-rtt-evp="([^"]+)"/);
  return m ? m[1] : "";
}
__name(cardSlug, "cardSlug");
function firstDay(tag2) {
  const m = tag2.match(/data-cal="([^"]*)"/);
  if (!m) return "";
  try {
    const c = JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&"));
    return (c.d && c.d[0] && c.d[0][0]) || "";
  } catch (e) {
    return "";
  }
}
__name(firstDay, "firstDay");
function dbCutoff(now = Date.now()) {
  return new Date(now - 12 * 3600 * 1e3).toISOString().slice(0, 10);
}
__name(dbCutoff, "dbCutoff");
function applyCardDb(cards, db) {
  const cutoff = dbCutoff();
  const seen = new Set(), flips = [], missing = [];
  let hidden = 0, dupes = 0;
  for (const c of cards) {
    const r = c.slug ? db.get(c.slug) : null;
    if (!r) { if (c.slug) missing.push(c.slug); continue; }
    c.dbKnown = true;
    const end = String(r.end_date || c.last || r.first_date || "9999-12-31");
    if (r.status !== "live") { c.dbOut = true; hidden++; continue; } if (end < cutoff) c.dbEnded = true;
    if (r.event_id && seen.has(r.event_id)) { c.dbOut = true; dupes++; continue; }
    if (r.event_id) seen.add(r.event_id);
    const free = Number(r.is_free) === 1, was = c.fl.includes("free");
    if (free !== was) {
      c.fl = free ? c.fl.concat("free") : c.fl.filter((x) => x !== "free");
      flips.push({ id: c.id, free, cal: c.cal });
    }
  }
  return { flips, missing, hidden, dupes };
}
__name(applyCardDb, "applyCardDb");
// Move a card whose free/paid answer changed into the right section, in date order, and fix its label.
function flipCards(html, flips) {
  let out = html;
  for (const f of flips) {
    const start = out.search(new RegExp(`<section class="rtt-pe-ride[^"]*" id="${f.id.replace(/[^\w-]/g, "")}"`));
    if (start < 0) continue;
    const end = sectionEnd(out, start);
    if (end < 0) continue;
    let card = out.slice(start, end);
    card = card.replace(/(\bdata-xf-fl=")([^"]*)(")/, (all, a, v, b) => {
      const parts = v.split(" ").filter((x) => x && x !== "free");
      if (f.free) parts.unshift("free");
      return a + parts.join(" ") + b;
    });
    const freeTag = MD_FR || /<span class="rtt-xc__sr">Quand : /.test(card) ? "Gratuit" : MD_DE || /<span class="rtt-xc__sr">Wann: /.test(card) ? "Kostenlos" : MD_NL || /<span class="rtt-xc__sr">Wanneer: /.test(card) ? "Gratis" : MD_IT || /<span class="rtt-xc__sr">Quando: /.test(card) && !/Quand : /.test(card) ? "Gratis" : "Free";
    if (f.free && !/<span class="rtt-pe-tag">(?:Free|Gratuit)<\/span>/.test(card)) card = card.replace(/(<p class="rtt-pe-ride__op">(?:<span class="rtt-pe-tag rtt-pe-tag--lic">[^<]*<\/span>)?)/, `$1<span class="rtt-pe-tag">${freeTag}</span>`);
    if (!f.free) card = card.replace(/<span class="rtt-pe-tag">(?:Free|Gratuit)<\/span>/, "");
    // Dec 1 2026: a card the database now knows is free stops saying its price is unknown
    if (f.free) card = card.replace(/(<span class="rtt-xc__sr">Prix : <\/span><span class="rtt-xc__v">)(?:Tarif |Prix )?(?:non (?:précisé|communiqué)|Non précisé|Non communiqué)[^<]*(<\/span>)/, "$1Entrée libre$2").replace(/(<span class="rtt-xc__sr">Price: <\/span><span class="rtt-xc__v">)(?:Not (?:listed|given)|Price not (?:listed|given))[^<]*(<\/span>)/i, "$1Free entry$2");
    const rest = out.slice(0, start) + out.slice(end);
    const freeAt = rest.search(/<h2[^>]*class="[^"]*rtt-fp__h--free[^"]*"/);
    const paidAnchor = rest.indexOf('<span class="rtt-fp__a" id="paid-events">');
    const paidAt = rest.search(/<h2[^>]*class="[^"]*rtt-fp__h--paid[^"]*"/);
    if (freeAt < 0 || paidAnchor < 0 || paidAt < 0) { out = out.slice(0, start) + card + out.slice(end); continue; }
    const [lo, hi] = f.free ? [freeAt, paidAnchor] : [paidAt, nextH2(rest, paidAt)];
    let at = -1, lastEnd = -1;
    CARD_RE.lastIndex = 0;
    for (const m of rest.matchAll(CARD_RE)) {
      if (m.index < lo || m.index >= hi) continue;
      const e = sectionEnd(rest, m.index);
      lastEnd = e;
      if (at < 0 && f.cal && firstDay(m[1]) > f.cal) at = m.index;
    }
    if (at < 0) at = lastEnd;
    if (at < 0) { out = out.slice(0, start) + card + out.slice(end); continue; }
    out = rest.slice(0, at) + card + rest.slice(at);
  }
  return out;
}
__name(flipCards, "flipCards");
function nextH2(html, from) {
  const re = /<h2\b[^>]*\bdata-n=/g;
  re.lastIndex = from + 4;
  const m = re.exec(html);
  return m ? m.index : html.length;
}
__name(nextH2, "nextH2");
async function lookupCards(env, html) {
  if (!env || !env.EVENTS_DB) return null;
  const slugs = [...new Set([...html.matchAll(/data-rtt-evp="([^"]+)"/g)].map((m) => m[1]))];
  if (!slugs.length) return null;
  const map = new Map();
  const st = [];
  for (let i = 0; i < slugs.length; i += 90) {
    const part = slugs.slice(i, i + 90);
    st.push(env.EVENTS_DB.prepare(`SELECT slug, status, event_id, is_free, first_date, end_date FROM events WHERE slug IN (${part.map(() => "?").join(",")})`).bind(...part));
  }
  const res = await env.EVENTS_DB.batch(st);
  for (const r of res) for (const row of r.results || []) map.set(row.slug, row);
  // Cards whose event page moved or is gone: rtt_slug_fix says where it went (new) or that it is gone (new NULL).
  const unknown = slugs.filter((s) => !map.has(s));
  map.renames = new Map();
  if (unknown.length) {
    const fx = [];
    for (let i = 0; i < unknown.length; i += 90) {
      const part = unknown.slice(i, i + 90);
      fx.push(env.EVENTS_DB.prepare(`SELECT f.old, f.new, e.slug, e.status, e.event_id, e.is_free, e.first_date, e.end_date FROM rtt_slug_fix f LEFT JOIN events e ON e.slug=f.new WHERE f.old IN (${part.map(() => "?").join(",")})`).bind(...part));
    }
    for (const r of await env.EVENTS_DB.batch(fx)) for (const row of r.results || []) {
      if (row.new && row.slug) { map.renames.set(row.old, row.new); map.set(row.new, { slug: row.new, status: row.status, event_id: row.event_id, is_free: row.is_free, first_date: row.first_date, end_date: row.end_date }); }
      else map.set(row.old, { slug: row.old, status: "gone", event_id: null });
    }
  }
  return map;
}
__name(lookupCards, "lookupCards");
// Point every link to a moved event page at its new address (cards, buttons, schema).
function renameSlugs(html, renames) {
  if (!renames || !renames.size) return html;
  let out = html;
  for (const [o, n] of renames) {
    out = out.split(`/christmas-events/${o}"`).join(`/christmas-events/${n}"`).split(`/christmas-events/${o}#`).join(`/christmas-events/${n}#`)
      .split(`/christmas-events/${o}?`).join(`/christmas-events/${n}?`).split(`data-rtt-evp="${o}"`).join(`data-rtt-evp="${n}"`);
  }
  return out;
}
__name(renameSlugs, "renameSlugs");
function pageCountsOf(html) {
  let n = 0, f = 0;
  for (const m of html.matchAll(CARD_RE)) { n++; if (/\bdata-xf-fl="[^"]*\bfree\b/.test(m[0])) f++; }
  return [n, f];
}
__name(pageCountsOf, "pageCountsOf");
async function savePageCounts(env, path, html, cardDb) {
  if (!env || !env.EVENTS_DB) return;
  const [n, f] = pageCountsOf(html);
  const slugs = [], missing = [];
  for (const m of html.matchAll(CARD_RE)) {
    const slug = cardSlug(html, m.index);
    if (slug) { slugs.push(slug); if (cardDb && !cardDb.has(slug)) missing.push(slug); }
    else { let nm = ""; try { nm = JSON.parse(attrOf(m[0], "data-cal").replace(/&quot;/g, '"').replace(/&amp;/g, "&")).n || ""; } catch (e) {} missing.push("no-page: " + (nm || attrOf(m[0], "id"))); }
  }
  await env.EVENTS_DB.prepare(`INSERT OR REPLACE INTO rtt_page_counts(page, events, free, not_in_db, missing, at, slugs) VALUES(?1,?2,?3,?4,?5,?6,?7)`)
    .bind(path, n, f, missing.length, JSON.stringify(missing.slice(0, 50)), new Date().toISOString(), JSON.stringify(slugs)).run();
}
__name(savePageCounts, "savePageCounts");
var CARD_RE = /<section class="rtt-pe-ride(?: [^"]*)?"([^>]*)>/g;
function lastDay(tag2) {
  const m = tag2.match(/data-cal="([^"]*)"/);
  if (!m) return "";
  try {
    const c = JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, "&"));
    let best = "";
    for (const r of c.d || []) {
      const x = r[3] || r[0] || "";
      if (x > best) best = x;
    }
    return best;
  } catch (e) {
    return "";
  }
}
__name(lastDay, "lastDay");
function attrOf(tag2, name) {
  const m = tag2.match(new RegExp(`\\b${name}="([^"]*)"`));
  return m ? m[1] : "";
}
__name(attrOf, "attrOf");
function sectionEnd(html, i) {
  const re = /<section\b|<\/section>/g;
  re.lastIndex = i + 1;
  let depth = 1, m;
  while (m = re.exec(html)) {
    depth += m[0] === "</section>" ? -1 : 1;
    if (!depth) return m.index + 10;
  }
  return -1;
}
__name(sectionEnd, "sectionEnd");
var PAST_CSS = "<style>.rtt-fp__h .rtt-fp__k--in.rtt-fp__k--past{color:#7a6f63}.rtt-fp__h--past~section.rtt-pe-ride img{filter:grayscale(.6)}</style>"; var PAST_N = {"en": "These events are over for this season. They stay listed here so you can see what happened and plan ahead for next year.", "de": "Diese Veranstaltungen sind für diese Saison vorbei. Sie bleiben hier stehen, damit ihr seht, was es gab, und fürs nächste Jahr planen könnt.", "fr": "Ces événements sont terminés pour cette saison. Ils restent affichés ici pour vous donner des idées pour l’année prochaine.", "es": "Estos eventos ya terminaron por esta temporada. Los dejamos aquí para que veas qué hubo y planifiques el próximo año.", "pt": "Estes eventos já terminaram nesta temporada. Continuam aqui para você ver o que aconteceu e planejar o próximo ano.", "it": "Questi eventi sono terminati per questa stagione. Restano qui per mostrarti cosa c’è stato e aiutarti a organizzare il prossimo anno.", "nl": "Deze evenementen zijn voorbij voor dit seizoen. Ze blijven hier staan, zodat je kunt zien wat er was en alvast kunt plannen voor volgend jaar."}; var PAST_H = {"en": "Events that already happened", "de": "Bereits vergangene Veranstaltungen", "fr": "Événements déjà passés", "es": "Eventos que ya pasaron", "pt": "Eventos que já aconteceram", "it": "Eventi già passati", "nl": "Evenementen die al voorbij zijn", "ru": "Прошедшие события", "uk": "Події, що вже відбулися", "ja": "終了したイベント", "ko": "종료된 행사", "pl": "Wydarzenia, które już się odbyły", "cs": "Akce, které už proběhly", "sk": "Podujatia, ktoré už prebehli", "hu": "Már lezajlott programok", "ro": "Evenimente care au avut deja loc", "hr": "Događanja koja su već prošla", "sl": "Dogodki, ki so se že zgodili", "da": "Arrangementer, der allerede er afholdt", "sv": "Evenemang som redan har ägt rum", "no": "Arrangementer som allerede er avholdt", "nb": "Arrangementer som allerede er avholdt", "fi": "Jo päättyneet tapahtumat", "el": "Εκδηλώσεις που έχουν ήδη γίνει", "et": "Juba toimunud üritused", "lv": "Jau notikušie pasākumi", "lt": "Jau įvykę renginiai", "is": "Viðburðir sem þegar hafa farið fram", "tr": "Sona eren etkinlikler", "zh": "已结束的活动"}; /* healing a page that already has a Past section (a copy saved back to Squarespace) rebuilds it instead of adding a second one */ var PAST_SEC_RE = /\n?<span class="rtt-fp__a" id="past-events"><\/span>\n?<h2 id="town-past-events"[^>]*>[\s\S]*?<\/h2>(?:<p class="rtt-fp__note">[^<]*<\/p>)?(?:<style>\.rtt-fp__h \.rtt-fp__k--in\.rtt-fp__k--past[^<]*<\/style>)?\n?/g, PAST_JUMP_RE = /<a href="#past-events" data-ke-skip>[^<]*<b>\d+<\/b><\/a>/g; function movePast(html, ended) { html = html.replace(PAST_SEC_RE, "\n").replace(PAST_JUMP_RE, ""); let out = html; const blocks = []; for (const c of ended) { if (!c.id) continue; const start = out.search(new RegExp(`<section class="rtt-pe-ride[^"]*" id="${c.id.replace(/[^\w-]/g, "")}"`)); if (start < 0) continue; const end = sectionEnd(out, start); if (end < 0) continue; blocks.push(out.slice(start, end)); out = out.slice(0, start) + out.slice(end).replace(/^\n/, ""); } if (!blocks.length) return { out: html, n: 0 }; let last = -1; for (const m of out.matchAll(CARD_RE)) last = m.index; const at = last < 0 ? -1 : sectionEnd(out, last); if (at < 0) return { out: html, n: 0 }; const lang = (html.match(/"inLanguage":"(?!en")([a-z]{2})/) || [])[1] || "en", t = PAST_H[lang] || PAST_H.en, pn = PAST_N[lang] || "", tail = lang === "en" ? (html.match(/<h2[^>]*class="rtt-fp__h[^"]*"[^>]*><span class="rtt-fp__k rtt-fp__k--in[^"]*">[^<]*<\/span>( [^<]*)<\/h2>/) || [])[1] || "" : "", hd = tail ? `<span class="rtt-fp__k rtt-fp__k--in rtt-fp__k--past">Past</span>${tail}` : `<span class="rtt-fp__k rtt-fp__k--in rtt-fp__k--past">${t}</span>`, jl = lang === "en" ? "Already happened" : t; out = out.slice(0, at) + `\n<span class="rtt-fp__a" id="past-events"></span>\n<h2 id="town-past-events" class="rtt-fp__h rtt-fp__h--past" data-n="${blocks.length}">${hd}</h2>${pn ? `<p class="rtt-fp__note">${pn}</p>` : ""}${PAST_CSS}\n` + blocks.join("\n") + out.slice(at); out = out.replace(/(<p class="rtt-fp__jump"[^>]*>(?:(?!<\/p>)[\s\S])*?)(<\/p>)/, (all, a, b) => a + `<a href="#past-events" data-ke-skip>${jl} <b>${blocks.length}</b></a>` + b); /* a town label whose events all moved to the Past section is left with no cards under it: drop it */ out = out.replace(/\n?<p class="rtt-fp__town">[^<]*<\/p>/g, (m, off, str) => { const rest = str.slice(off + m.length); const nc = rest.search(/<section class="rtt-pe-ride[" ]/), nb = rest.search(/<h2\b|<p class="rtt-fp__town">/); return nc >= 0 && (nb < 0 || nc < nb) ? m : ""; }); return { out, n: blocks.length }; } function healCity(html, today, pages, self, cardDb) {
  if (!html.includes('class="rtt-pe-ride')) return null;
  const cards = [];
  for (const m of html.matchAll(CARD_RE)) {
    const tag2 = m[1];
    cards.push({ start: m.index, id: attrOf(tag2, "id"), last: lastDay(tag2), fl: attrOf(tag2, "data-xf-fl").split(" "), ty: attrOf(tag2, "data-xf-ty").split(" "), slug: cardSlug(html, m.index), cal: firstDay(tag2) });
  }
  if (!cards.length) return null;
  const Fm0 = cards.filter((c) => c.fl.includes("free")).length; const dbx = cardDb ? applyCardDb(cards, cardDb) : null;
  const N0 = cards.length, F0 = cards.filter((c) => c.fl.includes("free")).length;
  const isOut = (c) => !!c.dbOut; const isEnded = (c) => !c.dbOut && !!(c.dbEnded || !c.dbKnown && c.last && c.last < today); /* an event that is over stays on the page and in every count; its card moves to the section at the bottom */
  let past = cards.filter(isOut);
  let live = cards.filter((c) => !isOut(c)); const seasonOver = !live.length || live.every(isEnded); if (!live.length) { past = []; live = cards; } const ended = seasonOver ? [] : live.filter(isEnded); /* season over: keep the cards, and make every count match them */
  const N2 = live.length, F = live.filter((c) => c.fl.includes("free")).length;
  if (!N2) return null;
  const head = html.slice(0, html.indexOf("</head>") + 1);
  const claimed = claimedCounts(
    [...head.matchAll(/<title>([^<]*)<\/title>|<meta (?:name|property|itemprop)="(?:description|og:title|og:description|twitter:title|twitter:description|name)" content="([^"]*)"/g)].map((m) => m[1] || m[2]).join(" | ")
  );
  const headStale = [...claimed.e].some((v) => v !== N2) || [...claimed.f].some((v) => v !== F);
  let linksStale = false;
  if (pages) {
    for (const m of html.matchAll(/<a href="(\/christmas-events\/[a-z0-9-]+)"[^>]*>(?:(?!<\/a>)[\s\S]){0,300}?(\d+) events?</g)) {
      const c = pages[m[1]];
      if (m[1] !== self && c && c[0] && c[0] !== toInt(m[2])) {
        linksStale = true;
        break;
      }
    }
  }
  const faqStale = [...html.matchAll(FAQ_TOTAL_RE)].some((m) => toInt(m[2]) !== N2 || toInt(m[4]) !== F); const uiStale = cityUiStale(html, cards.filter((c) => !(c.last && c.last < today)));
  /* always rewrite: an unchanged page still returns null at the end */
  const tc = tplClaims(html); const only = { e: /* @__PURE__ */ new Set([N0, ...claimed.e, ...tc.e]), f: /* @__PURE__ */ new Set([F0, Fm0, ...claimed.f, ...tc.f]), p: /* @__PURE__ */ new Set([N0 - F0, N0 - Fm0]) };
  const base = { e: N0, f: Fm0 };
  let out = html;
  const gone = new Set(past.map((c) => c.id));
  const liveSlugs = new Set(live.map((c) => c.slug).filter(Boolean));
  const goneSlugs = new Set(past.map((c) => c.slug).filter((x) => x && !liveSlugs.has(x)));
  for (const c of [...past].sort((a, b) => b.start - a.start)) {
    const end = sectionEnd(out, c.start);
    if (end > 0) out = out.slice(0, c.start) + out.slice(end);
  }
  if (gone.size) {
    out = out.replace(/<li\b[^>]*>(?:(?!<\/?li\b)[\s\S]){0,1500}?href="#([^"]+)"[\s\S]{0,1500}?<\/li>/g, (li, id) => gone.has(id) && !/<li\b/.test(li.slice(3)) ? "" : li);
  }
  out = out.replace(/<title>([^<]*)<\/title>/, (all, t) => `<title>${rewriteCounts(t, N2, F, null, base)}</title>`);
  out = out.replace(
    /(<meta (?:name|property|itemprop)="(?:description|og:title|og:description|twitter:title|twitter:description|name)" content=")([^"]*)(")/g,
    (all, a, t, b) => a + rewriteCounts(t, N2, F, null, base) + b
  );
  out = out.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (all, a, body, b) => {
    let j;
    try {
      j = JSON.parse(body);
    } catch (e) {
      return all;
    }
    let g = j["@graph"] || [j];
    const drop = /* @__PURE__ */ new Set();
    g = g.filter((x) => {
      if (x["@type"] !== "Event") return true;
      const id = String(x["@id"] || ""), u = String(x.url || "");
      const key = "ev-" + (id.split("#event-")[1] || "");
      const end = String(x.endDate || x.startDate || "").slice(0, 10);
      const us = u.replace(/^.*\/christmas-events\//, "").split(/[#?]/)[0];
      if (gone.has(key) || gone.has(u.split("#")[1]) || goneSlugs.has(us) || !seasonOver && end && end < today) {
        drop.add(id);
        return false;
      }
      return true;
    });
    const fix = /* @__PURE__ */ __name((o) => {
      if (Array.isArray(o)) return o.forEach(fix);
      if (!o || typeof o !== "object") return;
      if (o["@type"] === "ItemList" && Array.isArray(o.itemListElement)) {
        o.itemListElement = o.itemListElement.filter((e) => !(e.item && drop.has(e.item["@id"])));
        o.itemListElement.forEach((e, i) => {
          e.position = i + 1;
        });
        if ("numberOfItems" in o) o.numberOfItems = o.itemListElement.length;
        else if ("numberOfItems" in o) o.numberOfItems = o.itemListElement.length;
      }
      for (const k of ["name", "description", "headline", "text"]) if (typeof o[k] === "string") o[k] = rewriteCounts(o[k], N2, F, k !== "text" && /^(?:BlogPosting|Article|NewsArticle|WebPage)$/.test(o["@type"]) ? null : only, base);
      for (const v of Object.values(o)) if (v && typeof v === "object") fix(v);
    }, "fix");
    if (j["@graph"]) {
      j["@graph"] = g;
      fix(j["@graph"]);
    } else if (!g.length) return "";
    else fix(j);
    return a + JSON.stringify(j).replace(/</g, "\\u003c") + b;
  });
  if (dbx && dbx.flips.length) out = flipCards(out, dbx.flips); let movedPast = 0; if (ended.length) { const mp = movePast(out, ended); out = mp.out; movedPast = mp.n; }
  const has = /* @__PURE__ */ __name((attr, v) => live.filter((c) => !v || c[attr].includes(v)).length, "has");
  out = out.replace(/data-xf-total="\d+"/g, `data-xf-total="${N2}"`);
  out = out.replace(/(<p class="rtt-xf__count"[^>]*>)([^<]*?)(\d+)([^<]*<\/p>)/g, (all, a, x, n, b) => englishGrammar(a + x + N2 + b));
  out = out.replace(/(<button[^>]*data-xf-type="([^"]*)"[^>]*>(?:(?!<\/button>)[\s\S])*?<b>)(\d+)(<\/b>)/g, (all, a, v, n, b) => a + has("ty", v) + b);
  out = out.replace(/(<(?:button|a)[^>]*data-xf-flag="([^"]*)"[^>]*>(?:(?!<\/(?:button|a)>)[\s\S])*?<b>)(\d+)(<\/b>)/g, (all, a, v, n, b) => a + has("fl", v) + b);
  out = out.replace(/(<h2[^>]*\bdata-n=")(\d+)("[^>]*>)/g, (all, a, n, b, off) => {
    const rest = out.slice(off + all.length);
    const nxt = rest.search(/<h2\b[^>]*\bdata-n=/);
    const seg = nxt < 0 ? rest : rest.slice(0, nxt);
    return a + (seg.match(/<section class="rtt-pe-ride[" ]/g) || []).length + b;
  });
  out = healCityUi(out, live, N2, F); out = healFaqTotals(out, N2, F); if (movedPast) { const up = live.filter((c) => !isEnded(c)), uf = up.filter((c) => c.fl.includes("free")).length; out = out.replace(JUMP_RE, (all, a, kind, n, b) => a + (kind === "free" ? uf : up.length - uf) + b); }
  const delta = N0 - N2;
  if (delta > 0) {
    out = out.replace(/(<span class="rtt-ul__more"[^>]*>\+)(\d+)/g, (all, a, n) => a + Math.max(0, toInt(n) - delta));
    out = out.replace(/(<span class="rtt-ul__one"[^>]*>)(\d+)/g, (all, a, n) => a + Math.max(0, toInt(n) - delta));
  }
  const masks = [];
  if (pages) out = healCityLinks(out, pages, self, (x) => `\0${masks.push(x) - 1}\0`);
  const bodyAt = out.indexOf("</head>");
  const cm = maskCards(out); out = cm.out; const olds = [.../* @__PURE__ */ new Set([...only.e, ...only.f, ...only.p])].map(String);
  const parts = out.slice(bodyAt).split(/(<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>)/);
  for (let i = 0; i < parts.length; i += 2) {
    if (!olds.some((v) => parts[i].includes(v))) continue;
    parts[i] = parts[i].replace(/>([^<>]*\d[^<>]*)</g, (all, t) => olds.some((v) => t.includes(v)) ? ">" + rewriteCounts(t, N2, F, only, base) + "<" : all);
  }
  out = cm.restore(out.slice(0, bodyAt) + parts.join("")); /* the stored page carries a script that deletes finished events in the browser; they now stay, in their own section */ out = out.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, (s) => s.includes("data-rtt-expired") && s.includes("c.remove()") ? "" : s);
  out = out.replace(/\u0000(\d+)\u0000/g, (m0, i) => masks[+i]);
  return out === html ? null : out;
}
__name(healCity, "healCity");
var CITY_WORDS = [
  "cities",
  "Canadian cities",
  "cities across",
  "villes",
  "St\xE4dten",
  "St\xE4dte",
  "ciudades",
  "citt\xE0",
  "cidades",
  "steden",
  "byer",
  "st\xE4der",
  "kaupungissa",
  "kaupunkia",
  "v\xE1rosban",
  "v\xE1rosban",
  "miastach",
  "ora\u0219e",
  "\u043C\u0456\u0441\u0442\u0430\u0445",
  "\u03C0\u03CC\u03BB\u03B5\u03B9\u03C2",
  "gradova",
  "linnas",
  "pils\u0113t\u0101s",
  "miestuose",
  "mest\xE1ch",
  "mestih",
  "b\xE6jum",
  "st\xF6\xF0um",
  "towns and cities"
];
var C_RE = new RegExp(`(^|[^\\d.,:/-])${NUM}(?=${SP}(?:${CITY_WORDS.join("|")})(?![\\w-]))`, "g");
var JA_CITY_RE = /(\d+)(の都市)/g;
function dropPastItems(html, today) {
  return html.replace(/<li\b([^>]*\bdata-cal="[^"]*"[^>]*)>[\s\S]*?<\/li>/g, (li, attrs) => {
    const last = lastDay(attrs);
    return last && last < today ? "" : li;
  });
}
__name(dropPastItems, "dropPastItems");
function healGuide(html, today, live, path) {
  let g = live && live.guides && live.guides[path];
  if (!g || !g.e) return null;
  const pages = live.pages || {};
  {
    // The guide's totals are the sum of the city pages it links to (in its own state or country), so they always
    // match the city counts it shows.
    const listed = new Set(), cities = live.cities || {};
    const body = html.slice(html.indexOf("</head>"));
    for (const m of body.matchAll(/href="(\/christmas-events\/[a-z0-9-]+)(?:#[^"]*)?"/g)) {
      const q = m[1], c = cities[q];
      if (q === path || !pages[q] || !c) continue;
      if (g.kind === "state" ? c[4] === path : g.kind === "country" ? c[3] === g.name : true) listed.add(q);
    }
    if (listed.size) {
      let e = 0, f = 0;
      for (const p of listed) { e += pages[p][0] || 0; f += pages[p][1] || 0; }
      if (e > 0) g = { ...g, e, f };
    }
  }
  FMT_SEP = /^\/christmas-events\/(?:weihnachten|navidad|natal|natale|kerst)-/.test(path) ? "." : /^\/christmas-events\/(?:noel|activites)-/.test(path) ? "\u202f" : /^\/christmas-events\/novyy-god-/.test(path) ? "\u00a0" : ","; const g1 = g, g0 = live.guides[path] || g; if (live.countSource === "db" && g0.c > 0 && (g.kind === "state" ? g0.c > 1 : g.kind === "country" && (/^\/christmas-events\/christmas-in-[a-z-]+-with-kids$/.test(path) || ((live.countries || {})[g.name] || {}).guide === path || !Object.entries(live.guides).some(([q, x]) => q !== path && x.kind === "country" && x.name === g.name && (x.c > g0.c || x.c === g0.c && x.e > g0.e))))) { /* the main guide for a country or state gives the unique events in all of it, the same figure the hub shows; a guide for one language edition keeps the total of the cities it covers */ let r = null; if (g.kind === "country") r = (live.countries || {})[g.name]; else { const by = {}; for (const [q, c] of Object.entries(live.cities || {})) if (c[4] === path) { const s = q.slice(q.lastIndexOf("-") + 1); by[s] = (by[s] || 0) + 1; } const top = Object.keys(by).sort((x, y) => by[y] - by[x])[0]; r = top ? (live.regions || {})["US-" + top.toUpperCase()] : null; } if (r && r.events > 0) { let big = 0; for (const m of html.matchAll(/href="(\/christmas-events\/[a-z0-9-]+)(?:#[^"]*)?"/g)) { const c = pages[m[1]], ci = (live.cities || {})[m[1]]; if (c && ci && m[1] !== path && (g.kind === "state" ? ci[4] === path : ci[3] === g.name) && c[0] > big) big = c[0]; } const e = Math.max(r.events, big); g = { ...g, e, f: Math.min(r.free || 0, e), c: r.cities_with_events > 0 ? r.cities_with_events : g.c }; } } /* only the totals this page states for itself are rewritten; counts for one city, one kind of event or one date are left alone */ const gHead = html.slice(0, html.indexOf("</head>")); const gCl = claimedCounts([...gHead.matchAll(/<title>([^<]*)<\/title>|<meta (?:name|property|itemprop)="(?:description|og:title|og:description|twitter:title|twitter:description|name)" content="([^"]*)"/g)].map((m) => m[1] || m[2]).join(" | ") + " | " + ((html.match(/<p class="rtt-post__lede">([\s\S]*?)<\/p>/) || [])[1] || "").replace(/<[^>]+>/g, " ")); const gOk = (v) => v > 0 && (v < 1900 || v > 2100); const gOnly = { e: new Set([g0.e, g1.e, ...gCl.e].filter(gOk)), f: new Set([g0.f, g1.f, ...gCl.f].filter(gOk)), p: new Set([g0.e - g0.f, g1.e - g1.f].filter(gOk)) }; /* sentences whose own count was overwritten with the page total in the stored page: put the city count back where it is known, and say "many" or "some" where the real count is not known */ const gBy = {}; for (const [q, c] of Object.entries(live.cities || {})) if (pages[q] && (g.kind === "state" ? c[4] === path : g.kind === "country" ? c[3] === g.name : false)) gBy[c[2]] = pages[q]; const gYear = (gHead.match(/<title>[^<]*\b(20\d\d)\b/) || [])[1] || "2026"; const gs = (t) => !/\d/.test(t) ? t : t.replace(/(\d[\d,.]*)( events? in and around )([^,.<"]{2,40}?)(, led by[^<"]{0,300}?)(\d+)( of them (?:are|is) free)/g, (m, n, a, city, mid, f, b) => { const k = gBy[city.trim()]; return k ? k[0] + (k[0] === 1 ? "\u0002 event in and around " : "\u0002 events in and around ") + city + mid + k[1] + (k[1] === 1 ? "\u0002 of them is free" : "\u0002 of them are free") : m; }).replace(/(\d[\d,.]*)\u0002?( events? in and around )([^,.<"]{2,40}?)(?=, led by)/g, (m, n, a, city) => { const k = gBy[city.trim()]; return k ? k[0] + (k[0] === 1 ? "\u0002 event in and around " : "\u0002 events in and around ") + city : m; }).replace(/( confirmed for )(\d+)(?= (?:are|is) free)/g, (m, a, n) => /^(?:19|20)\d\d$/.test(n) ? m : a + gYear).replace(/(^|[^\d.,:\/-])(\d[\d,.]*)(?= Christmas events in [^.<"]{2,60}? this season include a visit with Santa)/g, (m, pre, n) => gOnly.e.has(toInt(n)) ? pre + "Many" : m).replace(/(Yes, )(\d[\d,.]*)(?= events run on Christmas Eve or later)/g, (m, a, n) => gOnly.e.has(toInt(n)) ? a + "some" : m).replace(/(\bFor )(\d[\d,.]*)(?= of the \d[\d,.]* Christmas events for kids in [^.<"]{2,60}?, yes: they sell tickets)/g, (m, a, n) => g.e !== g1.e ? a + "many" : m); let out = dropPastItems(html, today);
  const items = (out.match(/\bdata-xf-ty="/g) || []).length;
  const masks = [];
  const mask = /* @__PURE__ */ __name((s) => `\0${masks.push(s) - 1}\0`, "mask");
  out = out.replace(/<h2 id="city-[^"]*"[^>]*>[\s\S]*?(?=<h2\b|<\/article>|$)/g, (sec) => {
    const m = sec.match(/href="(\/christmas-events\/[a-z0-9-]+)(?:#[^"]*)?"/);
    const c = m && pages[m[1]];
    if (!c) return mask(sec);
    return mask(healCityLinks(rewriteCounts(sec, c[0], c[1]), pages, path, (x) => x));
  });
  out = out.replace(/<li class="rtt-rc">[\s\S]*?<\/li>/g, (li) => {
    const m = li.match(/href="(\/christmas-events\/[a-z0-9-]+)"/);
    const c = m && pages[m[1]];
    return mask(c && c[0] ? rewriteCounts(li, c[0], c[1]) : li);
  });
  out = healCityLinks(out, pages, path, mask);
  out = out.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (all, a, body, b) => {
    let j;
    try {
      j = JSON.parse(body);
    } catch (e) {
      return mask(all);
    }
    const walk = /* @__PURE__ */ __name((o, E, F) => {
      if (Array.isArray(o)) return o.forEach((x) => walk(x, E, F));
      if (!o || typeof o !== "object") return;
      const u = String(o.url || o["@id"] || "");
      const p = u.replace("https://www.rallytakesthetrain.com", "").split("#")[0];
      const c = pages[p];
      const [e, f] = c && c[0] && p !== path ? c : [E, F];
      for (const k of ["name", "description", "headline", "text"]) {
        if (typeof o[k] !== "string") continue;
        let s = c && c[0] && p !== path ? rewriteCounts(o[k], e, f) : rewriteCounts(gs(o[k]), e, f, gOnly).split("\u0002").join("");
        if (p === path || !c) s = s.replace(C_RE, (m0, pre, n) => pre + fmtLike(n, g.c));
        s = s.replace(/\((\d+) events?\)/, (m0, n) => `(${e} ${e === 1 ? "event" : "events"})`);
        o[k] = s;
      }
      for (const v of Object.values(o)) if (v && typeof v === "object") walk(v, e, f);
    }, "walk");
    const before = JSON.stringify(j);
    walk(j, g.e, g.f);
    const after = JSON.stringify(j);
    return mask(after === before ? all : a + after.replace(/</g, "\\u003c") + b);
  });
  if (items) {
    out = out.replace(/data-xf-total="\d+"/g, `data-xf-total="${items}"`);
    out = out.replace(/(<p class="rtt-xf__count"[^>]*>)([^<]*?)(\d+)([^<]*<\/p>)/g, (all, a, x, n, b) => mask(a + x + items + b));
  }
  out = out.replace(/<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>/g, mask);
  const fixText = /* @__PURE__ */ __name((t) => rewriteCounts(gs(t), g.e, g.f, gOnly).split("\u0002").join("").replace(C_RE, (m0, pre, n) => pre + fmtLike(n, g.c)).replace(JA_CITY_RE, (m0, n, b) => g.c + b).replace(/(^|[^\d.,:\/-])\d+(?= Cities\b)/g, (m0, pre) => pre + g.c), "fixText");
  out = out.replace(/<title>([^<]*)<\/title>/, (all, t) => `<title>${fixText(t)}</title>`);
  out = out.replace(
    /(<meta (?:name|property|itemprop)="(?:description|og:title|og:description|twitter:title|twitter:description|name)" content=")([^"]*)(")/g,
    (all, a, t, b) => a + fixText(t) + b
  );
  const bodyAt = out.indexOf("</head>");
  out = out.slice(0, bodyAt) + out.slice(bodyAt).replace(/>([^<>]*\d[^<>]*)</g, (all, t) => ">" + fixText(t) + "<");
  out = out.replace(/\u0000(\d+)\u0000/g, (m0, i) => masks[+i]);
  return out === html ? null : out;
}
__name(healGuide, "healGuide");

// src/services.js
var SERVICES_HUB = "/christmas-eve-services-near-me";
var SERVICE_COLLECTIONS = [
  "christmas-eve-services",
  "christmas-eve-services-canada",
  "christmas-eve-services-uk",
  "christmas-eve-services-australia",
  "christmas-eve-services-in-ireland",
  "christmas-eve-reihai-japan",
  "gottesdienste-heiligabend-deutschland",
  "misa-de-nochebuena-mexico",
  "pasterka-wigilia-polska",
  "slujbe-de-craciun-romania",
  "misa-del-gallo-espana",
  "messes-de-noel-france",
  "missa-do-galo-brasil",
  "messes-de-noel-quebec-canada",
  "messe-vigilia-di-natale-italia"
];
function isServicesPath(path) {
  if (path === SERVICES_HUB) return true;
  const c = path.split("/")[1];
  return SERVICE_COLLECTIONS.includes(c);
}
__name(isServicesPath, "isServicesPath");
function servicesHealerFor(path, sv) {
  if (!sv || !sv.total) return null;
  if (path === SERVICES_HUB) return "svhub";
  if (sv.guides && sv.guides[path]) return "svguide";
  return null;
}
__name(servicesHealerFor, "servicesHealerFor");
var DOT = /^\/(?:gottesdienste|misa-|pasterka|slujbe|missa-|messe-vigilia)/;
var SPACE = /^\/messes-de-noel/;
var SEP = ",";
function sepFor(path) {
  return DOT.test(path || "") ? "." : SPACE.test(path || "") ? "\u202F" : ",";
}
__name(sepFor, "sepFor");
function fmtLike2(old, n) {
  const s = String(n);
  if (n < 1e3) return s;
  const sep = (String(old).match(/[,.  ]/) || [""])[0] || SEP;
  return s.replace(/\B(?=(\d{3})+(?!\d))/g, sep);
}
__name(fmtLike2, "fmtLike");
var N = "(\\d{1,3}(?:[,.  ]\\d{3})+|\\d+)";
function slugPath(s) {
  s = String(s || "").trim();
  if (!s) return "";
  s = s.includes(":") && !s.startsWith("/") ? s.slice(s.indexOf(":") + 1) : s;
  return s.startsWith("/") ? s.replace(/\/$/, "") : "/christmas-eve-services/" + s;
}
__name(slugPath, "slugPath");
function hubCountries(html) {
  const m = html.match(/<script type="application\/json" id="xn-data">([\s\S]*?)<\/script>/);
  try {
    return (JSON.parse(m[1]).c || []).map((c) => ({ name: c[1], guide: c[4] }));
  } catch (e) {
    return [];
  }
}
__name(hubCountries, "hubCountries");
function healServicesHub(html, sv) {
  SEP = ",";
  const T = sv.total, G = sv.guides || {}, C = sv.cities || {};
  const SV = !!T.services;
  let out = html;
  out = out.replace(/(<script type="application\/json" id="xn-data">)([\s\S]*?)(<\/script>)/, (all, a, body, b) => {
    let D;
    try {
      D = JSON.parse(body);
    } catch (e) {
      return all;
    }
    for (const c of D.c || []) {
      const g = G[slugPath(c[4])];
      if (g) {
        c[5] = g.cities;
        c[6] = g.cw;
        c[7] = g.services || 0;
      }
    }
    for (const cc of Object.keys(D.r || {})) {
      for (const row of (D.r[cc] || [])[1] || []) {
        const g = G[slugPath(row[2])];
        if (g) {
          row[3] = SV ? g.services || 0 : g.churches;
          row[4] = g.cities;
        }
      }
    }
    for (const p of D.p || []) {
      let best = -1;
      for (const s of String(p[6] || "").split(",")) {
        const x = C[slugPath(s)];
        const v = x ? SV ? x[3] || 0 : x[0] : -1;
        if (v > best) best = v;
      }
      if (best >= 0) p[5] = best;
    }
    return a + JSON.stringify(D).replace(/</g, "\\u003c") + b;
  });
  const m = out.match(/<script type="application\/json" id="xn-data">[\s\S]*?<\/script>/);
  const keep = m ? m[0] : "";
  let t = m ? out.replace(keep, "\0XN\0") : out;
  t = t.replace(
    new RegExp('(<a class="xn-row" href="([^"]+)"[^>]*>[\\s\\S]{0,400}?<span class="rtt-sr">, )' + N + "( cit(?:y|ies), )" + N + '( churche?s?</span>[\\s\\S]{0,200}?aria-hidden="true">)' + N + "( cit(?:y|ies))", "g"),
    (all, a, href, c1, b, ch2, d, c2, e) => {
      const g = G[href.replace(/\/$/, "")];
      if (!g) return all;
      if (SV && g.services) {
        const w = g.services === 1 ? "service" : "services";
        return a + fmtLike2("1,000", g.services) + " " + w + ", " + fmtLike2(c1, g.cities) + (g.cities === 1 ? " city" : " cities") + d.replace(/^ churche?s?/, "") + fmtLike2("1,000", g.services) + " " + w;
      }
      return a + fmtLike2(c1, g.cities) + b.replace(/cit(?:y|ies)/, g.cities === 1 ? "city" : "cities") + fmtLike2(ch2, g.churches) + d.replace(/churche?s?/, g.churches === 1 ? "church" : "churches") + fmtLike2(c2, g.cities) + e.replace(/cit(?:y|ies)/, g.cities === 1 ? "city" : "cities");
    }
  );
  t = t.replace(
    new RegExp("(<summary>[^<]*<span>)" + N + '( cit(?:y|ies)</span></summary><div class="xn-az__in"><p class="xn-az__st"><a href="([^"]+)")', "g"),
    (all, a, n2, b, href) => {
      const g = G[href.replace(/\/$/, "")];
      return g ? a + fmtLike2(n2, g.cities) + b.replace(/cit(?:y|ies)/, g.cities === 1 ? "city" : "cities") : all;
    }
  );
  const ch = T.churches, ci = T.cities, cw = T.cw, tm = T.timed, nsv = T.services || 0;
  const rep = /* @__PURE__ */ __name((re, f) => {
    t = t.replace(re, f);
  }, "rep");
  const n = /* @__PURE__ */ __name((x) => fmtLike2("1,000", x), "n");
  if (nsv) {
    const plus = nsv >= 1e3 ? n(Math.floor(nsv / 1e3) * 1e3) + "+" : n(nsv);
    rep(
      /(<title>|<meta property="og:title" content="|<meta name="twitter:title" content=")Christmas Eve Services Near Me 2026: [^<"]*/g,
      (all, a) => `${a}Christmas Eve Services Near Me 2026: ${plus} Services by City`
    );
    rep(
      /(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")(?:[\d,]+ Christmas Eve services at [\d,]+ churches: )?Christmas Eve 2026 service times by city/g,
      (all, a) => `${a}${n(nsv)} Christmas Eve services at ${n(ch)} churches: Christmas Eve 2026 service times by city`
    );
    rep(
      new RegExp("(?:" + N + " Christmas Eve services, from family services and candlelight services to midnight Masses|Family services, candlelight services and midnight Masses) at " + N + " churches in " + N + " cities", "g"),
      () => `${n(nsv)} Christmas Eve services, from family services and candlelight services to midnight Masses, at ${n(ch)} churches in ${n(ci)} cities`
    );
    rep(/<ul class="xn-stat"([^>]*)>[\s\S]*?<\/ul>/, (all, at) => `<ul class="xn-stat"${at}><li><b>${n(nsv)}</b>Christmas Eve services</li><li><b>${n(ch)}</b>churches</li><li><b>${n(ci)}</b>cities</li></ul>`);
    rep(
      new RegExp("(?:" + N + " )?(Christmas Eve 2026 services at )" + N + "( churches in )" + N + "( cities in )", "g"),
      (all, o, b, c, d, e, f) => `${n(nsv)} ${b}${n(ch)}${d}${n(ci)}${f}`
    );
    rep(
      new RegExp('(<p>|"text":")(?:' + N + " Christmas Eve services at )?" + N + "( churches in )" + N + "( cities across )", "g"),
      (all, a, b, c, d, e, f) => `${a}${n(nsv)} Christmas Eve services at ${n(ch)}${d}${n(ci)}${f}`
    );
    rep(/(How many )cities and churches( are listed\?)/g, "$1services, churches and cities$2");
    rep(/plural\((p\.n|hot\.p\.n), 'church', 'churches'\)/g, "plural($1, 'service', 'services')");
    rep(/plural\((x\.events|r\.events), 'church', 'churches'\)/g, "($1 ? plural($1, 'service', 'services') : 'Times coming soon')");
    rep(/cities: a\[5\], live: a\[6\], regs:/g, "cities: a[5], live: a[6], sv: a[7] || 0, regs:");
    rep(
      /plural\(n, 'city', 'cities'\), 'xn-cta--place'\)/g,
      "((x.t === 'c' ? x.sv : x.events) ? plural(x.t === 'c' ? x.sv : x.events, 'service', 'services') : plural(n, 'city', 'cities')), 'xn-cta--place')"
    );
    rep(/'church with Christmas Eve services', 'churches with Christmas Eve services'/g, "'Christmas Eve service posted', 'Christmas Eve services posted'");
    rep(/Cities with the most churches listed/g, "Cities with the most services posted");
    rep(new RegExp(N + "( Christmas Eve lights)", "g"), () => `${n(nsv)} Christmas Eve services`);
    rep(/Every light is a city with its own Christmas Eve services page\./g, `Every light is a city: ${n(ci)} cities, each with its own Christmas Eve services page.`);
    rep(new RegExp("(>|')" + N + " cities in (\\d+) countries\\. Type your city", "g"), (all, a, o, k) => `${a}${n(nsv)} Christmas Eve services in ${n(ci)} cities across ${k} countries. Type your city`);
    rep(new RegExp("(Yes\\. )" + N + "( churches in )" + N + "( cities in )([A-Z][^<.,;]*?)( are listed)", "g"), (all, a, c1, b, c2, d, name, e) => {
      const g = G[slugPath((hubCountries(out).find((c) => c.name === name) || {}).guide)];
      return g && g.services ? `${a}${n(g.services)} Christmas Eve services at ${n(g.churches)}${b}${n(g.cities)}${d}${name}${e}` : all;
    });
  }
  const byName = {};
  for (const c of hubCountries(out)) byName[c.name] = G[slugPath(c.guide)];
  rep(new RegExp(N + "( churches in )" + N + "( cities in )([A-Z][^<.,;]*?)( are listed)", "g"), (all, a, b, c, d, name, e) => {
    const g = byName[name];
    return g ? fmtLike2(a, g.churches) + b + fmtLike2(c, g.cities) + d + name + e : all;
  });
  rep(new RegExp(N + "( churches in )" + N + "( cities(?: across| in the United States))", "g"), (all, a, b, c, d) => fmtLike2(a, ch) + b + fmtLike2(c, ci) + d);
  rep(new RegExp("(<b>)" + N + "(</b>\\s*cities)", "g"), (all, a, n2, b) => a + fmtLike2(n2, ci) + b);
  rep(new RegExp("(<b>)" + N + "(</b>\\s*churches)", "g"), (all, a, n2, b) => a + fmtLike2(n2, ch) + b);
  rep(new RegExp(N + "( cities in \\d+ countries)", "g"), (all, n2, b) => fmtLike2(n2, ci) + b);
  rep(new RegExp(N + "( Christmas Eve lights)", "g"), (all, n2, b) => fmtLike2(n2, ci) + b);
  rep(new RegExp("(each of the )" + N + "( cities)", "g"), (all, a, n2, b) => a + fmtLike2(n2, ci) + b);
  rep(new RegExp(N + "( cities with Christmas Eve services listed)", "g"), (all, n2, b) => fmtLike2(n2, ci) + b);
  rep(new RegExp("(All )" + N + "( cities)", "g"), (all, a, n2, b) => a + fmtLike2(n2, ci) + b);
  rep(new RegExp(N + "( with 2026 service times)", "g"), (all, n2, b) => fmtLike2(n2, cw) + b);
  rep(new RegExp(N + "( of our )" + N + "( cities)", "g"), (all, a, b, c, d) => fmtLike2(a, cw) + b + fmtLike2(c, ci) + d);
  rep(new RegExp(N + "( churches have posted)", "g"), (all, n2, b) => fmtLike2(n2, tm) + b);
  out = m ? t.replace("\0XN\0", () => keep) : t;
  return out === html ? null : out;
}
__name(healServicesHub, "healServicesHub");
var CHURCH = "(?:churches|church|Kirchen|Kirche|\xE9glises|\xE9glise|iglesias|iglesia|igrejas|igreja|chiese|chiesa|ko\u015Bcio\u0142\xF3w|ko\u015Bcio\u0142y|ko\u015Bci\xF3\u0142|ko\u015Bciele|parafii|parafie|biserici|biseric\u0103|\u6559\u4F1A)";
var CITY = "(?:cities|city|towns|St\xE4dten|Stadt|Orten|Ort|villes|ville|ciudades|ciudad|cidades|cidade|citt\xE0|miastach|miast|miasta|mie\u015Bcie|ora\u0219e|ora\u0219|localit\u0103\u021Bi|\u90FD\u5E02|\u5E02\u533A\u753A\u6751)";
var QUAL = "(?:\\s+[A-Za-z\xC0-\xFF\u0100-\u017E\u0410-\u044F'-]+){0,2}";
var PAIR = new RegExp(N + "(" + QUAL + "\\s*" + CHURCH + "[^<>.\u3002\\d]{0,40}?)" + N + "(\\s*" + CITY + ")(?![A-Za-z\xC0-\xFF])", "g");
var TIMED = new RegExp(N + "((?: of them)? (?:have|has) (?:confirmed|posted) (?:their )?2026)", "g");
var ROW = new RegExp('(<a href="([^"]+)"[^>]*>)([^<]*</a>\\s*</th>\\s*<td>)' + N + "(</td>\\s*<td>)" + N + "(</td>)", "g");
var CHIP = new RegExp('(<a href="([^"]+)"[^>]*><b>[^<]*</b><span>)' + N + "(\\s*" + CHURCH + ")(</span>)", "g");
var SING = { churches: "church", Kirchen: "Kirche", "\xE9glises": "\xE9glise", iglesias: "iglesia", igrejas: "igreja", chiese: "chiesa", biserici: "biseric\u0103" };
var PLUR = Object.fromEntries(Object.entries(SING).map(([a, b]) => [b, a]));
function agree(n, w) {
  return w.replace(/[A-Za-zÀ-ÿăâîșțĂÂÎȘȚ]+$/, (word) => n === 1 ? SING[word] || word : PLUR[word] || word);
}
__name(agree, "agree");
function healServicesGuide(html, sv, path) {
  const g = sv.guides[path];
  if (!g) return null;
  SEP = sepFor(path);
  const C = sv.cities || {}, D = sv.denoms || {};
  const isDenom = !!g.denom;
  const parts = html.split(/(<script(?![^>]*ld\+json)[^>]*>[\s\S]*?<\/script>|<style[^>]*>[\s\S]*?<\/style>)/);
  for (let i = 0; i < parts.length; i += 2) {
    let t = parts[i];
    if (!/\d/.test(t)) continue;
    const rowOf = /* @__PURE__ */ __name((href) => {
      const u = href.replace(/^https?:\/\/[^/]+/, "");
      const p = u.split("#")[0].replace(/\/$/, "");
      const frag = (u.split("#")[1] || "").replace(/^t-/, "");
      if (frag) {
        const x = C[p] && C[p][2] && C[p][2][frag];
        if (x) return x;
        return isDenom ? (g.rows || {})[p] || null : null;
      }
      if (isDenom) return (g.rows || {})[p] || null;
      if (D[p]) return D[p];
      return C[p] || null;
    }, "rowOf");
    t = t.replace(CHIP, (all, a, href, n, w, b) => {
      const v = rowOf(href);
      if (!v) return all;
      if (v[3] && /church/.test(w) && !href.includes("#")) return a + fmtLike2(n, v[3]) + (v[3] === 1 ? " service" : " services") + b;
      return a + fmtLike2(n, v[0]) + agree(v[0], w) + b;
    });
    t = t.replace(ROW, (all, a, href, mid, n, b, m, c) => {
      const v = rowOf(href);
      return v ? a + mid + fmtLike2(n, v[0]) + b + fmtLike2(m, v[1]) + c : all;
    });
    if (g.services && !isDenom) {
      t = t.replace(
        new RegExp("(?:" + N + " Christmas Eve services at )?" + N + "( churches listed in )", "g"),
        (all, o, n, rest) => `${fmtLike2(n, g.services)} Christmas Eve services at ${n}${rest}`
      );
    }
    t = t.replace(PAIR, (all, a, mid, b, c, off, str) => {
      return fmtLike2(a, g.churches) + mid + fmtLike2(b, g.cities) + c;
    });
    t = t.replace(TIMED, (all, n, rest) => fmtLike2(n, g.timed) + rest);
    parts[i] = t;
  }
  const out = parts.join("");
  return out === html ? null : out;
}
__name(healServicesGuide, "healServicesGuide");
function runServicesHealer(kind, html, sv, path) {
  if (kind === "svhub") return healServicesHub(html, sv);
  if (kind === "svguide") return healServicesGuide(html, sv, path);
  return null;
}
__name(runServicesHealer, "runServicesHealer");

// src/index.js
var SOURCES = [
  "https://raw.githubusercontent.com/stridematt/sitemaps/main/tools/clusters.json",
  "https://sitemaps.rallytakesthetrain.com/tools/clusters.json"
];
var SAVED_KEY = "https://rtt-hreflang.internal/clusters.json";
var REFRESH_MS = 5 * 60 * 1e3;
var SITEMAP_PATH = "/hreflang-sitemap.xml";
var state = { index: null, text: null, at: 0, refreshing: null };
var EDGE_TTL = {
  "200-299": 300,
  // 5 minutes
  "300-399": 300,
  // redirects
  "404": 60,
  "400-403": -1,
  // never store
  "405-599": -1
};
var BYPASS_COOKIES = /(?:^|;\s*)(?:SiteUserInfo|SiteUserSecureAuthToken|siteUserCrumb|_acloggedin|hasCart|Locked|SQ_LANGUAGE_SESSION)=/i;
var BYPASS_PARAMS = /* @__PURE__ */ new Set(["format", "nochrome", "preview", "password", "ss_preview", "author"]);
var TRACKING_PARAM = /^(?:utm_[a-z]+|fbclid|gclid|gbraid|wbraid|dclid|msclkid|ttclid|twclid|igshid|li_fat_id|mc_cid|mc_eid|_ga|_gl|srsltid)$/i;
function cachePlan(request) {
  if (request.method !== "GET" && request.method !== "HEAD") return null;
  if (request.headers.has("authorization")) return null;
  if (BYPASS_COOKIES.test(request.headers.get("cookie") || "")) return null;
  const url = new URL(request.url);
  for (const k of url.searchParams.keys()) if (BYPASS_PARAMS.has(k.toLowerCase())) return null;
  let changed = false;
  for (const k of [...url.searchParams.keys()]) {
    if (TRACKING_PARAM.test(k)) {
      url.searchParams.delete(k);
      changed = true;
    }
  }
  return { url: changed ? url.toString() : request.url };
}
__name(cachePlan, "cachePlan");
function originFetch(request) {
  const plan = cachePlan(request);
  if (!plan) return fetch(request);
  const req = plan.url === request.url ? request : new Request(plan.url, request);
  return fetch(req, { cf: { cacheEverything: true, cacheTtlByStatus: EDGE_TTL } });
}
__name(originFetch, "originFetch");
function forBrowser(resp) {
  const r = new Response(resp.body, resp);
  r.headers.set("cache-control", "no-cache");
  return r;
}
__name(forBrowser, "forBrowser");
function escapeXml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
__name(escapeXml, "escapeXml");
function normPath(p) {
  return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
}
__name(normPath, "normPath");
function valid(data) {
  return data && Array.isArray(data.clusters) && data.clusters.length > 0;
}
__name(valid, "valid");
function buildIndex(data) {
  const byPath = /* @__PURE__ */ new Map();
  for (const c of data.clusters) {
    let links = "";
    for (const p of c.pages) {
      for (const code of p.hreflang) links += `<link rel="alternate" hreflang="${code}" href="${escapeXml(p.url)}">`;
    }
    links += `<link rel="alternate" hreflang="x-default" href="${escapeXml(c.x_default)}">`;
    for (const p of c.pages) {
      const lang = p.hreflang.find((h) => h.includes("-")) || p.hreflang[0];
      byPath.set(normPath(new URL(p.url).pathname), { lang, links });
    }
  }
  return { data, byPath, sitemap: null };
}
__name(buildIndex, "buildIndex");
function buildSitemap(data) {
  const out = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'
  ];
  for (const c of data.clusters) {
    const alts = [];
    for (const p of c.pages) for (const code of p.hreflang) alts.push([code, p.url]);
    alts.push(["x-default", c.x_default]);
    for (const p of c.pages) {
      out.push("  <url>", `    <loc>${escapeXml(p.url)}</loc>`);
      for (const [code, url] of alts) {
        out.push(`    <xhtml:link rel="alternate" hreflang="${code}" href="${escapeXml(url)}"/>`);
      }
      out.push("  </url>");
    }
  }
  out.push("</urlset>");
  return out.join("\n") + "\n";
}
__name(buildSitemap, "buildSitemap");
async function loadText() {
  for (const src of SOURCES) {
    try {
      const r = await fetch(src, { cf: { cacheTtl: 300, cacheEverything: true } });
      if (r.ok) return { text: await r.text(), fresh: true };
    } catch (e) {
    }
  }
  try {
    const r = await caches.default.match(SAVED_KEY);
    if (r) return { text: await r.text(), fresh: false };
  } catch (e) {
  }
  return null;
}
__name(loadText, "loadText");
function refresh(ctx) {
  if (state.refreshing) return state.refreshing;
  state.refreshing = (async () => {
    try {
      const got = await loadText();
      if (got && got.text !== state.text) {
        const data = JSON.parse(got.text);
        if (valid(data)) {
          state.index = buildIndex(data);
          state.text = got.text;
          if (got.fresh) {
            const saved = new Response(got.text, { headers: { "cache-control": "public, max-age=2592000", "content-type": "application/json" } });
            ctx.waitUntil(caches.default.put(SAVED_KEY, saved).catch(() => {
            }));
          }
        }
      }
    } catch (e) {
    } finally {
      state.at = Date.now();
      state.refreshing = null;
    }
  })();
  return state.refreshing;
}
__name(refresh, "refresh");
async function getIndex(ctx) {
  if (!state.index) {
    await refresh(ctx);
  } else if (Date.now() - state.at > REFRESH_MS) {
    ctx.waitUntil(refresh(ctx));
  }
  return state.index;
}
__name(getIndex, "getIndex");
var LIVE_SOURCES = [
  "https://raw.githubusercontent.com/stridematt/sitemaps/main/tools/truth/live.json",
  "https://sitemaps.rallytakesthetrain.com/tools/truth/live.json"
];
var LIVE_SAVED = "https://rtt-hreflang.internal/live.json";
var lstate = { data: null, text: null, at: 0, refreshing: null };
function refreshLive(ctx) {
  if (lstate.refreshing) return lstate.refreshing;
  lstate.refreshing = (async () => {
    try {
      let text = null, fresh = false;
      for (const src of LIVE_SOURCES) {
        try {
          const r = await fetch(src, { cf: { cacheTtl: 300, cacheEverything: true } });
          if (r.ok) {
            text = await r.text();
            fresh = true;
            break;
          }
        } catch (e) {
        }
      }
      if (!text) {
        try {
          const r = await caches.default.match(LIVE_SAVED);
          if (r) text = await r.text();
        } catch (e) {
        }
      }
      if (text && text !== lstate.text) {
        const d = JSON.parse(text);
        if (d && d.total && d.cities) {
          lstate.data = d;
          lstate.text = text;
          if (fresh) ctx.waitUntil(caches.default.put(LIVE_SAVED, new Response(text, { headers: { "cache-control": "public, max-age=2592000" } })).catch(() => {
          }));
        }
      }
    } catch (e) {
    } finally {
      lstate.at = Date.now();
      lstate.refreshing = null;
    }
  })();
  return lstate.refreshing;
}
__name(refreshLive, "refreshLive");
async function getLive(ctx, env) {
  if (!lstate.data) await refreshLive(ctx);
  else if (Date.now() - lstate.at > REFRESH_MS) ctx.waitUntil(refreshLive(ctx));
  return withDbTotals(lstate.data, await getDbCounts(ctx, env));
}
__name(getLive, "getLive");
// ---- Database is the source of truth for every count (Nov 28 2026) ----
// Headline, country rows and state rows come from one grouped query of the rally-events database, so they always
// add up. City pages are checked card by card against the database (see healCity), and what each page ends up
// showing is saved to rtt_page_counts, which feeds the city counts on the hub and state pages.
var DB_SQL = `WITH ev AS (SELECT e.event_id, MAX(CASE WHEN e.is_free=1 THEN 1 ELSE 0 END) f, MAX(l.country_iso2) pcc, MAX(l.subdivision_iso) psub,
  MAX(CASE WHEN length(e.country)=2 THEN upper(e.country) END) ecc, MAX(lower(e.cc)) rcc
  FROM events e LEFT JOIN pages p ON p.slug=e.slug LEFT JOIN places l ON l.place_id=p.place_id
  WHERE e.status='live' AND e.event_id IS NOT NULL
  GROUP BY e.event_id)
SELECT pcc, psub, ecc, rcc, COUNT(*) n, SUM(f) f FROM ev GROUP BY pcc, psub, ecc, rcc`;
var US_STATE = new Set("al ak az ar ca co ct de dc fl ga hi id il in ia ks ky la me md ma mi mn ms mo mt ne nv nh nj nm ny nc nd oh ok or pa ri sc sd tn tx ut vt va wa wv wi wy".split(" "));
var CA_PROV = new Set("ab bc mb nb nl ns nt nu on pe qc sk yt".split(" "));
// Hub country names without a code in live.json.
var NAME_ISO = { Australia: "AU", Austria: "AT", Belgium: "BE", Belize: "BZ", Brazil: "BR", Canada: "CA", Colombia: "CO", Croatia: "HR", Cyprus: "CY", Denmark: "DK", Estonia: "EE", Ethiopia: "ET", Finland: "FI", France: "FR", Germany: "DE", Greece: "GR", "Hong Kong": "HK", Hungary: "HU", Iceland: "IS", Ireland: "IE", Italy: "IT", Japan: "JP", Latvia: "LV", Lebanon: "LB", Lithuania: "LT", Luxembourg: "LU", Madagascar: "MG", Mexico: "MX", Netherlands: "NL", "New Zealand": "NZ", Nicaragua: "NI", Norway: "NO", Philippines: "PH", Poland: "PL", Portugal: "PT", Romania: "RO", Singapore: "SG", Slovakia: "SK", Slovenia: "SI", "South Korea": "KR", Spain: "ES", Sweden: "SE", Switzerland: "CH", Ukraine: "UA", "United Kingdom": "GB", "United States": "US", Russia: "RU", Turkey: "TR", "The Bahamas": "BS", "The Gambia": "GM", "US Virgin Islands": "VI", "British Virgin Islands": "VG" };
function placeOf(r) {
  const rcc = String(r.rcc || "");
  let cc = r.pcc || r.ecc || null, sub = r.psub || null;
  if (!cc) cc = US_STATE.has(rcc) ? "US" : CA_PROV.has(rcc) ? "CA" : rcc === "uk" ? "GB" : /^[a-z]{2}$/.test(rcc) ? rcc.toUpperCase() : "??";
  if (!sub && cc === "US" && US_STATE.has(rcc)) sub = "US-" + rcc.toUpperCase();
  if (!sub && cc === "CA" && CA_PROV.has(rcc)) sub = "CA-" + rcc.toUpperCase();
  return { cc, sub };
}
__name(placeOf, "placeOf");
var dstate = { data: null, at: 0, refreshing: null };
// The grouped query reads ~235k rows, so it runs at most once every AGG_MS for the whole network: one isolate
// claims the row in rtt_counts_cache, computes, and saves the result; every other isolate reads that one row.
var AGG_MS = 10 * 60 * 1e3;
async function computeDbCounts(db) {
  const [ag, pc] = await Promise.all([
    db.prepare(DB_SQL).all(),
    db.prepare(`SELECT page, events, free FROM rtt_page_counts`).all().catch(() => ({ results: [] }))
  ]);
  const countries = {}, subs = {};
  let events = 0, free = 0;
  for (const r of ag.results || []) {
    const { cc, sub } = placeOf(r);
    if (cc === "??") continue;   // no place at all (e.g. "duplicate-copy" pages): not counted
    const n = Number(r.n) || 0, f = Number(r.f) || 0;
    events += n; free += f;
    const c = countries[cc] || (countries[cc] = { events: 0, free: 0 });
    c.events += n; c.free += f;
    if (sub) { const s = subs[sub] || (subs[sub] = { events: 0, free: 0 }); s.events += n; s.free += f; }
  }
  const pages = {};
  for (const r of pc.results || []) pages[r.page] = [Number(r.events) || 0, Number(r.free) || 0];
  return events > 0 ? { events, free, countries, subs, pages, key: `${events}/${free}/${Object.keys(pages).length}` } : null;
}
__name(computeDbCounts, "computeDbCounts");
function refreshDbCounts(env) {
  if (dstate.refreshing) return dstate.refreshing;
  dstate.refreshing = (async () => {
    const db = env.EVENTS_DB, now = Date.now();
    try {
      const row = await db.prepare(`SELECT v, at FROM rtt_counts_cache WHERE k='agg'`).first();
      let data = row && row.v ? JSON.parse(row.v) : null;
      if (!row || now - Number(row.at) > AGG_MS) {
        const claim = row
          ? await db.prepare(`UPDATE rtt_counts_cache SET at=?1 WHERE k='agg' AND at=?2`).bind(now, Number(row.at)).run()
          : await db.prepare(`INSERT OR IGNORE INTO rtt_counts_cache(k, v, at) VALUES('agg', NULL, ?1)`).bind(now).run();
        if (claim.meta && claim.meta.changes === 1) {
          const fresh = await computeDbCounts(db);
          if (fresh) {
            data = fresh;
            await db.prepare(`UPDATE rtt_counts_cache SET v=?1, at=?2 WHERE k='agg'`).bind(JSON.stringify(fresh), Date.now()).run();
          }
        }
      }
      if (data && data.events > 0) dstate.data = data;
    } catch (e) {
      console.log("db counts", e && e.message);
    } finally {
      dstate.at = Date.now();
      dstate.refreshing = null;
    }
  })();
  return dstate.refreshing;
}
__name(refreshDbCounts, "refreshDbCounts");
async function getDbCounts(ctx, env) {
  if (!env || !env.EVENTS_DB) return null;
  if (!dstate.data) await refreshDbCounts(env);
  else if (Date.now() - dstate.at > REFRESH_MS) ctx.waitUntil(refreshDbCounts(env));
  return dstate.data;
}
__name(getDbCounts, "getDbCounts");
var dbMerged = { base: null, key: "", out: null };
var DB_FLOOR = 0.85;
function withDbTotals(live, db) {
  if (!live || !live.total) return live;
  const crawl = Number(live.total.events) || 0;
  const src = !db ? "crawl" : crawl && db.events < DB_FLOOR * crawl ? "crawl-guard" : "db";
  const key = src === "db" ? db.key : src;
  if (dbMerged.base === live && dbMerged.key === key) return dbMerged.out;
  let out;
  if (src === "db") {
    const countries = {};
    let shown = 0;
    for (const [name, g] of Object.entries(live.countries || {})) {
      const iso = /^[A-Z]{2}$/.test(g.cc || "") ? g.cc : NAME_ISO[name];
      const d = iso && db.countries[iso];
      countries[name] = { ...g, events: d ? d.events : 0, free: d ? d.free : 0 };
      if (d) shown += d.events;
    }
    const regions = {};
    for (const [k, g] of Object.entries(live.regions || {})) {
      const d = db.subs[k];
      regions[k] = { ...g, events: d ? d.events : 0, free: d ? d.free : 0 };
    }
    const pages = { ...(live.pages || {}) };
    const cities = { ...(live.cities || {}) }; const cwFix = () => { const by = {}; for (const c of Object.values(cities)) if (c[0] > 0) by[c[3]] = (by[c[3]] || 0) + 1; for (const n of Object.keys(countries)) if (countries[n].cities) countries[n] = { ...countries[n], cities_with_events: Math.min(countries[n].cities, by[n] || 0) }; }; /* cities with events are counted from the same page counts the city links show */
    for (const [p, c] of Object.entries(db.pages)) {
      if (pages[p]) pages[p] = [c[0], c[1], ...pages[p].slice(2)];
      if (cities[p]) { const x = cities[p].slice(); x[0] = c[0]; x[1] = c[1]; cities[p] = x; }
    }
    out = { ...live, countries, regions, pages, cities, total: (cwFix(), { ...live.total, events: db.events, free: db.free, cities_with_events: Object.values(cities).filter((c) => c[0] > 0).length || live.total.cities_with_events }),
      generated: `${live.generated || ""}|db${key}`, countSource: "db", dbUnlisted: db.events - shown };
  } else {
    out = { ...live, countSource: src, dbEvents: db ? db.events : null };
    if (src === "crawl-guard") console.log(`event count guard: directory says ${db.events}, crawl says ${crawl}; showing the crawl`);
  }
  Object.assign(dbMerged, { base: live, key, out });
  return out;
}
__name(withDbTotals, "withDbTotals");
var SV_SOURCES = [
  "https://raw.githubusercontent.com/stridematt/sitemaps/main/tools/services/live_services.json",
  "https://sitemaps.rallytakesthetrain.com/tools/services/live_services.json"
];
var SV_SAVED = "https://rtt-hreflang.internal/live_services.json";
var sstate = { data: null, text: null, at: 0, refreshing: null };
function refreshServices(ctx) {
  if (sstate.refreshing) return sstate.refreshing;
  sstate.refreshing = (async () => {
    try {
      let text = null, fresh = false;
      for (const src of SV_SOURCES) {
        try {
          const r = await fetch(src, { cf: { cacheTtl: 300, cacheEverything: true } });
          if (r.ok) {
            text = await r.text();
            fresh = true;
            break;
          }
        } catch (e) {
        }
      }
      if (!text) {
        try {
          const r = await caches.default.match(SV_SAVED);
          if (r) text = await r.text();
        } catch (e) {
        }
      }
      if (text && text !== sstate.text) {
        const d = JSON.parse(text);
        if (d && d.total && d.guides) {
          sstate.data = d;
          sstate.text = text;
          if (fresh) ctx.waitUntil(caches.default.put(SV_SAVED, new Response(text, { headers: { "cache-control": "public, max-age=2592000" } })).catch(() => {
          }));
        }
      }
    } catch (e) {
    } finally {
      sstate.at = Date.now();
      sstate.refreshing = null;
    }
  })();
  return sstate.refreshing;
}
__name(refreshServices, "refreshServices");
async function getServices(ctx) {
  if (!sstate.data) await refreshServices(ctx);
  else if (Date.now() - sstate.at > REFRESH_MS) ctx.waitUntil(refreshServices(ctx));
  return sstate.data;
}
__name(getServices, "getServices");
/* the homepage and the llms files state the guide's totals too: same numbers as the hub */ var fmtN = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); function liveTotals(live) { const T = (live && live.total) || {}; return { E: Number(T.events) || 0, CW: Number(T.cities_with_events || T.cities) || 0, TC: Object.values((live && live.countries) || {}).filter((g) => g.events > 0).length || Number(T.countries) || 0, C: Number(T.cities) || 0, K: Number(T.countries) || 0 }; } function healHome(html, live) { const { E, CW, TC } = liveTotals(live); if (!E || !CW || !TC) return null; const f = fmtN; const out = html.replace(/(?:[\d,]+ )?(<a href="\/christmas-events-for-kids">Christmas events for kids<\/a> in )(?:more than )?[\d,]+\+? cities across \d+ countries/g, (_, a) => `${f(E)} ${a}${f(CW)} cities across ${TC} countries`).replace(/(?:[\d,]+ )?Christmas events for kids in (?:more than )?[\d,]+\+? cities across \d+ countries/g, () => `${f(E)} Christmas events for kids in ${f(CW)} cities across ${TC} countries`).replace(/(holiday shows for kids), in (?:more than )?[\d,]+\+? cities across \d+ countries/g, (_, a) => `${a}: ${f(E)} events in ${f(CW)} cities across ${TC} countries`).replace(/Christmas events for kids in (?:\d+|dozens of) countries/g, () => `Christmas events for kids in ${TC} countries`).replace(/(<a href="\/christmas-events-for-kids">Christmas events for kids<\/a> in )dozens of countries/g, (_, a) => `${a}${TC} countries`).replace(/(data-rh-season-fact>)[\d,]+\+? cities/g, (_, a) => `${a}${f(CW)} cities`); return out === html ? null : out; } function healLlms(t, live, sv) { const { E, CW, TC, C, K } = liveTotals(live); if (!E || !CW || !TC) return t; const f = fmtN; const day = new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "America/Los_Angeles" }); const L = (live && live.countries) || {}; t = t.replace(/(?:[\d,]+ )?Christmas events for kids in [\d,]+ cities across \d+ countries/g, () => `${f(E)} Christmas events for kids in ${f(CW)} cities across ${TC} countries`); if (C && K) t = t.replace(/[\d,]+ city guides in \d+ countries( \(as of [A-Z][a-z]+ \d{1,2}, \d{4}\))?/g, (m, asof) => `${f(C)} city guides in ${K} countries` + (asof ? ` (as of ${day})` : "")); t = t.replace(/As of [A-Z][a-z]+ \d{1,2}, \d{4}, [\d,]+ cities have confirmed 2026 events(?: \([\d,]+ events in all\))?/g, () => `As of ${day}, ${f(CW)} cities have confirmed 2026 events (${f(E)} events in all)`); t = t.replace(/(Christmas events for kids in (?:the )?)([A-Z][A-Za-z .'-]+?)( for 2026: )[\d,]+ family events in [^,\n]+, [\d,]+ free/g, (all, a, name, b) => { const g = L[name]; if (!g || !(g.events > 0)) return all; const cw = g.cities_with_events || g.cities; return `${a}${name}${b}${f(g.events)} family events in ${cw === 1 ? "1 city" : f(cw) + " cities"}, ${f(g.free || 0)} free`; }); t = t.replace(/Find [\d,]+ Christmas events for kids in [\d,]+ UK cities, [\d,]+ free/g, (all) => { const g = L["United Kingdom"]; return g && g.events > 0 ? `Find ${f(g.events)} Christmas events for kids in ${f(g.cities_with_events || g.cities)} UK cities, ${f(g.free || 0)} free` : all; }); const S = sv && sv.total; if (S && S.churches && S.cities) { t = t.replace(/(Christmas Eve church services at |church service times at )[\d,]+ churches in [\d,]+ cities/g, (_, a) => `${a}${f(S.churches)} churches in ${f(S.cities)} cities`); t = t.replace(/(As of )[A-Z][a-z]+ \d{1,2}, \d{4}(: )[\d,]+ churches in [\d,]+ cities in five countries \(the United States, Canada, the United Kingdom, Australia and Japan\)/g, (_, a, b) => `${a}${day}${b}${f(S.churches)} churches in ${f(S.cities)} cities, including the United States, Canada, the United Kingdom, Australia and Japan`); t = t.replace(/\]\((?:https:\/\/www\.rallytakesthetrain\.com)?(\/[a-z0-9\/-]+)\): [^\n]*?[\d,]+ churches listed in [\d,]+ cit(?:y|ies)/g, (all, p) => { const g = (sv.guides || {})[p]; return g && g.churches ? all.replace(/[\d,]+ churches listed in [\d,]+ cit(?:y|ies)$/, `${f(g.churches)} churches listed in ${g.cities === 1 ? "1 city" : f(g.cities) + " cities"}`) : all; }); } return t; } /* the "List your event" page states how many events, cities and countries the guide covers: those numbers come from the same totals as the hub */ function healList(html, live) { const T = live.total || {}; const E = Number(T.events) || 0, CW = Number(T.cities_with_events || T.cities) || 0, TC = Object.values(live.countries || {}).filter((g) => g.events > 0).length || Number(T.countries) || 0; if (!E || !CW || !TC) return null; const f = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); const out = html.replace(/List Your Christmas Event (?:for Free 2026: Reach Local Families|Free: Reach Families in [\d,]+ Cities)/g, `List Your Christmas Event Free: Reach Families in ${f(CW)} Cities`).replace(/(?:List your Christmas event for kids free in a guide (?:parents use in|to [\d,]+ events in) [\d,]+\+? cities\. Free listing, Verified badge and a link to your site\. Takes about 2 minutes\.|Free listing in a guide to [\d,]+ Christmas events in [\d,]+ cities\. Reach local families, get a Verified badge and a link to your site\. Takes 2 minutes\.)/g, `Free listing in a guide to ${f(E)} Christmas events in ${f(CW)} cities. Reach local families, get a Verified badge and a link to your site. Takes 2 minutes.`).replace(/a guide (?:parents use in|to [\d,]+ events in) [\d,]+\+? cities/g, `a guide to ${f(E)} events in ${f(CW)} cities`).replace(/the Christmas guide parents use (?:in|to find [\d,]+ events in) [\d,]+\+? cities/g, `the Christmas guide parents use to find ${f(E)} events in ${f(CW)} cities`).replace(/covering (?:[\d,]+ events in )?[\d,]+\+? cities (?:in|across) \d+ countries/g, `covering ${f(E)} events in ${f(CW)} cities across ${TC} countries`).replace(/covers (?:[\d,]+ )?cities (?:in|across) \d+ countries/g, `covers ${f(CW)} cities in ${TC} countries`).replace(/City guides in \d+ countries/g, `City guides in ${TC} countries`); return out === html ? null : out; } function healerFor(path, live) {
  if (!live) return null;
  if (path === "/christmas-events-for-kids") return "hub"; if (path === "/list-your-christmas-event") return "list"; if (path === "/" || path === "/home" || path === "/merry-christmas-in-different-languages") return "home";
  if (!path.startsWith("/christmas-events/")) return null;
  if (live.guides && live.guides[path]) return "guide";
  if (live.pages && live.pages[path]) return "city";
  return null;
}
__name(healerFor, "healerFor");
/* ---- Nov 29 2026: events with more than one date. Each card gets every date in its own section (date stubs plus
   a fold-out list with times, or a season bar for a long run), and a live signal worked out in the visitor's own
   time ("Happening now", "Open now", "Next: Tue, Dec 1 · in 2 days", "Last day today"). Trial on MD_PAGES first. ---- */
/* city pages with the full New York format (docs/city-pages.md). Wave 1 (Nov 30 2026): the 20 largest US cities. */
var MD_PAGES = new Set(["/christmas-events/new-york-ny","/christmas-events/los-angeles-ca","/christmas-events/chicago-il","/christmas-events/houston-tx","/christmas-events/phoenix-az","/christmas-events/philadelphia-pa","/christmas-events/san-antonio-tx","/christmas-events/san-diego-ca","/christmas-events/dallas-tx","/christmas-events/fort-worth-tx","/christmas-events/jacksonville-fl","/christmas-events/austin-tx","/christmas-events/san-jose-ca","/christmas-events/charlotte-nc","/christmas-events/columbus-oh","/christmas-events/indianapolis-in","/christmas-events/san-francisco-ca","/christmas-events/seattle-wa","/christmas-events/denver-co","/christmas-events/nashville-tn","/christmas-events/oklahoma-city-ok","/christmas-events/el-paso-tx","/christmas-events/las-vegas-nv","/christmas-events/boston-ma","/christmas-events/detroit-mi","/christmas-events/louisville-ky","/christmas-events/portland-or","/christmas-events/memphis-tn","/christmas-events/baltimore-md","/christmas-events/milwaukee-wi","/christmas-events/albuquerque-nm","/christmas-events/fresno-ca","/christmas-events/tucson-az","/christmas-events/sacramento-ca","/christmas-events/atlanta-ga","/christmas-events/kansas-city-mo","/christmas-events/mesa-az","/christmas-events/raleigh-nc","/christmas-events/colorado-springs-co","/christmas-events/miami-fl","/christmas-events/omaha-ne","/christmas-events/virginia-beach-va","/christmas-events/long-beach-ca","/christmas-events/oakland-ca","/christmas-events/minneapolis-mn","/christmas-events/bakersfield-ca","/christmas-events/tulsa-ok","/christmas-events/tampa-fl","/christmas-events/aurora-co","/christmas-events/arlington-tx","/christmas-events/wichita-ks","/christmas-events/cleveland-oh","/christmas-events/new-orleans-la","/christmas-events/henderson-nv","/christmas-events/honolulu-hi","/christmas-events/anaheim-ca","/christmas-events/orlando-fl","/christmas-events/lexington-ky","/christmas-events/stockton-ca","/christmas-events/newark-nj","/christmas-events/riverside-ca","/christmas-events/irvine-ca","/christmas-events/salt-lake-city-ut","/christmas-events/fort-myers-fl","/christmas-events/richmond-va","/christmas-events/west-palm-beach-fl","/christmas-events/st-petersburg-fl","/christmas-events/grand-rapids-mi","/christmas-events/plano-tx","/christmas-events/winston-salem-nc","/christmas-events/sarasota-fl","/christmas-events/lancaster-pa","/christmas-events/knoxville-tn","/christmas-events/baton-rouge-la","/christmas-events/akron-oh","/christmas-events/tacoma-wa","/christmas-events/springfield-mo","/christmas-events/pittsburgh-pa","/christmas-events/corpus-christi-tx","/christmas-events/st-louis-mo","/christmas-events/savannah-ga","/christmas-events/reno-nv","/christmas-events/lansing-mi","/christmas-events/greensboro-nc","/christmas-events/gainesville-fl","/christmas-events/durham-nc","/christmas-events/roanoke-va","/christmas-events/des-moines-ia","/christmas-events/birmingham-al","/christmas-events/waukegan-il","/christmas-events/south-bend-in","/christmas-events/shreveport-la","/christmas-events/little-rock-ar","/christmas-events/cincinnati-oh","/christmas-events/springfield-il","/christmas-events/montgomery-al","/christmas-events/hartford-ct","/christmas-events/athens-ga","/christmas-events/allentown-pa","/christmas-events/syracuse-ny","/christmas-events/scottsdale-az","/christmas-events/norfolk-va","/christmas-events/mobile-al","/christmas-events/dubuque-ia","/christmas-events/charleston-sc","/christmas-events/port-saint-lucie-fl","/christmas-events/new-haven-ct","/christmas-events/waco-tx","/christmas-events/port-orange-fl","/christmas-events/madison-wi","/christmas-events/lincoln-ne","/christmas-events/eugene-or","/christmas-events/buffalo-ny","/christmas-events/brooklyn-ny","/christmas-events/tallahassee-fl","/christmas-events/santa-rosa-ca","/christmas-events/saint-paul-mn","/christmas-events/naperville-il","/christmas-events/worcester-ma","/christmas-events/topeka-ks","/christmas-events/fort-wayne-in","/christmas-events/evansville-in","/christmas-events/eau-claire-wi","/christmas-events/albany-ny","/christmas-events/west-chester-pa","/christmas-events/vancouver-wa","/christmas-events/spokane-wa","/christmas-events/columbia-sc","/christmas-events/bowling-green-ky","/christmas-events/sioux-falls-sd","/christmas-events/salem-or","/christmas-events/port-arthur-tx","/christmas-events/longmont-co","/christmas-events/leavenworth-wa","/christmas-events/lakeland-fl","/christmas-events/kissimmee-fl","/christmas-events/chandler-az","/christmas-events/champaign-il","/christmas-events/cary-nc","/christmas-events/anchorage-ak","/christmas-events/rock-hill-sc","/christmas-events/modesto-ca","/christmas-events/mcallen-tx","/christmas-events/lafayette-la","/christmas-events/kankakee-il","/christmas-events/jonesboro-ar","/christmas-events/high-point-nc","/christmas-events/harrisburg-pa","/christmas-events/fort-lauderdale-fl","/christmas-events/wilmington-de","/christmas-events/pensacola-fl","/christmas-events/palm-beach-fl","/christmas-events/olympia-wa","/christmas-events/niles-il","/christmas-events/littleton-co","/christmas-events/huntsville-al","/christmas-events/green-bay-wi","/christmas-events/davenport-ia","/christmas-events/columbus-ga","/christmas-events/bossier-city-la","/christmas-events/augusta-ga","/christmas-events/annapolis-md","/christmas-events/roswell-ga","/christmas-events/rogers-ar","/christmas-events/rochester-ny","/christmas-events/pearland-tx","/christmas-events/olathe-ks","/christmas-events/new-braunfels-tx","/christmas-events/macon-ga","/christmas-events/victoria-tx","/christmas-events/toledo-oh","/christmas-events/springdale-ar","/christmas-events/rocky-mount-nc","/christmas-events/oxnard-ca","/christmas-events/lees-summit-mo","/christmas-events/largo-fl","/christmas-events/gilbert-az","/christmas-events/fort-smith-ar","/christmas-events/fort-collins-co","/christmas-events/clarksville-tn","/christmas-events/cheyenne-wy","/christmas-events/boise-id","/christmas-events/boerne-tx","/christmas-events/battle-creek-mi","/christmas-events/zionsville-in","/christmas-events/yakima-wa","/christmas-events/san-angelo-tx","/christmas-events/saint-george-ut","/christmas-events/queens-ny","/christmas-events/peoria-il","/christmas-events/oceanside-ca","/christmas-events/natchitoches-la","/christmas-events/meridian-ms","/christmas-events/hamilton-oh","/christmas-events/dover-de","/christmas-events/dayton-oh","/christmas-events/chula-vista-ca","/christmas-events/bozeman-mt","/christmas-events/visalia-ca","/christmas-events/seguin-tx","/christmas-events/santa-cruz-ca","/christmas-events/roseville-ca","/christmas-events/rancho-cucamonga-ca","/christmas-events/providence-ri","/christmas-events/pocatello-id","/christmas-events/petaluma-ca","/christmas-events/north-myrtle-beach-sc","/christmas-events/newport-beach-ca","/christmas-events/napa-ca","/christmas-events/nampa-id","/christmas-events/midland-tx","/christmas-events/loveland-co","/christmas-events/livermore-ca","/christmas-events/lafayette-in","/christmas-events/joliet-il","/christmas-events/huntersville-nc","/christmas-events/fargo-nd","/christmas-events/escondido-ca","/christmas-events/daytona-beach-fl","/christmas-events/council-bluffs-ia","/christmas-events/charleston-wv","/christmas-events/brooksville-fl","/christmas-events/billings-mt","/christmas-events/allen-tx","/christmas-events/wilmington-nc","/christmas-events/temple-tx","/christmas-events/staten-island-ny","/christmas-events/springfield-ma","/christmas-events/sanford-fl","/christmas-events/round-rock-tx","/christmas-events/rapid-city-sd","/christmas-events/pueblo-co","/christmas-events/pompano-beach-fl","/christmas-events/palm-springs-ca","/christmas-events/overland-park-ks","/christmas-events/myrtle-beach-sc","/christmas-events/monterey-ca","/christmas-events/melbourne-fl","/christmas-events/manassas-va","/christmas-events/lakewood-co","/christmas-events/jersey-city-nj","/christmas-events/glen-ellyn-il","/christmas-events/girdwood-ak","/christmas-events/georgetown-tx","/christmas-events/frankfort-ky","/christmas-events/duluth-ga","/christmas-events/denton-tx","/christmas-events/chesapeake-va","/christmas-events/cedar-rapids-ia","/christmas-events/carlsbad-ca","/christmas-events/bronx-ny","/christmas-events/bradenton-fl","/christmas-events/boothbay-me","/christmas-events/bellevue-wa","/christmas-events/aurora-il","/christmas-events/asheville-nc","/christmas-events/alpharetta-ga","/christmas-events/wheaton-il","/christmas-events/westminster-sc","/christmas-events/waxahachie-tx","/christmas-events/wasilla-ak","/christmas-events/walnut-creek-ca","/christmas-events/summerville-sc","/christmas-events/springfield-or","/christmas-events/santa-barbara-ca","/christmas-events/rockford-il","/christmas-events/portland-tx","/christmas-events/park-ridge-il","/christmas-events/palm-bay-fl","/christmas-events/oxford-ms","/christmas-events/orland-park-il","/christmas-events/lowell-ma","/christmas-events/lancaster-ca","/christmas-events/joplin-mo","/christmas-events/independence-mo","/christmas-events/greenville-sc","/christmas-events/frederick-md","/christmas-events/flint-mi","/christmas-events/endicott-ny","/christmas-events/elmhurst-il","/christmas-events/coronado-ca","/christmas-events/chico-ca","/christmas-events/chattanooga-tn","/christmas-events/cedar-park-tx","/christmas-events/casper-wy","/christmas-events/branson-mo","/christmas-events/bowie-md","/christmas-events/bloomingdale-il","/christmas-events/albany-or","/christmas-events/alameda-ca","/christmas-events/yorktown-va","/christmas-events/wilmette-il","/christmas-events/westminster-co","/christmas-events/westerly-ri","/christmas-events/vacaville-ca","/christmas-events/spring-hill-fl","/christmas-events/san-bernardino-ca","/christmas-events/rockwall-tx","/christmas-events/palm-coast-fl","/christmas-events/ocala-fl","/christmas-events/murfreesboro-tn","/christmas-events/missoula-mt","/christmas-events/mineola-ny","/christmas-events/middletown-nj","/christmas-events/metairie-la","/christmas-events/lone-tree-co","/christmas-events/lake-forest-il","/christmas-events/janesville-wi","/christmas-events/hot-springs-ar","/christmas-events/green-cove-springs-fl","/christmas-events/glendale-az","/christmas-events/gastonia-nc","/christmas-events/gaithersburg-md","/christmas-events/frisco-tx","/christmas-events/franklin-tn","/christmas-events/el-cajon-ca","/christmas-events/edmonds-wa","/christmas-events/dunedin-fl","/christmas-events/coos-bay-or","/christmas-events/columbia-mo","/christmas-events/clearwater-fl","/christmas-events/castle-rock-co","/christmas-events/beaverton-or","/christmas-events/auburn-wa","/christmas-events/arlington-heights-il","/christmas-events/winter-garden-fl","/christmas-events/wichita-falls-tx","/christmas-events/weymouth-ma","/christmas-events/westwood-ma","/christmas-events/vallejo-ca","/christmas-events/utica-ny","/christmas-events/the-woodlands-tx","/christmas-events/tempe-az","/christmas-events/slidell-la","/christmas-events/schaumburg-il","/christmas-events/royal-oak-mi","/christmas-events/rockport-tx","/christmas-events/punta-gorda-fl","/christmas-events/pacific-grove-ca","/christmas-events/orange-ca","/christmas-events/oak-park-il","/christmas-events/newport-news-va","/christmas-events/nashua-nh","/christmas-events/mount-pleasant-sc","/christmas-events/minden-la","/christmas-events/miami-beach-fl","/christmas-events/menomonee-falls-wi","/christmas-events/kansas-city-ks","/christmas-events/jackson-ms","/christmas-events/hermosa-beach-ca","/christmas-events/hampton-va","/christmas-events/greeley-co","/christmas-events/great-falls-mt","/christmas-events/grand-prairie-tx","/christmas-events/geneva-il","/christmas-events/gallatin-tn","/christmas-events/fayetteville-ar","/christmas-events/everett-wa","/christmas-events/estes-park-co","/christmas-events/crystal-lake-il","/christmas-events/costa-mesa-ca","/christmas-events/cocoa-fl","/christmas-events/clarksville-in","/christmas-events/burlington-nc","/christmas-events/bridgeport-ct","/christmas-events/brandon-fl","/christmas-events/yuba-city-ca","/christmas-events/winter-haven-fl","/christmas-events/windsor-co","/christmas-events/wayne-pa","/christmas-events/wake-forest-nc","/christmas-events/valdosta-ga","/christmas-events/tigard-or","/christmas-events/surprise-az","/christmas-events/sugar-land-tx","/christmas-events/suffolk-va","/christmas-events/spring-tx","/christmas-events/sonoma-ca","/christmas-events/shorewood-il","/christmas-events/santa-fe-nm","/christmas-events/sahuarita-az","/christmas-events/ruston-la","/christmas-events/rochester-mi","/christmas-events/redmond-wa","/christmas-events/poway-ca","/christmas-events/plantation-fl","/christmas-events/pico-rivera-ca","/christmas-events/palmdale-ca","/christmas-events/oviedo-fl","/christmas-events/ontario-ca","/christmas-events/oakhurst-ca","/christmas-events/newton-ma","/christmas-events/new-bedford-ma","/christmas-events/meriden-ct","/christmas-events/mcpherson-ks","/christmas-events/manchester-nh","/christmas-events/louisville-co","/christmas-events/lenexa-ks","/christmas-events/lakeway-tx","/christmas-events/kyle-tx","/christmas-events/killeen-tx","/christmas-events/kennesaw-ga","/christmas-events/katy-tx","/christmas-events/kalamazoo-mi","/christmas-events/irving-tx","/christmas-events/indio-ca","/christmas-events/howell-mi","/christmas-events/hemet-ca","/christmas-events/greenfield-in","/christmas-events/germantown-tn","/christmas-events/germantown-md","/christmas-events/fishers-in","/christmas-events/fairfield-ca","/christmas-events/elizabeth-nj","/christmas-events/doral-fl","/christmas-events/denison-tx","/christmas-events/decatur-al","/christmas-events/dearborn-mi","/christmas-events/davis-ca","/christmas-events/danbury-ct","/christmas-events/dana-point-ca","/christmas-events/croton-falls-ny","/christmas-events/columbia-md","/christmas-events/casa-grande-az","/christmas-events/canton-ga","/christmas-events/brownstown-mi","/christmas-events/bridgewater-nj","/christmas-events/brick-nj","/christmas-events/boulder-co","/christmas-events/bonita-springs-fl","/christmas-events/boca-raton-fl","/christmas-events/blue-springs-mo","/christmas-events/atlantic-city-nj","/christmas-events/alexandria-va","/christmas-events/addison-tx","/christmas-events/woodbury-mn","/christmas-events/wheeling-il","/christmas-events/west-islip-ny","/christmas-events/wellesley-ma","/christmas-events/vista-ca","/christmas-events/village-of-clarkston-mi","/christmas-events/tri-cities-wa","/christmas-events/towson-md","/christmas-events/thousand-oaks-ca","/christmas-events/stuart-fl","/christmas-events/southold-ny","/christmas-events/south-barrington-il","/christmas-events/smithfield-nc","/christmas-events/skokie-il","/christmas-events/sierra-vista-az","/christmas-events/shoreline-wa","/christmas-events/schertz-tx","/christmas-events/salado-tx","/christmas-events/round-lake-beach-il","/christmas-events/rochester-hills-mi","/christmas-events/reedley-ca","/christmas-events/portland-me","/christmas-events/odessa-tx","/christmas-events/oak-lawn-il","/christmas-events/north-las-vegas-nv","/christmas-events/newburyport-ma","/christmas-events/new-hope-pa","/christmas-events/new-albany-in","/christmas-events/mountain-view-ca","/christmas-events/morgan-city-la","/christmas-events/montgomery-tx","/christmas-events/milledgeville-ga","/christmas-events/mercer-island-wa","/christmas-events/merced-ca","/christmas-events/marietta-ga","/christmas-events/mandeville-la","/christmas-events/magnolia-tx","/christmas-events/levittown-pa","/christmas-events/lawton-ok","/christmas-events/laplace-la","/christmas-events/lansdale-pa","/christmas-events/lake-charles-la","/christmas-events/la-grange-ky","/christmas-events/kirkland-wa","/christmas-events/kent-wa","/christmas-events/hutto-tx","/christmas-events/huntington-beach-ca","/christmas-events/houma-la","/christmas-events/gurnee-il","/christmas-events/greenwood-in","/christmas-events/greenwood-de","/christmas-events/greensburg-pa","/christmas-events/grapevine-tx","/christmas-events/garland-tx","/christmas-events/galveston-tx","/christmas-events/gainesville-ga","/christmas-events/fuquay-varina-nc","/christmas-events/fort-pierce-fl","/christmas-events/foley-al","/christmas-events/florence-or","/christmas-events/flagstaff-az","/christmas-events/fairfax-va","/christmas-events/evanston-il","/christmas-events/deland-fl","/christmas-events/deer-park-tx","/christmas-events/debary-fl","/christmas-events/daphne-al","/christmas-events/cornelius-nc","/christmas-events/coral-springs-fl","/christmas-events/conroe-tx","/christmas-events/collierville-tn","/christmas-events/coeur-d-alene-id","/christmas-events/clovis-ca","/christmas-events/carthage-mo","/christmas-events/cape-coral-fl","/christmas-events/boulder-city-nv","/christmas-events/bergenfield-nj","/christmas-events/bedford-va","/christmas-events/baraboo-wi","/christmas-events/atascocita-tx","/christmas-events/arvada-co","/christmas-events/apex-nc","/christmas-events/ann-arbor-mi","/christmas-events/abilene-tx","/christmas-events/yorkville-il","/christmas-events/york-pa","/christmas-events/woodstock-il","/christmas-events/woodbridge-va","/christmas-events/williamsburg-va","/christmas-events/whitewater-wi","/christmas-events/white-marsh-md","/christmas-events/wheat-ridge-co","/christmas-events/west-orange-nj","/christmas-events/wellington-fl","/christmas-events/waxhaw-nc","/christmas-events/warner-robins-ga","/christmas-events/wantagh-ny","/christmas-events/villa-rica-ga","/christmas-events/tinley-park-il","/christmas-events/streamwood-il","/christmas-events/stoughton-wi","/christmas-events/stamford-ct","/christmas-events/spring-green-wi","/christmas-events/solana-beach-ca","/christmas-events/simi-valley-ca","/christmas-events/seekonk-ma","/christmas-events/sebastopol-ca","/christmas-events/santee-ca","/christmas-events/san-ramon-ca","/christmas-events/san-rafael-ca","/christmas-events/san-marcos-ca","/christmas-events/san-leandro-ca","/christmas-events/salinas-ca","/christmas-events/rocklin-ca","/christmas-events/riverview-fl","/christmas-events/richardson-tx","/christmas-events/rehoboth-ma","/christmas-events/provo-ut","/christmas-events/prattville-al","/christmas-events/pottstown-pa","/christmas-events/portsmouth-va","/christmas-events/ponte-vedra-fl","/christmas-events/pembroke-pines-fl","/christmas-events/parkville-mo","/christmas-events/parker-co","/christmas-events/palm-beach-gardens-fl","/christmas-events/palatine-il","/christmas-events/owensboro-ky","/christmas-events/ormond-beach-fl","/christmas-events/occoquan-va","/christmas-events/northbrook-il","/christmas-events/north-charleston-sc","/christmas-events/noblesville-in","/christmas-events/morristown-nj","/christmas-events/moraga-ca","/christmas-events/monument-co","/christmas-events/monroeville-pa","/christmas-events/monroe-la","/christmas-events/moncks-corner-sc","/christmas-events/minnetonka-mn","/christmas-events/midlothian-tx","/christmas-events/middletown-ny","/christmas-events/media-pa","/christmas-events/mcdonough-ga","/christmas-events/manitou-springs-co","/christmas-events/lynnwood-wa","/christmas-events/los-alamos-nm","/christmas-events/lockport-il","/christmas-events/liberty-mo","/christmas-events/lexington-ma","/christmas-events/league-city-tx","/christmas-events/las-cruces-nm","/christmas-events/lake-geneva-wi","/christmas-events/kernersville-nc","/christmas-events/kennett-square-pa","/christmas-events/keizer-or","/christmas-events/jacksonville-beach-fl","/christmas-events/issaquah-wa","/christmas-events/iowa-city-ia","/christmas-events/hyattsville-md","/christmas-events/holly-springs-nc","/christmas-events/hialeah-fl","/christmas-events/hendersonville-tn","/christmas-events/hayward-ca","/christmas-events/havre-de-grace-md","/christmas-events/haughton-la","/christmas-events/harrington-de","/christmas-events/hampton-ga","/christmas-events/graham-nc","/christmas-events/golden-co","/christmas-events/gary-in","/christmas-events/garner-nc","/christmas-events/fullerton-ca","/christmas-events/fort-walton-beach-fl","/christmas-events/fort-mill-sc","/christmas-events/folsom-ca","/christmas-events/federal-way-wa","/christmas-events/fayetteville-nc","/christmas-events/fairfield-ct","/christmas-events/fairbanks-ak","/christmas-events/excelsior-springs-mo","/christmas-events/enid-ok","/christmas-events/englewood-co","/christmas-events/encinitas-ca","/christmas-events/elizabethtown-ky","/christmas-events/elgin-il","/christmas-events/edgerton-wi","/christmas-events/duluth-mn","/christmas-events/delano-ca","/christmas-events/dekalb-il","/christmas-events/davie-fl","/christmas-events/danville-ca","/christmas-events/cumming-ga","/christmas-events/crown-point-in","/christmas-events/covington-la","/christmas-events/corvallis-or","/christmas-events/copperas-cove-tx","/christmas-events/concord-nc","/christmas-events/concord-ca","/christmas-events/clermont-fl","/christmas-events/clemmons-nc","/christmas-events/chino-hills-ca","/christmas-events/celina-tx","/christmas-events/canyon-lake-tx","/christmas-events/canon-city-co","/christmas-events/buda-tx","/christmas-events/brighton-co","/christmas-events/bridgeville-pa","/christmas-events/boynton-beach-fl","/christmas-events/bloomington-mn","/christmas-events/bismarck-nd","/christmas-events/bethesda-md","/christmas-events/berkeley-ca","/christmas-events/baytown-tx","/christmas-events/arlington-va","/christmas-events/allendale-mi","/christmas-events/albertville-al","/christmas-events/zephyrhills-fl","/christmas-events/westland-mi","/christmas-events/washington-pa","/christmas-events/verona-wi","/christmas-events/thornton-co","/christmas-events/the-villages-fl","/christmas-events/temecula-ca","/christmas-events/coral-gables-fl","/christmas-events/st-augustine-fl","/christmas-events/franklin-va","/christmas-events/casselberry-fl","/christmas-events/cedar-hill-tx","/christmas-events/jupiter-fl","/christmas-events/lake-forest-ca","/christmas-events/rockville-centre-ny","/christmas-events/tarpon-springs-fl","/christmas-events/alabaster-al","/christmas-events/chanhassen-mn","/christmas-events/downers-grove-il","/christmas-events/dublin-ca","/christmas-events/flower-mound-tx","/christmas-events/forney-tx","/christmas-events/framingham-ma","/christmas-events/goodlettsville-tn","/christmas-events/gresham-or","/christmas-events/hillsborough-nc","/christmas-events/kannapolis-nc","/christmas-events/manitowoc-wi","/christmas-events/martinsville-in","/christmas-events/menlo-park-ca","/christmas-events/mount-laurel-nj","/christmas-events/new-smyrna-beach-fl","/christmas-events/newnan-ga","/christmas-events/north-east-md","/christmas-events/paso-robles-ca","/christmas-events/san-marcos-tx","/christmas-events/stanton-ca","/christmas-events/addison-il","/christmas-events/bartlett-tn","/christmas-events/bolingbrook-il","/christmas-events/bothell-wa","/christmas-events/broomfield-co","/christmas-events/brownsville-tx","/christmas-events/buckeye-az","/christmas-events/buffalo-grove-il","/christmas-events/cambridge-ma","/christmas-events/claremont-ca","/christmas-events/covington-wa","/christmas-events/dania-beach-fl","/christmas-events/dothan-al","/christmas-events/evergreen-co","/christmas-events/fallbrook-ca","/christmas-events/findlay-oh","/christmas-events/gretna-la","/christmas-events/hempstead-ny","/christmas-events/hillsboro-or","/christmas-events/hingham-ma","/christmas-events/hutchinson-ks","/christmas-events/inverness-fl","/christmas-events/julian-ca","/christmas-events/kendall-fl","/christmas-events/kirtland-oh","/christmas-events/kokomo-in","/christmas-events/lake-wales-fl","/christmas-events/lenoir-nc","/christmas-events/litchfield-park-az","/christmas-events/livonia-mi","/christmas-events/maple-grove-mn","/christmas-events/mesquite-tx","/christmas-events/mount-airy-nc","/christmas-events/mount-dora-fl","/christmas-events/mount-prospect-il","/christmas-events/new-port-richey-fl","/christmas-events/newton-ks","/christmas-events/panama-city-fl","/christmas-events/plant-city-fl","/christmas-events/pleasanton-ca","/christmas-events/queen-creek-az","/christmas-events/redlands-ca","/christmas-events/rockledge-fl","/christmas-events/simpsonville-ky","/christmas-events/ames-ia","/christmas-events/auburn-ca","/christmas-events/avon-in","/christmas-events/bensenville-il","/christmas-events/brookfield-wi","/christmas-events/brownsburg-in","/christmas-events/camden-nj","/christmas-events/carmel-in","/christmas-events/chapel-hill-nc","/christmas-events/clinton-township-mi","/christmas-events/dublin-ga","/christmas-events/eagan-mn","/christmas-events/elk-grove-ca","/christmas-events/ennis-tx","/christmas-events/fontana-ca","/christmas-events/forest-grove-or","/christmas-events/foxborough-ma","/christmas-events/glendale-ca","/christmas-events/gulfport-fl","/christmas-events/hanford-ca","/christmas-events/helotes-tx","/christmas-events/kearney-ne","/christmas-events/lake-zurich-il","/christmas-events/lakeside-ca","/christmas-events/lancaster-tx","/christmas-events/lombard-il","/christmas-events/marysville-wa","/christmas-events/mount-juliet-tn","/christmas-events/mundelein-il","/christmas-events/natick-ma","/christmas-events/new-berlin-wi","/christmas-events/oak-forest-il","/christmas-events/ortonville-mi","/christmas-events/plainfield-in","/christmas-events/plymouth-ma","/christmas-events/rockville-md","/christmas-events/saint-charles-mo","/christmas-events/saint-matthews-ky","/christmas-events/salisbury-nc","/christmas-events/severna-park-md","/christmas-events/snohomish-wa","/christmas-events/stafford-va","/christmas-events/stockbridge-ga","/christmas-events/sunrise-fl","/christmas-events/bartow-fl","/christmas-events/beech-grove-in","/christmas-events/beloit-wi","/christmas-events/bethel-park-pa","/christmas-events/concord-ma","/christmas-events/cottage-grove-or","/christmas-events/doylestown-pa","/christmas-events/glen-burnie-md","/christmas-events/highland-park-il","/christmas-events/hoboken-nj","/christmas-events/homestead-fl","/christmas-events/huntley-il","/christmas-events/johnstown-co","/christmas-events/la-verne-ca","/christmas-events/leavenworth-ks","/christmas-events/leesburg-fl","/christmas-events/logan-ut","/christmas-events/mckinney-tx","/christmas-events/mesquite-nv","/christmas-events/milton-wi","/christmas-events/montclair-ca","/christmas-events/new-brunswick-nj","/christmas-events/new-castle-pa","/christmas-events/north-bend-wa","/christmas-events/north-port-fl","/christmas-events/novato-ca","/christmas-events/orange-park-fl","/christmas-events/owings-mills-md","/christmas-events/palmer-ak","/christmas-events/puyallup-wa","/christmas-events/rochester-mn","/christmas-events/san-clemente-ca","/christmas-events/santa-ana-ca","/christmas-events/sausalito-ca","/christmas-events/southaven-ms","/christmas-events/sudbury-ma","/christmas-events/abington-pa","/christmas-events/andover-ma","/christmas-events/appleton-wi","/christmas-events/bellevue-ne","/christmas-events/beverly-ma","/christmas-events/canton-oh","/christmas-events/carmel-by-the-sea-ca","/christmas-events/el-dorado-hills-ca","/christmas-events/hiram-ga","/christmas-events/holmes-beach-fl","/christmas-events/kenosha-wi","/christmas-events/keystone-heights-fl","/christmas-events/latrobe-pa","/christmas-events/lawrence-ma","/christmas-events/medina-oh","/christmas-events/morrisville-ny","/christmas-events/paramus-nj","/christmas-events/port-jefferson-ny","/christmas-events/saint-cloud-mn","/christmas-events/altamonte-springs-fl","/christmas-events/anna-tx","/christmas-events/brentwood-ca","/christmas-events/byron-mi","/christmas-events/dunwoody-ga","/christmas-events/goose-creek-sc","/christmas-events/kailua-hi","/christmas-events/la-porte-tx","/christmas-events/lake-elsinore-ca","/christmas-events/maple-valley-wa","/christmas-events/orangeburg-ny","/christmas-events/palm-harbor-fl","/christmas-events/richmond-ca","/christmas-events/san-tan-valley-az","/christmas-events/sandy-or","/christmas-events/springville-ut","/christmas-events/windsor-ct","/christmas-events/algonquin-il","/christmas-events/apache-junction-az","/christmas-events/arcadia-ca","/christmas-events/arlington-wa","/christmas-events/auburndale-fl","/christmas-events/bel-air-md","/christmas-events/bogart-ga","/christmas-events/castro-valley-ca","/christmas-events/centerville-oh","/christmas-events/chino-ca","/christmas-events/citrus-heights-ca","/christmas-events/college-park-md","/christmas-events/college-station-tx","/christmas-events/covina-ca","/christmas-events/deerfield-beach-fl","/christmas-events/derby-ks","/christmas-events/eustis-fl","/christmas-events/ewa-beach-hi","/christmas-events/fairview-tn","/christmas-events/farmers-branch-tx","/christmas-events/fernandina-beach-fl","/christmas-events/fremont-ca","/christmas-events/grand-junction-co","/christmas-events/grayslake-il","/christmas-events/holland-mi","/christmas-events/hollywood-fl","/christmas-events/hudson-oh","/christmas-events/kenai-ak","/christmas-events/kittery-me","/christmas-events/la-mesa-ca","/christmas-events/lakewood-ca","/christmas-events/leander-tx","/christmas-events/lorain-oh","/christmas-events/lynn-ma","/christmas-events/manteca-ca","/christmas-events/marana-az","/christmas-events/miami-springs-fl","/christmas-events/mililani-hi","/christmas-events/millbrook-al","/christmas-events/nacogdoches-tx","/christmas-events/norcross-ga","/christmas-events/northville-mi","/christmas-events/oak-harbor-wa","/christmas-events/oregon-city-or","/christmas-events/oro-valley-az","/christmas-events/parma-oh","/christmas-events/pasadena-tx","/christmas-events/pflugerville-tx","/christmas-events/prairie-village-ks","/christmas-events/rancho-palos-verdes-ca","/christmas-events/renton-wa","/christmas-events/revere-ma","/christmas-events/romeoville-il","/christmas-events/seal-beach-ca","/christmas-events/seaside-ca","/christmas-events/shelbyville-in","/christmas-events/valparaiso-in","/christmas-events/warren-mi","/christmas-events/westfield-in","/christmas-events/weston-ma","/christmas-events/winter-park-fl","/christmas-events/aiea-hi","/christmas-events/archdale-nc","/christmas-events/belen-nm","/christmas-events/burleson-tx","/christmas-events/burnsville-mn","/christmas-events/camarillo-ca","/christmas-events/cameron-tx","/christmas-events/carnegie-pa","/christmas-events/carol-stream-il","/christmas-events/catonsville-md","/christmas-events/cedar-falls-ia","/christmas-events/cheektowaga-ny","/christmas-events/coppell-tx","/christmas-events/corona-ca","/christmas-events/cumberland-md","/christmas-events/cupertino-ca","/christmas-events/decatur-ga","/christmas-events/delafield-wi","/christmas-events/delano-mn","/christmas-events/des-plaines-il","/christmas-events/desoto-tx","/christmas-events/eatonton-ga","/christmas-events/edgewood-nm","/christmas-events/edwardsville-il","/christmas-events/faribault-mn","/christmas-events/franklin-in","/christmas-events/gladstone-mo","/christmas-events/gloucester-ma","/christmas-events/groveland-fl","/christmas-events/harker-heights-tx","/christmas-events/herndon-va","/christmas-events/highlands-ranch-co","/christmas-events/hoffman-estates-il","/christmas-events/hollister-ca","/christmas-events/hopkinsville-ky","/christmas-events/hudson-wi","/christmas-events/indian-trail-nc","/christmas-events/isle-of-palms-sc","/christmas-events/jefferson-city-mo","/christmas-events/jurupa-valley-ca","/christmas-events/knightdale-nc","/christmas-events/la-crosse-wi","/christmas-events/lake-orion-mi","/christmas-events/lebanon-tn","/christmas-events/leesburg-va","/christmas-events/medford-ma","/christmas-events/middletown-de","/christmas-events/monroe-wa","/christmas-events/moreno-valley-ca","/christmas-events/nashville-in","/christmas-events/neosho-mo","/christmas-events/new-rochelle-ny","/christmas-events/newtown-pa","/christmas-events/nolensville-tn","/christmas-events/norwalk-ct","/christmas-events/nutley-nj","/christmas-events/olive-branch-ms","/christmas-events/oshkosh-wi","/christmas-events/painesville-oh","/christmas-events/pasadena-ca","/christmas-events/pinecrest-fl","/christmas-events/pittsboro-nc","/christmas-events/pleasant-hill-ca","/christmas-events/rohnert-park-ca","/christmas-events/safford-az","/christmas-events/san-mateo-ca","/christmas-events/sanger-ca","/christmas-events/scituate-ma","/christmas-events/searcy-ar","/christmas-events/selma-ca","/christmas-events/snoqualmie-wa","/christmas-events/south-lyon-mi","/christmas-events/sterling-heights-mi","/christmas-events/strongsville-oh","/christmas-events/tualatin-or","/christmas-events/tustin-ca","/christmas-events/upland-ca","/christmas-events/wesley-chapel-fl","/christmas-events/west-dundee-il","/christmas-events/westminster-ca","/christmas-events/woodland-ca","/christmas-events/woodland-park-co","/christmas-events/amarillo-tx","/christmas-events/american-canyon-ca","/christmas-events/asbury-park-nj","/christmas-events/aventura-fl","/christmas-events/bardstown-ky","/christmas-events/barnegat-nj","/christmas-events/battle-ground-wa","/christmas-events/bentonville-ar","/christmas-events/bettendorf-ia","/christmas-events/big-bear-lake-ca","/christmas-events/bonner-springs-ks","/christmas-events/carmichael-ca","/christmas-events/chaska-mn","/christmas-events/commerce-city-co","/christmas-events/cranberry-township-pa","/christmas-events/dallas-or","/christmas-events/danville-in","/christmas-events/del-mar-ca","/christmas-events/des-moines-wa","/christmas-events/elk-river-mn","/christmas-events/fair-oaks-ca","/christmas-events/forsyth-ga","/christmas-events/garden-city-mi","/christmas-events/gilroy-ca","/christmas-events/greenwich-ct","/christmas-events/hammond-wi","/christmas-events/hampton-pa","/christmas-events/hanahan-sc","/christmas-events/haverhill-ma","/christmas-events/hernando-ms","/christmas-events/jackson-nh","/christmas-events/laguna-beach-ca","/christmas-events/laguna-hills-ca","/christmas-events/lakeville-mn","/christmas-events/lampasas-tx","/christmas-events/lawrence-ks","/christmas-events/lebanon-or","/christmas-events/libertyville-il","/christmas-events/longwood-fl","/christmas-events/malvern-pa","/christmas-events/marshall-tx","/christmas-events/mcminnville-or","/christmas-events/mill-creek-wa","/christmas-events/montpelier-vt","/christmas-events/mount-horeb-wi","/christmas-events/national-city-ca","/christmas-events/oswego-il","/christmas-events/peoria-az","/christmas-events/pittsburg-ca","/christmas-events/prospect-heights-il","/christmas-events/ramona-ca","/christmas-events/reston-va","/christmas-events/rogers-mn","/christmas-events/rosenberg-tx","/christmas-events/san-juan-capistrano-ca","/christmas-events/silver-spring-md","/christmas-events/silverton-or","/christmas-events/summerfield-nc","/christmas-events/swampscott-ma","/christmas-events/taylor-mi","/christmas-events/thomasville-nc","/christmas-events/villa-park-il","/christmas-events/westmont-il","/christmas-events/yonkers-ny","/christmas-events/auburn-hills-mi","/christmas-events/bartlett-il","/christmas-events/blacksburg-va","/christmas-events/burien-wa","/christmas-events/castle-pines-co","/christmas-events/chadds-ford-pa","/christmas-events/chalmette-la","/christmas-events/cypress-ca","/christmas-events/douglas-az","/christmas-events/floyd-va","/christmas-events/glenview-il","/christmas-events/greensburg-in","/christmas-events/grosse-pointe-mi","/christmas-events/gulfport-ms","/christmas-events/harlingen-tx","/christmas-events/hooksett-nh","/christmas-events/ipswich-ma","/christmas-events/jeffersonville-in","/christmas-events/juneau-ak","/christmas-events/keller-tx","/christmas-events/lady-lake-fl","/christmas-events/lafayette-co","/christmas-events/little-elm-tx","/christmas-events/lynchburg-va","/christmas-events/manlius-ny","/christmas-events/matthews-nc","/christmas-events/mayfield-heights-oh","/christmas-events/mentor-oh","/christmas-events/moorpark-ca","/christmas-events/newberg-or","/christmas-events/norwood-ma","/christmas-events/oldsmar-fl","/christmas-events/palmetto-bay-fl","/christmas-events/rahway-nj","/christmas-events/riverhead-ny","/christmas-events/saint-joseph-mo","/christmas-events/somers-ct","/christmas-events/towanda-ks","/christmas-events/wantage-nj","/christmas-events/washougal-wa","/christmas-events/wentzville-mo","/christmas-events/woodbury-ct","/christmas-events/apopka-fl","/christmas-events/ardmore-ok","/christmas-events/arlington-ma","/christmas-events/atascadero-ca","/christmas-events/auburn-al","/christmas-events/benson-az","/christmas-events/benton-ar","/christmas-events/bluffton-sc","/christmas-events/bristol-tn","/christmas-events/bryant-ar","/christmas-events/burlington-ma","/christmas-events/carbondale-il","/christmas-events/carrollton-tx","/christmas-events/centennial-co","/christmas-events/chesterfield-mi","/christmas-events/cramerton-nc","/christmas-events/daly-city-ca","/christmas-events/delaware-oh","/christmas-events/dublin-oh","/christmas-events/eden-nc","/christmas-events/fairborn-oh","/christmas-events/farmington-mi","/christmas-events/golden-valley-mn","/christmas-events/haleiwa-hi","/christmas-events/hilliard-oh","/christmas-events/hopkinton-ma","/christmas-events/kingsville-tx","/christmas-events/la-puente-ca","/christmas-events/lake-jackson-tx","/christmas-events/lake-mary-fl","/christmas-events/long-beach-ny","/christmas-events/los-altos-ca","/christmas-events/lubbock-tx","/christmas-events/lynnfield-ma","/christmas-events/marblehead-ma","/christmas-events/middletown-oh","/christmas-events/midland-mi","/christmas-events/mint-hill-nc","/christmas-events/mission-viejo-ca","/christmas-events/monterey-park-ca","/christmas-events/muskegon-mi","/christmas-events/navarre-fl","/christmas-events/north-plainfield-nj","/christmas-events/norwalk-ca","/christmas-events/paducah-ky","/christmas-events/pahrump-nv","/christmas-events/pasadena-md","/christmas-events/perry-ga","/christmas-events/ponca-city-ok","/christmas-events/redwood-city-ca","/christmas-events/rock-springs-wy","/christmas-events/safety-harbor-fl","/christmas-events/shepherdsville-ky","/christmas-events/tamarac-fl","/christmas-events/temple-terrace-fl","/christmas-events/the-colony-tx","/christmas-events/trenton-mi","/christmas-events/tulare-ca","/christmas-events/wilsonville-or","/christmas-events/windsor-ca","/christmas-events/alsip-il","/christmas-events/anderson-sc","/christmas-events/antioch-ca","/christmas-events/arlington-tn","/christmas-events/winnetka-il","/christmas-events/attleboro-ma","/christmas-events/auburn-ny","/christmas-events/belleville-il","/christmas-events/belleville-mi","/christmas-events/belmont-ca","/christmas-events/benicia-ca","/christmas-events/billerica-ma","/christmas-events/birmingham-mi","/christmas-events/bisbee-az","/christmas-events/bonney-lake-wa","/christmas-events/brookhaven-ga","/christmas-events/buena-park-ca","/christmas-events/caldwell-id","/christmas-events/calistoga-ca","/christmas-events/columbia-tn","/christmas-events/corrales-nm","/christmas-events/cottage-grove-mn","/christmas-events/culpeper-va","/christmas-events/danvers-ma","/christmas-events/davenport-fl","/christmas-events/davidson-nc","/christmas-events/deltona-fl","/christmas-events/draper-ut","/christmas-events/eagle-river-ak","/christmas-events/farragut-tn","/christmas-events/firestone-co","/christmas-events/fitchburg-wi","/christmas-events/fleming-island-fl","/christmas-events/frederick-co","/christmas-events/freeport-il","/christmas-events/freeport-ny","/christmas-events/galt-ca","/christmas-events/glendale-heights-il","/christmas-events/greenfield-wi","/christmas-events/hagerstown-md","/christmas-events/haines-city-fl","/christmas-events/hammond-la","/christmas-events/highland-village-tx","/christmas-events/hope-mills-nc","/christmas-events/hull-ma","/christmas-events/inver-grove-heights-mn","/christmas-events/ithaca-ny","/christmas-events/johns-creek-ga","/christmas-events/kapolei-hi","/christmas-events/kauai-hi","/christmas-events/kenner-la","/christmas-events/laredo-tx","/christmas-events/laurel-md","/christmas-events/lebanon-oh","/christmas-events/lemont-il","/christmas-events/lewisville-tx","/christmas-events/lincoln-ca","/christmas-events/lisle-il","/christmas-events/long-branch-nj","/christmas-events/longview-tx","/christmas-events/los-banos-ca","/christmas-events/macomb-township-mi","/christmas-events/madison-ms","/christmas-events/mauldin-sc","/christmas-events/mchenry-il","/christmas-events/mebane-nc","/christmas-events/milford-ma","/christmas-events/miramar-fl","/christmas-events/morgan-hill-ca","/christmas-events/morrisville-nc","/christmas-events/mount-lebanon-pa","/christmas-events/mukilteo-wa","/christmas-events/nebraska-city-ne","/christmas-events/neenah-wi","/christmas-events/niagara-falls-ny","/christmas-events/nixa-mo","/christmas-events/north-fort-myers-fl","/christmas-events/north-highlands-ca","/christmas-events/north-platte-ne","/christmas-events/oakdale-mn","/christmas-events/orange-city-fl","/christmas-events/orangevale-ca","/christmas-events/ozark-mo","/christmas-events/pasco-wa","/christmas-events/philomath-or","/christmas-events/pleasant-grove-ut","/christmas-events/pontiac-mi","/christmas-events/prescott-az","/christmas-events/rialto-ca","/christmas-events/ridgeland-ms","/christmas-events/rockport-ma","/christmas-events/rowlett-tx","/christmas-events/salem-va","/christmas-events/sandy-springs-ga","/christmas-events/sewickley-pa","/christmas-events/sidney-oh","/christmas-events/siler-city-nc","/christmas-events/smithfield-va","/christmas-events/smithville-mo","/christmas-events/south-riding-va","/christmas-events/st-charles-il","/christmas-events/st-cloud-fl","/christmas-events/stoneham-ma","/christmas-events/stow-oh","/christmas-events/sun-prairie-wi","/christmas-events/taunton-ma","/christmas-events/terrell-tx","/christmas-events/tombstone-az","/christmas-events/troy-mi","/christmas-events/tupelo-ms","/christmas-events/tyler-tx","/christmas-events/universal-city-tx","/christmas-events/upper-arlington-oh","/christmas-events/vestavia-hills-al","/christmas-events/warren-township-nj","/christmas-events/warrenton-va","/christmas-events/watertown-wi","/christmas-events/watsonville-ca","/christmas-events/wheaton-md","/christmas-events/willingboro-nj","/christmas-events/ashland-va","/christmas-events/avon-oh","/christmas-events/ballwin-mo","/christmas-events/bellaire-tx","/christmas-events/bernalillo-nm","/christmas-events/brighton-mi","/christmas-events/brockton-ma","/christmas-events/brookings-sd","/christmas-events/brookline-ma","/christmas-events/camas-wa","/christmas-events/carpentersville-il","/christmas-events/carrboro-nc","/christmas-events/carson-ca","/christmas-events/chantilly-va","/christmas-events/chelsea-ma","/christmas-events/cherry-hill-nj","/christmas-events/clayton-nc","/christmas-events/clearfield-ut","/christmas-events/colton-ca","/christmas-events/columbus-ms","/christmas-events/commerce-township-mi","/christmas-events/conway-ar","/christmas-events/coon-rapids-mn","/christmas-events/corunna-mi","/christmas-events/de-pere-wi","/christmas-events/deforest-wi","/christmas-events/dormont-pa","/christmas-events/downingtown-pa","/christmas-events/duxbury-ma","/christmas-events/east-peoria-il","/christmas-events/east-troy-wi","/christmas-events/ellicott-city-md","/christmas-events/elmont-ny","/christmas-events/englewood-fl","/christmas-events/erie-co","/christmas-events/evergreen-park-il","/christmas-events/exeter-ca","/christmas-events/farmington-hills-mi","/christmas-events/folly-beach-sc","/christmas-events/fowler-ca","/christmas-events/fredericksburg-va","/christmas-events/gardena-ca","/christmas-events/glassboro-nj","/christmas-events/grass-valley-ca","/christmas-events/greenacres-city-fl","/christmas-events/hesston-ks","/christmas-events/hinsdale-il","/christmas-events/homewood-al","/christmas-events/huntsville-tx","/christmas-events/jeffersontown-ky","/christmas-events/kennewick-wa","/christmas-events/kettering-oh","/christmas-events/ladera-ranch-ca","/christmas-events/lake-stevens-wa","/christmas-events/lake-wylie-sc","/christmas-events/lake-in-the-hills-il","/christmas-events/lancaster-oh","/christmas-events/leland-nc","/christmas-events/levittown-ny","/christmas-events/lilburn-ga","/christmas-events/lomita-ca","/christmas-events/los-lunas-nm","/christmas-events/maitland-fl","/christmas-events/marietta-oh","/christmas-events/marion-ar","/christmas-events/medford-or","/christmas-events/melissa-tx","/christmas-events/methuen-ma","/christmas-events/middleburg-va","/christmas-events/middleton-wi","/christmas-events/mill-valley-ca","/christmas-events/milliken-co","/christmas-events/milton-ga","/christmas-events/mokena-il","/christmas-events/mooresville-nc","/christmas-events/new-glarus-wi","/christmas-events/new-lenox-il","/christmas-events/norco-ca","/christmas-events/normal-il","/christmas-events/ofallon-mo","/christmas-events/oakley-ca","/christmas-events/oconomowoc-wi","/christmas-events/ogden-ut","/christmas-events/olmsted-falls-oh","/christmas-events/perris-ca","/christmas-events/plymouth-mi","/christmas-events/port-charlotte-fl","/christmas-events/portsmouth-nh","/christmas-events/princeton-tx","/christmas-events/prosper-tx","/christmas-events/racine-wi","/christmas-events/radcliff-ky","/christmas-events/redford-mi","/christmas-events/salem-ma","/christmas-events/san-carlos-ca","/christmas-events/san-pablo-ca","/christmas-events/seminole-fl","/christmas-events/shawnee-ks","/christmas-events/sherwood-or","/christmas-events/shoreview-mn","/christmas-events/smithtown-ny","/christmas-events/south-san-francisco-ca","/christmas-events/st-helena-ca","/christmas-events/stillwater-mn","/christmas-events/suisun-city-ca","/christmas-events/tavares-fl","/christmas-events/terre-haute-in","/christmas-events/tooele-ut","/christmas-events/vandalia-oh","/christmas-events/vineland-nj","/christmas-events/waianae-hi","/christmas-events/waunakee-wi","/christmas-events/west-chicago-il","/christmas-events/west-linn-or","/christmas-events/west-memphis-ar","/christmas-events/westlake-oh","/christmas-events/westminster-md","/christmas-events/woodinville-wa","/christmas-events/wyandotte-mi","/christmas-events/adamstown-pa","/christmas-events/anderson-in","/christmas-events/bartlesville-ok","/christmas-events/beverly-hills-ca","/christmas-events/bloomington-il","/christmas-events/broken-arrow-ok","/christmas-events/cape-girardeau-mo","/christmas-events/centreville-va","/christmas-events/clifton-nj","/christmas-events/climax-springs-mo","/christmas-events/dearborn-heights-mi","/christmas-events/east-haven-ct","/christmas-events/easton-pa","/christmas-events/fountain-co","/christmas-events/freehold-nj","/christmas-events/fruitland-park-fl","/christmas-events/glastonbury-ct","/christmas-events/glen-ridge-nj","/christmas-events/gloucester-township-nj","/christmas-events/grosse-pointe-farms-mi","/christmas-events/hawthorne-nj","/christmas-events/hewitt-tx","/christmas-events/homewood-il","/christmas-events/king-of-prussia-pa","/christmas-events/kingsport-tn","/christmas-events/la-grange-il","/christmas-events/la-habra-ca","/christmas-events/lake-oswego-or","/christmas-events/larkspur-ca","/christmas-events/leawood-ks","/christmas-events/lebanon-in","/christmas-events/mansfield-oh","/christmas-events/marshfield-ma","/christmas-events/mechanicsburg-pa","/christmas-events/milford-mi","/christmas-events/monkton-md","/christmas-events/muncie-in","/christmas-events/new-albany-oh","/christmas-events/new-hartford-ny","/christmas-events/new-philadelphia-oh","/christmas-events/osage-beach-mo","/christmas-events/papillion-ne","/christmas-events/perkasie-pa","/christmas-events/pitman-nj","/christmas-events/pleasantville-ny","/christmas-events/pottsville-pa","/christmas-events/princeton-nj","/christmas-events/red-bank-nj","/christmas-events/reynoldsburg-oh","/christmas-events/roseville-mn","/christmas-events/secaucus-nj","/christmas-events/shawsville-va","/christmas-events/spotsylvania-courthouse-va","/christmas-events/tarrytown-ny","/christmas-events/toms-river-nj","/christmas-events/tuscaloosa-al","/christmas-events/walpole-ma","/christmas-events/westford-ma","/christmas-events/wheeling-wv","/christmas-events/woodridge-il","/christmas-events/youngstown-oh","/christmas-events/aiken-sc","/christmas-events/alvin-tx","/christmas-events/ankeny-ia","/christmas-events/asheboro-nc","/christmas-events/baldwin-park-ca","/christmas-events/beaver-dam-wi","/christmas-events/bedford-tx","/christmas-events/brentwood-tn","/christmas-events/brooklyn-park-mn","/christmas-events/bryan-tx","/christmas-events/calumet-city-il","/christmas-events/canton-mi","/christmas-events/centerville-ut","/christmas-events/chamblee-ga","/christmas-events/champlin-mn","/christmas-events/collingswood-nj","/christmas-events/cookeville-tn","/christmas-events/darien-ct","/christmas-events/dedham-ma","/christmas-events/deerfield-il","/christmas-events/dinuba-ca","/christmas-events/duncanville-tx","/christmas-events/easley-sc","/christmas-events/edison-nj","/christmas-events/edmond-ok","/christmas-events/el-reno-ok","/christmas-events/emporia-ks","/christmas-events/enterprise-al","/christmas-events/erie-pa","/christmas-events/eureka-ca","/christmas-events/farmington-nm","/christmas-events/florence-sc","/christmas-events/fountain-valley-ca","/christmas-events/front-royal-va","/christmas-events/goshen-in","/christmas-events/greenwich-nj","/christmas-events/grove-city-oh","/christmas-events/hallandale-beach-fl","/christmas-events/haltom-city-tx","/christmas-events/harrisburg-nc","/christmas-events/havelock-nc","/christmas-events/hays-ks","/christmas-events/helena-mt","/christmas-events/hilo-hi","/christmas-events/hilton-head-island-sc","/christmas-events/johnson-city-tn","/christmas-events/johnston-ia","/christmas-events/kenmore-wa","/christmas-events/kingsburg-ca","/christmas-events/laguna-niguel-ca","/christmas-events/lake-havasu-city-az","/christmas-events/lexington-sc","/christmas-events/los-gatos-ca","/christmas-events/madisonville-la","/christmas-events/mahwah-nj","/christmas-events/martinsburg-wv","/christmas-events/maryland-heights-mo","/christmas-events/melrose-ma","/christmas-events/meridian-id","/christmas-events/merrick-ny","/christmas-events/millbury-ma","/christmas-events/milwaukie-or","/christmas-events/missouri-city-tx","/christmas-events/moline-il","/christmas-events/needham-ma","/christmas-events/newport-ri","/christmas-events/newton-ia","/christmas-events/oak-brook-il","/christmas-events/oak-creek-wi","/christmas-events/oak-ridge-tn","/christmas-events/paradise-ca","/christmas-events/paramount-ca","/christmas-events/pinellas-park-fl","/christmas-events/piqua-oh","/christmas-events/portage-in","/christmas-events/randolph-nj","/christmas-events/ripon-ca","/christmas-events/rochester-nh","/christmas-events/rocky-river-oh","/christmas-events/rosemead-ca","/christmas-events/roswell-nm","/christmas-events/royal-palm-beach-fl","/christmas-events/sapulpa-ok","/christmas-events/saugus-ma","/christmas-events/sevierville-tn","/christmas-events/shawnee-ok","/christmas-events/somerville-ma","/christmas-events/southfield-mi","/christmas-events/southington-ct","/christmas-events/sparks-nv","/christmas-events/spring-hill-tn","/christmas-events/springfield-tn","/christmas-events/stillwater-ok","/christmas-events/sumter-sc","/christmas-events/swedesboro-nj","/christmas-events/syracuse-ut","/christmas-events/tucker-ga","/christmas-events/victorville-ca","/christmas-events/waterford-ct","/christmas-events/waukee-ia","/christmas-events/west-covina-ca","/christmas-events/weston-fl","/christmas-events/white-plains-ny","/christmas-events/white-settlement-tx","/christmas-events/wilmington-ma","/christmas-events/wylie-tx","/christmas-events/wyoming-mi","/christmas-events/ypsilanti-mi","/christmas-events/acton-ma","/christmas-events/alexandria-la","/christmas-events/altoona-ia","/christmas-events/altoona-pa","/christmas-events/amherst-ma","/christmas-events/ashburn-va","/christmas-events/auburn-ma","/christmas-events/avondale-az","/christmas-events/barnstable-ma","/christmas-events/batavia-il","/christmas-events/beaumont-tx","/christmas-events/beaver-pa","/christmas-events/beavercreek-oh","/christmas-events/belmont-nc","/christmas-events/big-lake-mn","/christmas-events/boardman-oh","/christmas-events/brea-ca","/christmas-events/brook-park-oh","/christmas-events/burlingame-ca","/christmas-events/butler-pa","/christmas-events/campbell-ca","/christmas-events/celebration-fl","/christmas-events/charlottesville-va","/christmas-events/chelmsford-ma","/christmas-events/cibolo-tx","/christmas-events/cicero-il","/christmas-events/conway-nh","/christmas-events/conyers-ga","/christmas-events/crystal-mn","/christmas-events/cutler-bay-fl","/christmas-events/danville-ky","/christmas-events/danville-va","/christmas-events/darien-il","/christmas-events/east-palo-alto-ca","/christmas-events/edgewater-fl","/christmas-events/elkhart-in","/christmas-events/elmira-ny","/christmas-events/fairfield-oh","/christmas-events/farmington-mn","/christmas-events/fenton-mi","/christmas-events/forest-va","/christmas-events/foster-city-ca","/christmas-events/fountain-hills-az","/christmas-events/fulshear-tx","/christmas-events/garden-city-ny","/christmas-events/georgetown-co","/christmas-events/goodyear-az","/christmas-events/green-oh","/christmas-events/hanover-park-il","/christmas-events/happy-valley-or","/christmas-events/hartland-wi","/christmas-events/hercules-ca","/christmas-events/herriman-ut","/christmas-events/hesperia-ca","/christmas-events/hickory-nc","/christmas-events/holly-mi","/christmas-events/howard-wi","/christmas-events/idaho-falls-id","/christmas-events/jacksonville-nc","/christmas-events/kalispell-mt","/christmas-events/kaneohe-hi","/christmas-events/key-biscayne-fl","/christmas-events/kingman-az","/christmas-events/kodiak-ak","/christmas-events/kuna-id","/christmas-events/la-mirada-ca","/christmas-events/lacey-wa","/christmas-events/lafayette-ca","/christmas-events/lakewood-wa","/christmas-events/lathrop-ca","/christmas-events/laurel-ms","/christmas-events/lemon-grove-ca","/christmas-events/lodi-ca","/christmas-events/madera-ca","/christmas-events/manor-tx","/christmas-events/mansfield-tx","/christmas-events/maricopa-az","/christmas-events/maumelle-ar","/christmas-events/melrose-park-il","/christmas-events/miami-gardens-fl","/christmas-events/middleburg-heights-oh","/christmas-events/midwest-city-ok","/christmas-events/millbrae-ca","/christmas-events/milpitas-ca","/christmas-events/minot-nd","/christmas-events/mishawaka-in","/christmas-events/mitchell-sd","/christmas-events/monroe-mi","/christmas-events/morton-grove-il","/christmas-events/murphy-tx","/christmas-events/muskogee-ok","/christmas-events/new-holland-pa","/christmas-events/new-hope-mn","/christmas-events/north-miami-beach-fl","/christmas-events/north-olmsted-oh","/christmas-events/north-royalton-oh","/christmas-events/northglenn-co","/christmas-events/overland-mo","/christmas-events/oxford-oh","/christmas-events/palm-city-fl","/christmas-events/paragould-ar","/christmas-events/pinole-ca","/christmas-events/pittsfield-ma","/christmas-events/placerville-ca","/christmas-events/pomona-ca","/christmas-events/port-washington-ny","/christmas-events/portage-mi","/christmas-events/quincy-ma","/christmas-events/ramsey-mn","/christmas-events/redding-ca","/christmas-events/rio-rancho-nm","/christmas-events/rome-ny","/christmas-events/roseville-mi","/christmas-events/salisbury-md","/christmas-events/sammamish-wa","/christmas-events/san-bruno-ca","/christmas-events/san-gabriel-ca","/christmas-events/santa-maria-ca","/christmas-events/seaford-de","/christmas-events/seward-ak","/christmas-events/sewell-nj","/christmas-events/shakopee-mn","/christmas-events/simpsonville-sc","/christmas-events/smyrna-tn","/christmas-events/south-pasadena-ca","/christmas-events/southgate-mi","/christmas-events/spartanburg-sc","/christmas-events/spokane-valley-wa","/christmas-events/saint-louis-park-mn","/christmas-events/sutter-creek-ca","/christmas-events/texas-city-tx","/christmas-events/tracy-ca","/christmas-events/troy-ny","/christmas-events/truckee-ca","/christmas-events/ukiah-ca","/christmas-events/vernon-hills-il","/christmas-events/vestal-ny","/christmas-events/vienna-va","/christmas-events/vincentown-nj","/christmas-events/vinton-va","/christmas-events/voorhees-nj","/christmas-events/warwick-ri","/christmas-events/wayne-nj","/christmas-events/wellington-co","/christmas-events/west-fargo-nd","/christmas-events/west-sacramento-ca","/christmas-events/west-saint-paul-mn","/christmas-events/white-bear-lake-mn","/christmas-events/winter-springs-fl","/christmas-events/woburn-ma","/christmas-events/woodbridge-nj","/christmas-events/woodburn-or","/christmas-events/yucaipa-ca","/christmas-events/yukon-ok","/christmas-events/alton-il","/christmas-events/american-fork-ut","/christmas-events/anoka-mn","/christmas-events/apple-valley-mn","/christmas-events/appomattox-va","/christmas-events/austin-mn","/christmas-events/avon-lake-oh","/christmas-events/beaumont-ca","/christmas-events/bellevue-oh","/christmas-events/belmont-ma","/christmas-events/berwyn-il","/christmas-events/bethlehem-pa","/christmas-events/blaine-mn","/christmas-events/bloomington-in","/christmas-events/blountville-tn","/christmas-events/bohemia-ny","/christmas-events/bowdon-ga","/christmas-events/brewerton-ny","/christmas-events/bristol-ri","/christmas-events/brogue-pa","/christmas-events/brooklyn-park-md","/christmas-events/burlington-vt","/christmas-events/burton-oh","/christmas-events/camp-hill-pa","/christmas-events/carlsbad-nm","/christmas-events/carson-city-nv","/christmas-events/chagrin-falls-oh","/christmas-events/charlestown-in","/christmas-events/chestertown-md","/christmas-events/christiansburg-va","/christmas-events/concord-nh","/christmas-events/cooper-city-fl","/christmas-events/corydon-in","/christmas-events/crestwood-ky","/christmas-events/cypress-tx","/christmas-events/dansville-ny","/christmas-events/deerwood-mn","/christmas-events/dracut-ma","/christmas-events/easton-ma","/christmas-events/elk-grove-village-il","/christmas-events/ellenton-fl","/christmas-events/ellington-ct","/christmas-events/enola-pa","/christmas-events/frankford-de","/christmas-events/franklin-ga","/christmas-events/fremont-ne","/christmas-events/gadsden-al","/christmas-events/gahanna-oh","/christmas-events/gardner-ma","/christmas-events/garfield-heights-oh","/christmas-events/gold-hill-or","/christmas-events/granite-falls-nc","/christmas-events/granville-oh","/christmas-events/green-valley-az","/christmas-events/hartland-mi","/christmas-events/hasbrouck-heights-nj","/christmas-events/haslet-tx","/christmas-events/hawkinsville-ga","/christmas-events/hebron-ky","/christmas-events/henrietta-ny","/christmas-events/hewlett-ny","/christmas-events/hudson-nh","/christmas-events/jamestown-ny","/christmas-events/laramie-wy","/christmas-events/lawrenceville-ga","/christmas-events/lincoln-park-mi","/christmas-events/lock-haven-pa","/christmas-events/longview-wa","/christmas-events/lufkin-tx","/christmas-events/lyndhurst-nj","/christmas-events/maywood-nj","/christmas-events/mclean-va","/christmas-events/milan-oh","/christmas-events/monroe-nc","/christmas-events/monroe-nj","/christmas-events/mount-airy-md","/christmas-events/murray-ut","/christmas-events/new-brighton-mn","/christmas-events/new-cumberland-pa","/christmas-events/new-haven-in","/christmas-events/new-iberia-la","/christmas-events/new-london-ct","/christmas-events/newton-nc","/christmas-events/norristown-pa","/christmas-events/north-andover-ma","/christmas-events/north-ogden-ut","/christmas-events/northfield-mn","/christmas-events/norwich-ct","/christmas-events/novi-mi","/christmas-events/ocean-nj","/christmas-events/opelika-al","/christmas-events/ottumwa-ia","/christmas-events/plainfield-il","/christmas-events/plumsted-nj","/christmas-events/port-huron-mi","/christmas-events/porterville-ca","/christmas-events/powell-oh","/christmas-events/powhatan-va","/christmas-events/princeton-wv","/christmas-events/queensbury-ny","/christmas-events/rancho-cordova-ca","/christmas-events/ridgedale-mo","/christmas-events/roseland-nj","/christmas-events/royston-ga","/christmas-events/sachse-tx","/christmas-events/saint-george-sc","/christmas-events/san-luis-obispo-ca","/christmas-events/santa-clarita-ca","/christmas-events/saraland-al","/christmas-events/saratoga-springs-ny","/christmas-events/schenectady-ny","/christmas-events/shelby-township-mi","/christmas-events/shippensburg-pa","/christmas-events/south-kingstown-ri","/christmas-events/south-saint-paul-mn","/christmas-events/stony-point-ny","/christmas-events/tappan-ny","/christmas-events/tewksbury-ma","/christmas-events/tukwila-wa","/christmas-events/greater-upper-marlboro-md","/christmas-events/vail-az","/christmas-events/wallington-nj","/christmas-events/waltham-ma","/christmas-events/willoughby-oh","/christmas-events/yuma-az","/christmas-events/albany-ca","/christmas-events/aliso-viejo-ca","/christmas-events/amana-ia","/christmas-events/brookfield-il","/christmas-events/cleburne-tx","/christmas-events/cuyahoga-falls-oh","/christmas-events/dickinson-tx","/christmas-events/edina-mn","/christmas-events/edisto-beach-sc","/christmas-events/elyria-oh","/christmas-events/euclid-oh","/christmas-events/everett-ma","/christmas-events/frankfort-il","/christmas-events/friendswood-tx","/christmas-events/glen-cove-ny","/christmas-events/grand-forks-nd","/christmas-events/hannibal-mo","/christmas-events/hanover-pa","/christmas-events/hastings-mn","/christmas-events/hawaii-kai-hi","/christmas-events/hialeah-gardens-fl","/christmas-events/huntington-ny","/christmas-events/imperial-beach-ca","/christmas-events/la-vergne-tn","/christmas-events/la-vista-ne","/christmas-events/lakewood-oh","/christmas-events/lockport-ny","/christmas-events/martinez-ca","/christmas-events/massapequa-ny","/christmas-events/middle-river-md","/christmas-events/mount-holly-nc","/christmas-events/mountlake-terrace-wa","/christmas-events/murrieta-ca","/christmas-events/natchez-ms","/christmas-events/nogales-az","/christmas-events/norman-ok","/christmas-events/ocoee-fl","/christmas-events/orem-ut","/christmas-events/oswego-ny","/christmas-events/owasso-ok","/christmas-events/pearl-city-hi","/christmas-events/pickerington-oh","/christmas-events/redmond-or","/christmas-events/rutland-vt","/christmas-events/seatac-wa","/christmas-events/security-widefield-co","/christmas-events/shaker-heights-oh","/christmas-events/sioux-city-ia","/christmas-events/south-euclid-oh","/christmas-events/south-miami-fl","/christmas-events/spring-valley-ca","/christmas-events/sterling-va","/christmas-events/taylors-falls-mn","/christmas-events/venice-fl","/christmas-events/waipahu-hi","/christmas-events/watertown-ma","/christmas-events/waynesboro-va","/christmas-events/winchester-ma","/christmas-events/aberdeen-sd","/christmas-events/andover-mn","/christmas-events/bangor-me","/christmas-events/bay-shore-ny","/christmas-events/bedford-nh","/christmas-events/bellingham-wa","/christmas-events/bend-or","/christmas-events/binghamton-ny","/christmas-events/braintree-ma","/christmas-events/brunswick-oh","/christmas-events/butte-mt","/christmas-events/cleveland-heights-oh","/christmas-events/commerce-ga","/christmas-events/converse-tx","/christmas-events/dale-city-va","/christmas-events/decatur-il","/christmas-events/eastpointe-mi","/christmas-events/eden-prairie-mn","/christmas-events/franklin-ma","/christmas-events/grand-island-ne","/christmas-events/harrison-township-mi","/christmas-events/harrisonburg-va","/christmas-events/havertown-pa","/christmas-events/henderson-ky","/christmas-events/horn-lake-ms","/christmas-events/huntington-wv","/christmas-events/lawrence-in","/christmas-events/lincolnton-nc","/christmas-events/lindenhurst-ny","/christmas-events/lino-lakes-mn","/christmas-events/manhattan-ks","/christmas-events/maryville-tn","/christmas-events/meadville-pa","/christmas-events/miami-lakes-fl","/christmas-events/milton-ma","/christmas-events/newark-ca","/christmas-events/newark-de","/christmas-events/north-little-rock-ar","/christmas-events/north-miami-fl","/christmas-events/notre-dame-in","/christmas-events/palatka-fl","/christmas-events/peabody-ma","/christmas-events/pekin-il","/christmas-events/pierre-sd","/christmas-events/plymouth-mn","/christmas-events/point-pleasant-beach-nj","/christmas-events/prior-lake-mn","/christmas-events/rancho-santa-margarita-ca","/christmas-events/reading-pa","/christmas-events/rock-creek-oh","/christmas-events/romulus-mi","/christmas-events/rosemount-mn","/christmas-events/savage-mn","/christmas-events/scranton-pa","/christmas-events/south-elgin-il","/christmas-events/st-clair-shores-mi","/christmas-events/stoughton-ma","/christmas-events/union-ky","/christmas-events/union-city-ca","/christmas-events/university-park-tx","/christmas-events/waterloo-ia","/christmas-events/west-hartford-ct","/christmas-events/westfield-nj","/christmas-events/yacolt-wa","/christmas-events/christmas-in-bordeaux-with-kids","/christmas-events/christmas-in-colmar-with-kids","/christmas-events/christmas-in-lille-with-kids","/christmas-events/christmas-in-lyon-with-kids","/christmas-events/christmas-in-marseille-with-kids","/christmas-events/christmas-in-nancy-with-kids","/christmas-events/christmas-in-nantes-with-kids","/christmas-events/christmas-in-nice-with-kids","/christmas-events/christmas-in-paris-with-kids","/christmas-events/christmas-in-reims-with-kids","/christmas-events/christmas-in-strasbourg-with-kids","/christmas-events/christmas-in-toulouse-with-kids","/christmas-events/noel-avec-les-enfants-aix-en-provence","/christmas-events/noel-avec-les-enfants-ajaccio","/christmas-events/noel-avec-les-enfants-albi","/christmas-events/noel-avec-les-enfants-amiens","/christmas-events/noel-avec-les-enfants-angers","/christmas-events/noel-avec-les-enfants-annecy","/christmas-events/noel-avec-les-enfants-antibes","/christmas-events/noel-avec-les-enfants-arles","/christmas-events/noel-avec-les-enfants-arras","/christmas-events/noel-avec-les-enfants-asnieres-sur-seine","/christmas-events/noel-avec-les-enfants-aubervilliers","/christmas-events/noel-avec-les-enfants-avignon","/christmas-events/noel-avec-les-enfants-belfort","/christmas-events/noel-avec-les-enfants-besancon","/christmas-events/noel-avec-les-enfants-beziers","/christmas-events/noel-avec-les-enfants-bordeaux","/christmas-events/noel-avec-les-enfants-bourges","/christmas-events/noel-avec-les-enfants-brest","/christmas-events/noel-avec-les-enfants-brive-la-gaillarde","/christmas-events/noel-avec-les-enfants-caen","/christmas-events/noel-avec-les-enfants-calais","/christmas-events/noel-avec-les-enfants-cannes","/christmas-events/noel-avec-les-enfants-chalons-en-champagne","/christmas-events/noel-avec-les-enfants-chambery","/christmas-events/noel-avec-les-enfants-cherbourg-en-cotentin","/christmas-events/noel-avec-les-enfants-clamart","/christmas-events/noel-avec-les-enfants-clermont-ferrand","/christmas-events/noel-avec-les-enfants-colmar","/christmas-events/noel-avec-les-enfants-dijon","/christmas-events/noel-avec-les-enfants-dunkerque","/christmas-events/noel-avec-les-enfants-eguisheim","/christmas-events/noel-avec-les-enfants-frejus","/christmas-events/noel-avec-les-enfants-grenoble","/christmas-events/noel-avec-les-enfants-haguenau","/christmas-events/noel-avec-les-enfants-hyeres","/christmas-events/noel-avec-les-enfants-ivry-sur-seine","/christmas-events/noel-avec-les-enfants-kaysersberg","/christmas-events/noel-avec-les-enfants-la-roche-sur-yon","/christmas-events/noel-avec-les-enfants-la-rochelle","/christmas-events/noel-avec-les-enfants-la-seyne-sur-mer","/christmas-events/noel-avec-les-enfants-laval","/christmas-events/noel-avec-les-enfants-le-havre","/christmas-events/noel-avec-les-enfants-le-mans","/christmas-events/noel-avec-les-enfants-lens","/christmas-events/noel-avec-les-enfants-lille","/christmas-events/noel-avec-les-enfants-limoges","/christmas-events/noel-avec-les-enfants-lorient","/christmas-events/noel-avec-les-enfants-lyon","/christmas-events/noel-avec-les-enfants-marseille","/christmas-events/noel-avec-les-enfants-merignac","/christmas-events/noel-avec-les-enfants-metz","/christmas-events/noel-avec-les-enfants-montauban","/christmas-events/noel-avec-les-enfants-montpellier","/christmas-events/noel-avec-les-enfants-mulhouse","/christmas-events/noel-avec-les-enfants-nancy","/christmas-events/noel-avec-les-enfants-nantes","/christmas-events/noel-avec-les-enfants-narbonne","/christmas-events/noel-avec-les-enfants-nice","/christmas-events/noel-avec-les-enfants-nimes","/christmas-events/noel-avec-les-enfants-obernai","/christmas-events/noel-avec-les-enfants-orleans","/christmas-events/noel-avec-les-enfants-pantin","/christmas-events/noel-avec-les-enfants-paris","/christmas-events/noel-avec-les-enfants-pau","/christmas-events/noel-avec-les-enfants-perpignan","/christmas-events/noel-avec-les-enfants-poitiers","/christmas-events/noel-avec-les-enfants-quimper","/christmas-events/noel-avec-les-enfants-reims","/christmas-events/noel-avec-les-enfants-rennes","/christmas-events/noel-avec-les-enfants-riquewihr","/christmas-events/noel-avec-les-enfants-rouen","/christmas-events/noel-avec-les-enfants-saint-etienne","/christmas-events/noel-avec-les-enfants-saint-maur-des-fosses","/christmas-events/noel-avec-les-enfants-saint-quentin","/christmas-events/noel-avec-les-enfants-selestat","/christmas-events/noel-avec-les-enfants-strasbourg","/christmas-events/noel-avec-les-enfants-toulon","/christmas-events/noel-avec-les-enfants-toulouse","/christmas-events/noel-avec-les-enfants-tours","/christmas-events/noel-avec-les-enfants-valence","/christmas-events/noel-avec-les-enfants-versailles","/christmas-events/noel-avec-les-enfants-villeneuve-d-ascq"]);
/* wave 5 (Nov 30 2026, owner rule): a city page with fewer than 4 events gets no today-and-this-weekend page:
   no route, no sitemap entry, no links to it and no today-page images. */
var MD_NO_WK = new Set(["/christmas-events/apopka-fl","/christmas-events/ardmore-ok","/christmas-events/arlington-ma","/christmas-events/atascadero-ca","/christmas-events/auburn-al","/christmas-events/benson-az","/christmas-events/benton-ar","/christmas-events/bluffton-sc","/christmas-events/bristol-tn","/christmas-events/bryant-ar","/christmas-events/burlington-ma","/christmas-events/carbondale-il","/christmas-events/carrollton-tx","/christmas-events/centennial-co","/christmas-events/chesterfield-mi","/christmas-events/cramerton-nc","/christmas-events/daly-city-ca","/christmas-events/delaware-oh","/christmas-events/dublin-oh","/christmas-events/eden-nc","/christmas-events/fairborn-oh","/christmas-events/farmington-mi","/christmas-events/golden-valley-mn","/christmas-events/haleiwa-hi","/christmas-events/hilliard-oh","/christmas-events/hopkinton-ma","/christmas-events/kingsville-tx","/christmas-events/la-puente-ca","/christmas-events/lake-jackson-tx","/christmas-events/lake-mary-fl","/christmas-events/long-beach-ny","/christmas-events/los-altos-ca","/christmas-events/lubbock-tx","/christmas-events/lynnfield-ma","/christmas-events/marblehead-ma","/christmas-events/middletown-oh","/christmas-events/midland-mi","/christmas-events/mint-hill-nc","/christmas-events/mission-viejo-ca","/christmas-events/monterey-park-ca","/christmas-events/muskegon-mi","/christmas-events/navarre-fl","/christmas-events/north-plainfield-nj","/christmas-events/norwalk-ca","/christmas-events/paducah-ky","/christmas-events/pahrump-nv","/christmas-events/pasadena-md","/christmas-events/perry-ga","/christmas-events/ponca-city-ok","/christmas-events/redwood-city-ca","/christmas-events/rock-springs-wy","/christmas-events/safety-harbor-fl","/christmas-events/shepherdsville-ky","/christmas-events/tamarac-fl","/christmas-events/temple-terrace-fl","/christmas-events/the-colony-tx","/christmas-events/trenton-mi","/christmas-events/tulare-ca","/christmas-events/wilsonville-or","/christmas-events/windsor-ca","/christmas-events/alsip-il","/christmas-events/anderson-sc","/christmas-events/antioch-ca","/christmas-events/arlington-tn","/christmas-events/auburn-ny","/christmas-events/belleville-il","/christmas-events/belleville-mi","/christmas-events/belmont-ca","/christmas-events/benicia-ca","/christmas-events/billerica-ma","/christmas-events/bonney-lake-wa","/christmas-events/brookhaven-ga","/christmas-events/buena-park-ca","/christmas-events/caldwell-id","/christmas-events/calistoga-ca","/christmas-events/columbia-tn","/christmas-events/cottage-grove-mn","/christmas-events/culpeper-va","/christmas-events/danvers-ma","/christmas-events/davenport-fl","/christmas-events/davidson-nc","/christmas-events/deltona-fl","/christmas-events/draper-ut","/christmas-events/eagle-river-ak","/christmas-events/farragut-tn","/christmas-events/firestone-co","/christmas-events/fitchburg-wi","/christmas-events/fleming-island-fl","/christmas-events/frederick-co","/christmas-events/freeport-il","/christmas-events/freeport-ny","/christmas-events/galt-ca","/christmas-events/glendale-heights-il","/christmas-events/greenfield-wi","/christmas-events/hagerstown-md","/christmas-events/haines-city-fl","/christmas-events/hammond-la","/christmas-events/highland-village-tx","/christmas-events/hope-mills-nc","/christmas-events/hull-ma","/christmas-events/inver-grove-heights-mn","/christmas-events/ithaca-ny","/christmas-events/johns-creek-ga","/christmas-events/kapolei-hi","/christmas-events/kauai-hi","/christmas-events/laredo-tx","/christmas-events/laurel-md","/christmas-events/lebanon-oh","/christmas-events/lemont-il","/christmas-events/lewisville-tx","/christmas-events/lincoln-ca","/christmas-events/lisle-il","/christmas-events/long-branch-nj","/christmas-events/los-banos-ca","/christmas-events/madison-ms","/christmas-events/mauldin-sc","/christmas-events/mebane-nc","/christmas-events/milford-ma","/christmas-events/miramar-fl","/christmas-events/morgan-hill-ca","/christmas-events/morrisville-nc","/christmas-events/mount-lebanon-pa","/christmas-events/mukilteo-wa","/christmas-events/nebraska-city-ne","/christmas-events/neenah-wi","/christmas-events/niagara-falls-ny","/christmas-events/nixa-mo","/christmas-events/north-fort-myers-fl","/christmas-events/north-highlands-ca","/christmas-events/north-platte-ne","/christmas-events/oakdale-mn","/christmas-events/orange-city-fl","/christmas-events/orangevale-ca","/christmas-events/ozark-mo","/christmas-events/pasco-wa","/christmas-events/philomath-or","/christmas-events/pleasant-grove-ut","/christmas-events/prescott-az","/christmas-events/rialto-ca","/christmas-events/ridgeland-ms","/christmas-events/rockport-ma","/christmas-events/rowlett-tx","/christmas-events/salem-va","/christmas-events/sandy-springs-ga","/christmas-events/sewickley-pa","/christmas-events/sidney-oh","/christmas-events/smithfield-va","/christmas-events/smithville-mo","/christmas-events/south-riding-va","/christmas-events/st-cloud-fl","/christmas-events/stow-oh","/christmas-events/taunton-ma","/christmas-events/terrell-tx","/christmas-events/tupelo-ms","/christmas-events/tyler-tx","/christmas-events/universal-city-tx","/christmas-events/upper-arlington-oh","/christmas-events/vestavia-hills-al","/christmas-events/warren-township-nj","/christmas-events/warrenton-va","/christmas-events/watsonville-ca","/christmas-events/wheaton-md","/christmas-events/willingboro-nj","/christmas-events/ashland-va","/christmas-events/avon-oh","/christmas-events/ballwin-mo","/christmas-events/bellaire-tx","/christmas-events/bernalillo-nm","/christmas-events/brighton-mi","/christmas-events/brookings-sd","/christmas-events/brookline-ma","/christmas-events/camas-wa","/christmas-events/carpentersville-il","/christmas-events/carrboro-nc","/christmas-events/carson-ca","/christmas-events/chantilly-va","/christmas-events/chelsea-ma","/christmas-events/clearfield-ut","/christmas-events/colton-ca","/christmas-events/columbus-ms","/christmas-events/commerce-township-mi","/christmas-events/conway-ar","/christmas-events/coon-rapids-mn","/christmas-events/corunna-mi","/christmas-events/de-pere-wi","/christmas-events/deforest-wi","/christmas-events/dormont-pa","/christmas-events/east-peoria-il","/christmas-events/east-troy-wi","/christmas-events/ellicott-city-md","/christmas-events/elmont-ny","/christmas-events/erie-co","/christmas-events/evergreen-park-il","/christmas-events/exeter-ca","/christmas-events/farmington-hills-mi","/christmas-events/fredericksburg-va","/christmas-events/gardena-ca","/christmas-events/glassboro-nj","/christmas-events/greenacres-city-fl","/christmas-events/hesston-ks","/christmas-events/hinsdale-il","/christmas-events/homewood-al","/christmas-events/huntsville-tx","/christmas-events/kennewick-wa","/christmas-events/kettering-oh","/christmas-events/ladera-ranch-ca","/christmas-events/lake-stevens-wa","/christmas-events/lake-wylie-sc","/christmas-events/lake-in-the-hills-il","/christmas-events/lancaster-oh","/christmas-events/leland-nc","/christmas-events/levittown-ny","/christmas-events/lomita-ca","/christmas-events/los-lunas-nm","/christmas-events/maitland-fl","/christmas-events/marion-ar","/christmas-events/medford-or","/christmas-events/melissa-tx","/christmas-events/methuen-ma","/christmas-events/mill-valley-ca","/christmas-events/milliken-co","/christmas-events/milton-ga","/christmas-events/mokena-il","/christmas-events/mooresville-nc","/christmas-events/new-glarus-wi","/christmas-events/new-lenox-il","/christmas-events/normal-il","/christmas-events/ofallon-mo","/christmas-events/oakley-ca","/christmas-events/olmsted-falls-oh","/christmas-events/perris-ca","/christmas-events/portsmouth-nh","/christmas-events/princeton-tx","/christmas-events/prosper-tx","/christmas-events/racine-wi","/christmas-events/radcliff-ky","/christmas-events/redford-mi","/christmas-events/san-carlos-ca","/christmas-events/san-pablo-ca","/christmas-events/seminole-fl","/christmas-events/shawnee-ks","/christmas-events/sherwood-or","/christmas-events/shoreview-mn","/christmas-events/smithtown-ny","/christmas-events/south-san-francisco-ca","/christmas-events/st-helena-ca","/christmas-events/stillwater-mn","/christmas-events/suisun-city-ca","/christmas-events/tavares-fl","/christmas-events/terre-haute-in","/christmas-events/vandalia-oh","/christmas-events/waianae-hi","/christmas-events/waunakee-wi","/christmas-events/west-chicago-il","/christmas-events/west-linn-or","/christmas-events/west-memphis-ar","/christmas-events/westlake-oh","/christmas-events/wyandotte-mi","/christmas-events/bartlesville-ok","/christmas-events/beverly-hills-ca","/christmas-events/bloomington-il","/christmas-events/broken-arrow-ok","/christmas-events/centreville-va","/christmas-events/climax-springs-mo","/christmas-events/dearborn-heights-mi","/christmas-events/east-haven-ct","/christmas-events/easton-pa","/christmas-events/fountain-co","/christmas-events/freehold-nj","/christmas-events/fruitland-park-fl","/christmas-events/glastonbury-ct","/christmas-events/glen-ridge-nj","/christmas-events/gloucester-township-nj","/christmas-events/grosse-pointe-farms-mi","/christmas-events/hawthorne-nj","/christmas-events/hewitt-tx","/christmas-events/homewood-il","/christmas-events/king-of-prussia-pa","/christmas-events/kingsport-tn","/christmas-events/la-grange-il","/christmas-events/la-habra-ca","/christmas-events/larkspur-ca","/christmas-events/leawood-ks","/christmas-events/lebanon-in","/christmas-events/mansfield-oh","/christmas-events/marshfield-ma","/christmas-events/monkton-md","/christmas-events/muncie-in","/christmas-events/new-hartford-ny","/christmas-events/new-philadelphia-oh","/christmas-events/osage-beach-mo","/christmas-events/perkasie-pa","/christmas-events/pitman-nj","/christmas-events/pleasantville-ny","/christmas-events/pottsville-pa","/christmas-events/princeton-nj","/christmas-events/red-bank-nj","/christmas-events/reynoldsburg-oh","/christmas-events/secaucus-nj","/christmas-events/shawsville-va","/christmas-events/spotsylvania-courthouse-va","/christmas-events/tarrytown-ny","/christmas-events/toms-river-nj","/christmas-events/tuscaloosa-al","/christmas-events/westford-ma","/christmas-events/wheeling-wv","/christmas-events/woodridge-il","/christmas-events/aiken-sc","/christmas-events/alvin-tx","/christmas-events/ankeny-ia","/christmas-events/asheboro-nc","/christmas-events/baldwin-park-ca","/christmas-events/beaver-dam-wi","/christmas-events/bedford-tx","/christmas-events/brentwood-tn","/christmas-events/brooklyn-park-mn","/christmas-events/bryan-tx","/christmas-events/calumet-city-il","/christmas-events/canton-mi","/christmas-events/centerville-ut","/christmas-events/chamblee-ga","/christmas-events/champlin-mn","/christmas-events/cookeville-tn","/christmas-events/darien-ct","/christmas-events/dedham-ma","/christmas-events/deerfield-il","/christmas-events/dinuba-ca","/christmas-events/duncanville-tx","/christmas-events/easley-sc","/christmas-events/edison-nj","/christmas-events/edmond-ok","/christmas-events/el-reno-ok","/christmas-events/emporia-ks","/christmas-events/enterprise-al","/christmas-events/erie-pa","/christmas-events/eureka-ca","/christmas-events/farmington-nm","/christmas-events/florence-sc","/christmas-events/fountain-valley-ca","/christmas-events/front-royal-va","/christmas-events/goshen-in","/christmas-events/greenwich-nj","/christmas-events/grove-city-oh","/christmas-events/hallandale-beach-fl","/christmas-events/haltom-city-tx","/christmas-events/harrisburg-nc","/christmas-events/havelock-nc","/christmas-events/hays-ks","/christmas-events/helena-mt","/christmas-events/hilton-head-island-sc","/christmas-events/johnston-ia","/christmas-events/kenmore-wa","/christmas-events/kingsburg-ca","/christmas-events/laguna-niguel-ca","/christmas-events/lake-havasu-city-az","/christmas-events/lexington-sc","/christmas-events/los-gatos-ca","/christmas-events/mahwah-nj","/christmas-events/martinsburg-wv","/christmas-events/maryland-heights-mo","/christmas-events/melrose-ma","/christmas-events/meridian-id","/christmas-events/merrick-ny","/christmas-events/millbury-ma","/christmas-events/milwaukie-or","/christmas-events/missouri-city-tx","/christmas-events/moline-il","/christmas-events/needham-ma","/christmas-events/newport-ri","/christmas-events/newton-ia","/christmas-events/oak-brook-il","/christmas-events/oak-creek-wi","/christmas-events/oak-ridge-tn","/christmas-events/paradise-ca","/christmas-events/paramount-ca","/christmas-events/pinellas-park-fl","/christmas-events/piqua-oh","/christmas-events/portage-in","/christmas-events/randolph-nj","/christmas-events/ripon-ca","/christmas-events/rochester-nh","/christmas-events/rocky-river-oh","/christmas-events/rosemead-ca","/christmas-events/roswell-nm","/christmas-events/royal-palm-beach-fl","/christmas-events/sapulpa-ok","/christmas-events/saugus-ma","/christmas-events/sevierville-tn","/christmas-events/shawnee-ok","/christmas-events/somerville-ma","/christmas-events/southfield-mi","/christmas-events/southington-ct","/christmas-events/sparks-nv","/christmas-events/spring-hill-tn","/christmas-events/springfield-tn","/christmas-events/stillwater-ok","/christmas-events/sumter-sc","/christmas-events/swedesboro-nj","/christmas-events/syracuse-ut","/christmas-events/tucker-ga","/christmas-events/victorville-ca","/christmas-events/waterford-ct","/christmas-events/waukee-ia","/christmas-events/west-covina-ca","/christmas-events/weston-fl","/christmas-events/white-plains-ny","/christmas-events/white-settlement-tx","/christmas-events/wilmington-ma","/christmas-events/wylie-tx","/christmas-events/wyoming-mi","/christmas-events/ypsilanti-mi","/christmas-events/acton-ma","/christmas-events/alexandria-la","/christmas-events/altoona-ia","/christmas-events/altoona-pa","/christmas-events/amherst-ma","/christmas-events/ashburn-va","/christmas-events/auburn-ma","/christmas-events/avondale-az","/christmas-events/barnstable-ma","/christmas-events/beaumont-tx","/christmas-events/beavercreek-oh","/christmas-events/belmont-nc","/christmas-events/big-lake-mn","/christmas-events/boardman-oh","/christmas-events/brea-ca","/christmas-events/brook-park-oh","/christmas-events/burlingame-ca","/christmas-events/campbell-ca","/christmas-events/celebration-fl","/christmas-events/charlottesville-va","/christmas-events/chelmsford-ma","/christmas-events/cibolo-tx","/christmas-events/cicero-il","/christmas-events/conway-nh","/christmas-events/crystal-mn","/christmas-events/cutler-bay-fl","/christmas-events/danville-ky","/christmas-events/danville-va","/christmas-events/darien-il","/christmas-events/east-palo-alto-ca","/christmas-events/edgewater-fl","/christmas-events/elkhart-in","/christmas-events/elmira-ny","/christmas-events/fairfield-oh","/christmas-events/farmington-mn","/christmas-events/fenton-mi","/christmas-events/forest-va","/christmas-events/foster-city-ca","/christmas-events/fulshear-tx","/christmas-events/garden-city-ny","/christmas-events/georgetown-co","/christmas-events/goodyear-az","/christmas-events/green-oh","/christmas-events/hanover-park-il","/christmas-events/happy-valley-or","/christmas-events/hartland-wi","/christmas-events/hercules-ca","/christmas-events/herriman-ut","/christmas-events/hesperia-ca","/christmas-events/hickory-nc","/christmas-events/holly-mi","/christmas-events/howard-wi","/christmas-events/idaho-falls-id","/christmas-events/jacksonville-nc","/christmas-events/kalispell-mt","/christmas-events/kaneohe-hi","/christmas-events/key-biscayne-fl","/christmas-events/kingman-az","/christmas-events/kodiak-ak","/christmas-events/kuna-id","/christmas-events/la-mirada-ca","/christmas-events/lacey-wa","/christmas-events/lafayette-ca","/christmas-events/lakewood-wa","/christmas-events/lathrop-ca","/christmas-events/laurel-ms","/christmas-events/lemon-grove-ca","/christmas-events/lodi-ca","/christmas-events/madera-ca","/christmas-events/manor-tx","/christmas-events/mansfield-tx","/christmas-events/maricopa-az","/christmas-events/maumelle-ar","/christmas-events/melrose-park-il","/christmas-events/miami-gardens-fl","/christmas-events/middleburg-heights-oh","/christmas-events/midwest-city-ok","/christmas-events/millbrae-ca","/christmas-events/milpitas-ca","/christmas-events/minot-nd","/christmas-events/mishawaka-in","/christmas-events/mitchell-sd","/christmas-events/monroe-mi","/christmas-events/morton-grove-il","/christmas-events/murphy-tx","/christmas-events/muskogee-ok","/christmas-events/new-holland-pa","/christmas-events/new-hope-mn","/christmas-events/north-miami-beach-fl","/christmas-events/north-olmsted-oh","/christmas-events/northglenn-co","/christmas-events/overland-mo","/christmas-events/oxford-oh","/christmas-events/palm-city-fl","/christmas-events/paragould-ar","/christmas-events/pinole-ca","/christmas-events/pittsfield-ma","/christmas-events/pomona-ca","/christmas-events/port-washington-ny","/christmas-events/portage-mi","/christmas-events/quincy-ma","/christmas-events/ramsey-mn","/christmas-events/redding-ca","/christmas-events/rio-rancho-nm","/christmas-events/rome-ny","/christmas-events/roseville-mi","/christmas-events/salisbury-md","/christmas-events/sammamish-wa","/christmas-events/san-bruno-ca","/christmas-events/san-gabriel-ca","/christmas-events/santa-maria-ca","/christmas-events/seaford-de","/christmas-events/seward-ak","/christmas-events/sewell-nj","/christmas-events/shakopee-mn","/christmas-events/simpsonville-sc","/christmas-events/smyrna-tn","/christmas-events/south-pasadena-ca","/christmas-events/southgate-mi","/christmas-events/spartanburg-sc","/christmas-events/spokane-valley-wa","/christmas-events/saint-louis-park-mn","/christmas-events/sutter-creek-ca","/christmas-events/texas-city-tx","/christmas-events/tracy-ca","/christmas-events/troy-ny","/christmas-events/truckee-ca","/christmas-events/ukiah-ca","/christmas-events/vernon-hills-il","/christmas-events/vestal-ny","/christmas-events/vienna-va","/christmas-events/vincentown-nj","/christmas-events/vinton-va","/christmas-events/voorhees-nj","/christmas-events/wayne-nj","/christmas-events/wellington-co","/christmas-events/west-fargo-nd","/christmas-events/west-sacramento-ca","/christmas-events/west-saint-paul-mn","/christmas-events/white-bear-lake-mn","/christmas-events/winter-springs-fl","/christmas-events/woburn-ma","/christmas-events/woodbridge-nj","/christmas-events/woodburn-or","/christmas-events/yucaipa-ca","/christmas-events/yukon-ok","/christmas-events/alton-il","/christmas-events/american-fork-ut","/christmas-events/anoka-mn","/christmas-events/apple-valley-mn","/christmas-events/appomattox-va","/christmas-events/austin-mn","/christmas-events/avon-lake-oh","/christmas-events/beaumont-ca","/christmas-events/bellevue-oh","/christmas-events/belmont-ma","/christmas-events/berwyn-il","/christmas-events/bethlehem-pa","/christmas-events/blaine-mn","/christmas-events/blountville-tn","/christmas-events/bohemia-ny","/christmas-events/bowdon-ga","/christmas-events/brewerton-ny","/christmas-events/bristol-ri","/christmas-events/brogue-pa","/christmas-events/brooklyn-park-md","/christmas-events/burlington-vt","/christmas-events/camp-hill-pa","/christmas-events/carlsbad-nm","/christmas-events/carson-city-nv","/christmas-events/chagrin-falls-oh","/christmas-events/charlestown-in","/christmas-events/chestertown-md","/christmas-events/christiansburg-va","/christmas-events/concord-nh","/christmas-events/cooper-city-fl","/christmas-events/corydon-in","/christmas-events/crestwood-ky","/christmas-events/cypress-tx","/christmas-events/dansville-ny","/christmas-events/deerwood-mn","/christmas-events/dracut-ma","/christmas-events/easton-ma","/christmas-events/elk-grove-village-il","/christmas-events/ellenton-fl","/christmas-events/ellington-ct","/christmas-events/enola-pa","/christmas-events/frankford-de","/christmas-events/franklin-ga","/christmas-events/fremont-ne","/christmas-events/gadsden-al","/christmas-events/gahanna-oh","/christmas-events/gardner-ma","/christmas-events/gold-hill-or","/christmas-events/granite-falls-nc","/christmas-events/granville-oh","/christmas-events/green-valley-az","/christmas-events/hartland-mi","/christmas-events/hasbrouck-heights-nj","/christmas-events/haslet-tx","/christmas-events/hawkinsville-ga","/christmas-events/hebron-ky","/christmas-events/henrietta-ny","/christmas-events/hewlett-ny","/christmas-events/hudson-nh","/christmas-events/jamestown-ny","/christmas-events/laramie-wy","/christmas-events/lawrenceville-ga","/christmas-events/lincoln-park-mi","/christmas-events/longview-wa","/christmas-events/lufkin-tx","/christmas-events/lyndhurst-nj","/christmas-events/maywood-nj","/christmas-events/mclean-va","/christmas-events/milan-oh","/christmas-events/monroe-nc","/christmas-events/monroe-nj","/christmas-events/mount-airy-md","/christmas-events/murray-ut","/christmas-events/new-brighton-mn","/christmas-events/new-cumberland-pa","/christmas-events/new-haven-in","/christmas-events/new-iberia-la","/christmas-events/new-london-ct","/christmas-events/newton-nc","/christmas-events/norristown-pa","/christmas-events/north-andover-ma","/christmas-events/north-ogden-ut","/christmas-events/northfield-mn","/christmas-events/norwich-ct","/christmas-events/novi-mi","/christmas-events/ocean-nj","/christmas-events/opelika-al","/christmas-events/ottumwa-ia","/christmas-events/plainfield-il","/christmas-events/plumsted-nj","/christmas-events/port-huron-mi","/christmas-events/porterville-ca","/christmas-events/powell-oh","/christmas-events/powhatan-va","/christmas-events/princeton-wv","/christmas-events/queensbury-ny","/christmas-events/rancho-cordova-ca","/christmas-events/ridgedale-mo","/christmas-events/roseland-nj","/christmas-events/royston-ga","/christmas-events/sachse-tx","/christmas-events/saint-george-sc","/christmas-events/san-luis-obispo-ca","/christmas-events/santa-clarita-ca","/christmas-events/saraland-al","/christmas-events/saratoga-springs-ny","/christmas-events/schenectady-ny","/christmas-events/shelby-township-mi","/christmas-events/shippensburg-pa","/christmas-events/south-kingstown-ri","/christmas-events/south-saint-paul-mn","/christmas-events/stony-point-ny","/christmas-events/tappan-ny","/christmas-events/tewksbury-ma","/christmas-events/tukwila-wa","/christmas-events/greater-upper-marlboro-md","/christmas-events/vail-az","/christmas-events/wallington-nj","/christmas-events/waltham-ma","/christmas-events/yuma-az","/christmas-events/albany-ca","/christmas-events/aliso-viejo-ca","/christmas-events/amana-ia","/christmas-events/brookfield-il","/christmas-events/cleburne-tx","/christmas-events/cuyahoga-falls-oh","/christmas-events/dickinson-tx","/christmas-events/edina-mn","/christmas-events/edisto-beach-sc","/christmas-events/elyria-oh","/christmas-events/euclid-oh","/christmas-events/everett-ma","/christmas-events/frankfort-il","/christmas-events/friendswood-tx","/christmas-events/glen-cove-ny","/christmas-events/grand-forks-nd","/christmas-events/hannibal-mo","/christmas-events/hanover-pa","/christmas-events/hastings-mn","/christmas-events/hawaii-kai-hi","/christmas-events/hialeah-gardens-fl","/christmas-events/huntington-ny","/christmas-events/imperial-beach-ca","/christmas-events/la-vergne-tn","/christmas-events/la-vista-ne","/christmas-events/lakewood-oh","/christmas-events/lockport-ny","/christmas-events/martinez-ca","/christmas-events/massapequa-ny","/christmas-events/mount-holly-nc","/christmas-events/mountlake-terrace-wa","/christmas-events/murrieta-ca","/christmas-events/natchez-ms","/christmas-events/nogales-az","/christmas-events/norman-ok","/christmas-events/ocoee-fl","/christmas-events/orem-ut","/christmas-events/oswego-ny","/christmas-events/owasso-ok","/christmas-events/pearl-city-hi","/christmas-events/pickerington-oh","/christmas-events/redmond-or","/christmas-events/rutland-vt","/christmas-events/seatac-wa","/christmas-events/security-widefield-co","/christmas-events/shaker-heights-oh","/christmas-events/sioux-city-ia","/christmas-events/south-euclid-oh","/christmas-events/south-miami-fl","/christmas-events/spring-valley-ca","/christmas-events/sterling-va","/christmas-events/venice-fl","/christmas-events/waipahu-hi","/christmas-events/watertown-ma","/christmas-events/waynesboro-va","/christmas-events/winchester-ma","/christmas-events/aberdeen-sd","/christmas-events/andover-mn","/christmas-events/bangor-me","/christmas-events/bay-shore-ny","/christmas-events/bedford-nh","/christmas-events/bellingham-wa","/christmas-events/bend-or","/christmas-events/binghamton-ny","/christmas-events/braintree-ma","/christmas-events/brunswick-oh","/christmas-events/butte-mt","/christmas-events/cleveland-heights-oh","/christmas-events/commerce-ga","/christmas-events/converse-tx","/christmas-events/dale-city-va","/christmas-events/decatur-il","/christmas-events/eastpointe-mi","/christmas-events/eden-prairie-mn","/christmas-events/franklin-ma","/christmas-events/grand-island-ne","/christmas-events/harrison-township-mi","/christmas-events/harrisonburg-va","/christmas-events/havertown-pa","/christmas-events/henderson-ky","/christmas-events/horn-lake-ms","/christmas-events/huntington-wv","/christmas-events/lawrence-in","/christmas-events/lincolnton-nc","/christmas-events/lindenhurst-ny","/christmas-events/lino-lakes-mn","/christmas-events/manhattan-ks","/christmas-events/maryville-tn","/christmas-events/meadville-pa","/christmas-events/miami-lakes-fl","/christmas-events/milton-ma","/christmas-events/newark-ca","/christmas-events/newark-de","/christmas-events/north-little-rock-ar","/christmas-events/north-miami-fl","/christmas-events/notre-dame-in","/christmas-events/palatka-fl","/christmas-events/peabody-ma","/christmas-events/pekin-il","/christmas-events/pierre-sd","/christmas-events/plymouth-mn","/christmas-events/point-pleasant-beach-nj","/christmas-events/prior-lake-mn","/christmas-events/rancho-santa-margarita-ca","/christmas-events/reading-pa","/christmas-events/rock-creek-oh","/christmas-events/romulus-mi","/christmas-events/rosemount-mn","/christmas-events/savage-mn","/christmas-events/scranton-pa","/christmas-events/south-elgin-il","/christmas-events/st-clair-shores-mi","/christmas-events/stoughton-ma","/christmas-events/union-ky","/christmas-events/union-city-ca","/christmas-events/university-park-tx","/christmas-events/waterloo-ia","/christmas-events/west-hartford-ct","/christmas-events/westfield-nj","/christmas-events/yacolt-wa","/christmas-events/noel-avec-les-enfants-ajaccio","/christmas-events/noel-avec-les-enfants-albi","/christmas-events/noel-avec-les-enfants-antibes","/christmas-events/noel-avec-les-enfants-arles","/christmas-events/noel-avec-les-enfants-bourges","/christmas-events/noel-avec-les-enfants-chalons-en-champagne","/christmas-events/noel-avec-les-enfants-chambery","/christmas-events/noel-avec-les-enfants-cherbourg-en-cotentin","/christmas-events/noel-avec-les-enfants-eguisheim","/christmas-events/noel-avec-les-enfants-haguenau","/christmas-events/noel-avec-les-enfants-ivry-sur-seine","/christmas-events/noel-avec-les-enfants-la-seyne-sur-mer","/christmas-events/noel-avec-les-enfants-lens","/christmas-events/noel-avec-les-enfants-limoges","/christmas-events/noel-avec-les-enfants-merignac","/christmas-events/noel-avec-les-enfants-narbonne","/christmas-events/noel-avec-les-enfants-nimes","/christmas-events/noel-avec-les-enfants-pantin","/christmas-events/noel-avec-les-enfants-perpignan","/christmas-events/noel-avec-les-enfants-quimper","/christmas-events/noel-avec-les-enfants-riquewihr","/christmas-events/noel-avec-les-enfants-valence","/christmas-events/noel-avec-les-enfants-versailles","/christmas-events/noel-avec-les-enfants-villeneuve-d-ascq"]);
/* Dec 1 2026: Germany. The German city pages (weihnachten-mit-kindern-<stadt>) with events this season; the ones with
   fewer than 4 events get no today page, like France. Austria and Switzerland follow with their own lists. */
var MD_PAGES_DE = ["/christmas-events/weihnachten-mit-kindern-aachen", "/christmas-events/weihnachten-mit-kindern-aalen", "/christmas-events/weihnachten-mit-kindern-annaberg-buchholz", "/christmas-events/weihnachten-mit-kindern-arnsberg", "/christmas-events/weihnachten-mit-kindern-aschaffenburg", "/christmas-events/weihnachten-mit-kindern-augsburg", "/christmas-events/weihnachten-mit-kindern-bamberg", "/christmas-events/weihnachten-mit-kindern-bautzen", "/christmas-events/weihnachten-mit-kindern-bayreuth", "/christmas-events/weihnachten-mit-kindern-bergheim", "/christmas-events/weihnachten-mit-kindern-bergisch-gladbach", "/christmas-events/weihnachten-mit-kindern-berlin", "/christmas-events/weihnachten-mit-kindern-bielefeld", "/christmas-events/weihnachten-mit-kindern-bocholt", "/christmas-events/weihnachten-mit-kindern-bochum", "/christmas-events/weihnachten-mit-kindern-bonn", "/christmas-events/weihnachten-mit-kindern-bottrop", "/christmas-events/weihnachten-mit-kindern-brandenburg-an-der-havel", "/christmas-events/weihnachten-mit-kindern-braunschweig", "/christmas-events/weihnachten-mit-kindern-bremen", "/christmas-events/weihnachten-mit-kindern-bremerhaven", "/christmas-events/weihnachten-mit-kindern-celle", "/christmas-events/weihnachten-mit-kindern-chemnitz", "/christmas-events/weihnachten-mit-kindern-coburg", "/christmas-events/weihnachten-mit-kindern-cottbus", "/christmas-events/weihnachten-mit-kindern-cuxhaven", "/christmas-events/weihnachten-mit-kindern-darmstadt", "/christmas-events/weihnachten-mit-kindern-delmenhorst", "/christmas-events/weihnachten-mit-kindern-dessau-rosslau", "/christmas-events/weihnachten-mit-kindern-detmold", "/christmas-events/weihnachten-mit-kindern-dinslaken", "/christmas-events/weihnachten-mit-kindern-dormagen", "/christmas-events/weihnachten-mit-kindern-dorsten", "/christmas-events/weihnachten-mit-kindern-dortmund", "/christmas-events/weihnachten-mit-kindern-dresden", "/christmas-events/weihnachten-mit-kindern-dueren", "/christmas-events/weihnachten-mit-kindern-duesseldorf", "/christmas-events/weihnachten-mit-kindern-duisburg", "/christmas-events/weihnachten-mit-kindern-emden", "/christmas-events/weihnachten-mit-kindern-erfurt", "/christmas-events/weihnachten-mit-kindern-erlangen", "/christmas-events/weihnachten-mit-kindern-essen", "/christmas-events/weihnachten-mit-kindern-esslingen-am-neckar", "/christmas-events/weihnachten-mit-kindern-flensburg", "/christmas-events/weihnachten-mit-kindern-frankfurt", "/christmas-events/weihnachten-mit-kindern-freiberg", "/christmas-events/weihnachten-mit-kindern-freiburg", "/christmas-events/weihnachten-mit-kindern-friedrichshafen", "/christmas-events/weihnachten-mit-kindern-fuerth", "/christmas-events/weihnachten-mit-kindern-fulda", "/christmas-events/weihnachten-mit-kindern-garbsen", "/christmas-events/weihnachten-mit-kindern-gelsenkirchen", "/christmas-events/weihnachten-mit-kindern-gengenbach", "/christmas-events/weihnachten-mit-kindern-gera", "/christmas-events/weihnachten-mit-kindern-giessen", "/christmas-events/weihnachten-mit-kindern-goeppingen", "/christmas-events/weihnachten-mit-kindern-goerlitz", "/christmas-events/weihnachten-mit-kindern-goslar", "/christmas-events/weihnachten-mit-kindern-gottingen", "/christmas-events/weihnachten-mit-kindern-greifswald", "/christmas-events/weihnachten-mit-kindern-grevenbroich", "/christmas-events/weihnachten-mit-kindern-gronau", "/christmas-events/weihnachten-mit-kindern-guetersloh", "/christmas-events/weihnachten-mit-kindern-halle", "/christmas-events/weihnachten-mit-kindern-hamburg", "/christmas-events/weihnachten-mit-kindern-hameln", "/christmas-events/weihnachten-mit-kindern-hamm", "/christmas-events/weihnachten-mit-kindern-hanau", "/christmas-events/weihnachten-mit-kindern-hannover", "/christmas-events/weihnachten-mit-kindern-heidelberg", "/christmas-events/weihnachten-mit-kindern-heilbronn", "/christmas-events/weihnachten-mit-kindern-herford", "/christmas-events/weihnachten-mit-kindern-herne", "/christmas-events/weihnachten-mit-kindern-herten", "/christmas-events/weihnachten-mit-kindern-hildesheim", "/christmas-events/weihnachten-mit-kindern-ingolstadt", "/christmas-events/weihnachten-mit-kindern-iserlohn", "/christmas-events/weihnachten-mit-kindern-jena", "/christmas-events/weihnachten-mit-kindern-kaiserslautern", "/christmas-events/weihnachten-mit-kindern-karlsruhe", "/christmas-events/weihnachten-mit-kindern-kassel", "/christmas-events/weihnachten-mit-kindern-kempten", "/christmas-events/weihnachten-mit-kindern-kerpen", "/christmas-events/weihnachten-mit-kindern-kiel", "/christmas-events/weihnachten-mit-kindern-koblenz", "/christmas-events/weihnachten-mit-kindern-koeln", "/christmas-events/weihnachten-mit-kindern-konstanz", "/christmas-events/weihnachten-mit-kindern-krefeld", "/christmas-events/weihnachten-mit-kindern-landshut", "/christmas-events/weihnachten-mit-kindern-leipzig", "/christmas-events/weihnachten-mit-kindern-lindau", "/christmas-events/weihnachten-mit-kindern-lingen", "/christmas-events/weihnachten-mit-kindern-lippstadt", "/christmas-events/weihnachten-mit-kindern-ludwigsburg", "/christmas-events/weihnachten-mit-kindern-luebeck", "/christmas-events/weihnachten-mit-kindern-luedenscheid", "/christmas-events/weihnachten-mit-kindern-lueneburg", "/christmas-events/weihnachten-mit-kindern-luenen", "/christmas-events/weihnachten-mit-kindern-magdeburg", "/christmas-events/weihnachten-mit-kindern-mainz", "/christmas-events/weihnachten-mit-kindern-mannheim", "/christmas-events/weihnachten-mit-kindern-marburg", "/christmas-events/weihnachten-mit-kindern-marl", "/christmas-events/weihnachten-mit-kindern-meissen", "/christmas-events/weihnachten-mit-kindern-minden", "/christmas-events/weihnachten-mit-kindern-moenchengladbach", "/christmas-events/weihnachten-mit-kindern-moers", "/christmas-events/weihnachten-mit-kindern-muelheim-an-der-ruhr", "/christmas-events/weihnachten-mit-kindern-muenchen", "/christmas-events/weihnachten-mit-kindern-muenster", "/christmas-events/weihnachten-mit-kindern-neubrandenburg", "/christmas-events/weihnachten-mit-kindern-neumuenster", "/christmas-events/weihnachten-mit-kindern-neuss", "/christmas-events/weihnachten-mit-kindern-neustadt-an-der-weinstrasse", "/christmas-events/weihnachten-mit-kindern-neuwied", "/christmas-events/weihnachten-mit-kindern-norderstedt", "/christmas-events/weihnachten-mit-kindern-nordhorn", "/christmas-events/weihnachten-mit-kindern-nuernberg", "/christmas-events/weihnachten-mit-kindern-oberhausen", "/christmas-events/weihnachten-mit-kindern-offenbach-am-main", "/christmas-events/weihnachten-mit-kindern-offenburg", "/christmas-events/weihnachten-mit-kindern-oldenburg", "/christmas-events/weihnachten-mit-kindern-osnabruck", "/christmas-events/weihnachten-mit-kindern-paderborn", "/christmas-events/weihnachten-mit-kindern-passau", "/christmas-events/weihnachten-mit-kindern-pforzheim", "/christmas-events/weihnachten-mit-kindern-plauen", "/christmas-events/weihnachten-mit-kindern-potsdam", "/christmas-events/weihnachten-mit-kindern-quedlinburg", "/christmas-events/weihnachten-mit-kindern-ratingen", "/christmas-events/weihnachten-mit-kindern-recklinghausen", "/christmas-events/weihnachten-mit-kindern-regensburg", "/christmas-events/weihnachten-mit-kindern-remscheid", "/christmas-events/weihnachten-mit-kindern-reutlingen", "/christmas-events/weihnachten-mit-kindern-rheine", "/christmas-events/weihnachten-mit-kindern-rosenheim", "/christmas-events/weihnachten-mit-kindern-rostock", "/christmas-events/weihnachten-mit-kindern-rothenburg-ob-der-tauber", "/christmas-events/weihnachten-mit-kindern-ruesselsheim-am-main", "/christmas-events/weihnachten-mit-kindern-saarbrucken", "/christmas-events/weihnachten-mit-kindern-salzgitter", "/christmas-events/weihnachten-mit-kindern-schweinfurt", "/christmas-events/weihnachten-mit-kindern-schwerin", "/christmas-events/weihnachten-mit-kindern-seiffen", "/christmas-events/weihnachten-mit-kindern-siegen", "/christmas-events/weihnachten-mit-kindern-solingen", "/christmas-events/weihnachten-mit-kindern-stralsund", "/christmas-events/weihnachten-mit-kindern-stuttgart", "/christmas-events/weihnachten-mit-kindern-trier", "/christmas-events/weihnachten-mit-kindern-troisdorf", "/christmas-events/weihnachten-mit-kindern-tuebingen", "/christmas-events/weihnachten-mit-kindern-ulm", "/christmas-events/weihnachten-mit-kindern-velbert", "/christmas-events/weihnachten-mit-kindern-viersen", "/christmas-events/weihnachten-mit-kindern-villingen-schwenningen", "/christmas-events/weihnachten-mit-kindern-weimar", "/christmas-events/weihnachten-mit-kindern-wernigerode", "/christmas-events/weihnachten-mit-kindern-wiesbaden", "/christmas-events/weihnachten-mit-kindern-wilhelmshaven", "/christmas-events/weihnachten-mit-kindern-witten", "/christmas-events/weihnachten-mit-kindern-wolfsburg", "/christmas-events/weihnachten-mit-kindern-worms", "/christmas-events/weihnachten-mit-kindern-wuerzburg", "/christmas-events/weihnachten-mit-kindern-wuppertal", "/christmas-events/weihnachten-mit-kindern-zwickau"];
var MD_NO_WK_DE = ["/christmas-events/weihnachten-mit-kindern-cuxhaven", "/christmas-events/weihnachten-mit-kindern-emden", "/christmas-events/weihnachten-mit-kindern-lingen", "/christmas-events/weihnachten-mit-kindern-luenen", "/christmas-events/weihnachten-mit-kindern-neumuenster", "/christmas-events/weihnachten-mit-kindern-nordhorn", "/christmas-events/weihnachten-mit-kindern-offenburg", "/christmas-events/weihnachten-mit-kindern-reutlingen", "/christmas-events/weihnachten-mit-kindern-rothenburg-ob-der-tauber"];
for (const p of MD_PAGES_DE) MD_PAGES.add(p);
for (const p of MD_NO_WK_DE) MD_NO_WK.add(p);
/* Dec 1 2026: Austria (de-AT: "Jänner", Christkind and Krampus), same German format. */
var MD_PAGES_AT = ["/christmas-events/weihnachten-mit-kindern-graz", "/christmas-events/weihnachten-mit-kindern-innsbruck", "/christmas-events/weihnachten-mit-kindern-linz", "/christmas-events/weihnachten-mit-kindern-salzburg", "/christmas-events/weihnachten-mit-kindern-wien"];
for (const p of MD_PAGES_AT) MD_PAGES.add(p);
/* Dec 1 2026: Switzerland (de-CH: ss for ß, Samichlaus and Christkind, Swiss card labels), same German format. */
var MD_PAGES_CH = ["/christmas-events/weihnachten-mit-kindern-basel", "/christmas-events/weihnachten-mit-kindern-bern", "/christmas-events/weihnachten-mit-kindern-luzern", "/christmas-events/weihnachten-mit-kindern-st-gallen", "/christmas-events/weihnachten-mit-kindern-zuerich"];
for (const p of MD_PAGES_CH) MD_PAGES.add(p);
/* Dec 1 2026: the Netherlands (nl-NL) and Flanders (nl-BE): Dutch city pages. */
var MD_PAGES_NL = ["/christmas-events/kerst-met-kinderen-alkmaar", "/christmas-events/kerst-met-kinderen-almere", "/christmas-events/kerst-met-kinderen-amersfoort", "/christmas-events/kerst-met-kinderen-amstelveen", "/christmas-events/kerst-met-kinderen-amsterdam", "/christmas-events/kerst-met-kinderen-apeldoorn", "/christmas-events/kerst-met-kinderen-arnhem", "/christmas-events/kerst-met-kinderen-breda", "/christmas-events/kerst-met-kinderen-delft", "/christmas-events/kerst-met-kinderen-den-bosch", "/christmas-events/kerst-met-kinderen-den-haag", "/christmas-events/kerst-met-kinderen-deventer", "/christmas-events/kerst-met-kinderen-dordrecht", "/christmas-events/kerst-met-kinderen-ede", "/christmas-events/kerst-met-kinderen-eindhoven", "/christmas-events/kerst-met-kinderen-enschede", "/christmas-events/kerst-met-kinderen-groningen", "/christmas-events/kerst-met-kinderen-haarlem", "/christmas-events/kerst-met-kinderen-haarlemmermeer", "/christmas-events/kerst-met-kinderen-heerlen", "/christmas-events/kerst-met-kinderen-helmond", "/christmas-events/kerst-met-kinderen-hengelo", "/christmas-events/kerst-met-kinderen-hilversum", "/christmas-events/kerst-met-kinderen-leeuwarden", "/christmas-events/kerst-met-kinderen-leiden", "/christmas-events/kerst-met-kinderen-lelystad", "/christmas-events/kerst-met-kinderen-maastricht", "/christmas-events/kerst-met-kinderen-nijmegen", "/christmas-events/kerst-met-kinderen-oss", "/christmas-events/kerst-met-kinderen-purmerend", "/christmas-events/kerst-met-kinderen-rotterdam", "/christmas-events/kerst-met-kinderen-schiedam", "/christmas-events/kerst-met-kinderen-sittard-geleen", "/christmas-events/kerst-met-kinderen-tilburg", "/christmas-events/kerst-met-kinderen-utrecht", "/christmas-events/kerst-met-kinderen-venlo", "/christmas-events/kerst-met-kinderen-westland", "/christmas-events/kerst-met-kinderen-zaanstad", "/christmas-events/kerst-met-kinderen-zoetermeer", "/christmas-events/kerst-met-kinderen-zwolle"];
var MD_PAGES_BE = ["/christmas-events/kerst-met-kinderen-antwerpen", "/christmas-events/kerst-met-kinderen-brugge", "/christmas-events/kerst-met-kinderen-gent", "/christmas-events/kerst-met-kinderen-leuven"];
var NL_KNOWN = new Set(["kerst-met-kinderen-alkmaar", "kerst-met-kinderen-almere", "kerst-met-kinderen-amersfoort", "kerst-met-kinderen-amstelveen", "kerst-met-kinderen-amsterdam", "kerst-met-kinderen-antwerpen", "kerst-met-kinderen-apeldoorn", "kerst-met-kinderen-arnhem", "kerst-met-kinderen-belgie", "kerst-met-kinderen-breda", "kerst-met-kinderen-brugge", "kerst-met-kinderen-delft", "kerst-met-kinderen-den-bosch", "kerst-met-kinderen-den-haag", "kerst-met-kinderen-deventer", "kerst-met-kinderen-dordrecht", "kerst-met-kinderen-ede", "kerst-met-kinderen-eindhoven", "kerst-met-kinderen-enschede", "kerst-met-kinderen-gent", "kerst-met-kinderen-groningen", "kerst-met-kinderen-haarlem", "kerst-met-kinderen-haarlemmermeer", "kerst-met-kinderen-heerlen", "kerst-met-kinderen-helmond", "kerst-met-kinderen-hengelo", "kerst-met-kinderen-hilversum", "kerst-met-kinderen-leeuwarden", "kerst-met-kinderen-leiden", "kerst-met-kinderen-lelystad", "kerst-met-kinderen-leuven", "kerst-met-kinderen-maastricht", "kerst-met-kinderen-nederland", "kerst-met-kinderen-nijmegen", "kerst-met-kinderen-oss", "kerst-met-kinderen-purmerend", "kerst-met-kinderen-rotterdam", "kerst-met-kinderen-schiedam", "kerst-met-kinderen-sittard-geleen", "kerst-met-kinderen-tilburg", "kerst-met-kinderen-utrecht", "kerst-met-kinderen-venlo", "kerst-met-kinderen-westland", "kerst-met-kinderen-zaanstad", "kerst-met-kinderen-zoetermeer", "kerst-met-kinderen-zwolle"]);
for (const p of MD_PAGES_NL) MD_PAGES.add(p);
/* Dec 1 2026: Belgium, both languages: the Flemish pages (nl-BE, "uitstap") and the French ones (fr-BE: "heure de Bruxelles", the Belgium guide) */
var MD_PAGES_BE_FR = ["/christmas-events/noel-avec-les-enfants-bruxelles", "/christmas-events/noel-avec-les-enfants-charleroi", "/christmas-events/noel-avec-les-enfants-liege", "/christmas-events/noel-avec-les-enfants-namur"];
for (const p of [...MD_PAGES_BE, ...MD_PAGES_BE_FR]) MD_PAGES.add(p);
for (const p of []) MD_NO_WK.add(p);
/* Dec 1 2026: the 20 Paris arrondissement pages ("dans le 11e"), missed by the first France batch. */
var MD_PAGES_PARIS = ["/christmas-events/noel-avec-les-enfants-paris-1er", "/christmas-events/noel-avec-les-enfants-paris-2e", "/christmas-events/noel-avec-les-enfants-paris-3e", "/christmas-events/noel-avec-les-enfants-paris-4e", "/christmas-events/noel-avec-les-enfants-paris-5e", "/christmas-events/noel-avec-les-enfants-paris-6e", "/christmas-events/noel-avec-les-enfants-paris-7e", "/christmas-events/noel-avec-les-enfants-paris-8e", "/christmas-events/noel-avec-les-enfants-paris-9e", "/christmas-events/noel-avec-les-enfants-paris-10e", "/christmas-events/noel-avec-les-enfants-paris-11e", "/christmas-events/noel-avec-les-enfants-paris-12e", "/christmas-events/noel-avec-les-enfants-paris-13e", "/christmas-events/noel-avec-les-enfants-paris-14e", "/christmas-events/noel-avec-les-enfants-paris-15e", "/christmas-events/noel-avec-les-enfants-paris-16e", "/christmas-events/noel-avec-les-enfants-paris-17e", "/christmas-events/noel-avec-les-enfants-paris-18e", "/christmas-events/noel-avec-les-enfants-paris-19e", "/christmas-events/noel-avec-les-enfants-paris-20e"];
for (const p of MD_PAGES_PARIS) MD_PAGES.add(p);
MD_NO_WK.add("/christmas-events/noel-avec-les-enfants-paris-2e");
/* Dec 1 2026: Luxembourg (fr-LU: "heure de Luxembourg", the Luxembourg guide), French format. */
var MD_PAGES_LU = ["/christmas-events/noel-avec-les-enfants-bech", "/christmas-events/noel-avec-les-enfants-bertrange", "/christmas-events/noel-avec-les-enfants-bettendorf", "/christmas-events/noel-avec-les-enfants-betzdorf", "/christmas-events/noel-avec-les-enfants-boulaide", "/christmas-events/noel-avec-les-enfants-bourscheid", "/christmas-events/noel-avec-les-enfants-clervaux", "/christmas-events/noel-avec-les-enfants-colmar-berg", "/christmas-events/noel-avec-les-enfants-contern", "/christmas-events/noel-avec-les-enfants-diekirch", "/christmas-events/noel-avec-les-enfants-differdange", "/christmas-events/noel-avec-les-enfants-dippach", "/christmas-events/noel-avec-les-enfants-dudelange", "/christmas-events/noel-avec-les-enfants-echternach", "/christmas-events/noel-avec-les-enfants-erpeldange-sur-sure", "/christmas-events/noel-avec-les-enfants-esch-sur-alzette", "/christmas-events/noel-avec-les-enfants-esch-sur-sure", "/christmas-events/noel-avec-les-enfants-ettelbruck", "/christmas-events/noel-avec-les-enfants-feulen", "/christmas-events/noel-avec-les-enfants-frisange", "/christmas-events/noel-avec-les-enfants-garnich", "/christmas-events/noel-avec-les-enfants-grevenmacher", "/christmas-events/noel-avec-les-enfants-hesperange", "/christmas-events/noel-avec-les-enfants-kaerjeng", "/christmas-events/noel-avec-les-enfants-kehlen", "/christmas-events/noel-avec-les-enfants-kiischpelt", "/christmas-events/noel-avec-les-enfants-kopstal", "/christmas-events/noel-avec-les-enfants-leudelange", "/christmas-events/noel-avec-les-enfants-lintgen", "/christmas-events/noel-avec-les-enfants-lorentzweiler", "/christmas-events/noel-avec-les-enfants-luxembourg-ville", "/christmas-events/noel-avec-les-enfants-mamer", "/christmas-events/noel-avec-les-enfants-manternach", "/christmas-events/noel-avec-les-enfants-mersch", "/christmas-events/noel-avec-les-enfants-mertert", "/christmas-events/noel-avec-les-enfants-mondercange", "/christmas-events/noel-avec-les-enfants-niederanven", "/christmas-events/noel-avec-les-enfants-nommern", "/christmas-events/noel-avec-les-enfants-nord-luxembourg", "/christmas-events/noel-avec-les-enfants-parc-hosingen", "/christmas-events/noel-avec-les-enfants-petange", "/christmas-events/noel-avec-les-enfants-preizerdaul", "/christmas-events/noel-avec-les-enfants-reckange-sur-mess", "/christmas-events/noel-avec-les-enfants-redange", "/christmas-events/noel-avec-les-enfants-remich", "/christmas-events/noel-avec-les-enfants-roeser", "/christmas-events/noel-avec-les-enfants-rosport-mompach", "/christmas-events/noel-avec-les-enfants-rumelange", "/christmas-events/noel-avec-les-enfants-sandweiler", "/christmas-events/noel-avec-les-enfants-schengen", "/christmas-events/noel-avec-les-enfants-schieren", "/christmas-events/noel-avec-les-enfants-schuttrange", "/christmas-events/noel-avec-les-enfants-stadtbredimus", "/christmas-events/noel-avec-les-enfants-steinfort", "/christmas-events/noel-avec-les-enfants-strassen", "/christmas-events/noel-avec-les-enfants-troisvierges", "/christmas-events/noel-avec-les-enfants-useldange", "/christmas-events/noel-avec-les-enfants-vallee-de-l-ernz", "/christmas-events/noel-avec-les-enfants-weiler-la-tour", "/christmas-events/noel-avec-les-enfants-wincrange", "/christmas-events/noel-avec-les-enfants-wormeldange"];
for (const p of MD_PAGES_LU) MD_PAGES.add(p);
for (const p of ["/christmas-events/noel-avec-les-enfants-bech", "/christmas-events/noel-avec-les-enfants-bettendorf", "/christmas-events/noel-avec-les-enfants-betzdorf", "/christmas-events/noel-avec-les-enfants-bourscheid", "/christmas-events/noel-avec-les-enfants-colmar-berg", "/christmas-events/noel-avec-les-enfants-contern", "/christmas-events/noel-avec-les-enfants-echternach", "/christmas-events/noel-avec-les-enfants-erpeldange-sur-sure", "/christmas-events/noel-avec-les-enfants-esch-sur-sure", "/christmas-events/noel-avec-les-enfants-feulen", "/christmas-events/noel-avec-les-enfants-frisange", "/christmas-events/noel-avec-les-enfants-kiischpelt", "/christmas-events/noel-avec-les-enfants-kopstal", "/christmas-events/noel-avec-les-enfants-leudelange", "/christmas-events/noel-avec-les-enfants-lintgen", "/christmas-events/noel-avec-les-enfants-lorentzweiler", "/christmas-events/noel-avec-les-enfants-manternach", "/christmas-events/noel-avec-les-enfants-mersch", "/christmas-events/noel-avec-les-enfants-mondercange", "/christmas-events/noel-avec-les-enfants-nommern", "/christmas-events/noel-avec-les-enfants-parc-hosingen", "/christmas-events/noel-avec-les-enfants-petange", "/christmas-events/noel-avec-les-enfants-preizerdaul", "/christmas-events/noel-avec-les-enfants-reckange-sur-mess", "/christmas-events/noel-avec-les-enfants-redange", "/christmas-events/noel-avec-les-enfants-roeser", "/christmas-events/noel-avec-les-enfants-rumelange", "/christmas-events/noel-avec-les-enfants-sandweiler", "/christmas-events/noel-avec-les-enfants-schieren", "/christmas-events/noel-avec-les-enfants-schuttrange", "/christmas-events/noel-avec-les-enfants-stadtbredimus", "/christmas-events/noel-avec-les-enfants-strassen", "/christmas-events/noel-avec-les-enfants-troisvierges", "/christmas-events/noel-avec-les-enfants-useldange", "/christmas-events/noel-avec-les-enfants-vallee-de-l-ernz", "/christmas-events/noel-avec-les-enfants-wincrange", "/christmas-events/noel-avec-les-enfants-wormeldange"]) MD_NO_WK.add(p);
/* Dec 1 2026: Italy (it-IT), natale-con-i-bambini-<città> pages with events; empty ones get mdItSoon. */
var MD_PAGES_IT = ["/christmas-events/natale-con-i-bambini-ancona", "/christmas-events/natale-con-i-bambini-arezzo", "/christmas-events/natale-con-i-bambini-bari", "/christmas-events/natale-con-i-bambini-bergamo", "/christmas-events/natale-con-i-bambini-bologna", "/christmas-events/natale-con-i-bambini-bolzano", "/christmas-events/natale-con-i-bambini-brescia", "/christmas-events/natale-con-i-bambini-busto-arsizio", "/christmas-events/natale-con-i-bambini-cagliari", "/christmas-events/natale-con-i-bambini-catania", "/christmas-events/natale-con-i-bambini-como", "/christmas-events/natale-con-i-bambini-ferrara", "/christmas-events/natale-con-i-bambini-firenze", "/christmas-events/natale-con-i-bambini-forli", "/christmas-events/natale-con-i-bambini-genova", "/christmas-events/natale-con-i-bambini-imola", "/christmas-events/natale-con-i-bambini-la-spezia", "/christmas-events/natale-con-i-bambini-lecce", "/christmas-events/natale-con-i-bambini-livorno", "/christmas-events/natale-con-i-bambini-lucca", "/christmas-events/natale-con-i-bambini-massa", "/christmas-events/natale-con-i-bambini-matera", "/christmas-events/natale-con-i-bambini-milano", "/christmas-events/natale-con-i-bambini-modena", "/christmas-events/natale-con-i-bambini-napoli", "/christmas-events/natale-con-i-bambini-padova", "/christmas-events/natale-con-i-bambini-palermo", "/christmas-events/natale-con-i-bambini-parma", "/christmas-events/natale-con-i-bambini-pesaro", "/christmas-events/natale-con-i-bambini-pisa", "/christmas-events/natale-con-i-bambini-ravenna", "/christmas-events/natale-con-i-bambini-reggio-emilia", "/christmas-events/natale-con-i-bambini-rimini", "/christmas-events/natale-con-i-bambini-roma", "/christmas-events/natale-con-i-bambini-salerno", "/christmas-events/natale-con-i-bambini-taranto", "/christmas-events/natale-con-i-bambini-torino", "/christmas-events/natale-con-i-bambini-trento", "/christmas-events/natale-con-i-bambini-trieste", "/christmas-events/natale-con-i-bambini-varese", "/christmas-events/natale-con-i-bambini-venezia", "/christmas-events/natale-con-i-bambini-verona"];
for (const p of MD_PAGES_IT) MD_PAGES.add(p);
for (const p of ["/christmas-events/natale-con-i-bambini-ancona", "/christmas-events/natale-con-i-bambini-arezzo", "/christmas-events/natale-con-i-bambini-brescia", "/christmas-events/natale-con-i-bambini-cagliari", "/christmas-events/natale-con-i-bambini-catania", "/christmas-events/natale-con-i-bambini-ferrara", "/christmas-events/natale-con-i-bambini-forli", "/christmas-events/natale-con-i-bambini-la-spezia", "/christmas-events/natale-con-i-bambini-lecce", "/christmas-events/natale-con-i-bambini-livorno", "/christmas-events/natale-con-i-bambini-massa", "/christmas-events/natale-con-i-bambini-matera", "/christmas-events/natale-con-i-bambini-modena", "/christmas-events/natale-con-i-bambini-padova", "/christmas-events/natale-con-i-bambini-palermo", "/christmas-events/natale-con-i-bambini-parma", "/christmas-events/natale-con-i-bambini-pesaro", "/christmas-events/natale-con-i-bambini-pisa", "/christmas-events/natale-con-i-bambini-ravenna", "/christmas-events/natale-con-i-bambini-reggio-emilia", "/christmas-events/natale-con-i-bambini-rimini", "/christmas-events/natale-con-i-bambini-salerno", "/christmas-events/natale-con-i-bambini-taranto", "/christmas-events/natale-con-i-bambini-trieste", "/christmas-events/natale-con-i-bambini-varese"]) MD_NO_WK.add(p);
function mdHasWk(base) { return MD_PAGES.has(base) && !MD_NO_WK.has(base); }
var MD_MO = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
var MD_WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
var MD_WDL = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
/* ---- Dec 1 2026: France. A French city page (noel-avec-les-enfants-<ville>) gets the same city format in French,
   written for French readers: French dates ("mardi 1er décembre", "14 h 30"), French wording and French search
   phrasing. MD_FR is set for the length of one render (runHealer, the today page, the .md copy); every piece of the
   format that writes words asks F(english, french). The page scripts get their French copies (MD_JS_FR...). ---- */
var MD_FR = false;
/* Dec 1 2026: German (Germany, then Austria and Switzerland). weihnachten-mit-kindern-<stadt> pages get the same format in
   German. MD_DE is set like MD_FR; F(english, french, german) picks the page's language. */
var MD_DE = false, MD_NL = false, MD_LOC = "en-US";
/* Dec 1 2026: Dutch (the Netherlands and Flanders), kerst-met-kinderen-<stad> pages: F(english, french, german, dutch) */
var MD_IT = false;
/* Dec 1 2026: Italian (natale-con-i-bambini-<città>): F(english, french, german, dutch, italian) */
function F(en, fr, de, nl, it) { return MD_FR ? fr : MD_DE && de !== undefined ? de : MD_NL && nl !== undefined ? nl : MD_IT && it !== undefined ? it : en; }
var IT_MO = ["gen", "feb", "mar", "apr", "mag", "giu", "lug", "ago", "set", "ott", "nov", "dic"];
var IT_MOL = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
var IT_WD = ["dom", "lun", "mar", "mer", "gio", "ven", "sab"];
var IT_WDL = ["domenica", "lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato"];
function itTime(t) { const m = /^(\d{1,2}):(\d{2})/.exec(t || ""); if (!m) return ""; return `${+m[1]}:${m[2]}`; }
/* "a Roma", "ad Ancona", "alla Spezia" */
function itA(c) { c = String(c || ""); return /^La /.test(c) ? "alla " + c.slice(3) : /^Il /.test(c) ? "al " + c.slice(3) : /^[Aa]/.test(c) ? "ad " + c : "a " + c; }
function mdIsIt(html, path) { return /^\/christmas-events\/natale-con-i-bambini-/.test(path || "") || /\/christmas-events\/natale-con-i-bambini-/.test(mdCanon(html || "")); }
var NL_MO = ["jan.", "feb.", "mrt.", "apr.", "mei", "jun.", "jul.", "aug.", "sep.", "okt.", "nov.", "dec."];
var NL_MOL = ["januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december"];
var NL_WD = ["zo", "ma", "di", "wo", "do", "vr", "za"];
var NL_WDL = ["zondag", "maandag", "dinsdag", "woensdag", "donderdag", "vrijdag", "zaterdag"];
function nlTime(t) { const m = /^(\d{1,2}):(\d{2})/.exec(t || ""); if (!m) return ""; return `${+m[1]}.${m[2]}\u00a0uur`; }
function nlHm(t) { const m = /^(\d{1,2}):(\d{2})/.exec(t || ""); return m ? `${+m[1]}.${m[2]}` : ""; }
var NL_BE = new Set(["antwerpen", "brugge", "gent", "leuven", "mechelen", "hasselt", "kortrijk", "oostende", "aalst", "belgie"]);
function nlCountry(base) { return NL_BE.has(String(base || "").split("/").pop().replace(/^kerst-met-kinderen-/, "")) ? "BE" : "NL"; }
function mdIsNl(html, path) { return /^\/christmas-events\/kerst-met-kinderen-/.test(path || "") || /\/christmas-events\/kerst-met-kinderen-/.test(mdCanon(html || "")); }
var DE_MO_AT = ["Jän.", "Feb.", "März", "Apr.", "Mai", "Juni", "Juli", "Aug.", "Sept.", "Okt.", "Nov.", "Dez."], DE_MOL_AT = ["Jänner", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
function deMo() { return MD_LOC === "de-AT" ? DE_MO_AT : DE_MO; }
function deMol() { return MD_LOC === "de-AT" ? DE_MOL_AT : DE_MOL; }
/* who brings the presents: the Weihnachtsmann in Germany, the Christkind in Austria, the Samichlaus in Switzerland */
function deSanta(k) { const c = MD_LOC === "de-AT" ? 1 : MD_LOC === "de-CH" ? 2 : 0; return { mit: ["mit Nikolaus oder Weihnachtsmann", "mit Nikolaus, Krampus oder Christkind", "mit dem Samichlaus oder dem Christkind"], und: ["Nikolaus und Weihnachtsmann", "Nikolaus, Krampus und Christkind", "Samichlaus und Christkind"], one: ["Weihnachtsmann", "Nikolaus", "Samichlaus"] }[k][c]; }
var DE_MO = ["Jan.", "Feb.", "März", "Apr.", "Mai", "Juni", "Juli", "Aug.", "Sept.", "Okt.", "Nov.", "Dez."];
var DE_MOL = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
var DE_WD = ["So.", "Mo.", "Di.", "Mi.", "Do.", "Fr.", "Sa."];
var DE_WDL = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];
function deTime(t) { const m = /^(\d{1,2}):(\d{2})/.exec(t || ""); if (!m) return ""; return `${+m[1]}:${m[2]}\u00a0Uhr`; }
function mdIsDe(html, path) { return /^\/christmas-events\/weihnachten-mit-kindern-/.test(path || "") || /"inLanguage":"de/.test(html || "") && /\/christmas-events\/weihnachten-mit-kindern-/.test(mdCanon(html || "")); }
var DE_AT = new Set(["wien", "graz", "linz", "innsbruck", "salzburg", "klagenfurt", "villach", "bregenz", "st-poelten", "wels", "dornbirn"]);
var DE_CH = new Set(["zuerich", "luzern", "st-gallen", "basel", "bern", "winterthur", "lugano", "biel", "thun", "chur", "schaffhausen", "zug"]);
var DE_KNOWN = new Set(["weihnachten-mit-kindern-michelstadt", "weihnachten-mit-kindern-deutschland", "weihnachten-mit-kindern-oesterreich", "weihnachten-mit-kindern-schweiz"]);
var NL_HUB = { NL: ["/christmas-events/kerst-met-kinderen-nederland", "Kerst in Nederland", "Heel Nederland"], BE: ["/christmas-events/kerst-met-kinderen-belgie", "Kerst in België", "Heel België"] };
function deCountry(base) { const c = String(base || "").split("/").pop().replace(/^weihnachten-mit-kindern-/, ""); return DE_AT.has(c) ? "AT" : DE_CH.has(c) ? "CH" : "DE"; }
var DE_HUB = { DE: ["/christmas-events/weihnachten-mit-kindern-deutschland", "Weihnachten in Deutschland", "Überall in Deutschland", "/weihnachtszuege-deutschland", "Weihnachtszüge in Deutschland"], AT: ["/christmas-events/weihnachten-mit-kindern-oesterreich", "Weihnachten in Österreich", "Überall in Österreich", "/weihnachtszuege-oesterreich", "Weihnachtszüge in Österreich"], CH: ["/christmas-events/weihnachten-mit-kindern-schweiz", "Weihnachten in der Schweiz", "In der ganzen Schweiz", "/weihnachtszuege-schweiz", "Weihnachtszüge in der Schweiz"] };
var FR_BE = new Set(["bruxelles", "liege", "charleroi", "namur", "mons", "louvain-la-neuve", "wavre", "belgique"]);
var FR_CHS = new Set(["geneve", "lausanne", "fribourg", "neuchatel", "sion", "suisse"]);
var FR_LU = new Set(["luxembourg", "luxembourg-ville", "esch-sur-alzette", "nord-luxembourg", "bertrange", "boulaide", "bettendorf", "betzdorf", "clervaux", "colmar-berg", "diekirch", "differdange", "dudelange", "erpeldange-sur-sure", "esch-sur-sure", "feulen", "garnich", "frisange", "hesperange", "grevenmacher", "kiischpelt", "kehlen", "kaerjeng", "manternach", "lorentzweiler", "lintgen", "mersch", "mertert", "mondercange", "niederanven", "parc-hosingen", "echternach", "preizerdaul", "petange", "redange", "reckange-sur-mess", "nommern", "rosport-mompach", "rumelange", "sandweiler", "schuttrange", "schieren", "steinfort", "strassen", "useldange", "wormeldange", "kopstal", "ettelbruck", "leudelange", "wincrange", "vallee-de-l-ernz", "mamer", "roeser", "troisvierges", "bourscheid", "contern", "schengen", "weiler-la-tour", "stadtbredimus", "bech", "remich", "dippach"]);
function frCountry(base) { const c = String(base || "").split("/").pop().replace(/^noel-avec-les-enfants-/, ""); return FR_BE.has(c) ? "BE" : FR_CHS.has(c) ? "CH" : FR_LU.has(c) ? "LU" : "FR"; }
/* what changes with the country of a French page: its guide, its clock, its Christmas Mass pages */
var FR_C = { FR: { hub: "/christmas-events/noel-avec-les-enfants-france", name: "Noël en France", every: "Partout en France", t: "Noël avec les enfants en France", all: "Noël avec les enfants partout en France", tz: "de Paris", eve: true },
  BE: { hub: "/christmas-events/noel-avec-les-enfants-belgique", name: "Noël en Belgique", every: "Partout en Belgique", t: "Noël avec les enfants en Belgique", all: "Noël avec les enfants partout en Belgique", tz: "de Bruxelles", eve: false },
  CH: { hub: "/christmas-events/noel-avec-les-enfants-suisse", name: "Noël en Suisse", every: "Partout en Suisse", t: "Noël avec les enfants en Suisse", all: "Noël avec les enfants partout en Suisse", tz: "suisse", eve: false },
  LU: { hub: "/christmas-events/noel-avec-les-enfants-luxembourg", name: "Noël au Luxembourg", every: "Partout au Luxembourg", t: "Noël avec les enfants au Luxembourg", all: "Noël avec les enfants partout au Luxembourg", tz: "de Luxembourg", eve: false } };
function frC() { return FR_C[(MD_LOC || "fr-FR").slice(3)] || FR_C.FR; }
function mdLangOf(html, path) { return mdIsFr(html, path) ? "fr-" + frCountry(path || mdCanon(html || "")) : mdIsDe(html, path) ? "de-" + deCountry(path || mdCanon(html || "")) : mdIsNl(html, path) ? "nl-" + nlCountry(path || mdCanon(html || "")) : mdIsIt(html, path) ? "it-IT" : ""; }
var FR_MO = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
var FR_MOL = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
var FR_WD = ["dim.", "lun.", "mar.", "mer.", "jeu.", "ven.", "sam."];
var FR_WDL = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
function frN(n) { return n === 1 ? "1er" : String(n); }
function frTime(t) { const m = /^(\d{1,2}):(\d{2})/.exec(t || ""); if (!m) return ""; return `${+m[1]}\u00a0h${m[2] === "00" ? "" : "\u00a0" + m[2]}`; }
function mdIsFr(html, path) { return /^\/christmas-events\/noel-avec-les-enfants-/.test(path || "") || /"inLanguage":"fr/.test(html || "") && /\/christmas-events\/noel-avec-les-enfants-/.test(mdCanon(html || "")); }
/* run fn with MD_FR set for this page, and always put it back */
function mdWithLang(lang, fn) {   // lang: "fr", "de", true (= French, older callers) or falsy (English)
  const w = [MD_FR, MD_DE, MD_NL, MD_IT, MD_LOC]; MD_FR = lang === true || /^fr/.test(lang || ""); MD_DE = /^de/.test(lang || ""); MD_NL = /^nl/.test(lang || ""); MD_IT = /^it/.test(lang || ""); MD_LOC = MD_FR ? (lang === true || lang === "fr" ? "fr-FR" : lang) : MD_DE ? (lang === "de" ? "de-DE" : lang) : MD_NL || MD_IT ? lang : "en-US";
  try { const r = fn(); return typeof r !== "string" ? r : MD_LOC === "de-CH" ? r.replace(/ß/g, "ss") : MD_LOC === "nl-BE" ? nlBe(r) : r; } finally { [MD_FR, MD_DE, MD_NL, MD_IT, MD_LOC] = w; }
}
function mdDate(s) { const a = String(s).split("-"); return new Date(Date.UTC(+a[0], +a[1] - 1, +a[2])); }
function mdShort(s) { const d = mdDate(s); if (MD_IT) return `${d.getUTCDate()} ${IT_MO[d.getUTCMonth()]}`; if (MD_NL) return `${d.getUTCDate()} ${NL_MO[d.getUTCMonth()]}`; if (MD_DE) return `${d.getUTCDate()}. ${deMo()[d.getUTCMonth()]}`; return MD_FR ? `${frN(d.getUTCDate())} ${FR_MO[d.getUTCMonth()]}` : `${MD_MO[d.getUTCMonth()]} ${d.getUTCDate()}`; }
function mdDay(s) { const d = mdDate(s); if (MD_IT) return `${IT_WD[d.getUTCDay()]} ${d.getUTCDate()} ${IT_MO[d.getUTCMonth()]}`; if (MD_NL) return `${NL_WD[d.getUTCDay()]} ${d.getUTCDate()} ${NL_MO[d.getUTCMonth()]}`; if (MD_DE) return `${DE_WD[d.getUTCDay()]}, ${d.getUTCDate()}. ${deMo()[d.getUTCMonth()]}`; return MD_FR ? `${FR_WD[d.getUTCDay()]} ${frN(d.getUTCDate())} ${FR_MO[d.getUTCMonth()]}` : `${MD_WD[d.getUTCDay()]}, ${MD_MO[d.getUTCMonth()]} ${d.getUTCDate()}`; }
function mdLong(s) { const d = mdDate(s); if (MD_IT) return `${IT_WDL[d.getUTCDay()]} ${d.getUTCDate()} ${IT_MOL[d.getUTCMonth()]} ${d.getUTCFullYear()}`; if (MD_NL) return `${NL_WDL[d.getUTCDay()]} ${d.getUTCDate()} ${NL_MOL[d.getUTCMonth()]} ${d.getUTCFullYear()}`; if (MD_DE) return `${DE_WDL[d.getUTCDay()]}, ${d.getUTCDate()}. ${deMol()[d.getUTCMonth()]} ${d.getUTCFullYear()}`; return MD_FR ? `${FR_WDL[d.getUTCDay()]} ${frN(d.getUTCDate())} ${FR_MOL[d.getUTCMonth()]} ${d.getUTCFullYear()}` : `${MD_WDL[d.getUTCDay()]}, ${["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`; }
function mdTime(t) { if (MD_FR) return frTime(t); if (MD_DE) return deTime(t); if (MD_NL) return nlTime(t); if (MD_IT) return itTime(t); const m = /^(\d{1,2}):(\d{2})/.exec(t || ""); if (!m) return ""; const h = +m[1]; return `${h % 12 || 12}:${m[2]}\u00a0${h < 12 ? "am" : "pm"}`; }
function mdEsc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function mdCal(attr) { try { return JSON.parse(attr.replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&")); } catch (e) { return null; } }
function mdRow(e, cls) {
  const t = MD_NL && e.st && e.en ? `${nlHm(e.st)}–${mdTime(e.en)}` : MD_DE && e.st && e.en ? `${String(e.st).slice(0, 5)}–${mdTime(e.en)}` : e.st ? (MD_FR && e.en ? "de " : "") + mdTime(e.st) + (e.en ? F(` to ${mdTime(e.en)}`, ` à ${mdTime(e.en)}`, `–${mdTime(e.en)}`, `–${mdTime(e.en)}`, `–${mdTime(e.en)}`) : "") : e.to && e.to > e.d ? F(`Through ${mdShort(e.to)}`, `Jusqu’au ${mdShort(e.to)}`, `Bis ${mdShort(e.to)}`, `Tot ${mdShort(e.to)}`, `Fino al ${mdShort(e.to)}`) : F("All day", "Horaire à confirmer", "Uhrzeit folgt", "Tijd volgt", "Orario da confermare");
  return `<li class="rtt-md__r${cls || ""}" data-d="${e.d}"${e.st ? ` data-st="${e.st}"` : ""}${e.en ? ` data-en="${e.en}"` : ""}><span class="rtt-md__rd">${mdDay(e.d)}</span><span class="rtt-md__rt">${t}</span><b class="rtt-md__tag"></b><button type="button" class="rtt-md__cal" data-d="${e.d}"${e.st ? ` data-st="${e.st}"` : ""} data-ke-skip>${F("+ Calendar", "+ Agenda", "+ Kalender", "+ Agenda", "+ Calendario")}</button></li>`;
}
function mdSection(cal) {
  const E = (cal && Array.isArray(cal.d) ? cal.d : []).filter((r) => /^\d{4}-\d{2}-\d{2}$/.test(r[0] || "")).map((r) => ({ d: r[0], st: r[1] || "", en: r[2] || "", to: r[3] || "" }));
  const runs = E.filter((e) => e.to && e.to > e.d), r0 = runs.sort((a, b) => (b.to > a.to ? 1 : -1))[0] || null;
  // two runs (Nov 27 to Dec 24, then Dec 26 to Dec 31): the season bar spans both
  const range = r0 && runs.length > 1 ? { ...r0, d: runs.reduce((z, e) => (e.d < z ? e.d : z), r0.d) } : r0;
  const occ = E.filter((e) => !runs.includes(e)).sort((a, b) => (a.d + a.st > b.d + b.st ? 1 : -1));
  if (range) {
    const sp = occ.filter((e) => e.d >= range.d && e.d <= range.to);
    return `<div class="rtt-md rtt-md--run" data-rtt-md data-from="${range.d}" data-to="${range.to}"><div class="rtt-md__hd"><span class="rtt-md__t">${F("The season", "La saison", "Die Saison", "Het seizoen", "La stagione")} <span>· ${F(`${mdShort(range.d)} to ${mdShort(range.to)}`, `du ${mdShort(range.d)} au ${mdShort(range.to)}`, `${mdShort(range.d)} bis ${mdShort(range.to)}`, `${mdShort(range.d)} t/m ${mdShort(range.to)}`, `dal ${mdShort(range.d)} al ${mdShort(range.to)}`)}</span></span><span class="rtt-md__n" data-md-note></span></div><div class="rtt-md__bar" aria-hidden="true"><i class="rtt-md__fill"></i><i class="rtt-md__pin"></i></div><div class="rtt-md__ends"><span class="rtt-md__e0">${mdShort(range.d)}</span><span class="rtt-md__mid" data-md-mid></span><span class="rtt-md__e1">${mdShort(range.to)}</span></div>` + (sp.length ? `<span class="rtt-md__t rtt-md__t2">${F("Special dates", "Dates particulières", "Besondere Termine", "Bijzondere data", "Date speciali")}</span><ul class="rtt-md__rows" role="list">${sp.map((e) => mdRow(e)).join("")}</ul>` : "") + `</div>`;
  }
  const days = [...new Set(occ.map((e) => e.d))];
  if (days.length < 2) return "";
  const wds = new Set(days.map((s) => mdDate(s).getUTCDay()));
  const every = days.length >= 3 && wds.size === 1 ? F(` <span>· every ${MD_WDL[[...wds][0]]}</span>`, ` <span>· tous les ${FR_WDL[[...wds][0]]}s</span>`, ` <span>· jeden ${DE_WDL[[...wds][0]]}</span>`, ` <span>· elke ${NL_WDL[[...wds][0]]}</span>`, ` <span>· ogni ${IT_WDL[[...wds][0]]}</span>`) : "";
  const SHOW = 8, stubs = days.slice(0, SHOW).map((s) => { const d = mdDate(s); return `<li class="rtt-md__s" data-d="${s}"><span class="rtt-md__k">${(MD_FR ? FR_WD : MD_DE ? DE_WD : MD_NL ? NL_WD : MD_IT ? IT_WD : MD_WD)[d.getUTCDay()]}</span><b>${d.getUTCDate()}</b><span>${(MD_FR ? FR_MO : MD_DE ? DE_MO : MD_NL ? NL_MO : MD_IT ? IT_MO : MD_MO)[d.getUTCMonth()]}</span></li>`; }).join("") + (days.length > SHOW ? `<li class="rtt-md__s rtt-md__s--more"><button type="button" class="rtt-md__more" data-ke-skip><b>+${days.length - SHOW}</b><span>${F("more", days.length - SHOW === 1 ? "autre" : "autres", "weitere", "meer", "altri")}</span></button></li>` : "");
  return `<div class="rtt-md" data-rtt-md><div class="rtt-md__hd"><span class="rtt-md__t">${days.length} dates${every}</span><span class="rtt-md__n" data-md-note></span></div><ol class="rtt-md__stubs" role="list" aria-label="Dates">${stubs}</ol><details class="rtt-md__all"><summary>${F(`See all ${days.length} dates and times`, `Voir les ${days.length} dates et horaires`, `Alle ${days.length} Termine und Uhrzeiten`, `Alle ${days.length} data en tijden`, `Tutte le ${days.length} date e orari`)}</summary><ul class="rtt-md__rows" role="list">${occ.map((e) => mdRow(e)).join("")}</ul></details></div>`;
}
var MD_CSS = `<style id="rtt-md-css">
.rtt-post.rtt-post section.rtt-how{margin:4px 0 26px;padding:0}
.rtt-post.rtt-post ul.rtt-how__who{list-style:none!important;margin:0 0 22px!important;padding:0!important;display:grid;gap:8px}
.rtt-post.rtt-post ul.rtt-how__who li{margin:0!important;padding:10px 14px!important;border-radius:12px;background:#fbf5ea;font-size:16.5px!important;line-height:1.55!important}
.rtt-post.rtt-post ul.rtt-how__who li::before{content:none!important}
.rtt-post.rtt-post h2.rtt-how__h{margin:0 0 10px!important;font-size:22px!important}
.rtt-post.rtt-post ol.rtt-how__steps{margin:0 0 14px!important;padding-left:22px!important}
.rtt-post.rtt-post ol.rtt-how__steps li{margin:0 0 6px!important;font-size:16.5px!important;line-height:1.55!important}
.rtt-post.rtt-post ol.rtt-how__steps li.rtt-how__f{margin:0 0 10px -4px!important;padding:10px 14px 10px 12px!important;border-radius:12px;background:#fdece8;box-shadow:inset 3px 0 0 #c2463f}
.rtt-post.rtt-post p.rtt-how__more{margin:0!important;font-size:15px!important;line-height:1.55!important;color:#5f5650!important}
.rtt-post.rtt-post a.rtt-alc-go{box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:44px;margin:10px 0 0;padding:10px 16px;border:1.5px dashed #e3c9a0;border-radius:14px;background:#fffaf0;font:800 14.5px/1.3 "Nunito",sans-serif;color:#7d5f10!important;text-decoration:none!important;text-align:center}
.rtt-post.rtt-post a.rtt-alc-go:hover{border-style:solid;border-color:#b8443a;color:#b8443a!important}
.rtt-post.rtt-post a.rtt-alc-go svg{flex:none}
html.ke-subd a.rtt-alc-go{display:none!important}
section.rtt-alc--end{margin:36px 0 8px;scroll-margin-top:140px}
/* someone already signed up (the site marks them html.ke-subd and hides sign-ups): this one stays, so its links and
   the rail's "Weekly emails" stop still land somewhere, and says they are on the list */
section.rtt-alc--end p.rtt-alc__on{display:none!important}
html.ke-subd section.rtt-alc.rtt-alc--end:not(.is-done){display:block!important}
html.ke-subd section.rtt-alc--end:not(.is-done) form,html.ke-subd section.rtt-alc--end:not(.is-done) .rtt-alc__p>p:not(.rtt-alc__on){display:none!important}
html.ke-subd section.rtt-alc--end:not(.is-done) p.rtt-alc__on{display:block!important;margin:6px 0 0!important}
section.rtt-alc--end button.rtt-alc__other{display:inline;margin:0 0 0 4px;padding:0;border:0;background:none;color:#b8443a;font:inherit;font-weight:800;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
section.rtt-conf.rtt-conf{margin:0 0 28px;padding:18px 20px;border:1.5px solid #cfe3d6;border-radius:18px;background:#f4faf6;text-align:start}
.rtt-post.rtt-post section.rtt-conf ul.rtt-conf__f{list-style:none!important;margin:14px 0 0!important;padding:0!important;display:grid;gap:8px}
.rtt-post.rtt-post section.rtt-conf ul.rtt-conf__f li{position:relative;margin:0!important;padding:0 0 0 18px!important;font:400 15px/1.5 "Nunito",sans-serif!important;color:#2b3a31!important}
.rtt-post.rtt-post section.rtt-conf ul.rtt-conf__f li::before{content:""!important;display:block!important;position:absolute;left:3px;top:.62em;width:7px;height:7px;border-radius:50%;background:#1f6b45}
.rtt-post.rtt-post section.rtt-conf ul.rtt-conf__f li strong{font-weight:800;color:#1d2b23}
.rtt-post section.rtt-conf ul.rtt-conf__f a{color:#b8443a!important;text-decoration:underline!important;text-underline-offset:3px}
.rtt-post.rtt-post section.rtt-conf p.rtt-conf__p{margin:12px 0 0!important;font:600 14px/1.5 "Nunito",sans-serif!important;color:#3d5145!important}

.rtt-conf.rtt-conf{margin:0 0 28px;padding:18px 20px;border:1.5px solid #cfe3d6;border-radius:18px;background:#f4faf6;text-align:start}
.rtt-conf__top{display:flex;align-items:center;gap:12px}
.rtt-conf__badge{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:#1f6b45;color:#fff;box-shadow:0 6px 14px -8px rgba(31,107,69,.9)}
.rtt-post.rtt-post .rtt-conf p.rtt-conf__k{margin:0 0 2px!important;font:800 12px/1.3 "Nunito",sans-serif!important;letter-spacing:.12em!important;text-transform:uppercase;color:#1f6b45!important}
.rtt-post.rtt-post .rtt-conf h2.rtt-conf__h{margin:0!important;font:600 clamp(19px,3.2vw,23px)/1.25 "Fraunces",Georgia,serif!important;color:#1d2b23!important}
.rtt-post.rtt-post .rtt-conf p.rtt-conf__p{margin:10px 0 0!important;font:400 15.5px/1.55 "Nunito",sans-serif!important;color:#33443a!important}
.rtt-conf details.rtt-conf__x{margin:12px 0 0}
.rtt-post .rtt-conf details.rtt-conf__x>summary{display:inline-flex!important;align-items:center;gap:8px;min-height:0!important;padding:8px 14px!important;border-radius:999px!important;border:1.5px solid #9cc7ad!important;background:#fff!important;color:#1f6b45!important;font:800 14px/1.2 "Nunito",sans-serif!important;list-style:none;cursor:pointer;box-shadow:none!important;justify-content:flex-start!important}
.rtt-post .rtt-conf details.rtt-conf__x>summary::-webkit-details-marker{display:none}
.rtt-post .rtt-conf details.rtt-conf__x>summary::after{content:""!important;width:7px;height:7px;margin:-3px 0 0 2px;border-right:2.5px solid currentColor;border-bottom:2.5px solid currentColor;transform:rotate(45deg);transition:transform .2s ease;font-size:0!important}
.rtt-post .rtt-conf details.rtt-conf__x[open]>summary::after{margin-top:3px;transform:rotate(-135deg)}
.rtt-post .rtt-conf details.rtt-conf__x>summary:hover{background:#eaf5ee!important}
.rtt-conf__n{display:inline-grid;place-items:center;min-width:22px;height:22px;padding:0 6px;border-radius:999px;background:#1f6b45;color:#fff;font:800 12px/1 "Nunito",sans-serif}
.rtt-post.rtt-post .rtt-conf ul.rtt-conf__l{list-style:none!important;margin:12px 0 0!important;padding:0!important;display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:8px 18px;animation:rtt-go-in .22s ease-out}
.rtt-post.rtt-post .rtt-conf ul.rtt-conf__l li{display:flex;align-items:flex-start;gap:8px;margin:0!important;padding:0!important;font:700 14.5px/1.4 "Nunito",sans-serif!important;color:#1d2b23!important}
.rtt-conf ul.rtt-conf__l li::before{display:none!important;content:none!important}
.rtt-conf ul.rtt-conf__l li svg{flex:none;margin-top:2px;padding:3px;box-sizing:content-box;border-radius:50%;background:#1f6b45;color:#fff}
.rtt-post.rtt-post .rtt-conf p.rtt-conf__o{margin:14px 0 0!important;padding-top:12px;border-top:1px solid #d6e8dc;font:400 13.5px/1.55 "Nunito",sans-serif!important;color:#55685c!important}
.rtt-post .rtt-conf p.rtt-conf__o a{color:#b8443a!important;font-weight:700;text-decoration:underline!important;text-underline-offset:3px}

#rtt-big details.rtt-lx{margin:14px 0 0;border:1px solid rgba(43,38,34,.12);border-radius:16px;background:#fff;overflow:hidden}
#rtt-big details.rtt-lx>summary{display:flex;align-items:center;justify-content:flex-start!important;gap:10px;min-height:0!important;padding:14px 16px!important;border:0!important;border-radius:0!important;background:#fff!important;color:#2b2622!important;box-shadow:none!important;list-style:none;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:background .15s ease}
#rtt-big details.rtt-lx>summary::after{content:none!important;display:none!important}
#rtt-big details.rtt-lx>summary::-webkit-details-marker{display:none}
#rtt-big details.rtt-lx>summary:hover{background:#fbf8f2!important}
#rtt-big details.rtt-lx>summary:focus-visible{outline:3px solid #2b2622;outline-offset:-3px}
#rtt-big details.rtt-lx>summary h3{flex:1 1 auto;min-width:0;margin:0!important}
.rtt-lx__n{flex:none;padding:4px 10px;border-radius:999px;background:#f6ecd9;color:#7a5643;font:800 12.5px/1.2 "Nunito",sans-serif;white-space:nowrap}
.rtt-lx__go{flex:none;display:inline-flex;align-items:center;gap:6px;color:#b8443a;font:800 14px/1 "Nunito",sans-serif}
.rtt-lx__go::after{content:"";width:8px;height:8px;margin-top:-4px;border-right:2.5px solid currentColor;border-bottom:2.5px solid currentColor;transform:rotate(45deg);transition:transform .2s ease}
#rtt-big details.rtt-lx[open]>summary .rtt-lx__go::after{margin-top:4px;transform:rotate(-135deg)}
.rtt-lx__hide,#rtt-big details.rtt-lx[open] .rtt-lx__show{display:none}#rtt-big details.rtt-lx[open] .rtt-lx__hide{display:inline}
#rtt-big details.rtt-lx>.rb-n{margin:0!important;padding:4px 16px 16px;animation:rtt-go-in .22s ease-out}
@media (max-width:560px){#rtt-big details.rtt-lx>summary{flex-wrap:wrap;gap:6px 10px;padding:12px 14px}#rtt-big details.rtt-lx>summary h3{flex-basis:100%}}

.rtt-md{margin:0 0 14px;padding:14px 14px 12px;border:1px solid #efe5d6;border-radius:14px;background:#fff;font-family:"Nunito",-apple-system,"Segoe UI",sans-serif;color:#2b2622}
.rtt-md__hd{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:4px 12px;margin:0 0 12px}
.rtt-post .rtt-md .rtt-md__t{font:800 15px/1.3 "Nunito",sans-serif!important}.rtt-post .rtt-md .rtt-md__t span{font-weight:600!important;color:#6b625b}.rtt-post .rtt-md .rtt-md__t2{display:block;margin:18px 0 4px}
.rtt-post .rtt-md .rtt-md__n{font:700 13px/1.3 "Nunito",sans-serif!important;color:#6b625b}.rtt-md__n.is-now{color:#1f6b45!important}.rtt-md__n.is-soon{color:#a8372d!important}
.rtt-post .rtt-md ol,.rtt-post .rtt-md ul{list-style:none!important;margin:0!important;padding:0!important}.rtt-post .rtt-md li{margin:0!important;padding-left:0}.rtt-md li::before{display:none!important;content:none!important}
.rtt-post .rtt-md .rtt-md__stubs{display:flex!important;gap:8px;overflow-x:auto;padding:2px!important;scrollbar-width:thin}
.rtt-md__s,.rtt-md__more{flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;width:56px;height:64px;border-radius:10px;background:#fbf8f2;box-shadow:inset 0 0 0 1px #efe5d6;color:#6b625b}
.rtt-post .rtt-md .rtt-md__s>span,.rtt-post .rtt-md .rtt-md__more>span{font:700 11px/1.1 "Nunito",sans-serif!important;letter-spacing:.02em}.rtt-post .rtt-md .rtt-md__s>b,.rtt-post .rtt-md .rtt-md__more>b{margin:3px 0 2px;font:600 21px/1 "Fraunces",Georgia,serif!important;color:#2b2622}
.rtt-md__s--more{box-shadow:none;background:none}.rtt-md__more{border:0;cursor:pointer;padding:0}
.rtt-md__s.is-past{opacity:.42}.rtt-md__s.is-past b{text-decoration:line-through}.rtt-md__s.is-today{background:#eaf5ee;box-shadow:inset 0 0 0 1.5px #2f8a5b;color:#1f6b45}.rtt-md__s.is-next{background:#fdf0ec;box-shadow:inset 0 0 0 1.5px #e6907f;color:#a8372d}
.rtt-md__all{margin:12px 0 0}.rtt-post .rtt-md .rtt-md__all>summary{display:flex;justify-content:space-between;align-items:center;min-height:44px;padding:0 14px;border-radius:12px;background:#fbf5ea;font:700 14.5px/1.2 "Nunito",sans-serif!important;color:#7a2f26;cursor:pointer;list-style:none}
.rtt-md__all>summary::-webkit-details-marker{display:none}.rtt-md__all>summary::after{content:"";width:8px;height:8px;border-right:2px solid #b8443a;border-bottom:2px solid #b8443a;transform:rotate(45deg) translateY(-2px)}.rtt-md__all[open]>summary::after{transform:rotate(225deg)}
.rtt-post .rtt-md .rtt-md__r{display:grid;grid-template-columns:7.2em minmax(0,1fr) auto auto;align-items:center;gap:4px 10px;padding:8px 10px!important;border-radius:10px}.rtt-post .rtt-md .rtt-md__r,.rtt-post .rtt-md .rtt-md__r span{font-size:14.5px!important;line-height:1.35!important}.rtt-post .rtt-md .rtt-md__rd{font-weight:800}.rtt-md__rt{color:#4a423c}
.rtt-md__r.is-today{background:#f1f8f3}.rtt-md__r.is-past{opacity:.45}.rtt-md__r.is-past .rtt-md__rd{text-decoration:line-through}
.rtt-post .rtt-md .rtt-md__tag{justify-self:end;padding:3px 9px;border-radius:999px;background:#e6f3ea;color:#1f6b45;font:800 11.5px/1.2 "Nunito",sans-serif!important;white-space:nowrap}.rtt-post .rtt-md .rtt-md__tag.is-soon{background:#fdeee9;color:#a8372d}.rtt-md__tag:empty{display:none}
.rtt-md__cal{min-height:36px;padding:0 12px;border-radius:999px;border:1px solid #efe5d6;background:#fff;font:700 12.5px "Nunito",sans-serif;color:#b8443a;cursor:pointer;white-space:nowrap}.rtt-md__cal:hover{border-color:#e6907f}.rtt-md__r.is-past .rtt-md__cal,.rtt-pe-ride:not(:has(.rtt-cal)) .rtt-md__cal{display:none}
.rtt-md__bar{position:relative;height:8px;margin:6px 6px 0;border-radius:999px;background:#f1ebe1}.rtt-md__fill{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:999px;background:linear-gradient(90deg,#b9dcc6,#2f8a5b)}.rtt-md__pin{position:absolute;top:50%;width:16px;height:16px;margin:-8px 0 0 -8px;border-radius:50%;background:#fff;box-shadow:0 0 0 3px #2f8a5b,0 2px 6px rgba(31,107,69,.25);display:none}
.rtt-md__ends{position:relative;height:18px;margin:8px 6px 0}.rtt-post .rtt-md .rtt-md__ends span{position:absolute;top:0;font:700 12.5px/1.3 "Nunito",sans-serif!important;color:#6b625b;white-space:nowrap}.rtt-md__e0{left:0}.rtt-md__e1{right:0}.rtt-md__ends .rtt-md__mid{transform:translateX(-50%);color:#1f6b45!important}
.rtt-post.rtt-post .rtt-md-sig{display:flex;align-items:flex-start;gap:7px;margin:7px 0 0!important;font:700 14.5px/1.35 "Nunito",sans-serif!important;color:#1f6b45!important}.rtt-post.rtt-post .rtt-md-sig--urgent{color:#a8372d!important}.rtt-post.rtt-post .rtt-md-sig--soon{color:#7a5643!important}
.rtt-md-dot{flex:none;width:7px;height:7px;margin-top:.55em;border-radius:50%;background:currentColor}.rtt-md-sig.is-live .rtt-md-dot{animation:rttmdp 2s ease-out infinite}@keyframes rttmdp{0%{box-shadow:0 0 0 0 rgba(31,107,69,.4)}75%{box-shadow:0 0 0 6px rgba(31,107,69,0)}100%{box-shadow:0 0 0 0 rgba(31,107,69,0)}}
.rtt-xt.rtt-xt--now{background:#eaf5ee!important;box-shadow:inset 0 0 0 1.5px #2f8a5b}.rtt-xt--now .rtt-xt__m{color:#1f6b45!important}.rtt-xt--now::after{border-right-color:rgba(47,138,91,.35)!important}
.rtt-cal[data-md-cal] select{max-width:100%}
.rtt-ag{margin:8px 0 28px;padding:22px 22px 18px;border-radius:20px;background:#fff;border:1px solid rgba(43,38,34,.1);box-shadow:0 24px 48px -40px rgba(43,38,34,.5);font-family:"Nunito",-apple-system,"Segoe UI",sans-serif;color:#2b2622}
.rtt-post.rtt-post .rtt-ag a.rtt-ag__cta{position:relative;overflow:hidden;isolation:isolate;display:flex;align-items:center;gap:14px;margin:0 0 16px;padding:14px 14px 14px 16px;border-radius:16px;background:radial-gradient(1.6px 1.6px at 9% 28%,rgba(255,255,255,.9) 50%,transparent 52%),radial-gradient(1px 1px at 22% 78%,rgba(255,255,255,.7) 50%,transparent 52%),radial-gradient(1.4px 1.4px at 41% 18%,rgba(255,255,255,.8) 50%,transparent 52%),radial-gradient(1px 1px at 57% 84%,rgba(255,255,255,.6) 50%,transparent 52%),radial-gradient(1.6px 1.6px at 73% 30%,rgba(255,255,255,.85) 50%,transparent 52%),radial-gradient(1px 1px at 92% 70%,rgba(255,255,255,.7) 50%,transparent 52%),radial-gradient(120% 140% at 100% 0%,#a3242b 0%,rgba(163,36,43,0) 55%),linear-gradient(115deg,#141029 0%,#2a1638 48%,#5c1a2a 100%);color:#fff!important;text-decoration:none!important;box-shadow:0 18px 40px -24px rgba(92,26,42,.95),inset 0 0 0 1px rgba(255,255,255,.08);transition:transform .2s ease,box-shadow .2s ease}
.rtt-ag__cta::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(105deg,transparent 35%,rgba(255,255,255,.13) 50%,transparent 65%);transform:translateX(-120%);animation:rttcta 5s ease-in-out infinite}
.rtt-post.rtt-post .rtt-ag a.rtt-ag__cta:hover{transform:translateY(-2px);box-shadow:0 24px 44px -22px rgba(92,26,42,1),inset 0 0 0 1px rgba(255,255,255,.14)}
.rtt-ag__cta-l{flex:none;display:inline-flex;align-items:center;gap:6px;padding:5px 10px 5px 9px;border-radius:999px;background:#ff3b30;color:#fff;font:900 11px/1 "Nunito",sans-serif;letter-spacing:.14em;text-transform:uppercase;box-shadow:0 0 0 0 rgba(255,59,48,.6);animation:rttctal 2s ease-out infinite}
.rtt-ag__cta-l .rtt-ag__ld{background:#fff!important;box-shadow:none!important;animation:rttblink 1.1s steps(2,jump-none) infinite}
.rtt-ag__cta-t{min-width:0;display:flex;flex-direction:column;gap:2px}
.rtt-post.rtt-post .rtt-ag .rtt-ag__cta-t b{font:600 17px/1.2 "Fraunces",Georgia,serif!important;color:#fff}
.rtt-post.rtt-post .rtt-ag .rtt-ag__cta-t span{font:600 12.5px/1.4 "Nunito",sans-serif!important;color:rgba(255,255,255,.76)}
.rtt-ag__cta-go{flex:none;margin-left:auto;display:inline-flex;align-items:center;gap:6px;padding:9px 14px;border-radius:999px;background:#fff;color:#8e1f28;font:900 13px/1 "Nunito",sans-serif;white-space:nowrap;box-shadow:0 6px 16px -8px rgba(0,0,0,.6)}
.rtt-ag__ld{flex:none;display:inline-block;width:8px;height:8px;border-radius:50%;background:#ff3b30;animation:rttld 1.4s ease-in-out infinite}
.rtt-post .rtt-ag .rtt-ag__list li.is-live{display:grid!important;grid-template-columns:minmax(0,1fr) auto;align-items:center;column-gap:4px}
.rtt-post.rtt-post .rtt-ag .rtt-ag__list li.is-live .rtt-ag__t{color:#c4271d}
.rtt-post.rtt-post .rtt-ag .rtt-ag__list li.is-live.is-now .rtt-ag__t{color:#c4271d!important;letter-spacing:.06em;text-transform:uppercase;font-size:12px!important}
.rtt-post.rtt-post .rtt-ag .rtt-ag__list a.rtt-ag__w{display:inline-flex;align-items:center;gap:5px;margin:0 4px 0 0;padding:6px 10px;border-radius:999px;background:#fff1ef;border:1px solid rgba(255,59,48,.35);color:#c4271d!important;font:800 11.5px/1 "Nunito",sans-serif!important;white-space:nowrap;text-decoration:none!important;transition:background .15s ease,color .15s ease}
.rtt-post.rtt-post .rtt-ag .rtt-ag__list a.rtt-ag__w:hover{background:#ff3b30;color:#fff!important;border-color:#ff3b30}
@keyframes rttld{0%,100%{opacity:1;box-shadow:0 0 0 0 rgba(255,59,48,.55)}50%{opacity:.3;box-shadow:0 0 0 5px rgba(255,59,48,0)}}
@keyframes rttblink{0%{opacity:1}100%{opacity:.15}}
@keyframes rttctal{0%{box-shadow:0 0 0 0 rgba(255,59,48,.65)}70%{box-shadow:0 0 0 10px rgba(255,59,48,0)}100%{box-shadow:0 0 0 0 rgba(255,59,48,0)}}
@keyframes rttcta{0%,55%{transform:translateX(-120%)}85%,100%{transform:translateX(120%)}}
@media (max-width:560px){.rtt-post.rtt-post .rtt-ag a.rtt-ag__cta{flex-wrap:wrap;gap:10px 12px}.rtt-ag__cta-t{flex:1 1 calc(100% - 90px)}.rtt-ag__cta-go{flex:1 1 100%;justify-content:center}}
@media (prefers-reduced-motion:reduce){.rtt-ag__ld,.rtt-ag__cta-l,.rtt-ag__cta-l .rtt-ag__ld,.rtt-ag__cta::after{animation:none!important}}
.rtt-post.rtt-post .rtt-ag a.rtt-ag__mlink{display:inline-flex;align-items:center;gap:4px;margin:8px 8px 4px;padding:8px 14px;border-radius:999px;background:#fff;border:1px solid rgba(184,68,58,.3);color:#b8443a!important;font:800 13px/1 "Nunito",sans-serif!important;text-decoration:none!important;transition:background .15s ease,border-color .15s ease}
.rtt-post.rtt-post .rtt-ag a.rtt-ag__mlink:hover{background:#fbefe9;border-color:#b8443a}
.rtt-post.rtt-post .rtt-ag a.rtt-ag__all{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:14px 0 0;padding:14px 18px;border-radius:14px;background:#2b2622;color:#fff!important;font:800 15px/1.3 "Nunito",sans-serif!important;text-decoration:none!important;transition:background .15s ease,transform .15s ease}
.rtt-post.rtt-post .rtt-ag a.rtt-ag__all:hover{background:#b8443a;transform:translateY(-1px)}
.rtt-ag__all-go{flex:none;display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;background:rgba(255,255,255,.14);font-size:17px}
.rtt-post.rtt-post .rtt-ag .rtt-ag__sum{margin:0 0 16px!important;max-width:62ch;font:400 15px/1.55 "Nunito",sans-serif!important;color:#5a514a!important}.rtt-post.rtt-post .rtt-ag .rtt-ag__sum time{display:block;margin:0 0 2px;font:800 11.5px/1.4 "Nunito",sans-serif;letter-spacing:.04em;text-transform:uppercase;color:#b8443a}
.rtt-post.rtt-post .rtt-ag .rtt-ag__h{margin:0 0 8px!important;font:600 clamp(21px,3.6vw,26px)/1.2 "Fraunces",Georgia,serif!important;color:#2b2622}
.rtt-ag__cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px}.rtt-ag__col{min-width:0;padding:14px 14px 10px;border-radius:14px;background:#fbf8f2}
.rtt-post.rtt-post .rtt-ag .rtt-ag__d{margin:0 0 2px!important;font:800 16px/1.3 "Nunito",sans-serif!important;color:#2b2622}.rtt-post.rtt-post .rtt-ag .rtt-ag__d span{font-weight:600!important;color:#6b625b}
.rtt-post.rtt-post .rtt-ag .rtt-ag__n{margin:0 0 10px!important;font:700 13px/1.35 "Nunito",sans-serif!important;color:#1f6b45}
.rtt-post.rtt-post .rtt-ag .rtt-ag__wd{margin:12px 0 4px!important;font:800 12px/1.3 "Nunito",sans-serif!important;letter-spacing:.06em;text-transform:uppercase;color:#7a5643}
.rtt-post .rtt-ag .rtt-ag__list{list-style:none!important;margin:0!important;padding:0!important}.rtt-post .rtt-ag .rtt-ag__list li{margin:0!important;padding:0!important}.rtt-ag__list li::before{display:none!important;content:none!important}
.rtt-post .rtt-ag .rtt-ag__list a{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:2px 8px;padding:7px 8px;border-radius:9px;color:#2b2622!important;text-decoration:none!important}.rtt-ag__t{grid-row:1;grid-column:1}.rtt-ag__f{grid-row:1;grid-column:2}.rtt-ag__tags{grid-row:1;grid-column:2;display:inline-flex;align-items:center;gap:5px}
/* the time line wraps instead of cutting the time off ("5 pm–9 pm" never becomes "5 pm-"): time, then the Confirmed and Free chips, then the name on its own line */
.rtt-post.rtt-post .rtt-ag__list a[data-ag]{display:flex!important;flex-wrap:wrap;align-items:center;column-gap:8px;row-gap:3px}
.rtt-post .rtt-ag__list a[data-ag]>.rtt-ag__t{order:1;flex:0 0 auto;max-width:100%;white-space:nowrap}.rtt-post .rtt-ag__list a[data-ag]>.rtt-ag__tags{order:2;flex:0 0 auto}.rtt-post .rtt-ag__list a[data-ag]>.rtt-ag__nm{order:3;flex:1 1 100%;min-width:0}.rtt-post .rtt-ag__list a[data-ag]>.rtt-wk__meta{order:4;flex:1 1 100%}.rtt-post .rtt-ag__list a[data-ag]>.rtt-wk__ds{order:5;flex:1 1 100%}.rtt-post .rtt-ag__list a[data-ag]>.rtt-ag__f{order:2;flex:0 0 auto}.rtt-post.rtt-post .rtt-ag .rtt-ag__ok{padding:2px 7px;border-radius:999px;background:#e7f3ec;color:#1f6b45;font:800 10.5px/1.3 "Nunito",sans-serif!important;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap}.rtt-ag__nm{grid-row:2;grid-column:1/-1}.rtt-post .rtt-ag .rtt-ag__list a:hover{background:#f3ecdf}
.rtt-post.rtt-post .rtt-ag .rtt-ag__t{font:800 13px/1.35 "Nunito",sans-serif!important;color:#6b625b;white-space:nowrap;display:inline-flex;align-items:center;gap:5px}.rtt-post.rtt-post .rtt-ag .rtt-ag__nm{font:700 14.5px/1.35 "Nunito",sans-serif!important}
.rtt-post.rtt-post .rtt-ag .rtt-ag__f{padding:2px 7px;border-radius:999px;background:#f6ecd9;color:#b8443a;font:800 10.5px/1.3 "Nunito",sans-serif!important;letter-spacing:.08em;text-transform:uppercase}
.rtt-post.rtt-post .rtt-ag li.is-now .rtt-ag__t{color:#1f6b45!important}.rtt-ag__list li.is-now .rtt-md-dot{animation:rttmdp 2s ease-out infinite}.rtt-ag__list li.is-done{opacity:.5}
.rtt-post.rtt-post .rtt-ag .rtt-ag__runs,.rtt-post.rtt-post .rtt-ag .rtt-ag__more{margin:8px 8px 4px!important;font:600 13.5px/1.5 "Nunito",sans-serif!important;color:#4a423c}.rtt-post.rtt-post .rtt-ag .rtt-ag__runs b{font-weight:800}.rtt-post .rtt-ag .rtt-ag__runs a{color:#b8443a!important}
@media (max-width:720px){.rtt-ag{padding:18px 14px 12px}}
.rtt-post .rtt-pe-ride a.rtt-mdl{display:flex;align-items:center;gap:12px;margin:0 0 14px;padding:10px 14px 10px 10px;border-radius:14px;border:1px solid #efe5d6;background:#fbf8f2;color:#2b2622!important;text-decoration:none!important;transition:border-color .15s,background .15s}
.rtt-post .rtt-pe-ride a.rtt-mdl:hover{border-color:#d9c8b1;background:#f8f2e8}
.rtt-mdl__i{position:relative;flex:none;display:grid;place-items:center;width:42px;height:42px;border-radius:11px;background:#2b2622;color:#fff}.rtt-mdl__cam,.rtt-mdl__play{display:grid;place-items:center}.rtt-mdl__cam,.rtt-mdl__dot{display:none}
.rtt-mdl__x{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}.rtt-post .rtt-pe-ride .rtt-mdl__t{font:800 15px/1.25 "Nunito",sans-serif!important}.rtt-post .rtt-pe-ride .rtt-mdl__s{font:600 13px/1.3 "Nunito",sans-serif!important;color:#6b625b}
.rtt-mdl__go{flex:none;font:700 18px/1 "Nunito",sans-serif;color:#b8443a;transition:transform .15s}.rtt-mdl:hover .rtt-mdl__go{transform:translateX(3px)}
.rtt-post .rtt-pe-ride a.rtt-mdl--live{background:#fff4f2;border-color:#f2c6bf}.rtt-post .rtt-pe-ride a.rtt-mdl--live:hover{background:#ffece8;border-color:#e8a59a}.rtt-mdl--live .rtt-mdl__i{background:#d43a2c}.rtt-mdl--live .rtt-mdl__cam{display:grid}.rtt-mdl--live .rtt-mdl__play{display:none}
.rtt-mdl--live .rtt-mdl__dot{display:block;position:absolute;top:-3px;right:-3px;width:11px;height:11px;border-radius:50%;background:#ff4d3d;box-shadow:0 0 0 2px #fff4f2;animation:rttmdl 1.6s ease-out infinite}.rtt-post .rtt-pe-ride .rtt-mdl--live .rtt-mdl__t{color:#b3271b}
@keyframes rttmdl{0%{box-shadow:0 0 0 2px #fff4f2,0 0 0 2px rgba(255,77,61,.5)}70%{box-shadow:0 0 0 2px #fff4f2,0 0 0 9px rgba(255,77,61,0)}100%{box-shadow:0 0 0 2px #fff4f2,0 0 0 2px rgba(255,77,61,0)}}
.rtt-mdl--recap .rtt-mdl__i{background:#6b625b}
.rtt-md__rd{grid-column:1;white-space:nowrap}.rtt-md__rt{grid-column:2}.rtt-md__tag{grid-column:3}.rtt-md__cal{grid-column:4}
@media (max-width:480px){.rtt-post .rtt-md .rtt-md__r{grid-template-columns:auto minmax(0,1fr) auto}.rtt-md__rd{grid-row:1}.rtt-md__tag{grid-column:2;grid-row:1;justify-self:start}.rtt-md__cal{grid-column:3;grid-row:1}.rtt-md__rt{grid-column:1/-1;grid-row:2}}
@media (prefers-reduced-motion:reduce){.rtt-md-sig.is-live .rtt-md-dot,.rtt-mdl__dot{animation:none}}
</style>`;
var MD_JS = String.raw`<script id="rtt-md-js">(function(){
var MO=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],MOL=["January","February","March","April","May","June","July","August","September","October","November","December"],WD=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],WDL=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
function p2(n){return (n<10?"0":"")+n;}
function iso(d){return d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate());}
function dt(s){var a=s.split("-");return new Date(+a[0],a[1]-1,+a[2]);}
function diff(a,b){return Math.round((dt(b)-dt(a))/864e5);}
function mins(t){var m=/^(\d{1,2}):(\d{2})/.exec(t||"");return m?(+m[1])*60+(+m[2]):null;}
function t12(t){var m=/^(\d{1,2}):(\d{2})/.exec(t||"");if(!m)return "";var h=+m[1];return (h%12||12)+(m[2]==="00"?"":":"+m[2])+"\u00a0"+(h<12?"am":"pm");}
function sh(s){var d=dt(s);return MO[d.getMonth()]+" "+d.getDate();}
function day(s){var d=dt(s);return WD[d.getDay()]+", "+MO[d.getMonth()]+" "+d.getDate();}
function ord(n){return n+(n%10===1&&n%100!==11?"st":n%10===2&&n%100!==12?"nd":n%10===3&&n%100!==13?"rd":"th");}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function hours(e){return e.st?t12(e.st)+(e.en?" to "+t12(e.en):""):"";}
function state(c,now){
 var D;try{D=JSON.parse(c.getAttribute("data-cal"));}catch(e){return null;}
 var today=iso(now),nm=now.getHours()*60+now.getMinutes();
 var E=(D.d||[]).filter(function(r){return /^\d{4}-\d{2}-\d{2}$/.test(r[0]||"");}).map(function(r){return {d:r[0],st:r[1]||"",en:r[2]||"",to:r[3]||""};});
 var range=null,rmin=null;E.forEach(function(e){if(e.to&&e.to>e.d){if(!range||e.to>range.to)range=e;if(!rmin||e.d<rmin)rmin=e.d;}});if(range&&rmin<range.d)range={d:rmin,st:range.st,en:range.en,to:range.to};
 var occ=E.filter(function(e){return !(e.to&&e.to>e.d);}).sort(function(a,b){return a.d+a.st>b.d+b.st?1:-1;});
 var v=c.querySelector(".rtt-xc__v"),opens=!range&&occ.length===1&&v&&/^\s*(opens|starting|starts)\b/i.test(v.textContent);
 function done(e){if(e.d<today)return true;if(e.d>today)return false;var en=mins(e.en),st=mins(e.st);if(en!==null)return nm>en;if(st!==null)return nm>st+120;return false;}
 var multi=occ.length>1,lastOcc=occ[occ.length-1],s=null;
 var tod=occ.filter(function(e){return e.d===today&&!done(e);})[0];
 var running=range&&range.d<=today&&today<=range.to;
 if(tod){var st=mins(tod.st),en=mins(tod.en),last=multi&&!range&&tod===lastOcc,live=st!==null&&nm>=st&&(en===null||nm<=en),eve=st!==null&&st>=17*60,txt;
  if(st===null)txt=last?"Last date: today":running?"Open today":"Today";
  else if(live)txt="Happening now"+(last?" · last date":"")+(en!==null?" · until "+t12(tod.en):" · started at "+t12(tod.st));
  else txt=last?"Last date: "+(eve?"tonight":"today")+" at "+t12(tod.st):(eve?"Tonight at ":"Today at ")+t12(tod.st);
  if(running&&!live&&st!==null)txt+=(range.to===today?" · last day":" · open through "+sh(range.to));
  s={k:last?"urgent":"now",t:txt,pulse:live,today:tod.d,live:live||running};}
 else if(running){var left=diff(today,range.to);
  s=left===0?{k:"urgent",t:"Last day today",today:today,live:true}:left===1?{k:"urgent",t:"Open today · ends tomorrow",today:today,live:true}:left<=6?{k:"urgent",t:"Open today · ends "+WDL[dt(range.to).getDay()],today:today,live:true}:{k:"now",t:"Open today · through "+sh(range.to),today:today,live:true};}
 else if(opens&&occ[0].d<=today){s={k:"now",t:"Open today · since "+sh(occ[0].d),today:today,live:true};}
 else{var nx=occ.filter(function(e){return !done(e);})[0],start=range&&range.d>today?range.d:null,nd=nx?nx.d:null;
  if(start&&(!nd||start<=nd)){var dl=diff(today,start);if(dl<=7)s={k:"soon",t:dl===1?"Opens tomorrow":"Opens "+WDL[dt(start).getDay()]+", "+sh(start)};}
  else if(nx){var dn=diff(today,nx.d),wk=dt(nx.d).getDay(),at=nx.st?" at "+t12(nx.st):"",isLast=multi&&nx===lastOcc,pre=isLast?"Last date: ":multi?"Next: ":"";
   if(dn===1)s={k:isLast?"urgent":"soon",t:pre+"Tomorrow"+at};
   else if(dn<=6&&(wk===0||wk===6)&&now.getDay()>=1&&now.getDay()<=5)s={k:isLast?"urgent":"soon",t:pre+"This "+WDL[wk]+at};
   else if(dn<=7)s={k:isLast?"urgent":"soon",t:pre+WDL[wk]+", "+sh(nx.d)+at};}}
 var over=!(opens&&occ.length&&occ[0].d<=today)&&!(range&&range.to>=today)&&!occ.some(function(e){return !done(e);});
 return {D:D,s:s,occ:occ,range:range,today:today,done:done,tod:tod,over:over};}
/* every date a visitor can still add to their calendar: each remaining date and time, and each remaining day of a run */
function options(r){
 var o=[];r.occ.forEach(function(e){if(!r.done(e))o.push({d:e.d,st:e.st,en:e.en,sp:!!r.range});});
 if(r.range&&r.range.to>=r.today){var d=dt(r.range.d>r.today?r.range.d:r.today),end=dt(r.range.to),n=0;
  while(d<=end&&n<400){var s=iso(d);if(!o.some(function(x){return x.d===s;}))o.push({d:s,st:r.range.st,en:r.range.en,run:true});d.setDate(d.getDate()+1);n++;}}
 o.sort(function(a,b){return a.d+a.st>b.d+b.st?1:-1;});
 if(!o.length){var L=r.range||r.occ[r.occ.length-1];if(L)o.push({d:L.to||L.d,st:L.st,en:L.en});}
 return o;}
function optLabel(x,today){return day(x.d)+(x.d===today?" (today)":"")+(x.st?" · "+hours(x):"")+(x.sp?" · special date":"");}
function calLinks(c,D,x,p){
 var page=location.origin+location.pathname+"#"+c.id,desc=(D.u?D.u+"\n":"")+(D.m?"Map: "+D.m+"\n":"")+page,ymd=x.d.replace(/-/g,""),t;
 if(x.st){var en=x.en||(function(){var h=+x.st.split(":")[0]+1;return p2(h>23?23:h)+":"+x.st.split(":")[1];})();t={all:false,s:ymd+"T"+x.st.replace(":","")+"00",e:ymd+"T"+en.replace(":","")+"00",sd:x.d+"T"+x.st+":00",ed:x.d+"T"+en+":00"};}
 else{var nx=dt(x.d);nx.setDate(nx.getDate()+1);var n2=iso(nx);t={all:true,s:ymd,e:n2.replace(/-/g,""),sd:x.d,ed:n2};}
 if(p==="google")return "https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent(D.n)+"&dates="+t.s+"/"+t.e+"&details="+encodeURIComponent(desc)+"&location="+encodeURIComponent(D.l||"");
 if(p==="outlook")return "https://outlook.live.com/calendar/0/deeplink/compose?path=%2Fcalendar%2Faction%2Fcompose&rru=addevent&subject="+encodeURIComponent(D.n)+"&startdt="+t.sd+"&enddt="+t.ed+(t.all?"&allday=true":"")+"&location="+encodeURIComponent(D.l||"")+"&body="+encodeURIComponent(desc);
 var q=function(s){return String(s).replace(/[\\,;]/g,function(m){return "\\"+m;}).replace(/\n/g,"\\n");};
 var ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Rally Takes the Train//Christmas events//EN","BEGIN:VEVENT","UID:"+c.id+"-"+t.s+"@rallytakesthetrain.com","DTSTAMP:"+new Date().toISOString().replace(/[-:]/g,"").slice(0,15)+"Z",(t.all?"DTSTART;VALUE=DATE:":"DTSTART:")+t.s,(t.all?"DTEND;VALUE=DATE:":"DTEND:")+t.e,"SUMMARY:"+q(D.n),"LOCATION:"+q(D.l||""),"DESCRIPTION:"+q(desc),"URL:"+page,"END:VEVENT","END:VCALENDAR"].join("\r\n");
 return "data:text/calendar;charset=utf-8,"+encodeURIComponent(ics);}
/* the site's calendar menu (shown once a visitor has unlocked the list) is rebuilt with every remaining date */
function upgradeCal(c,w,now){
 var r=state(c,now);if(!r)return;var o=options(r),today=r.today,b0=w.querySelector(".rtt-cal__b"),l0=w.querySelector(".rtt-cal__l");
 var btn=b0?b0.innerHTML:"<span>Add to calendar</span>",pick=l0&&l0.firstChild&&l0.firstChild.nodeType===3?l0.firstChild.nodeValue:"Pick a date";
 var groups={},order=[];o.forEach(function(x,i){var d=dt(x.d),k=MOL[d.getMonth()]+" "+d.getFullYear();if(!groups[k]){groups[k]=[];order.push(k);}groups[k].push('<option value="'+i+'">'+esc(optLabel(x,today))+"</option>");});
 var sel=o.length>1?'<label class="rtt-cal__l">'+esc(pick)+"<select>"+(order.length>1?order.map(function(k){return '<optgroup label="'+k+'">'+groups[k].join("")+"</optgroup>";}).join(""):groups[order[0]].join(""))+"</select></label>":"";
 var n=document.createElement("div");n.className="rtt-cal";n.setAttribute("data-md-cal","");
 n.innerHTML='<button type="button" class="rtt-cal__b" aria-expanded="false">'+btn+'</button><div class="rtt-cal__m" hidden>'+sel+'<div class="rtt-cal__p"><a data-p="google" target="_blank" rel="noopener">Google Calendar</a><a data-p="ics">Apple / Outlook (.ics)</a><a data-p="outlook" target="_blank" rel="noopener">Outlook.com</a></div></div>';
 w.parentNode.replaceChild(n,w);n._o=o;
 var b=n.querySelector(".rtt-cal__b"),m=n.querySelector(".rtt-cal__m"),s=n.querySelector("select");
 b.addEventListener("click",function(){var open=m.hidden;m.hidden=!open;b.setAttribute("aria-expanded",String(open));});
 [].forEach.call(n.querySelectorAll("[data-p]"),function(a){a.addEventListener("click",function(){var x=o[s?+s.value:0],p=a.getAttribute("data-p");a.href=calLinks(c,r.D,x,p);
  if(p==="ics")a.setAttribute("download",(r.D.n||"event").replace(/[^\w\- ]+/g,"").slice(0,60)+".ics");
  try{if(window.gtag)window.gtag("event","christmas_gate_calendar_add",{provider:p,event_id:c.id});}catch(e){}
  setTimeout(function(){m.hidden=true;b.setAttribute("aria-expanded","false");},300);});});}
function paint(c,now){
 var r=state(c,now);if(!r)return;var s=r.s,h3=c.querySelector(".rtt-xh h3"),sig=c.querySelector(".rtt-md-sig");
 if(c.matches&&c.matches(".rtt-fp__h--past~section"))s=null;
 if(s&&h3){if(!sig){sig=document.createElement("p");h3.parentNode.insertBefore(sig,h3.nextSibling);}
  sig.className="rtt-md-sig rtt-md-sig--"+s.k+(s.pulse?" is-live":"");sig.innerHTML='<span class="rtt-md-dot" aria-hidden="true"></span>'+esc(s.t);}
 else if(sig)sig.parentNode.removeChild(sig);
 var tile=c.querySelector(".rtt-xt");if(tile){if(!tile.hasAttribute("data-md-orig"))tile.setAttribute("data-md-orig",tile.innerHTML);
  if(s&&s.today){var d=dt(s.today);tile.classList.add("rtt-xt--now");tile.innerHTML='<span class="rtt-xt__m">Today</span><span class="rtt-xt__d">'+d.getDate()+'</span><span class="rtt-xt__s">'+MO[d.getMonth()]+"</span>";}
  else{tile.classList.remove("rtt-xt--now");var nx2=r.occ.filter(function(e){return !r.done(e);})[0];
   if(!r.range&&nx2&&r.occ.length>1&&nx2.d!==r.occ[0].d){var d3=dt(nx2.d);tile.innerHTML='<span class="rtt-xt__m">'+MO[d3.getMonth()]+'</span><span class="rtt-xt__d">'+d3.getDate()+'</span><span class="rtt-xt__s">'+WD[d3.getDay()]+"</span>";}
   else tile.innerHTML=tile.getAttribute("data-md-orig");}}
 var lv=c.querySelector("[data-md-live]");if(lv){var past=(c.matches&&c.matches(".rtt-fp__h--past~section"))||r.over,mode=past?"recap":s&&s.live?"live":"preview";
  if(lv.getAttribute("data-mode")!==mode){lv.setAttribute("data-mode",mode);lv.className="rtt-mdl rtt-mdl--"+mode;
   lv.querySelector(".rtt-mdl__t").textContent=mode==="live"?"Watch live now":mode==="recap"?"Watch the recap":"Watch what to expect";
   lv.querySelector(".rtt-mdl__s").textContent=mode==="live"?"Christmas is happening live around the world":"On Rally\u2019s Christmas Live globe";}}
 var w=c.querySelector(".rtt-cal:not([data-md-cal])");if(w)upgradeCal(c,w,now);
 var md=c.querySelector("[data-rtt-md]");if(!md)return;var today=r.today,note=md.querySelector("[data-md-note]");
 if(md.hasAttribute("data-from")){var f=md.getAttribute("data-from"),t=md.getAttribute("data-to"),len=diff(f,t),at=diff(f,today),pct=Math.max(0,Math.min(1,at/len)),fill=md.querySelector(".rtt-md__fill"),pin=md.querySelector(".rtt-md__pin"),mid=md.querySelector("[data-md-mid]");
  fill.style.width=(pct*100)+"%";pin.style.left=(pct*100)+"%";pin.style.display=today>=f&&today<=t?"block":"none";
  if(today<f){var df=diff(today,f);note.textContent=df===1?"Opens tomorrow":"Opens in "+df+" days";note.className="rtt-md__n is-soon";mid.textContent="";}
  else if(today>t){note.textContent="This season has ended";note.className="rtt-md__n";mid.textContent="";}
  else{var lf=diff(today,t);note.textContent=lf===0?"Last day today":lf===1?"1 day left":lf+" days left";note.className="rtt-md__n "+(lf<=6?"is-soon":"is-now");mid.textContent="Today";}mid.style.left=(pct*100)+"%";var e0=md.querySelector(".rtt-md__e0"),e1=md.querySelector(".rtt-md__e1"),on=today>=f&&today<=t;if(e0)e0.style.visibility=on&&pct<.14?"hidden":"";if(e1)e1.style.visibility=on&&pct>.86?"hidden":"";}
 var stubs=[].slice.call(md.querySelectorAll(".rtt-md__s[data-d]")),rows=[].slice.call(md.querySelectorAll(".rtt-md__r[data-d]"));
 var days=r.occ.map(function(e){return e.d;}).filter(function(d,i,a){return a.indexOf(d)===i;});
 var nextDay=null;r.occ.forEach(function(e){if(!nextDay&&!r.done(e)&&e.d!==today)nextDay=e.d;});
 var todayOn=r.occ.some(function(e){return e.d===today&&!r.done(e);});
 stubs.forEach(function(el){var d=el.getAttribute("data-d"),k=el.querySelector(".rtt-md__k"),past=d<today||(d===today&&!todayOn);
  el.classList.toggle("is-past",past);el.classList.toggle("is-today",d===today&&todayOn);el.classList.toggle("is-next",!todayOn&&d===nextDay);
  if(!k.hasAttribute("data-wd"))k.setAttribute("data-wd",k.textContent);k.textContent=d===today&&todayOn?"Today":(!todayOn&&d===nextDay)?"Next":k.getAttribute("data-wd");});
 var nm=now.getHours()*60+now.getMinutes();
 rows.forEach(function(el,i){var d=el.getAttribute("data-d"),e=r.occ.filter(function(x){return x.d===d&&x.st===(el.getAttribute("data-st")||"");})[0]||{d:d,st:"",en:""},past=r.done(e),tag=el.querySelector(".rtt-md__tag");
  el.classList.toggle("is-past",past);el.classList.toggle("is-today",d===today&&!past);
  var st=mins(e.st),en=mins(e.en),isLast=!md.hasAttribute("data-from")&&i===rows.length-1&&!past,isNext=!past&&d===nextDay&&d!==today,dn=isNext?diff(today,d):0,when=dn===1?"tomorrow":"in "+dn+" days";
  tag.className="rtt-md__tag"+(d===today&&!past?"":isLast||isNext?" is-soon":"");
  tag.textContent=d===today&&!past?(st!==null&&en!==null&&nm>=st?"On now":"Today"):isLast?(isNext&&dn<=7?"Last date, "+when:"Last date"):isNext&&dn<=7?(dn===1?"Tomorrow":"In "+dn+" days"):"";});
 if(note&&!md.hasAttribute("data-from")){var n=days.length;
  if(todayOn){note.textContent=ord(days.indexOf(today)+1)+" of "+n+" is today";note.className="rtt-md__n is-now";}
  else if(nextDay){var dn2=diff(today,nextDay),left=days.filter(function(x){return x>=nextDay;}).length;note.textContent=(dn2===1?"Next is tomorrow":"Next in "+dn2+" days")+(left<n?" · "+left+" of "+n+" left":"");note.className="rtt-md__n is-soon";}
  else{note.textContent="All dates have passed";note.className="rtt-md__n";}}
 var all=md.querySelector(".rtt-md__all");if(all&&todayOn&&!all.hasAttribute("data-md-auto")){all.open=true;all.setAttribute("data-md-auto","");}}
function agCards(){return [].slice.call(document.querySelectorAll("section.rtt-pe-ride[data-cal]")).map(function(c){var D;try{D=JSON.parse(c.getAttribute("data-cal"));}catch(e){return null;}var a=c.querySelector(".rtt-xh h3"),v=c.querySelector(".rtt-xc__v"),hl=c.querySelector("a.rtt-evp-h");
 return {id:c.id,href:hl?hl.getAttribute("href"):"",name:a?a.textContent.trim():"",free:/\bfree\b/.test(c.getAttribute("data-xf-fl")||""),past:!!(c.matches&&c.matches(".rtt-fp__h--past~section")),d:(D.d||[]).filter(function(r){return /^\d{4}-\d{2}-\d{2}$/.test(r[0]||"");}),opens:!!(v&&/^\s*(opens|starting|starts)\b/i.test(v.textContent)),wd:(c.getAttribute("data-wd")||"").split(",").filter(Boolean).map(Number),ty:c.getAttribute("data-xf-ty")||""};}).filter(Boolean);}
function agDay(cards,day){var timed=[],runs=[];cards.forEach(function(c){if(c.past)return;var range=null,cov=null;c.d.forEach(function(r){if(r[3]&&r[3]>r[0]){if(!range||r[3]>range[3])range=r;if(r[0]<=day&&day<=r[3]&&(!cov||r[3]>cov[3]))cov=r;}});if(cov)range=cov;
 var on=c.d.filter(function(r){return !(r[3]&&r[3]>r[0])&&r[0]===day;});if(on.length)on.forEach(function(r){timed.push({c:c,st:r[1]||"",en:r[2]||""});});
 else if(((range&&range[0]<=day&&day<=range[3])||(c.opens&&c.d.length===1&&c.d[0][0]<=day))&&!(c.wd&&c.wd.length&&c.wd.indexOf(new Date(day+"T12:00:00Z").getUTCDay())<0))runs.push({c:c,rst:range?range[1]||"":"",ren:range?range[2]||"":"",rend:range?c.d.reduce(function(z,r){var e=r[3]||r[0];return e>z?e:z;},range[3]):""});});
 timed.sort(function(a,b){return (a.st||"99")>(b.st||"99")?1:-1;});runs.sort(function(a,b){return (a.rst||"99")>(b.rst||"99")?1:(a.rst||"99")<(b.rst||"99")?-1:0;});return {timed:timed,runs:runs};}
function agT(t){var m=/^(\d{1,2}):(\d{2})/.exec(t||"");if(!m)return "All day";var h=+m[1];return (h%12||12)+(m[2]==="00"?"":":"+m[2])+" "+(h<12?"am":"pm");}
function agLong(s){var d=dt(s);return WDL[d.getDay()]+", "+MOL[d.getMonth()]+" "+d.getDate();}
function agAdd(s,n){var d=dt(s);d.setDate(d.getDate()+n);return iso(d);}
var AGW='<a class="rtt-ag__w" href="/christmas-live-around-the-world" data-md-live data-mode="live"><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="6" width="13" height="12" rx="2.5"/><path d="M15.5 10.5l5-3v9l-5-3z"/></svg>Watch live</a>';
function agRows(list,max,nm,today,live,word,anc){var h=list.slice(0,max).map(function(x){var st=mins(x.st),en=mins(x.en),on=today&&st!==null&&nm>=st&&(en===null?nm<=st+120:nm<=en),done=today&&st!==null&&(en!==null?nm>en:nm>st+120);
  return '<li class="'+(on?"is-now":done?"is-done":"")+(live?" is-live":"")+'"><a href="'+(x.c.href||"#"+x.c.id)+'" data-ag><span class="rtt-ag__t">'+(on?(live?'<span class="rtt-ag__ld" aria-hidden="true"></span>Live now':'<span class="rtt-md-dot" aria-hidden="true"></span>Now'):(live?'<span class="rtt-ag__ld" aria-hidden="true"></span>':"")+(x.rst!==undefined&&!x.st?agHours(x):agT(x.st)))+'</span><span class="rtt-ag__nm">'+esc(x.c.name)+'</span><span class="rtt-ag__tags"><span class="rtt-ag__ok"><span aria-hidden="true">\u2713 </span>Confirmed</span>'+(x.c.free?'<span class="rtt-ag__f">Free</span>':"")+"</span></a>"+(live?AGW:"")+"</li>";}).join("");
 return list.length?'<ul class="rtt-ag__list" role="list">'+h+"</ul>"+(list.length>max?agMore(list.length-max,word||"that day",anc||"today"):""):"";}
function agMore(n,word,anc){var a=document.querySelector("[data-md-agenda]"),wk=a&&a.getAttribute("data-wk");return wk?'<a class="rtt-ag__mlink" href="'+wk+"#"+anc+'" data-ag>and '+n+" more "+word+'<span aria-hidden="true"> \u2192</span></a>':'<p class="rtt-ag__more">and '+n+" more "+word+"</p>";}
function agHours(x){var mk=/\b(market|lights)\b/.test(x.c&&x.c.ty||"");return x.rst&&x.ren?agT(x.rst)+"\u2013"+agT(x.ren):x.rst&&!mk?"From "+agT(x.rst):x.rend?"Through "+sh(x.rend):"Open";}
function agRuns(runs,label,max,live,anc){if(!runs.length)return "";var n=max||6,lab=(label||"").replace(/:\s*$/,"");return (lab?'<h4 class="rtt-ag__wd">'+lab+"</h4>":"")+agRows(runs,n,0,false,live,"open",anc);}
function agCount(ids,free,when){var n=ids;return '<p class="rtt-ag__n">'+(n===1?"1 event":n+" events")+" "+when+(free?", "+free+" free":"")+"</p>";}
function agDone(x,nm){var st=mins(x.st),en=mins(x.en);return st!==null&&(en!==null?nm>en:nm>st+120);}
function agenda(now){var el=document.querySelector("[data-md-agenda]");if(!el)return;var today=iso(now),nm=now.getHours()*60+now.getMinutes(),cards=agCards();
 var T=agDay(cards,today),rem=T.timed.filter(function(x){return !agDone(x,nm);}),tom=!rem.length&&(nm>=18*60||!T.runs.length);
 var d0=tom?agAdd(today,1):today,D0=tom?agDay(cards,d0):{timed:rem,runs:T.runs},fin=tom?0:T.timed.length-rem.length,first=tom?"Tomorrow":"Today",wd=dt(d0).getDay(),days,label;
 if(wd===6){days=[agAdd(d0,1)];label=tom?"Also this weekend":"Tomorrow";}else if(wd===0){days=[agAdd(d0,6),agAdd(d0,7)];label="Next weekend";}else{var sat=agAdd(d0,6-wd);days=[sat,agAdd(sat,1)];label="This weekend";}
 var i0={},f0={};D0.timed.concat(D0.runs).forEach(function(x){i0[x.c.id]=1;if(x.c.free)f0[x.c.id]=1;});var n0=Object.keys(i0).length,fr0=Object.keys(f0).length;
 var W=days.map(function(d){var r=agDay(cards,d);r.d=d;return r;}),wI={},wF={};W.forEach(function(w){w.timed.concat(w.runs).forEach(function(x){wI[x.c.id]=1;if(x.c.free)wF[x.c.id]=1;});});
 var both=W.length>1?W[0].runs.filter(function(x){return W[1].runs.some(function(y){return y.c.id===x.c.id;});}):W[0].runs,wn=Object.keys(wI).length,wfr=Object.keys(wF).length;
 var whenR=label==="Tomorrow"?"tomorrow":label==="Also this weekend"?"on Sunday":"this weekend",headR=label==="Tomorrow"?"tomorrow":label==="Next weekend"?"next weekend":"this weekend";
 var al=el.querySelector(".rtt-ag__all span");if(al)al.textContent="See everything on "+first.toLowerCase()+" and "+headR;
 var cols=el.querySelectorAll(".rtt-ag__col");if(cols.length<2)return;
 cols[0].innerHTML='<h3 class="rtt-ag__d">'+first+" <span>"+agLong(d0)+"</span></h3>"+(n0?'<p class="rtt-ag__n">'+(n0===1?"1 event":n0+" events")+" "+(tom?"tomorrow":fin?"still to come today":"today")+(fr0?", "+fr0+" free":"")+"</p>"+agRows(D0.timed,8,nm,!tom,!tom)+agRuns(D0.runs,D0.timed.length?"Also open "+first.toLowerCase():"",D0.timed.length?5:8,!tom):'<p class="rtt-ag__n">Nothing on our list '+first.toLowerCase()+".</p>")+(fin?'<p class="rtt-ag__more">'+(fin===1?"1 event":fin+" events")+" earlier today "+(fin===1?"has":"have")+" finished</p>":"");
 cols[1].innerHTML='<h3 class="rtt-ag__d">'+label+" <span>"+days.map(agLong).join(" and ")+"</span></h3>"+(wn?'<p class="rtt-ag__n">'+(wn===1?"1 event":wn+" events")+" "+whenR+(wfr?", "+wfr+" free":"")+"</p>"+W.map(function(w){return w.timed.length?(W.length>1?'<h4 class="rtt-ag__wd">'+agLong(w.d)+"</h4>":"")+agRows(w.timed,6,nm,false,false,"that day","d"+w.d):"";}).join("")+agRuns(both,W.length>1?"Open all weekend:":"Also open:",6,false,"open"):'<p class="rtt-ag__n">Nothing on our list yet.</p>');
 var sp=el.querySelector("[data-md-sum]");if(sp){var nx=null;D0.timed.some(function(x){if(x.st){nx={name:x.c.name,time:agT(x.st),now:!tom&&mins(x.st)<=nm};return true;}return false;});var inc=[],seen={};D0.runs.forEach(function(x){if(!seen[x.c.id]&&inc.length<3){seen[x.c.id]=1;inc.push(x.c.name);}});
  var city=el.getAttribute("data-city")||"",off=el.getAttribute("data-off")||"",hh=Math.floor(nm/60),mm=nm%60;
  var txt=mdSumText({tom:tom,city:city,d0:agLong(d0),n0:n0,fr0:fr0,fin:fin,next:nx,incl:inc,label:label,days:days.map(agLong).join(" and "),wn:wn,wfr:wfr});
  sp.innerHTML='<time datetime="'+today+"T"+p2(hh)+":"+p2(mm)+off+'">Updated '+(hh%12||12)+":"+p2(mm)+" "+(hh<12?"am":"pm")+", "+agLong(today)+", "+esc(city)+" time.</time> "+esc(txt);}
 el.setAttribute("data-day",today);}
${mdSumText.toString()}
function cityNow(){var now=new Date(),a=document.querySelector("[data-md-agenda]"),tz=a&&a.getAttribute("data-tz");return tz!==null&&tz!==""&&!isNaN(+tz)?new Date(now.getTime()+(+tz+now.getTimezoneOffset())*60000):now;}
function run(){var now=cityNow();[].forEach.call(document.querySelectorAll("section.rtt-pe-ride[data-cal]"),function(c){try{paint(c,now);}catch(e){}});try{agenda(now);}catch(e){}}
document.addEventListener("click",function(ev){var ag=ev.target.closest&&ev.target.closest("[data-ag]");if(ag){try{if(window.gtag)window.gtag("event","christmas_today_click",{link_url:ag.getAttribute("href"),transport_type:"beacon"});}catch(e){}return;}var lk=ev.target.closest&&ev.target.closest("[data-md-live]");if(lk){var cc=lk.closest("section.rtt-pe-ride");try{if(window.gtag)window.gtag("event","christmas_live_click",{mode:lk.getAttribute("data-mode"),event_id:cc?cc.id:""});}catch(e){}return;}
 var t=ev.target.closest&&ev.target.closest(".rtt-md__more,.rtt-md__cal");if(!t)return;var c=t.closest("section.rtt-pe-ride");if(!c)return;
 if(t.classList.contains("rtt-md__more")){var a=c.querySelector(".rtt-md__all");if(a){a.open=true;a.scrollIntoView({block:"nearest",behavior:"smooth"});}return;}
 var w=c.querySelector(".rtt-cal");if(!w)return;if(!w.hasAttribute("data-md-cal")){upgradeCal(c,w,new Date());w=c.querySelector(".rtt-cal");}
 var s=w.querySelector("select"),o=w._o||[],d=t.getAttribute("data-d"),st=t.getAttribute("data-st")||"";
 if(s)o.forEach(function(x,i){if(x.d===d&&(x.st===st||!st))s.value=String(i);});
 var b=w.querySelector(".rtt-cal__b"),m=w.querySelector(".rtt-cal__m");if(b&&m&&m.hidden)b.click();w.scrollIntoView({block:"nearest",behavior:"smooth"});});
try{new MutationObserver(function(ms){var go=false;ms.forEach(function(m){[].forEach.call(m.addedNodes,function(n){if(n.nodeType===1&&n.classList&&n.classList.contains("rtt-cal")&&!n.hasAttribute("data-md-cal"))go=true;});});if(go)run();}).observe(document.body,{childList:true,subtree:true});}catch(e){}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();setInterval(run,60000);
})();</script>`;
var MD_JS_FR = frMdJs(MD_JS, mdSumTextFr.toString());
var MD_JS_DE = deMdJs(MD_JS, mdSumTextDe.toString());
var MD_JS_NL = nlMdJs(MD_JS, mdSumTextNl.toString());
var MD_JS_IT = itMdJs(MD_JS, itA.toString() + "\n" + mdSumTextIt.toString());   // the summary calls itA in the page too
var MD_LIVE_ICON = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="6" width="13" height="12" rx="2.5"/><path d="M15.5 10.5l5-3v9l-5-3z"/></svg>';
var MD_PLAY_ICON = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>';
/* every card links to Christmas Live: "Watch live now" while it's on, "Watch what to expect" before, "Watch the recap" after */
function mdLive(isPast) {
  const mode = isPast ? "recap" : "preview";
  return `<a class="rtt-mdl rtt-mdl--${mode}" href="/christmas-live-around-the-world" data-md-live data-mode="${mode}" data-ke-skip><span class="rtt-mdl__i"><span class="rtt-mdl__cam">${MD_LIVE_ICON}</span><span class="rtt-mdl__play">${MD_PLAY_ICON}</span><span class="rtt-mdl__dot" aria-hidden="true"></span></span><span class="rtt-mdl__x"><span class="rtt-mdl__t">${isPast ? F("Watch the recap", "Revoir l’événement", "Rückblick ansehen", "Terugkijken", "Rivedi l’evento") : F("Watch what to expect", "Aperçu en direct", "Vorschau ansehen", "Vooruitblik bekijken", "Anteprima")}</span><span class="rtt-mdl__s">${F("On Rally\u2019s Christmas Live globe", "Sur le globe Noël en direct de Rally", "Auf Rallys Weihnachts-Live-Globus", "Op Rally’s kerst-livewereldbol", "Sul mappamondo del Natale in diretta di Rally")}</span></span><span class="rtt-mdl__go" aria-hidden="true">\u2192</span></a>`;
}
/* ---- Nov 29 2026 (c): "Today and this weekend" on city pages (MD_PAGES). Written into the page every day so search
   engines see what's on today and this weekend; the page script redraws it in the visitor's own date and time. ---- */
var MD_MOL = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
function mdAddDays(s, n) { const d = mdDate(s); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
function mdLongNoYear(s) { const d = mdDate(s); if (MD_IT) return `${IT_WDL[d.getUTCDay()]} ${d.getUTCDate()} ${IT_MOL[d.getUTCMonth()]}`; if (MD_NL) return `${NL_WDL[d.getUTCDay()]} ${d.getUTCDate()} ${NL_MOL[d.getUTCMonth()]}`; if (MD_DE) return `${DE_WDL[d.getUTCDay()]}, ${d.getUTCDate()}. ${deMol()[d.getUTCMonth()]}`; return MD_FR ? `${FR_WDL[d.getUTCDay()]} ${frN(d.getUTCDate())} ${FR_MOL[d.getUTCMonth()]}` : `${MD_WDL[d.getUTCDay()]}, ${MD_MOL[d.getUTCMonth()]} ${d.getUTCDate()}`; }
function mdShortTime(t) { if (MD_FR) return frTime(t); if (MD_DE) return deTime(t); if (MD_NL) return nlTime(t); if (MD_IT) return itTime(t); const m = /^(\d{1,2}):(\d{2})/.exec(t || ""); if (!m) return ""; const h = +m[1]; return `${h % 12 || 12}${m[2] === "00" ? "" : ":" + m[2]} ${h < 12 ? "am" : "pm"}`; }
/* Dec 1 2026: the days of the week an event that runs over several weeks is open, read from its "When" line
   ("Les mercredis, samedis et dimanches, du 28 novembre au 23 décembre", "Fri and Sat, through Dec 19"), so "today"
   never lists it on a day it is closed. null when every day, or when the line doesn't say. 0 = Sunday. */
var MD_WDW = [[/\b(?:dimanches?|sundays?|sun)\b/, 0], [/\b(?:lundis?|mondays?|mon)\b/, 1], [/\b(?:mardis?|tuesdays?|tue|tues)\b/, 2], [/\b(?:mercredis?|wednesdays?|wed)\b/, 3], [/\b(?:jeudis?|thursdays?|thu|thur|thurs)\b/, 4], [/\b(?:vendredis?|fridays?|fri)\b/, 5], [/\b(?:samedis?|saturdays?|sat)\b/, 6]];
function mdWeekdays(text) {
  // hours given for some days ("(20 h le vendredi)", "lundi dès 14 h", "vendredi et samedi jusqu’à 21 h") are not opening days
  let t = " " + String(text || "").toLowerCase().replace(/[\u00a0\u202f]/g, " ").replace(/\([^)]*\)/g, " ") + " ";
  t = t.replace(/(?:(?:le |les )?(?:lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)s?(?:\s*(?:,|et)\s*)?)+\s*(?:dès|à partir de|jusqu.à|jusqu.au)\s*\d[^,;.]*/g, " ");
  if (/tous les jours|chaque jour|en semaine|les autres jours|du lundi au (?:vendredi|samedi|dimanche)|weekdays|7\s*j\s*\/\s*7|7 jours sur 7|every day|daily|7 days a week/.test(t)) return null;
  const dow = (w) => { for (const [re, d] of MD_WDW) if (re.test(w)) return d; return -1; };
  const W = "(dimanches?|lundis?|mardis?|mercredis?|jeudis?|vendredis?|samedis?|sundays?|mondays?|tuesdays?|wednesdays?|thursdays?|fridays?|saturdays?)";
  // a weekday that is part of a date ("samedi 5 décembre", "Saturday, Dec 5") is not a rule
  t = t.replace(new RegExp(W + "\\s*,?\\s*(?:\\d{1,2}\\b|(?:jan|feb|f[ée]v|mar|apr|avr|may|mai|jun|juin|jul|juil|aug|ao[uû]|sep|oct|nov|d[ée]c)[a-zé]*\\.?\\s*\\d)", "g"), " ");
  const set = new Set(), not = new Set();
  t = t.replace(new RegExp("(?:\\bdu|\\bde|\\bfrom)\\s+" + W + "\\s+(?:au|à|to|through|thru|-|–)\\s+" + W, "g"), (m, a, b) => { let x = dow(a); const y = dow(b); for (let k = 0; k < 7 && x >= 0 && y >= 0; k++) { set.add(x); if (x === y) break; x = (x + 1) % 7; } return " "; });
  t = t.replace(new RegExp("(?:ferm[ée]e?s?|closed|sauf|except)\\s+(?:le |les |on )?" + W + "(?:\\s*(?:,|et|and)\\s*" + W + ")?", "g"), (m, a, b) => { not.add(dow(a)); if (b) not.add(dow(b)); return " "; });
  for (const m of t.matchAll(new RegExp(W, "g"))) set.add(dow(m[1]));
  if (/\b(?:les week-ends|le week-end uniquement|uniquement le week-end|seulement le week-end|chaque week-end|tous les week-ends|weekends only|on weekends|every weekend)\b/.test(t)) { set.add(6); set.add(0); }
  if (!set.size && not.size) for (let d = 0; d < 7; d++) if (!not.has(d)) set.add(d);
  for (const d of not) set.delete(d);
  set.delete(-1);
  return set.size && set.size < 7 ? [...set].sort() : null;
}
/* Dec 1 2026: saint Nicolas is not the père Noël (Alsace, Lorraine, the Nord): his visits stop counting as
   "Rencontre avec le Père Noël" on French pages, and their label says who comes */
function mdNicolas(html) {
  return html.replace(CARD_RE, (m, attrs) => {
    const n = mdText(((attrs.match(/data-cal="([^"]*)"/) || [])[1] || "").replace(/&quot;/g, '"')).match(/"n":"([^"]*)"/);
    const name = n ? n[1] : "";
    if (!/\b(?:saint|st)[- ]nicolas\b|p[èe]re fouettard/i.test(name) || /p[èe]re no[ëe]l/i.test(name)) return m;
    return m.replace(/(\bdata-xf-ty=")([^"]*)(")/, (x, a, v, b) => a + (v.split(" ").filter((t) => t && t !== "santa").join(" ") || "parade") + b);
  }).replace(/(<span class="rtt-pe-tag rtt-pe-tag--lic">)Rencontre avec le Père Noël(<\/span>\s*<\/p>\s*<h3[^>]*>(?:<a[^>]*>)?[^<]*(?:[Ss]aint|St)[- ]Nicolas)/g, "$1Saint Nicolas$2");
}
function mdTagWeekdays(html) {
  const by = new Map(mdCards(html).filter((c) => c.wd).map((c) => [c.id, c.wd.join(",")])); if (!by.size) return html;
  return html.replace(CARD_RE, (m, attrs) => { const id = (attrs.match(/\bid="([^"]*)"/) || [])[1]; return id && by.has(id) && !/\sdata-wd=/.test(attrs) ? m.replace(/>$/, ` data-wd="${by.get(id)}">`) : m; });
}
function mdCards(html) {
  const pastAt = html.indexOf('id="town-past-events"'), out = [];
  for (const m of html.matchAll(CARD_RE)) {
    const end = sectionEnd(html, m.index); if (end < 0) continue;
    const card = html.slice(m.index, end), id = (m[1].match(/\bid="([^"]*)"/) || [])[1], attr = (m[1].match(/data-cal="([^"]*)"/) || [])[1];
    if (!id || !attr) continue;
    const cal = mdCal(attr); if (!cal) continue;
    const nm = (card.match(/<h3[^>]*>([\s\S]*?)<\/h3>/) || [])[1] || "", name = nm.replace(/<[^>]+>/g, "").trim();
    const href = (card.match(/class="rtt-evp-h" href="([^"]+)"/) || [])[1] || "";
    const free = /\bfree\b/.test((m[1].match(/data-xf-fl="([^"]*)"/) || [])[1] || ""), ty = (m[1].match(/data-xf-ty="([^"]*)"/) || [])[1] || "";
    const when = ((card.match(/<span class="rtt-xc__v">([^<]*)/) || [])[1] || "");
    const facts = [...card.matchAll(/<span class="rtt-xc__sr">([^<:]+): <\/span>([\s\S]*?)<\/li>/g)].map((f) => [f[1], mdText(f[2].replace(/<span class="rtt-map__sr">[\s\S]*?<\/span>/g, "").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim()]).filter((f) => f[1]);
    const wd = mdWeekdays(when + " " + facts.filter((f) => /^(?:Quand|When)$/i.test(f[0])).map((f) => f[1]).join(" "));
    out.push({ id, name, href, free, past: pastAt > 0 && m.index > pastAt, cal, opens: /^\s*(opens|starting|starts)\b/i.test(when), facts, ty, wd });
  }
  return out;
}
/* what's on one day: dated events with their times, and runs open that day */
function mdOnDay(cards, day) {
  const timed = [], runs = [];
  for (const c of cards) {
    if (c.past) continue;
    const E = (c.cal.d || []).filter((r) => /^\d{4}-\d{2}-\d{2}$/.test(r[0] || ""));
    const rs = E.filter((r) => r[3] && r[3] > r[0]), range = rs.filter((r) => r[0] <= day && day <= r[3]).sort((a, b) => (b[3] > a[3] ? 1 : -1))[0] || rs.sort((a, b) => (b[3] > a[3] ? 1 : -1))[0];
    const on = E.filter((r) => !rs.includes(r) && r[0] === day).sort((a, b) => ((a[1] || "") > (b[1] || "") ? 1 : -1));
    if (on.length) for (const r of on) timed.push({ c, st: r[1] || "", en: r[2] || "" });
    else if (((range && range[0] <= day && day <= range[3]) || (c.opens && E.length === 1 && E[0][0] <= day)) && !(c.wd && !c.wd.includes(mdDate(day).getUTCDay()))) runs.push({ c, rst: range ? range[1] || "" : "", ren: range ? range[2] || "" : "", rend: range ? E.reduce((z, r) => ((r[3] || r[0]) > z ? r[3] || r[0] : z), range[3]) : "" });
  }
  timed.sort((a, b) => ((a.st || "99") > (b.st || "99") ? 1 : -1));
  runs.sort((a, b) => ((a.rst || "99") > (b.rst || "99") ? 1 : (a.rst || "99") < (b.rst || "99") ? -1 : 0));
  return { timed, runs };
}
function mdHref(c) { return c.href || "#" + c.id; }
function mdHours(x) { const mk = /\b(?:market|lights)\b/.test((x.c && x.c.ty) || ""); return x.rst && x.ren ? (MD_NL ? `${nlHm(x.rst)}\u2013${mdShortTime(x.ren)}` : MD_DE ? `${String(x.rst).slice(0, 5)}\u2013${mdShortTime(x.ren)}` : `${mdShortTime(x.rst)}\u2013${mdShortTime(x.ren)}`) : x.rst && !mk ? F(`From ${mdShortTime(x.rst)}`, `À ${mdShortTime(x.rst)}`, `Ab ${mdShortTime(x.rst)}`, `Vanaf ${mdShortTime(x.rst)}`, `Dalle ${mdShortTime(x.rst)}`) : x.rend ? F(`Through ${mdShort(x.rend)}`, `Jusqu’au ${mdShort(x.rend)}`, `Bis ${mdShort(x.rend)}`, `Tot ${mdShort(x.rend)}`, `Fino al ${mdShort(x.rend)}`) : F("Open", "Ouvert", "Geöffnet", "Open", "Aperto"); }
/* today's events: a blinking live dot by the time, and "Watch live" to the live globe beside each one */
var MD_LIVE_URL = "/christmas-live-around-the-world";
var MD_CAM = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="6" width="13" height="12" rx="2.5"/><path d="M15.5 10.5l5-3v9l-5-3z"/></svg>';
function mdWatch() { if (MD_FR || MD_DE || MD_NL || MD_IT) return ""; return `<a class="rtt-ag__w" href="${MD_LIVE_URL}" data-md-live data-mode="live">${MD_CAM}${F("Watch live", "Voir en direct", "Live ansehen", "Live kijken", "Guarda in diretta")}</a>`; }
function mdAgendaRow(x, live) {
  const t = x.st ? mdShortTime(x.st) : x.rst !== undefined ? mdHours(x) : F("All day", "Horaire à confirmer", "Uhrzeit folgt", "Tijd volgt", "Orario da confermare");
  return `<li${live ? ' class="is-live"' : ""}><a href="${mdHref(x.c)}" data-ag><span class="rtt-ag__t">${live ? '<span class="rtt-ag__ld" aria-hidden="true"></span>' : ""}${t}</span><span class="rtt-ag__nm">${x.c.name}</span><span class="rtt-ag__tags"><span class="rtt-ag__ok"><span aria-hidden="true">\u2713 </span>${F("Confirmed", "Confirmé", "Bestätigt", "Bevestigd", "Confermato")}</span>${x.c.free ? `<span class="rtt-ag__f">${F("Free", "Gratuit", "Kostenlos", "Gratis", "Gratis")}</span>` : ""}</span></a>${live ? mdWatch() : ""}</li>`;
}
function mdLiveCta() {
  return `<a class="rtt-ag__cta" href="${MD_LIVE_URL}" data-md-live data-mode="live"><span class="rtt-ag__cta-l"><span class="rtt-ag__ld" aria-hidden="true"></span>${F("Live", "Direct", "Live", "Live", "Diretta")}</span><span class="rtt-ag__cta-t"><b>${F("Watch Christmas live around the world", "Noël en direct dans le monde entier", "Weihnachten live aus aller Welt", "Kerst live over de hele wereld", "Il Natale in diretta da tutto il mondo")}</b><span>${F("Tree lightings, Christmas markets, parades and Santa, from cities everywhere. Free.", "Illuminations, marchés de Noël, parades et père Noël, en direct de villes du monde entier. Gratuit.", "Lichterglanz, Weihnachtsmärkte, Umzüge und der Weihnachtsmann, live aus Städten weltweit. Kostenlos.", "Lichtjes, kerstmarkten, optochten en de kerstman, live uit steden over de hele wereld. Gratis.", "Luminarie, mercatini di Natale, sfilate e Babbo Natale, in diretta da città di tutto il mondo. Gratis.")}</span></span><span class="rtt-ag__cta-go">${MD_CAM}${F("Watch live", "Voir en direct", "Live ansehen", "Live kijken", "Guarda in diretta")}</span></a>`;
}
/* events open all day (a run like a skating rink) get the same rows as timed ones: opening hours, then the name */
/* the city card is a teaser: what's on next, and "and 6 more" goes to the full today-and-this-weekend page */
var MD_WK = "/this-weekend";
function mdMoreWord(n, word) { if (MD_IT) return word === "open" ? `e ${n === 1 ? "un altro evento" : "altri " + n + " eventi"}` : `e ${n === 1 ? "un altro" : "altri " + n} quel giorno`; if (MD_NL) return word === "open" ? `en nog ${n} ${n > 1 ? "uitjes" : "uitje"}` : `en nog ${n} die dag`; if (MD_DE) return word === "open" ? `und ${n} weitere${n > 1 ? " Ausflüge" : "r Ausflug"}` : `und ${n} weitere${n > 1 ? "" : "r"} an diesem Tag`; if (!MD_FR) return `and ${n} more ${word}`; return word === "open" ? `et ${n} autre${n > 1 ? "s sorties" : " sortie"}` : `et ${n} autre${n > 1 ? "s" : ""} ce jour-là`; }
function mdMoreLink(wk, n, word, anchor) { return wk ? `<a class="rtt-ag__mlink" href="${wk}#${anchor}" data-ag>${mdMoreWord(n, word)}<span aria-hidden="true"> \u2192</span></a>` : `<p class="rtt-ag__more">${mdMoreWord(n, word)}</p>`; }
function mdAgendaRuns(runs, label, max, live, wk, anchor) {
  if (!runs.length) return "";
  const SHOW = max || 6, more = runs.length - SHOW, lab = String(label || "").replace(/\s*:\s*$/, "");
  return (lab ? `<h4 class="rtt-ag__wd">${lab}</h4>` : "") + `<ul class="rtt-ag__list" role="list">${runs.slice(0, SHOW).map((x) => mdAgendaRow(x, live)).join("")}</ul>` + (more > 0 ? mdMoreLink(wk, more, "open", anchor || "today") : "");
}
function mdEvN(n) { if (MD_IT) return n === 1 ? "1 evento" : n + " eventi"; if (MD_NL) return n === 1 ? "1 uitje" : n + " uitjes"; if (MD_DE) return n === 1 ? "1 Ausflug" : n + " Ausflüge"; return MD_FR ? (n === 1 ? "1 sortie" : n + " sorties") : n === 1 ? "1 event" : n + " events"; }
function mdFreeN(f) { if (MD_IT) return `${f} ${f === 1 ? "gratuito" : "gratuiti"}`; if (MD_NL) return `${f} gratis`; if (MD_DE) return `${f} kostenlos`; return MD_FR ? `${f} gratuite${f > 1 ? "s" : ""}` : `${f} free`; }
function mdAgendaCount(n, free, when) { return `<p class="rtt-ag__n">${mdEvN(n)} ${when}${free ? `, ${mdFreeN(free)}` : ""}</p>`; }
function mdAgendaDay(cards, day, rows, wk) {
  const { timed, runs } = mdOnDay(cards, day);
  const SHOW = rows || 8, more = timed.length - SHOW;
  return { timed, runs, html: (timed.length ? `<ul class="rtt-ag__list" role="list">${timed.slice(0, SHOW).map((x) => mdAgendaRow(x)).join("")}</ul>` + (more > 0 ? mdMoreLink(wk, more, "that day", "d" + day) : "") : "") };
}
/* Time-aware: finished events leave "Today"; once nothing is left today (from 6 pm, or sooner when nothing runs all
   day) the first column is "Tomorrow". The second column is the weekend, without the day the first column shows. */
function mdLocalNow(html) {
  const off = (html.match(/"startDate":\s*"\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2})?([+-])(\d{2}):(\d{2})"/) || []);
  if (!off[1]) return null;
  const mins = (off[1] === "-" ? -1 : 1) * (+off[2] * 60 + +off[3]), d = new Date(Date.now() + mins * 60000);
  return { day: d.toISOString().slice(0, 10), mins: d.getUTCHours() * 60 + d.getUTCMinutes(), off: off[1] + off[2] + ":" + off[3], tz: mins };
}
function mdMins(t) { const m = /^(\d{1,2}):(\d{2})/.exec(t || ""); return m ? +m[1] * 60 + +m[2] : null; }
function mdDone(x, nm) { const st = mdMins(x.st), en = mdMins(x.en); return st !== null && (en !== null ? nm > en : nm > st + 120); }
function mdAgendaPlan(today, nm, cards) {
  const T = mdOnDay(cards, today), rem = T.timed.filter((x) => !mdDone(x, nm));
  const tomorrow = !rem.length && (nm >= 18 * 60 || !T.runs.length);
  const d0 = tomorrow ? mdAddDays(today, 1) : today, D0 = tomorrow ? mdOnDay(cards, d0) : { timed: rem, runs: T.runs };
  const wd = mdDate(d0).getUTCDay();
  let days, label;
  if (wd === 6) { days = [mdAddDays(d0, 1)]; label = tomorrow ? "Also this weekend" : "Tomorrow"; }
  else if (wd === 0) { days = [mdAddDays(d0, 6), mdAddDays(d0, 7)]; label = "Next weekend"; }
  else { const sat = mdAddDays(d0, 6 - wd); days = [sat, mdAddDays(sat, 1)]; label = "This weekend"; }
  return { tomorrow, d0, D0, finished: tomorrow ? 0 : T.timed.length - rem.length, days, label };
}
/* ---- Nov 29 2026 (d): "today" for search and AI. One plain sentence says what is on now (the answer a search
   snippet or an AI assistant quotes), stamped with the time it was written; the same lists go into the structured
   data (ItemList of the day's Events, page dateModified) and into a plain-text copy at <page>.md, listed in llms.txt.
   mdSumText is written once and also runs in the page (copied into MD_JS), so both always say the same thing. ---- */
/* the same sentence in French; also runs in the page (ES5). o.at is the city with its preposition ("à Paris", "au Havre") */
function mdSumTextFr(o) {
  function ev(k) { return k === 1 ? "1 sortie de Noël" : k + " sorties de Noël"; }
  function fr(k, f) { return !f ? "" : f === k ? (k === 1 ? ", et elle est gratuite" : ", toutes gratuites") : f === 1 ? ", dont 1 gratuite" : ", dont " + f + " gratuites"; }
  function two(a) { return a.length < 2 ? a.join("") : a.length === 2 ? a[0] + " et " + a[1] : a.slice(0, -1).join(", ") + " et " + a[a.length - 1]; }
  var at = o.at || "à " + o.city, s = "";
  if (o.tom) {
    s = o.n0 ? "Demain " + o.d0 + "\u00a0: " + ev(o.n0) + " " + at + fr(o.n0, o.fr0) + "." : "Rien n’est prévu demain sur notre liste.";
    if (o.next) s += " Premier rendez-vous\u00a0: " + o.next.name + " à " + o.next.time + ".";
    else if (o.incl.length) s += " À voir aussi\u00a0: " + two(o.incl) + ".";
  } else {
    s = (o.fin ? "Encore " : "") + ev(o.n0) + " au programme aujourd’hui " + at + fr(o.n0, o.fr0) + ".";
    if (o.next) s += o.next.now ? " En ce moment\u00a0: " + o.next.name + "." : " Prochain rendez-vous\u00a0: " + o.next.name + " à " + o.next.time + ".";
    else if (o.incl.length && o.n0 > o.incl.length) s += " À voir aussi aujourd’hui\u00a0: " + two(o.incl) + ".";
  }
  if (o.wn) {
    var who = o.label === "Tomorrow" ? "Demain" : o.label === "Next weekend" ? "Le week-end prochain" : o.label === "Also this weekend" ? "Dimanche" : "Ce week-end";
    s += " " + who + "\u00a0: " + (o.wn === 1 ? "1 sortie" : o.wn + " sorties") + (o.wfr ? (o.wfr === o.wn ? (o.wn === 1 ? ", gratuite" : ", toutes gratuites") : o.wfr === 1 ? ", dont 1 gratuite" : ", dont " + o.wfr + " gratuites") : "") + ".";
  }
  return s;
}
function mdSumTextDe(o) {
  function ev(k) { return k === 1 ? "1 Weihnachtsausflug" : k + " Weihnachtsausflüge"; }
  function fr(k, f) { return !f ? "" : f === k ? (k === 1 ? ", kostenlos" : ", alle kostenlos") : ", davon " + f + " kostenlos"; }
  function two(a) { return a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " und " + a[a.length - 1]; }
  var at = "in " + o.city, s = "";
  if (o.tom) {
    s = o.n0 ? "Morgen, " + o.d0 + ": " + ev(o.n0) + " " + at + fr(o.n0, o.fr0) + "." : "Für morgen steht nichts auf unserer Liste.";
    if (o.next) s += " Los geht es mit " + o.next.name + " um " + o.next.time + ".";
    else if (o.incl.length) s += " Außerdem geöffnet: " + two(o.incl) + ".";
  } else {
    s = (o.fin ? "Heute noch " : "Heute ") + ev(o.n0) + " " + at + fr(o.n0, o.fr0) + ".";
    if (o.next) s += o.next.now ? " Gerade läuft: " + o.next.name + "." : " Als Nächstes: " + o.next.name + " um " + o.next.time + ".";
    else if (o.incl.length && o.n0 > o.incl.length) s += " Heute außerdem geöffnet: " + two(o.incl) + ".";
  }
  if (o.wn) {
    var who = o.label === "Tomorrow" ? "Morgen" : o.label === "Next weekend" ? "Am nächsten Wochenende" : o.label === "Also this weekend" ? "Am Sonntag" : "An diesem Wochenende";
    s += " " + who + ": " + (o.wn === 1 ? "1 Ausflug" : o.wn + " Ausflüge") + (o.wfr ? (o.wfr === o.wn ? (o.wn === 1 ? ", kostenlos" : ", alle kostenlos") : ", davon " + o.wfr + " kostenlos") : "") + ".";
  }
  return s;
}
function mdSumTextIt(o) {
  function ev(k) { return k === 1 ? "1 evento di Natale" : k + " eventi di Natale"; }
  function fr(k, f) { return !f ? "" : f === k ? (k === 1 ? ", gratuito" : ", tutti gratuiti") : f === 1 ? ", di cui 1 gratuito" : ", di cui " + f + " gratuiti"; }
  function two(a) { return a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " e " + a[a.length - 1]; }
  var at = itA(o.city), s = "";
  if (o.tom) {
    s = o.n0 ? "Domani, " + o.d0 + ": " + ev(o.n0) + " " + at + fr(o.n0, o.fr0) + "." : "Per domani non c’è niente nella nostra lista.";
    if (o.next) s += " Si comincia con " + o.next.name + " alle " + o.next.time + ".";
    else if (o.incl.length) s += " Aperti anche: " + two(o.incl) + ".";
  } else {
    s = (o.fin ? "Ancora oggi " : "Oggi ") + ev(o.n0) + " " + at + fr(o.n0, o.fr0) + ".";
    if (o.next) s += o.next.now ? " In corso adesso: " + o.next.name + "." : " Il prossimo: " + o.next.name + " alle " + o.next.time + ".";
    else if (o.incl.length && o.n0 > o.incl.length) s += " Aperti anche oggi: " + two(o.incl) + ".";
  }
  if (o.wn) {
    var who = o.label === "Tomorrow" ? "Domani" : o.label === "Next weekend" ? "Il prossimo weekend" : o.label === "Also this weekend" ? "Domenica" : "Questo weekend";
    s += " " + who + ": " + (o.wn === 1 ? "1 evento" : o.wn + " eventi") + (o.wfr ? (o.wfr === o.wn ? (o.wn === 1 ? ", gratuito" : ", tutti gratuiti") : o.wfr === 1 ? ", di cui 1 gratuito" : ", di cui " + o.wfr + " gratuiti") : "") + ".";
  }
  return s;
}
function mdDaysIt(ds) { if (ds.length === 2 && ds[0].slice(5, 7) === ds[1].slice(5, 7)) { const a = mdDate(ds[0]), b = mdDate(ds[1]); return `${IT_WDL[a.getUTCDay()]} ${a.getUTCDate()} e ${IT_WDL[b.getUTCDay()]} ${b.getUTCDate()} ${IT_MOL[b.getUTCMonth()]}`; } return ds.map(mdLongNoYear).join(" e "); }
function mdSumTextNl(o) {
  function ev(k) { return k === 1 ? "1 kerstuitje" : k + " kerstuitjes"; }
  function fr(k, f) { return !f ? "" : f === k ? (k === 1 ? ", gratis" : ", allemaal gratis") : ", waarvan " + f + " gratis"; }
  function two(a) { return a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " en " + a[a.length - 1]; }
  var at = "in " + o.city, s = "";
  if (o.tom) {
    s = o.n0 ? "Morgen, " + o.d0 + ": " + ev(o.n0) + " " + at + fr(o.n0, o.fr0) + "." : "Voor morgen staat niets op onze lijst.";
    if (o.next) s += " Als eerste: " + o.next.name + " om " + o.next.time + ".";
    else if (o.incl.length) s += " Ook open: " + two(o.incl) + ".";
  } else {
    s = (o.fin ? "Vandaag nog " : "Vandaag ") + ev(o.n0) + " " + at + fr(o.n0, o.fr0) + ".";
    if (o.next) s += o.next.now ? " Nu bezig: " + o.next.name + "." : " Hierna: " + o.next.name + " om " + o.next.time + ".";
    else if (o.incl.length && o.n0 > o.incl.length) s += " Vandaag ook open: " + two(o.incl) + ".";
  }
  if (o.wn) {
    var who = o.label === "Tomorrow" ? "Morgen" : o.label === "Next weekend" ? "Volgend weekend" : o.label === "Also this weekend" ? "Op zondag" : "Dit weekend";
    s += " " + who + ": " + (o.wn === 1 ? "1 uitje" : o.wn + " uitjes") + (o.wfr ? (o.wfr === o.wn ? (o.wn === 1 ? ", gratis" : ", allemaal gratis") : ", waarvan " + o.wfr + " gratis") : "") + ".";
  }
  return s;
}
function mdDaysNl(ds) { if (ds.length === 2 && ds[0].slice(5, 7) === ds[1].slice(5, 7)) { const a = mdDate(ds[0]), b = mdDate(ds[1]); return `${NL_WDL[a.getUTCDay()]} ${a.getUTCDate()} en ${NL_WDL[b.getUTCDay()]} ${b.getUTCDate()} ${NL_MOL[b.getUTCMonth()]}`; } return ds.map(mdLongNoYear).join(" en "); }
function mdDaysDe(ds) { if (ds.length === 2 && ds[0].slice(5, 7) === ds[1].slice(5, 7)) { const a = mdDate(ds[0]), b = mdDate(ds[1]); return `${DE_WDL[a.getUTCDay()]}, ${a.getUTCDate()}. und ${DE_WDL[b.getUTCDay()]}, ${b.getUTCDate()}. ${deMol()[b.getUTCMonth()]}`; } return ds.map(mdLongNoYear).join(" und "); }
/* "à Paris", "au Havre", "aux Sables-d’Olonne"; "de Paris", "d’Angers", "du Havre" */
function frA(c) { c = String(c || ""); if (MD_DE || MD_NL) return "in " + c; if (MD_IT) return itA(c); const ar = /^Paris (1er|\d{1,2}e)$/.exec(c); if (ar) return "dans le " + ar[1]; if (c === "Nord du Luxembourg") return "dans le nord du Luxembourg"; return /^Le /.test(c) ? "au " + c.slice(3) : /^Les /.test(c) ? "aux " + c.slice(4) : "à " + c; }
function frDe(c) { c = String(c || ""); if (MD_DE || MD_NL) return c; if (MD_IT) return /^La /.test(c) ? "della " + c.slice(3) : /^Il /.test(c) ? "del " + c.slice(3) : "di " + c; const ar = /^Paris (1er|\d{1,2}e)$/.exec(c); if (ar) return "du " + ar[1]; if (c === "Nord du Luxembourg") return "du nord du Luxembourg"; return /^Le /.test(c) ? "du " + c.slice(3) : /^Les /.test(c) ? "des " + c.slice(4) : /^(?:[AEIOUYÉÈÊÂÎÔ]|H(?!aguenau))/.test(c) ? "d’" + c : "de " + c; }
function mdSumText(o) {   // written the way a friend would tell you, not a database; also runs in the page (ES5)
  function ev(k) { return k === 1 ? "1 Christmas event" : k + " Christmas events"; }
  function fr(k, f) { return !f ? "" : f === k ? (k === 1 ? ", and it's free" : ", and they're all free") : f === 1 ? ", and 1 of them is free" : ", and " + f + " of them are free"; }
  function two(a) { return a.length < 2 ? a.join("") : a[0] + " and " + a[1]; }
  var s = "";
  if (o.tom) {
    s = o.n0 ? "Today's events are wrapped up, so here's tomorrow: " + ev(o.n0) + " in " + o.city + " on " + o.d0 + fr(o.n0, o.fr0) + "." : "Today's events are wrapped up, and nothing on our list is on tomorrow.";
    if (o.next) s += " First up is " + o.next.name + " at " + o.next.time + ".";
    else if (o.incl.length) s += " Open all day: " + two(o.incl) + ".";
  } else {
    s = (o.fin ? "You've still got " : "You've got ") + ev(o.n0) + " to pick from in " + o.city + " today" + fr(o.n0, o.fr0) + ".";
    if (o.next) s += o.next.now ? " Happening right now: " + o.next.name + "." : " Next up is " + o.next.name + " at " + o.next.time + ".";
    else if (o.incl.length) s += " Open all day: " + two(o.incl) + ".";
  }
  if (o.wn) {
    var who = o.label === "Tomorrow" ? "Tomorrow" : o.label === "Next weekend" ? "Next weekend" : o.label === "Also this weekend" ? "Sunday" : "This weekend";
    s += " Planning ahead? " + who + " has " + (o.wn === 1 ? "1 more" : o.wn + " more") + (o.wfr ? ", " + o.wfr + " of them free" : "") + ".";
  }
  return s;
}
function mdText(s) { return String(s).replace(/&#x([0-9a-f]+);/gi, (m, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (m, d) => String.fromCodePoint(+d)).replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&"); }
function mdClock(nm) { const h = Math.floor(nm / 60), m = nm % 60; if (MD_DE) return `${h}:${String(m).padStart(2, "0")}\u00a0Uhr`; if (MD_NL) return `${h}.${String(m).padStart(2, "0")}\u00a0uur`; if (MD_IT) return `${h}:${String(m).padStart(2, "0")}`; return MD_FR ? `${h}\u00a0h\u00a0${String(m).padStart(2, "0")}` : `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`; }
/* the page's own city: from its post heading first. Squarespace's previous/next links name other cities' guides
   ("Christmas Events for Kids in Chicago (2026)"), so they never count (Nov 30 2026: Los Angeles said "in Chicago today"). */
function mdCity(html) { const h1 = (html.match(/<h1 class="entry-title[^"]*"[^>]*>[\s\S]*?<\/h1>/) || [])[0]; if (h1) { const c = mdCityIn(h1); if (c) return c; } return mdCityIn(html.replace(/<h2 class="item-pagination-title">[\s\S]*?<\/h2>/g, "")); }
function mdCityIn(html) { const arr = MD_FR && (html.match(/Noël dans le (1er|\d{1,2}e) arrondissement de Paris/) || html.match(/Noël (?:20\d\d )?dans le (1er|\d{1,2}e)(?: et alentours)?\s*(?:&nbsp;|\u00a0|\s)*:/)); if (arr) return "Paris " + arr[1]; if (MD_FR && /Noël (?:20\d\d )?(?:avec les enfants )?dans le nord du Luxembourg/.test(html)) return "Nord du Luxembourg"; const fr = html.match(/Que faire à Noël avec les enfants (à|au|aux) ([^<?(]{2,40}?)\s*\?/) || html.match(/Noël (?:20\d\d )?(à|au|aux) ([^<:(]{2,40}?)\s*(?:&nbsp;|\u00a0|\s)*:\s*que faire/) || html.match(/Noël 20\d\d avec les enfants (à|au|aux) ([^<:(]{2,40}?)\s*(?:&nbsp;|\u00a0|\s)*:/) || html.match(/Noël (à|au|aux) ([^<(]{2,40}?) avec les enfants/) || html.match(/Noël avec les enfants (à|au|aux) ([^<(]{2,40}?)\s*(?:<[^>]+>\s*)*\(20\d\d/); if (fr && MD_FR) return (fr[1] === "au" ? "Le " : fr[1] === "aux" ? "Les " : "") + fr[2].trim().replace(/\s+et alentours$/, ""); if (MD_IT) { const it = html.match(/Natale con i bambini (a|ad|alla|al) ([^<]{2,40}?)(?:\s+e dintorni)?\s*(?:<[^>]+>\s*)*\(20\d\d/) || html.match(/Natale (?:20\d\d )?(a|ad|alla|al) ([^<:(]{2,40}?)(?:\s+e dintorni)?\s*(?:&nbsp;|\u00a0|\s)*:/); if (it) return (it[1] === "alla" ? "La " : it[1] === "al" ? "Il " : "") + it[2].trim(); } if (MD_NL) { const nl = html.match(/met kinderen in ([^<]{2,40}?)(?:\s+en omgeving)?\s*(?:<[^>]+>\s*)*\(20\d\d/) || html.match(/Kerst (?:20\d\d )?in ([^<:(]{2,40}?)(?:\s+en omgeving)?\s*(?:&nbsp;|\u00a0|\s)*:/) || html.match(/kerst 20\d\d met kinderen in ([^<:(]{2,40}?)(?:\s+en omgeving)?\s*(?:<|:|\()/i); if (nl) return nl[1].trim(); }
  if (MD_DE) { const de = html.match(/Weihnachten mit Kindern in ([^<]{2,40}?)(?:\s+und Umgebung)?\s*(?:<[^>]+>\s*)*\(20\d\d/) || html.match(/Weihnachten (?:20\d\d )?in ([^<:(]{2,40}?)(?:\s+und Umgebung)?\s*(?:&nbsp;|\u00a0|\s)*:/); if (de) return de[1].trim(); } const m = html.match(/Christmas Events for Kids\s*(?:<br>)?\s*in ([^<(]{2,40}?)\s*(?:<[^>]+>\s*)*\(20\d\d/) || html.match(/Christmas Events in ([^<(]{2,40}?)\s*(?:<br>)?\s*for Kids, Families and Couples\s*(?:<[^>]+>\s*)*\(20\d\d/) || html.match(/<h1\b[^>]*>\s*Christmas Events in ([^<(]{2,40}?)\s*(?:<br>)?\s*for Kids\s*(?:<[^>]+>\s*)*\(20\d\d/); return (m || [])[1] || "this city"; }
function mdCanon(html) { return (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1] || ""; }
/* everything the section, the sentence, the structured data and the text copy are drawn from */
function mdAgendaData(html, today, nm) {
  const cards = mdCards(html); if (!cards.length) return null;
  if (nm === undefined || nm === null) nm = 12 * 60;
  const city = mdCity(html), P = mdAgendaPlan(today, nm, cards), first = P.tomorrow ? F("Tomorrow", "Demain", "Morgen", "Morgen", "Domani") : F("Today", "Aujourd’hui", "Heute", "Vandaag", "Oggi");
  const ids0 = new Map(); [...P.D0.timed, ...P.D0.runs].forEach((x) => ids0.set(x.c.id, x.c));
  const free0 = [...ids0.values()].filter((c) => c.free).length;
  const cpath = mdCanon(html) ? mdCanon(html).replace(/^https?:\/\/[^/]+/, "") : "", wk = cpath && !MD_NO_WK.has(cpath) ? cpath + MD_WK : "";
  const W = P.days.map((d) => ({ d, ...mdAgendaDay(cards, d, 6, wk) }));
  const wAll = new Map(); W.forEach((w) => [...w.timed, ...w.runs].forEach((x) => wAll.set(x.c.id, x.c)));
  const wFree = [...wAll.values()].filter((c) => c.free).length;
  const both = W.length > 1 ? W[0].runs.filter((x) => W[1].runs.some((y) => y.c.id === x.c.id)) : W[0].runs;
  const nx = P.D0.timed.find((x) => x.st), incl = [...new Map(P.D0.runs.map((x) => [x.c.id, x.c.name])).values()].slice(0, 3);
  const sum = (MD_FR ? mdSumTextFr : MD_DE ? mdSumTextDe : MD_NL ? mdSumTextNl : MD_IT ? mdSumTextIt : mdSumText)({ tom: P.tomorrow, city, at: frA(city), d0: mdLongNoYear(P.d0), n0: ids0.size, fr0: free0, fin: P.finished, next: nx ? { name: nx.c.name, time: mdShortTime(nx.st), now: !P.tomorrow && mdMins(nx.st) <= nm } : null, incl, label: P.label, days: P.days.map(mdLongNoYear).join(F(" and ", " et ", " und ", " en ", " e ")), wn: wAll.size, wfr: wFree });
  return { cards, city, P, first, ids0, free0, W, wAll, wFree, both, sum, today, nm, wk };
}
function mdDaysFr(ds) { if (ds.length === 2 && ds[0].slice(5, 7) === ds[1].slice(5, 7)) { const a = mdDate(ds[0]), b = mdDate(ds[1]); return `${FR_WDL[a.getUTCDay()]} ${frN(a.getUTCDate())} et ${FR_WDL[b.getUTCDay()]} ${frN(b.getUTCDate())} ${FR_MOL[b.getUTCMonth()]}`; } return ds.map(mdLongNoYear).join(" et "); }
function mdLabel(l) { if (MD_IT) return { "Tomorrow": "Domani", "Also this weekend": "Anche questo weekend", "Next weekend": "Il prossimo weekend", "This weekend": "Questo weekend" }[l] || l; if (MD_NL) return { "Tomorrow": "Morgen", "Also this weekend": "Ook dit weekend", "Next weekend": "Volgend weekend", "This weekend": "Dit weekend" }[l] || l; if (MD_DE) return { "Tomorrow": "Morgen", "Also this weekend": "Auch an diesem Wochenende", "Next weekend": "Nächstes Wochenende", "This weekend": "An diesem Wochenende" }[l] || l; return !MD_FR ? l : { "Tomorrow": "Demain", "Also this weekend": "Aussi ce week-end", "Next weekend": "Le week-end prochain", "This weekend": "Ce week-end" }[l] || l; }
function mdAgenda(html, today, nm, ex) {
  const A = mdAgendaData(html, today, nm); if (!A) return "";
  const { city, P, first, ids0, free0, W, wAll, wFree, both } = A; nm = A.nm;
  const SHOW = 8, more0 = P.D0.timed.length - SHOW, fl = MD_FR ? first.toLowerCase().replace("aujourd’hui", "aujourd’hui") : first.toLowerCase();
  const list0 = P.D0.timed.length ? `<ul class="rtt-ag__list" role="list">${P.D0.timed.slice(0, SHOW).map((x) => mdAgendaRow(x, !P.tomorrow)).join("")}</ul>` + (more0 > 0 ? mdMoreLink(A.wk, more0, "that day", "today") : "") : "";
  const whenR = P.label === "Tomorrow" ? F("tomorrow", "demain", "morgen", "morgen", "domani") : P.label === "Also this weekend" ? F("on Sunday", "dimanche", "am Sonntag", "op zondag", "domenica") : P.label === "Next weekend" && MD_FR ? "le week-end prochain" : P.label === "Next weekend" && MD_DE ? "am nächsten Wochenende" : P.label === "Next weekend" && MD_NL ? "volgend weekend" : P.label === "Next weekend" && MD_IT ? "il prossimo weekend" : F("this weekend", "ce week-end", "an diesem Wochenende", "dit weekend", "questo weekend");
  const headR = P.label === "Tomorrow" ? F("tomorrow", "demain", "morgen", "morgen", "domani") : P.label === "Next weekend" ? F("next weekend", "le week-end prochain", "am nächsten Wochenende", "volgend weekend", "il prossimo weekend") : F("this weekend", "ce week-end", "an diesem Wochenende", "dit weekend", "questo weekend");
  const count0 = ids0.size ? `<p class="rtt-ag__n">${mdEvN(ids0.size)} ${P.tomorrow ? F("tomorrow", "demain", "morgen", "morgen", "domani") : P.finished ? F("still to come today", "encore à venir aujourd’hui", "heute noch", "vandaag nog", "ancora oggi") : F("today", "aujourd’hui", "heute", "vandaag", "oggi")}${free0 ? `, ${mdFreeN(free0)}` : ""}</p>` : "";
  const off = (ex && ex.off) || "", stamp = `${today}T${String(Math.floor(nm / 60)).padStart(2, "0")}:${String(nm % 60).padStart(2, "0")}${off}`;
  const tzAttr = ex && typeof ex.tz === "number" ? ` data-tz="${ex.tz}" data-off="${off}"` : "";
  const sumP = `<p class="rtt-ag__sum" data-md-sum><time datetime="${stamp}">${MD_FR ? `Mis à jour le ${mdLongNoYear(today)} à ${mdClock(nm)} (heure ${frC().tz}).` : MD_DE ? `Aktualisiert am ${mdLongNoYear(today)} um ${mdClock(nm)} (Ortszeit).` : MD_NL ? `Bijgewerkt op ${mdLongNoYear(today)} om ${mdClock(nm)} (lokale tijd).` : MD_IT ? `Aggiornato ${mdLongNoYear(today)} alle ${mdClock(nm)} (ora italiana).` : `Updated ${mdClock(nm)}, ${mdLongNoYear(today)}, ${city} time.`}</time> ${A.sum}</p>`;
  const fin = P.finished ? `<p class="rtt-ag__more">${MD_FR ? `${P.finished === 1 ? "1 sortie plus tôt aujourd’hui est terminée" : P.finished + " sorties plus tôt aujourd’hui sont terminées"}` : MD_DE ? (P.finished === 1 ? "1 Ausflug von heute ist schon vorbei" : P.finished + " Ausflüge von heute sind schon vorbei") : MD_NL ? (P.finished === 1 ? "1 uitje van vandaag is al voorbij" : P.finished + " uitjes van vandaag zijn al voorbij") : MD_IT ? (P.finished === 1 ? "1 evento di oggi è già finito" : P.finished + " eventi di oggi sono già finiti") : `${P.finished === 1 ? "1 event" : P.finished + " events"} earlier today ${P.finished === 1 ? "has" : "have"} finished`}</p>` : "";
  return `<section class="rtt-ag" data-md-agenda data-day="${today}" data-city="${mdEsc(mdText(city))}"${MD_FR ? ` data-at="${mdEsc(mdText(frA(city)))}" data-de="${frC().tz}" data-lang="fr"` : MD_DE ? ` data-at="${mdEsc(mdText(frA(city)))}" data-lang="de"` : MD_NL ? ` data-at="${mdEsc(mdText(frA(city)))}" data-lang="nl"` : MD_IT ? ` data-at="${mdEsc(mdText(frA(city)))}" data-lang="it"` : ""}${tzAttr}${A.wk ? ` data-wk="${A.wk}"` : ""} aria-labelledby="rtt-ag-h"><h2 id="rtt-ag-h" class="rtt-ag__h">${F(`Coming up in ${city}`, `Au programme ${frA(city)}`, `Demnächst ${frA(city)}`, `Binnenkort ${frA(city)}`, `Prossimamente ${frA(city)}`)}</h2>${sumP}${mdLiveCta()}<div class="rtt-ag__cols">`
    + `<div class="rtt-ag__col"><h3 class="rtt-ag__d">${first} <span>${mdLongNoYear(P.d0)}</span></h3>${ids0.size ? count0 + list0 + mdAgendaRuns(P.D0.runs, P.D0.timed.length ? F(`Also open ${fl}`, `À voir aussi ${fl}`, `Außerdem ${fl} geöffnet`, `Ook ${fl} open`, `Aperti anche ${fl}`) : "", P.D0.timed.length ? 5 : 8, !P.tomorrow, A.wk, "today") : `<p class="rtt-ag__n">${F(`Nothing on our list ${fl}.`, `Rien sur notre liste ${fl}.`, `${frCap(fl)} steht nichts auf unserer Liste.`, `${frCap(fl)} staat er niets op onze lijst.`, `${frCap(fl)} non c’è niente nella nostra lista.`)}</p>`}${fin}</div>`
    + `<div class="rtt-ag__col"><h3 class="rtt-ag__d">${mdLabel(P.label)} <span>${MD_FR ? mdDaysFr(P.days) : MD_DE ? mdDaysDe(P.days) : MD_NL ? mdDaysNl(P.days) : MD_IT ? mdDaysIt(P.days) : P.days.map(mdLongNoYear).join(" and ")}</span></h3>${wAll.size ? `<p class="rtt-ag__n">${mdEvN(wAll.size)} ${whenR}${wFree ? `, ${mdFreeN(wFree)}` : ""}</p>` + W.map((w) => (w.timed.length ? (W.length > 1 ? `<h4 class="rtt-ag__wd">${mdLongNoYear(w.d)}</h4>` : "") + w.html : "")).join("") + mdAgendaRuns(both, W.length > 1 ? F("Open all weekend:", "Tout le week-end\u00a0:", "Das ganze Wochenende geöffnet:", "Het hele weekend open:", "Aperti tutto il weekend:") : F("Also open:", "À voir aussi\u00a0:", "Außerdem geöffnet:", "Ook open:", "Aperti anche:"), 6, false, A.wk, "open") : `<p class="rtt-ag__n">${F("Nothing on our list yet.", "Rien sur notre liste pour l’instant.", "Noch nichts auf unserer Liste.", "Nog niets op onze lijst.", "Ancora niente nella nostra lista.")}</p>`}</div>`
    + `</div>` + (A.wk ? `<a class="rtt-ag__all" href="${A.wk}" data-ag><span>${F(`See everything on ${fl} and ${headR}`, `Tout voir pour ${fl} et ${headR}`, `Alles für ${fl} und das Wochenende`, `Alles voor ${fl} en dit weekend`, `Tutto per ${fl} e il weekend`)}</span><span class="rtt-ag__all-go" aria-hidden="true">\u2192</span></a>` : "") + `</section>` + (ex && ex.url ? mdAgendaLd(A, ex.url, stamp, ex.ids || new Map(), true) : "");
}
/* structured data for the two lists: each ListItem points at the Event already on the page (the dated one for a
   series), so search engines read "these events, on this day, in this order"; the page says when it last changed */
function mdAgendaLd(A, url, stamp, ids, pageOnly) {
  const year = (d) => d.slice(0, 4);
  const items = (list, day) => { const seen = new Set(), out = []; for (const x of list) { if (seen.has(x.c.id)) continue; seen.add(x.c.id); const id = (x.st !== undefined && (ids.get(`${x.c.id}|${day}|${x.st}`) || ids.get(`${x.c.id}|${day}`))) || ids.get(x.c.id); out.push(id ? { "@type": "ListItem", position: out.length + 1, item: { "@id": id } } : { "@type": "ListItem", position: out.length + 1, name: mdText(x.c.name), url: url + "#" + x.c.id }); } return out; };
  const L0 = items([...A.P.D0.timed, ...A.P.D0.runs], A.P.d0);
  const LW = []; A.W.forEach((w) => items([...w.timed, ...w.runs], w.d).forEach((li) => { const k = li.item ? li.item["@id"] : li.url; if (!LW.some((y) => (y.item ? y.item["@id"] : y.url) === k)) LW.push({ ...li, position: LW.length + 1 }); }));
  const city = mdText(A.city), g = [];
  if (pageOnly) return `<script type="application/ld+json" id="rtt-ag-ld">${JSON.stringify({ "@context": "https://schema.org", "@graph": [{ "@type": "WebPage", "@id": url, url, dateModified: stamp, ...(A.wk ? { relatedLink: [SITE_ORIGIN + A.wk] } : {}), speakable: { "@type": "SpeakableSpecification", cssSelector: [".rtt-ag__sum"] } }] }).replace(/</g, "\\u003c")}</script>`;
  g.push({ "@type": "ItemList", "@id": url + "#today", name: F(`Christmas events in ${city} on ${mdLongNoYear(A.P.d0)}, ${year(A.P.d0)}`, `Sorties de Noël ${frA(city)} le ${mdLongNoYear(A.P.d0)} ${year(A.P.d0)}`, `Weihnachtsausflüge ${frA(city)} am ${mdLongNoYear(A.P.d0)} ${year(A.P.d0)}`, `Kerstuitjes ${frA(city)} op ${mdLongNoYear(A.P.d0)} ${year(A.P.d0)}`, `Eventi di Natale ${frA(city)} ${mdLongNoYear(A.P.d0)} ${year(A.P.d0)}`), description: mdText(A.sum), dateModified: stamp, itemListOrder: "https://schema.org/ItemListOrderAscending", numberOfItems: L0.length, itemListElement: L0 });
  if (LW.length) g.push({ "@type": "ItemList", "@id": url + "#weekend", name: F(`Christmas events in ${city}, ${A.P.label.toLowerCase()}: ${A.P.days.map(mdLongNoYear).join(" and ")}, ${year(A.P.days[0])}`, `Sorties de Noël ${frA(city)}, ${mdLabel(A.P.label).toLowerCase()} : ${A.P.days.map(mdLongNoYear).join(" et ")} ${year(A.P.days[0])}`, `Weihnachtsausflüge ${frA(city)}, ${mdLabel(A.P.label)}: ${A.P.days.map(mdLongNoYear).join(" und ")} ${year(A.P.days[0])}`, `Kerstuitjes ${frA(city)}, ${mdLabel(A.P.label).toLowerCase()}: ${A.P.days.map(mdLongNoYear).join(" en ")} ${year(A.P.days[0])}`, `Eventi di Natale ${frA(city)}, ${mdLabel(A.P.label).toLowerCase()}: ${A.P.days.map(mdLongNoYear).join(" e ")} ${year(A.P.days[0])}`), dateModified: stamp, itemListOrder: "https://schema.org/ItemListOrderAscending", numberOfItems: LW.length, itemListElement: LW });
  g.push({ "@type": "WebPage", "@id": url, url, dateModified: stamp, hasPart: g.map((x) => ({ "@id": x["@id"] })), speakable: { "@type": "SpeakableSpecification", cssSelector: [".rtt-ag__h", ".rtt-ag__sum"] } });
  return `<script type="application/ld+json" id="rtt-ag-ld">${JSON.stringify({ "@context": "https://schema.org", "@graph": g }).replace(/</g, "\\u003c")}</script>`;
}
/* the plain-text copy for AI assistants and anyone who wants the list without the page: today (or tomorrow), the
   weekend, then every upcoming event with when, where and cost. Rebuilt with the page (at most an hour old). */
function mdMarkdown(html, base, wx) { return mdWithLang(mdLangOf(html, base), () => mdMarkdown0(html, base, wx)); }
function mdMarkdown0(html, base, wx) {
  const L = mdLocalNow(html), day = L ? L.day : refToday(), nm = L ? L.mins : 12 * 60;
  const A = mdAgendaData(html, day, nm); if (!A) return null;
  const url = mdCanon(html) || SITE_ORIGIN + base, city = mdText(A.city), T = (s) => mdText(s);
  const link = (c) => `[${T(c.name)}](${c.href ? (c.href.startsWith("http") ? c.href : SITE_ORIGIN + c.href) : url + "#" + c.id})`;
  const fr = (c) => (c.free ? F(" (free)", " (gratuit)", " (kostenlos)", " (gratis)", " (gratis)") : ""), aC = frA(city);
  const rows = (list, max) => list.slice(0, max || 999).map((x) => `- ${x.st ? mdShortTime(x.st) : F("All day", "Horaire à confirmer", "Uhrzeit folgt", "Tijd volgt", "Orario da confermare")} : ${link(x.c)}${fr(x.c)}`.replace(MD_FR ? /^$/ : / : /, ": ")).join("\n");
  const runs = (r, lab) => (r.length ? `\n\n${lab} ${r.map((x) => link(x.c) + fr(x.c)).join(", ")}` : "");
  const y = (d) => d.slice(0, 4), first = A.first.toLowerCase();
  let md = MD_IT ? `# Natale ${aC} con i bambini, per famiglie e coppie: ${first} e ${mdLabel(A.P.label).toLowerCase()}\n\n`
    + `Aggiornato alle ${mdClock(nm)}, ${mdLongNoYear(day)} ${y(day)} (ora italiana${L ? ", UTC" + L.off : ""}). Questa copia viene ricostruita automaticamente dalla guida, almeno una volta all’ora.\n`
    + (mdHasWk(base) ? `Oggi e questo weekend, con orari e dettagli: ${url}${MD_WK}\n` : "") + `La guida completa della stagione, con mappa, foto e calendario: ${url}\n\n`
    + `${T(A.sum)}\n\n`
    + `## ${A.first}: ${mdLongNoYear(A.P.d0)} ${y(A.P.d0)}\n\n`
    + (A.ids0.size ? rows(A.P.D0.timed) + runs(A.P.D0.runs, `Aperti anche ${first}:`) : `${A.first} non c’è niente nella nostra lista.`)
    + (A.P.finished ? `\n\n${A.P.finished === 1 ? "1 evento di oggi è già finito." : A.P.finished + " eventi di oggi sono già finiti."}` : "")
    + `\n\n## ${mdLabel(A.P.label)}: ${A.P.days.map(mdLongNoYear).join(" e ")} ${y(A.P.days[0])}\n\n`
  : MD_NL ? `# Kerst ${aC} met kinderen, voor gezinnen en stelletjes: ${first} en ${mdLabel(A.P.label).toLowerCase()}\n\n`
    + `Bijgewerkt om ${mdClock(nm)}, ${mdLongNoYear(day)} ${y(day)} (lokale tijd${L ? ", UTC" + L.off : ""}). Deze kopie wordt automatisch uit de gids gemaakt, minstens één keer per uur.\n`
    + (mdHasWk(base) ? `Vandaag en dit weekend, met tijden en details: ${url}${MD_WK}\n` : "") + `De volledige gids voor het seizoen, met kaart, foto’s en agenda: ${url}\n\n`
    + `${T(A.sum)}\n\n`
    + `## ${A.first}: ${mdLongNoYear(A.P.d0)} ${y(A.P.d0)}\n\n`
    + (A.ids0.size ? rows(A.P.D0.timed) + runs(A.P.D0.runs, `Ook ${first} open:`) : `${A.first} staat er niets op onze lijst.`)
    + (A.P.finished ? `\n\n${A.P.finished === 1 ? "1 uitje van vandaag is al voorbij." : A.P.finished + " uitjes van vandaag zijn al voorbij."}` : "")
    + `\n\n## ${mdLabel(A.P.label)}: ${A.P.days.map(mdLongNoYear).join(" en ")} ${y(A.P.days[0])}\n\n`
  : MD_DE ? `# Weihnachten ${aC} mit Kindern, für Familien und Paare: ${A.first} und ${mdLabel(A.P.label)}\n\n`
    + `Aktualisiert um ${mdClock(nm)}, ${mdLongNoYear(day)} ${y(day)} (Ortszeit${L ? ", UTC" + L.off : ""}). Diese Kopie wird automatisch aus dem Führer erstellt, mindestens einmal pro Stunde.\n`
    + (mdHasWk(base) ? `Heute und am Wochenende, mit Uhrzeiten und Details: ${url}${MD_WK}\n` : "") + `Der vollständige Führer für die Saison, mit Karte, Fotos und Kalender: ${url}\n\n`
    + `${T(A.sum)}\n\n`
    + `## ${A.first}: ${mdLongNoYear(A.P.d0)} ${y(A.P.d0)}\n\n`
    + (A.ids0.size ? rows(A.P.D0.timed) + runs(A.P.D0.runs, `${A.P.D0.timed.length ? "Außerdem" : ""} ${first} geöffnet:`.trim()) : `${A.first} steht nichts auf unserer Liste.`)
    + (A.P.finished ? `\n\n${A.P.finished === 1 ? "1 Ausflug von heute ist schon vorbei." : A.P.finished + " Ausflüge von heute sind schon vorbei."}` : "")
    + `\n\n## ${mdLabel(A.P.label)}: ${A.P.days.map(mdLongNoYear).join(" und ")} ${y(A.P.days[0])}\n\n`
  : MD_FR ? `# Noël ${aC} avec les enfants, en famille et en amoureux : ${first} et ${mdLabel(A.P.label).toLowerCase()}\n\n`
    + `Mis à jour à ${mdClock(nm)}, ${mdLongNoYear(day)} ${y(day)} (heure ${MD_FR ? frC().tz : "de " + city}${L ? ", UTC" + L.off : ""}). Cette copie est reconstruite automatiquement à partir du guide, au moins une fois par heure.\n`
    + (mdHasWk(base) ? `Aujourd’hui et ce week-end, avec les horaires et les détails : ${url}${MD_WK}\n` : "") + `Le guide complet de la saison, avec la carte, les photos et l’ajout à l’agenda : ${url}\n\n`
    + `${T(A.sum)}\n\nNoël en direct dans le monde entier (illuminations, marchés, parades et père Noël, gratuit) : ${SITE_ORIGIN}${MD_LIVE_URL}\n\n`
    + `## ${A.first} : ${mdLongNoYear(A.P.d0)} ${y(A.P.d0)}\n\n`
    + (A.ids0.size ? rows(A.P.D0.timed) + runs(A.P.D0.runs, `${A.P.D0.timed.length ? "Ouvert aussi" : "Ouvert"} ${first} :`) : `Rien sur notre liste ${first}.`)
    + (A.P.finished ? `\n\n${A.P.finished === 1 ? "1 sortie plus tôt aujourd’hui est terminée." : A.P.finished + " sorties plus tôt aujourd’hui sont terminées."}` : "")
    + `\n\n## ${mdLabel(A.P.label)} : ${A.P.days.map(mdLongNoYear).join(" et ")} ${y(A.P.days[0])}\n\n`
  : `# Christmas events in ${city} for kids, families and couples: ${first} and ${A.P.label.toLowerCase()}\n\n`
    + `Updated ${mdClock(nm)}, ${mdLongNoYear(day)}, ${y(day)} (${city} time${L ? ", UTC" + L.off : ""}). This copy is rebuilt from the guide automatically, at least once an hour.\n`
    + (mdHasWk(base) ? `Today and this weekend, with times and details: ${url}${MD_WK}\n` : "") + `Full season guide with maps, photos and calendar links: ${url}\n\n`
    + `${T(A.sum)}\n\nWatch Christmas live around the world (tree lightings, markets, parades and Santa, free): ${SITE_ORIGIN}${MD_LIVE_URL}\n\n`
    + mdWxText(wx, { offMin: L ? L.tz : -300, us: !!MD_US[(base.split("/").pop().match(/-([a-z]{2})$/) || [])[1]], d0: A.P.d0, first: A.first, days: A.P.days })
    + `## ${A.first}: ${mdLongNoYear(A.P.d0)}, ${y(A.P.d0)}\n\n`
    + (A.ids0.size ? rows(A.P.D0.timed) + runs(A.P.D0.runs, `${A.P.D0.timed.length ? "Also open" : "Open"} ${first}:`) : `Nothing on our list ${first}.`)
    + (A.P.finished ? `\n\n${A.P.finished === 1 ? "1 event" : A.P.finished + " events"} earlier today ${A.P.finished === 1 ? "has" : "have"} finished.` : "")
    + `\n\n## ${A.P.label}: ${A.P.days.map(mdLongNoYear).join(" and ")}, ${y(A.P.days[0])}\n\n`;
  md += A.wAll.size ? A.W.map((w) => (w.timed.length ? (A.W.length > 1 ? `### ${mdLongNoYear(w.d)}\n\n` : "") + rows(w.timed) + "\n\n" : "")).join("") + (A.both.length ? `${A.W.length > 1 ? F("Open all weekend:", "Tout le week-end\u00a0:", "Das ganze Wochenende geöffnet:", "Het hele weekend open:", "Aperti tutto il weekend:") : F("Also open:", "À voir aussi\u00a0:", "Außerdem geöffnet:", "Ook open:", "Aperti anche:")} ${A.both.map((x) => link(x.c) + fr(x.c)).join(", ")}\n\n` : "") : F("Nothing on our list yet.\n\n", "Rien sur notre liste pour l’instant.\n\n", "Noch nichts auf unserer Liste.\n\n", "Nog niets op onze lijst.\n\n", "Ancora niente nella nostra lista.\n\n");
  const lastDay = (c) => (c.cal.d || []).reduce((m, r) => { const e = r[3] && r[3] > r[0] ? r[3] : r[0]; return /^\d{4}-\d{2}-\d{2}$/.test(e || "") && e > m ? e : m; }, "");
  const up = A.cards.filter((c) => !c.past && (!lastDay(c) || lastDay(c) >= day)), past = A.cards.length - up.length;
  md += F(`## Every upcoming Christmas event in ${city} (${up.length})\n\n`, `## Toutes les sorties de Noël à venir ${aC} (${up.length})\n\n`, `## Alle kommenden Weihnachtsausflüge ${frA(city)} (${up.length})\n\n`, `## Alle komende kerstuitjes ${frA(city)} (${up.length})\n\n`, `## Tutti i prossimi eventi di Natale ${frA(city)} (${up.length})\n\n`);
  for (const c of up) {
    md += `### ${T(c.name)}${fr(c)}\n\n` + c.facts.map((f) => `- ${f[0]}: ${f[1]}`).join("\n") + (c.facts.length ? "\n" : "") + `- ${F("Details", "Détails", "Details", "Details", "Dettagli")}: ${link(c).replace(/^\[[^\]]*\]\(|\)$/g, "")}\n\n`;
  }
  if (past) md += MD_IT ? `${past === 1 ? "1 evento di questa stagione è finito; si trova" : past + " eventi di questa stagione sono finiti; si trovano"} in fondo alla guida completa.\n\n` : MD_NL ? `${past === 1 ? "1 uitje van dit seizoen is voorbij; het staat" : past + " uitjes van dit seizoen zijn voorbij; ze staan"} onderaan de volledige gids.\n\n` : MD_DE ? `${past === 1 ? "1 Ausflug dieser Saison ist vorbei; er steht" : past + " Ausflüge dieser Saison sind vorbei; sie stehen"} am Ende des vollständigen Führers.\n\n` : MD_FR ? `${past === 1 ? "1 sortie de cette saison est terminée ; elle figure" : past + " sorties de cette saison sont terminées ; elles figurent"} à la fin du guide complet.\n\n` : `${past === 1 ? "1 event" : past + " events"} earlier this season ${past === 1 ? "has" : "have"} ended; they are listed at the end of the full guide.\n\n`;
  md += F(`Source: Rally Takes the Train (rallytakesthetrain.com), free family guides. Times are local ${city} time. Please check the organizer's page before you go.\n`, `Source : Rally Takes the Train (rallytakesthetrain.com), guides gratuits pour les familles. Les horaires sont à l’heure de ${city}. Vérifiez la page de l’organisateur avant de partir.\n`, `Quelle: Rally Takes the Train (rallytakesthetrain.com), kostenlose Familienführer. Alle Zeiten in Ortszeit. Bitte vor dem Besuch die Seite des Veranstalters prüfen.\n`, `Bron: Rally Takes the Train (rallytakesthetrain.com), gratis gidsen voor gezinnen. Alle tijden zijn lokale tijd. Check vóór je bezoek de pagina van de organisator.\n`, `Fonte: Rally Takes the Train (rallytakesthetrain.com), guide gratuite per famiglie. Orari in ora italiana. Controllate la pagina dell’organizzatore prima di andare.\n`);
  return md.replace(/\n{3,}/g, "\n\n");
}

/* ---- Nov 30 2026: "Christmas events for kids in <city> today and this weekend" at <city page>/this-weekend.
   Its own page for the "today / this weekend / tonight" searches; the city page keeps the season and a short
   teaser whose "and 6 more" lead here. Built by the Worker from the healed city page (same cards, same clock),
   inside the site's own header and footer; cached 10 minutes, and the page script hides finished events,
   marks what is live now and reloads at midnight. ---- */
function mdClip(s, n) { s = String(s || "").replace(/\s+/g, " ").trim(); if (s.length <= n) return s; const k = s.lastIndexOf(" ", n); return s.slice(0, k > 40 ? k : n).replace(/[,;:.\s]+$/, "") + "\u2026"; }
function mdEvIndex(html) {
  const ev = [], path = (u) => String(u || "").replace(/^https?:\/\/[^/]+/, "");
  for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) { let j; try { j = JSON.parse(m[1]); } catch (e) { continue; } const g = Array.isArray(j["@graph"]) ? j["@graph"] : [j]; for (const n of g) if (n && n["@type"] === "Event") ev.push(n); }
  return (c, day, st) => {
    const mine = c.href ? ev.filter((n) => path(n.url) === path(c.href)) : []; if (!mine.length) return null;
    const sd = (n) => String(n.startDate || ""), ed = (n) => String(n.endDate || n.startDate || "");
    return (st && mine.find((n) => sd(n).startsWith(`${day}T${st}`))) || mine.find((n) => sd(n).slice(0, 10) === day) || mine.find((n) => sd(n).slice(0, 10) <= day && ed(n).slice(0, 10) >= day) || mine[0];
  };
}
function mdWkRow(x, day, live, find, plan) {
  const c = x.c, n = find(c, day, x.st), fact = (k) => ((c.facts || []).find((f) => f[0] === k) || [])[1] || "";
  const venue = fact("Where").split(",")[0].trim(), cost = /^(?:no )?(?:admission )?(?:price|prices) (?:not )?listed\.?$|^see the host page/i.test(fact("Cost").trim()) ? "" : mdClip(fact("Cost"), 70), desc = n && n.description ? mdClip(n.description, 160) : "";
  const t = x.st ? mdShortTime(x.st) + (x.en ? "\u2013" + mdShortTime(x.en) : "") : x.rst !== undefined ? mdHours(x) : F("All day", "Horaire à confirmer", "Uhrzeit folgt", "Tijd volgt", "Orario da confermare");
  const slug = ((c.href || "").match(/^\/christmas-events\/([a-z0-9-]+)\/?$/) || [])[1] || "";
  if (slug && plan) plan[slug] = { k: slug, n: mdText(c.cal.n || c.name), l: c.cal.l || "", m: c.cal.m || "", d: c.cal.d || [], f: c.free ? 1 : 0, ty: c.ty || "" };
  return `<li class="${live ? "is-live" : ""}${c.free ? " is-free" : ""}"${x.st ? ` data-st="${x.st}"` : ""}${x.en ? ` data-en="${x.en}"` : ""}><a href="${mdHref(c)}" data-ag><span class="rtt-ag__t" data-t="${mdEsc(t)}">${live ? '<span class="rtt-ag__ld" aria-hidden="true"></span>' : ""}${t}</span><span class="rtt-ag__tags"><span class="rtt-ag__ok"><span aria-hidden="true">\u2713 </span>${F("Confirmed", "Confirmé", "Bestätigt", "Bevestigd", "Confermato")}</span>${c.free ? `<span class="rtt-ag__f">${F("Free", "Gratuit", "Kostenlos", "Gratis", "Gratis")}</span>` : ""}</span><span class="rtt-ag__nm">${c.name}</span>${venue || cost ? `<span class="rtt-wk__meta">${[venue, cost].filter(Boolean).map(mdEsc).join(" \u00b7 ")}</span>` : ""}${desc ? `<span class="rtt-wk__ds">${mdEsc(desc)}</span>` : ""}</a>${live ? mdWatch() : ""}<div class="rtt-wk__acts">${slug ? `<button type="button" class="rtt-wk__plan" data-wk-plan="${slug}" aria-pressed="false">${MD_PLUS}<span>${F("Add to my plan", "Ajouter à mon programme", "Zu meinem Plan", "Aan mijn plan toevoegen", "Aggiungi al mio programma")}</span><span class="rtt-wk__sr"> ${mdEsc(mdText(c.name))}</span></button>` : ""}<a class="rtt-wk__det" href="${mdHref(c)}" data-ag>${F("See the details and price", "Voir les détails et le tarif", "Details und Preis ansehen", "Details en prijs bekijken", "Dettagli e prezzo")}<span aria-hidden="true"> \u2192</span><span class="rtt-wk__sr">${F(" for ", " : ", " für ", " voor ", " per ")}${mdEsc(mdText(c.name))}</span></a></div></li>`;
}
/* ---- the today page's structured data, in one place so every city gets the same, complete set. Rules (see
   docs/today-pages.md): mark up only what the page shows; reuse the site's own @ids (#website, #org, #kelsey);
   Events come from the city page's own Event data, never invented; no VideoObject unless a video plays on the page. ---- */
/* ---- more internal links at the foot of a today page: the city's Christmas Eve services (only when that guide
   exists in the services data), the state's Christmas train rides (every US state has one), gifts and Merry
   Christmas in 103 languages. Each city gets its own, with nothing to set by hand. ---- */
var MD_US = { al: "Alabama", ak: "Alaska", az: "Arizona", ar: "Arkansas", ca: "California", co: "Colorado", ct: "Connecticut", de: "Delaware", fl: "Florida", ga: "Georgia", hi: "Hawaii", id: "Idaho", il: "Illinois", in: "Indiana", ia: "Iowa", ks: "Kansas", ky: "Kentucky", la: "Louisiana", me: "Maine", md: "Maryland", ma: "Massachusetts", mi: "Michigan", mn: "Minnesota", ms: "Mississippi", mo: "Missouri", mt: "Montana", ne: "Nebraska", nv: "Nevada", nh: "New Hampshire", nj: "New Jersey", nm: "New Mexico", ny: "New York", nc: "North Carolina", nd: "North Dakota", oh: "Ohio", ok: "Oklahoma", or: "Oregon", pa: "Pennsylvania", ri: "Rhode Island", sc: "South Carolina", sd: "South Dakota", tn: "Tennessee", tx: "Texas", ut: "Utah", vt: "Vermont", va: "Virginia", wa: "Washington", wv: "West Virginia", wi: "Wisconsin", wy: "Wyoming" };
function mdMoreLinks(base, city, sv) {
  if (MD_IT) {
    return [{ href: base, k: "Tutta la stagione", t: `Natale ${itA(city)}: tutti gli eventi`, d: "La guida completa della stagione, con mappa, foto e calendario." },
      { href: "/treni-di-natale-italia", k: "Treni di Natale", t: "Treni di Natale in Italia", d: "Treni storici, treni di Babbo Natale e gite in treno per tutta la famiglia." },
      { href: "/christmas-events/natale-con-i-bambini-italia", k: "In tutta Italia", t: "Natale con i bambini in Italia", d: "Mercatini, luminarie e spettacoli, città per città." },
      { href: "/merry-christmas-in-different-languages", k: "Nel mondo", t: "Buon Natale in 103 lingue", d: "Con la pronuncia, da provare insieme alla vigilia (pagina in inglese)." }];
  }
  if (MD_NL) {
    const H = NL_HUB[nlCountry(base)];
    return [{ href: base, k: "Het hele seizoen", t: `Kerst in ${city}: alle uitjes`, d: "De volledige gids voor het seizoen, met kaart, foto’s en agenda." },
      { href: H[0], k: H[2], t: H[1] + " met kinderen", d: "Kerstmarkten, lichtjes en voorstellingen, stad voor stad." },
      { href: "/merry-christmas-in-different-languages", k: "Rond de wereld", t: "Vrolijk kerstfeest in 103 talen", d: "Met uitspraak, om samen te proberen op kerstavond (pagina in het Engels)." }];
  }
  if (MD_DE) {
    const H = DE_HUB[deCountry(base)];
    return [{ href: base, k: "Die ganze Saison", t: `Weihnachten in ${city}: alle Ausflüge`, d: "Der vollständige Führer für die Saison, mit Karte, Fotos und Kalender." },
      { href: H[3], k: "Weihnachtszüge", t: H[4], d: "Nikolauszüge, Dampfzüge und Lichterfahrten für die ganze Familie." },
      { href: H[0], k: H[2], t: H[1] + " mit Kindern", d: "Weihnachtsmärkte, Lichterglanz und Aufführungen, Stadt für Stadt." },
      { href: "/merry-christmas-in-different-languages", k: "Rund um die Welt", t: "Frohe Weihnachten in 103 Sprachen", d: "Mit Aussprache, zum Ausprobieren an Heiligabend (Seite auf Englisch)." }];
  }
  if (MD_FR) {
    const slug = mdFrSlug(base), eve = `/messes-de-noel-france/${slug}-fr`, ci = frC().eve && sv && sv.cities && sv.cities[eve], churches = Array.isArray(ci) ? +ci[0] || 0 : 0, out = [];
    out.push({ href: base, k: "Toute la saison", t: `Noël ${frA(city)} : toutes les sorties`, d: "Le guide complet de la saison, avec la carte, les photos et le calendrier." });
    if (frC().eve) out.push(ci ? { href: eve, k: "Messes de Noël", t: `Messes de Noël ${frA(city)}`, d: churches > 1 ? `Les horaires des messes dans ${churches} églises, de la veillée à la messe de minuit.` : "Les horaires des messes, de la veillée à la messe de minuit." } : { href: "/messes-de-noel-france/france", k: "Messes de Noël", t: "Messes de Noël en France", d: "Les horaires des messes de la veillée et de minuit, ville par ville." });
    out.push({ href: frC().hub, k: frC().every, t: frC().t, d: "Marchés de Noël, illuminations et spectacles, ville par ville." });
    out.push({ href: "/merry-christmas-in-different-languages", k: "Autour du monde", t: "Joyeux Noël en 103 langues", d: "Avec la prononciation, à essayer en famille au réveillon." });
    return out;
  }
  const slug = base.split("/").pop(), st = MD_US[(slug.match(/-([a-z]{2})$/) || [])[1]] || "", out = [];
  const eve = "/christmas-eve-services/" + slug, ci = sv && sv.cities && sv.cities[eve], g = sv && sv.guides && sv.guides[eve];   // a city page: [churches, timed, denominations, services]
  const churches = Array.isArray(ci) ? +ci[0] || 0 : g ? +g.churches || 0 : 0;
  if (ci || g) out.push({ href: eve, k: "Christmas Eve", t: `Christmas Eve services at churches in ${city}`, d: churches > 1 ? `Service times at ${fmtN(churches)} churches, from candlelight to midnight Mass.` : "Service times, from candlelight to midnight Mass." });
  if (st) out.push({ href: "/blog/christmas-train-ride-" + st.toLowerCase().replace(/ /g, "-"), k: "Christmas trains", t: `Christmas trains in ${st}`, d: `Santa trains and holiday train rides across ${st}.` });
  out.push({ href: "/best-christmas-gifts-for-kids", k: "Gifts", t: "Best Christmas gifts for kids", d: "Picks by age, from 1 to 10: trains, books, STEM, art and stocking stuffers." });
  out.push({ href: "/merry-christmas-in-different-languages", k: "Around the world", t: "How to say Merry Christmas in 103 languages", d: "With easy pronunciation, to try at the table." });
  return out;
}
function mdMoreHtml(links, city) {
  return links.length ? `<section class="rtt-wk__more" aria-labelledby="wk-more"><h2 class="rtt-wk__h2" id="wk-more">${F(`More Christmas in ${city}`, `Encore plus de Noël ${frA(city)}`, `Noch mehr Weihnachten ${frA(city)}`, `Nog meer kerst ${frA(city)}`, `Ancora più Natale ${frA(city)}`)}</h2><ul class="rtt-wk__mlist" role="list">${links.map((l) => `<li><a href="${l.href}" data-ag><span class="rtt-wk__mk">${l.k}</span><span class="rtt-wk__mt">${l.t}</span><span class="rtt-wk__md">${l.d}</span><span class="rtt-wk__mgo" aria-hidden="true">→</span></a></li>`).join("")}</ul></section>` : "";
}
/* ---- Weather on today pages: the forecast for the first day (today, or tomorrow once today is done) and the
   weekend days, with what to wear for that day's events (outdoor ones get the warmer advice). Forecast from MET
   Norway (api.met.no, the forecast behind yr.no): worldwide, free for commercial use with credit (CC BY 4.0), asks
   for a User-Agent and for caching. Kept 1 hour per city. US cities in °F/mph/in, everywhere else °C/km/h/mm. ---- */
var MD_WX_UA = "rallytakesthetrain.com/1.0 kelsey@rallytakesthetrain.com";
async function mdForecast(lat, lon, ctx) {
  if (!isFinite(lat) || !isFinite(lon) || (!lat && !lon)) return null;
  const la = lat.toFixed(4), lo = lon.toFixed(4), key = `https://rtt-heal.internal/wx/${la},${lo}`;
  try { const hit = await caches.default.match(key); if (hit) return await hit.json(); } catch (e) { }
  // MET Norway can answer slowly or refuse under load: try twice, then fall back to the last good forecast for this
  // spot (kept 2 days; still the right weekend), so a today/weekend page never loses its weather to a blip
  const last = `https://rtt-heal.internal/wx-last/${la},${lo}`;
  for (let i = 0; i < 2; i++) {
    try {
      if (i) await new Promise((z) => setTimeout(z, 400));
      const r = await fetch(`https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${la}&lon=${lo}`, { headers: { "user-agent": MD_WX_UA, accept: "application/json" } });
      if (!r.ok) continue;
      const j = await r.json(); if (!j || !j.properties || !Array.isArray(j.properties.timeseries)) continue;
      const body = JSON.stringify(j);
      ctx.waitUntil(Promise.all([
        caches.default.put(key, new Response(body, { headers: { "content-type": "application/json", "cache-control": "public, max-age=3600" } })),
        caches.default.put(last, new Response(body, { headers: { "content-type": "application/json", "cache-control": "public, max-age=172800" } }))
      ]).catch(() => { }));
      return j;
    } catch (e) { }
  }
  try { const old = await caches.default.match(last); if (old) return await old.json(); } catch (e) { }
  return null;
}
/* symbol codes, worst first: a day takes the worst of its daytime hours */
var MD_WX_SYM = [["thunder", "storm", "Thunderstorms"], ["heavysnow", "snow", "Heavy snow"], ["snowshowers", "snow", "Snow showers"], ["lightsnow", "snow", "Light snow"], ["snow", "snow", "Snow"], ["sleet", "sleet", "Sleet"], ["heavyrain", "rain", "Heavy rain"], ["rainshowers", "rain", "Rain showers"], ["lightrain", "rain", "Light rain"], ["rain", "rain", "Rain"], ["fog", "fog", "Fog"], ["cloudy", "cloud", "Cloudy"], ["partlycloudy", "partly", "Partly cloudy"], ["fair", "partly", "Mostly sunny"], ["clearsky", "sun", "Sunny"]];
function mdWxSym(code) {   // an exact name first ("partlycloudy" is not "cloudy"), then the worst part of a combined one ("lightrainshowersandthunder")
  const b = String(code || "").replace(/_(day|night|polartwilight)$/, ""), mk = (i) => ({ i, icon: MD_WX_SYM[i][1], label: MD_WX_SYM[i][2] });
  for (let i = 0; i < MD_WX_SYM.length; i++) if (b === MD_WX_SYM[i][0]) return mk(i);
  for (let i = 0; i < MD_WX_SYM.length; i++) if (b.includes(MD_WX_SYM[i][0]) && !(MD_WX_SYM[i][0] === "cloudy" && b.includes("partlycloudy"))) return mk(i);
  return null;
}
/* one local day out of the forecast: high, low, the day's weather, rain or snow, wind, feels-like, evening temperature */
function mdWxDay(wx, offMin, day) {
  const ts = (wx && wx.properties && wx.properties.timeseries) || [], pts = [];
  for (const t of ts) {
    const d = new Date(Date.parse(t.time) + offMin * 60000), loc = d.toISOString().slice(0, 10); if (loc !== day) continue;
    const det = (t.data && t.data.instant && t.data.instant.details) || {}, nx = t.data.next_1_hours ? [t.data.next_1_hours, 1] : t.data.next_6_hours ? [t.data.next_6_hours, 6] : [null, 0];
    pts.push({ h: d.getUTCHours(), temp: det.air_temperature, wind: det.wind_speed, sym: nx[0] && nx[0].summary && nx[0].summary.symbol_code, mm: nx[0] && nx[0].details ? +nx[0].details.precipitation_amount || 0 : 0, span: nx[1] });
  }
  if (pts.length < 2) return null;
  const temps = pts.map((p) => p.temp).filter((x) => typeof x === "number"); if (!temps.length) return null;
  // the hours families are out: 9 am to 6 pm (with 6-hour steps, the 7 am and 1 pm steps cover that)
  const hourly = pts.some((p) => p.span === 1), dayPts = pts.filter((p) => (hourly ? p.h >= 9 && p.h <= 18 : p.h >= 7 && p.h <= 18)), useP = dayPts.length ? dayPts : pts;
  const early = hourly ? pts.filter((p) => p.span === 1 && p.h < 9 && p.mm >= 0.2).reduce((a, p) => Math.max(a, p.h), -1) : -1;
  // the day's weather is the worst daytime weather, but rain or snow only counts when some actually falls by day
  const dayWet = useP.reduce((a, p) => a + p.mm, 0) >= 1;
  let sym = null;
  if (dayWet) { for (const p of useP) { const x = mdWxSym(p.sym); if (x && (!sym || x.i < sym.i)) sym = x; } }
  else {   // a dry day is what most of its daylight hours look like (9 am to 4 pm), not its gloomiest hour
    const cnt = {}, lab = { sun: "Sunny", partly: "Partly sunny", cloud: "Cloudy", fog: "Foggy" };
    for (const p of useP.filter((q) => !hourly || q.h <= 16)) { const x = mdWxSym(p.sym); if (x && x.i >= 10) cnt[x.icon] = (cnt[x.icon] || 0) + 1; }
    const top = ["partly", "cloud", "sun", "fog"].sort((a, b) => (cnt[b] || 0) - (cnt[a] || 0))[0];
    sym = cnt[top] ? { i: 12, icon: top, label: lab[top] } : null;
  }
  if (!sym) sym = { i: 11, icon: "cloud", label: "Cloudy" };
  const windMax = Math.max(...useP.map((p) => p.wind || 0)), coldDay = useP.reduce((a, p) => (typeof p.temp === "number" && (a === null || p.temp < a.temp) ? p : a), null);
  const eve = pts.filter((p) => p.h >= 17 && p.h <= 21).sort((a, b) => Math.abs(a.h - 19) - Math.abs(b.h - 19))[0];
  // feels-like at the coldest daytime point (the North American wind chill formula)
  let feels = null; if (coldDay) { const tF = coldDay.temp * 9 / 5 + 32, vM = (coldDay.wind || 0) * 2.23694; if (tF <= 50 && vM > 3) feels = (35.74 + 0.6215 * tF - 35.75 * Math.pow(vM, 0.16) + 0.4275 * tF * Math.pow(vM, 0.16) - 32) * 5 / 9; }
  return { day, hi: Math.max(...temps), lo: Math.min(...temps), sym, mm: pts.reduce((a, p) => a + p.mm, 0), dayMm: dayPts.reduce((a, p) => a + p.mm, 0), clears: early >= 0 && dayPts.reduce((a, p) => a + p.mm, 0) < 1 ? early + 1 : null, wind: windMax, feels, eve: eve ? eve.temp : null, coarse: pts.every((p) => p.span !== 1) };
}
var MD_WX_FR = { "Thunderstorms": "Orages", "Heavy snow": "Fortes chutes de neige", "Snow showers": "Averses de neige", "Light snow": "Faible neige", "Snow": "Neige", "Sleet": "Neige fondue", "Heavy rain": "Forte pluie", "Rain showers": "Averses", "Light rain": "Pluie faible", "Rain": "Pluie", "Fog": "Brouillard", "Foggy": "Brouillard", "Cloudy": "Nuageux", "Partly cloudy": "Éclaircies", "Partly sunny": "Éclaircies", "Mostly sunny": "Plutôt ensoleillé", "Sunny": "Ensoleillé" };
function wxL(l) { return MD_FR ? MD_WX_FR[l] || l : MD_DE ? MD_WX_DE[l] || l : MD_NL ? MD_WX_NL[l] || l : MD_IT ? MD_WX_IT[l] || l : l; }
/* what to wear, in French (°C), the way a parent would tell a friend */
var MD_WX_DE = { "Thunderstorms": "Gewitter", "Heavy snow": "Starker Schneefall", "Snow showers": "Schneeschauer", "Light snow": "Leichter Schneefall", "Snow": "Schnee", "Sleet": "Schneeregen", "Heavy rain": "Starkregen", "Rain showers": "Regenschauer", "Light rain": "Leichter Regen", "Rain": "Regen", "Fog": "Nebel", "Foggy": "Nebel", "Cloudy": "Bewölkt", "Partly cloudy": "Teils bewölkt", "Partly sunny": "Teils sonnig", "Mostly sunny": "Überwiegend sonnig", "Sunny": "Sonnig" };
var MD_WX_NL = { "Thunderstorms": "Onweer", "Heavy snow": "Zware sneeuwval", "Snow showers": "Sneeuwbuien", "Light snow": "Lichte sneeuw", "Snow": "Sneeuw", "Sleet": "Natte sneeuw", "Heavy rain": "Zware regen", "Rain showers": "Regenbuien", "Light rain": "Lichte regen", "Rain": "Regen", "Fog": "Mist", "Foggy": "Mist", "Cloudy": "Bewolkt", "Partly cloudy": "Half bewolkt", "Partly sunny": "Af en toe zon", "Mostly sunny": "Overwegend zonnig", "Sunny": "Zonnig" };
var MD_WX_IT = { "Thunderstorms": "Temporali", "Heavy snow": "Neve abbondante", "Snow showers": "Rovesci di neve", "Light snow": "Neve debole", "Snow": "Neve", "Sleet": "Nevischio", "Heavy rain": "Pioggia forte", "Rain showers": "Rovesci", "Light rain": "Pioggia debole", "Rain": "Pioggia", "Fog": "Nebbia", "Foggy": "Nebbia", "Cloudy": "Nuvoloso", "Partly cloudy": "Parzialmente nuvoloso", "Partly sunny": "Schiarite", "Mostly sunny": "Prevalentemente soleggiato", "Sunny": "Soleggiato" };
function mdWearIt(d, ev, short) {
  const cold = d.feels !== null ? Math.min(d.feels, d.hi) : d.lo + (d.hi - d.lo) * 0.4, U = mdWxUnits(false), tips = [];
  const snow = d.sym && /snow|sleet/.test(d.sym.icon), wet = !snow && d.mm >= 0.5, night = wet && d.dayMm < d.mm * 0.3;
  const band = cold <= -7 ? 0 : cold <= 0 ? 1 : cold <= 5.5 ? 2 : cold <= 11 ? 3 : cold <= 18 ? 4 : 5;
  const you = ["Il cappotto più caldo, cappello, guanti e stivali. Oggi anche la sciarpa.", "Cappotto invernale, cappello e guanti, con un pile sotto.", "Un cappotto caldo e un cappello, con i guanti in borsa per dopo.", "Un pile o un maglione di Natale sotto una giacca leggera basta. Abbinati, vengono le foto più belle.", "Una giacca leggera o un pile.", "Strati leggeri, come un maglione di Natale. Il cappotto pesante può restare a casa."][band];
  const kids = short
    ? ["Tuta da neve o piumino pesante, cappello sulle orecchie, muffole e stivali.", "Piumino, cappello e muffole, con uno strato caldo sotto.", "Una giacca calda sopra un pile, più cappello e guanti.", "Un pile o un piumino leggero, con un cappello in borsa.", "Una felpa o una giacca leggera.", "Una maglietta e uno strato leggero per dopo."][band]
    : ["Tuta da neve o il piumino più caldo, un cappello che copra le orecchie, muffole (con il laccetto!), calzettoni e stivali. Portate una coperta per il passeggino.", "Piumino, cappello e muffole, con uno strato caldo sotto. Manine e nasini sentono freddo per primi: mettete muffole di ricambio in borsa.", "Una giacca calda sopra un pile, più cappello e guanti. Meglio gli strati: al chiuso li togliete subito.", "Un pile o un piumino leggero, con un cappello in borsa per sicurezza.", "Una felpa o una giacca leggera da legare in vita.", "Una maglietta e uno strato leggero per dopo."][band];
  const at = (h) => itTime(String(h).padStart(2, "0") + ":00");
  if (snow) tips.push(short ? "È prevista neve: scarponi da neve e muffole impermeabili." : "È prevista neve! Scarponi da neve e muffole impermeabili, e un paio di calzini di ricambio in borsa.");
  else if (wet && !night) tips.push(short ? "Pioggia probabile: impermeabili, e stivali di gomma per i bambini." : "Pioverà: portate impermeabili, un ombrello e il parapioggia del passeggino. Gli stivali di gomma evitano calzini bagnati.");
  else if (night) tips.push(d.clears !== null ? `Al mattino piove ancora, verso le ${at(d.clears)} dovrebbe smettere: scarpe che reggano le pozzanghere per tutti.` : short ? "La pioggia della notte lascia pozzanghere: scarpe impermeabili." : "La pioggia della notte lascia pozzanghere al mattino: meglio scarpe impermeabili.");
  if (d.wind * 3.6 >= 29) tips.push(`Ci sarà vento${d.feels !== null ? `, con una temperatura percepita di circa ${U.t(d.feels)}` : ""}. Uno strato antivento e un cappello ben calzato fanno la differenza.`);
  if (ev) {
    if (ev.evening && d.eve !== null && d.eve < d.hi - 2) tips.push(short ? `La sera ci sono circa ${U.t(d.eve)}.` : `Un evento di sera? La temperatura scende a circa ${U.t(d.eve)}, quindi portate uno strato in più.`);
    if (ev.outdoor.length && d.hi < 13) tips.push(short ? `${ev.outdoor.length === 1 ? "1 evento è" : ev.outdoor.length + " eventi sono"} all’aperto: vestite i bambini con uno strato in più di voi.` : `All’aperto ${ev.when}: ${ev.outdoor.length > 2 ? ev.outdoor.slice(0, 2).join(", ") + ` e altri ${ev.outdoor.length - 2}` : ev.outdoor.join(" e ")}. I bambini sentono presto freddo quando stanno fermi davanti all’albero o sul ghiaccio: uno strato in più di voi.`);
    else if (!ev.outdoor.length && ev.any) tips.push(`Quasi tutti gli eventi ${ev.when} sono al chiuso: strati facili da togliere.`);
  }
  return { you, kids, tips };
}
function mdWearNl(d, ev, short) {
  const cold = d.feels !== null ? Math.min(d.feels, d.hi) : d.lo + (d.hi - d.lo) * 0.4, U = mdWxUnits(false), tips = [];
  const snow = d.sym && /snow|sleet/.test(d.sym.icon), wet = !snow && d.mm >= 0.5, night = wet && d.dayMm < d.mm * 0.3;
  const band = cold <= -7 ? 0 : cold <= 0 ? 1 : cold <= 5.5 ? 2 : cold <= 11 ? 3 : cold <= 18 ? 4 : 5;
  const you = ["Je warmste jas, een muts, handschoenen en laarzen. Vandaag hoort de sjaal er ook bij.", "Je winterjas, muts en handschoenen, met een fleece eronder.", "Een warme jas en een muts, en handschoenen in de tas voor later.", "Een fleece of kersttrui onder een lichte jas is genoeg. Samen in kersttruien geeft de leukste foto’s.", "Een lichte jas of een fleece.", "Lichte laagjes, zoals een kersttrui. De dikke jas kan thuisblijven."][band];
  const kids = short
    ? ["Skipak of dikke donsjas, muts over de oren, wanten en laarzen.", "Donsjas, muts en wanten, met een warme laag eronder.", "Een warme jas over een fleece, plus muts en handschoenen.", "Een fleece of lichte donsjas, met een muts in de tas.", "Een trui of lichte jas.", "Een T-shirt en een dun laagje voor later."][band]
    : ["Skipak of hun warmste donsjas, een muts over de oren, wanten (met koord!), dikke sokken en laarzen. Neem een deken mee voor de buggy.", "Donsjas, muts en wanten, met een warme laag eronder. Kleine handjes en neusjes krijgen het eerst koud: stop reservewanten in de tas.", "Een warme jas over een fleece, plus muts en handschoenen. Kies laagjes: binnen trek je ze zo uit.", "Een fleece of lichte donsjas, met een muts in de tas voor de zekerheid.", "Een trui of een lichte jas om om je middel te knopen.", "Een T-shirt en een dun laagje voor later."][band];
  const at = (h) => nlTime(String(h).padStart(2, "0") + ":00");
  if (snow) tips.push(short ? "Er wordt sneeuw verwacht: snowboots en waterdichte wanten." : "Er wordt sneeuw verwacht! Snowboots en waterdichte wanten, en een extra paar sokken in de tas.");
  else if (wet && !night) tips.push(short ? "Kans op regen: regenjassen, en regenlaarzen voor de kinderen." : "Het gaat regenen: neem regenjassen en een paraplu mee, en de regenhoes voor de buggy. Regenlaarzen schelen natte sokken.");
  else if (night) tips.push(d.clears !== null ? `’s Ochtends regent het nog, rond ${at(d.clears)} wordt het droog: schoenen die tegen plassen kunnen voor iedereen.` : short ? "De regen van vannacht laat plassen achter: waterdichte schoenen." : "De regen van vannacht laat ’s ochtends plassen achter: waterdichte schoenen zijn een goed idee.");
  if (d.wind * 3.6 >= 29) tips.push(`Het waait flink${d.feels !== null ? `, het voelt als ongeveer ${U.t(d.feels)}` : ""}. Een winddichte laag en een muts die goed blijft zitten maken het verschil.`);
  if (ev) {
    if (ev.evening && d.eve !== null && d.eve < d.hi - 2) tips.push(short ? `’s Avonds is het ongeveer ${U.t(d.eve)}.` : `Een uitje in de avond? Dan zakt de temperatuur naar ongeveer ${U.t(d.eve)}, dus neem een extra laag mee.`);
    if (ev.outdoor.length && d.hi < 13) tips.push(short ? `${ev.outdoor.length === 1 ? "1 uitje is" : ev.outdoor.length + " uitjes zijn"} buiten: kleed de kinderen een laag warmer aan dan jezelf.` : `Buiten ${ev.when}: ${ev.outdoor.length > 2 ? ev.outdoor.slice(0, 2).join(", ") + ` en nog ${ev.outdoor.length - 2}` : ev.outdoor.join(" en ")}. Kinderen krijgen het snel koud als ze stilstaan bij de boom of op het ijs: een laag warmer dan jezelf.`);
    else if (!ev.outdoor.length && ev.any) tips.push(`De meeste uitjes ${ev.when} zijn binnen: laagjes die je makkelijk uittrekt.`);
  }
  return { you, kids, tips };
}
function mdWearDe(d, ev, short) {
  const cold = d.feels !== null ? Math.min(d.feels, d.hi) : d.lo + (d.hi - d.lo) * 0.4, U = mdWxUnits(false), tips = [];
  const snow = d.sym && /snow|sleet/.test(d.sym.icon), wet = !snow && d.mm >= 0.5, night = wet && d.dayMm < d.mm * 0.3;
  const band = cold <= -7 ? 0 : cold <= 0 ? 1 : cold <= 5.5 ? 2 : cold <= 11 ? 3 : cold <= 18 ? 4 : 5;
  const you = ["Der wärmste Mantel, Mütze, Handschuhe und Stiefel. Heute gehört auch der Schal dazu.", "Wintermantel, Mütze und Handschuhe, mit einem Fleece darunter.", "Ein warmer Mantel und eine Mütze, die Handschuhe für später in die Tasche.", "Ein Fleece oder Weihnachtspulli unter einer leichten Jacke reicht. Im Partnerlook gibt es die schönsten Fotos.", "Eine leichte Jacke oder ein Fleece.", "Leichte Schichten, zum Beispiel ein Weihnachtspulli. Der dicke Mantel kann zu Hause bleiben."][band];
  const kids = short
    ? ["Schneeanzug oder dicke Daunenjacke, Mütze über die Ohren, Fäustlinge und Stiefel.", "Daunenjacke, Mütze und Fäustlinge, mit einer warmen Schicht darunter.", "Eine warme Jacke über dem Fleece, dazu Mütze und Handschuhe.", "Ein Fleece oder eine leichte Daunenjacke, die Mütze in der Tasche.", "Ein Pulli oder eine leichte Jacke.", "Ein T-Shirt und eine dünne Schicht für später."][band]
    : ["Schneeanzug oder die wärmste Daunenjacke, eine Mütze über die Ohren, Fäustlinge (mit Band!), dicke Socken und Stiefel. Eine Decke für den Kinderwagen nicht vergessen.", "Daunenjacke, Mütze und Fäustlinge, mit einer warmen Schicht darunter. Kleine Hände und Nasen frieren zuerst: Ersatz-Fäustlinge in die Tasche packen.", "Eine warme Jacke über dem Fleece, dazu Mütze und Handschuhe. Lieber mehrere Schichten: Drinnen zieht ihr sie schnell aus.", "Ein Fleece oder eine leichte Daunenjacke, die Mütze für alle Fälle in der Tasche.", "Ein Pulli oder eine leichte Jacke zum Umbinden.", "Ein T-Shirt und eine dünne Schicht für später."][band];
  const at = (h) => deTime(String(h).padStart(2, "0") + ":00");
  if (snow) tips.push(short ? "Schnee ist angesagt: Schneestiefel und wasserdichte Fäustlinge." : "Schnee ist angesagt! Schneestiefel und wasserdichte Fäustlinge, und ein Paar Ersatzsocken in die Tasche.");
  else if (wet && !night) tips.push(short ? "Regen wahrscheinlich: Regenjacken, für die Kinder Gummistiefel." : "Es wird regnen: Regenjacken und Schirm einpacken, dazu den Regenschutz für den Kinderwagen. Gummistiefel ersparen den Kindern nasse Socken.");
  else if (night) tips.push(d.clears !== null ? `Am Morgen regnet es noch, gegen ${at(d.clears)} soll es aufhören: Schuhe, die Pfützen aushalten, für alle.` : short ? "Der Regen der Nacht hinterlässt Pfützen: wasserfeste Schuhe." : "Der Regen der Nacht hinterlässt am Morgen Pfützen: wasserfeste Schuhe sind eine gute Idee.");
  if (d.wind * 3.6 >= 29) tips.push(`Es wird windig${d.feels !== null ? `, gefühlt etwa ${U.t(d.feels)}` : ""}. Eine winddichte Schicht und eine gut sitzende Mütze machen den Unterschied.`);
  if (ev) {
    if (ev.evening && d.eve !== null && d.eve < d.hi - 2) tips.push(short ? `Am Abend sind es etwa ${U.t(d.eve)}.` : `Ein Ausflug am Abend? Dann sinkt die Temperatur auf etwa ${U.t(d.eve)}, also eine Schicht mehr einpacken.`);
    if (ev.outdoor.length && d.hi < 13) tips.push(short ? `${ev.outdoor.length === 1 ? "1 Ausflug ist" : ev.outdoor.length + " Ausflüge sind"} draußen: die Kinder eine Schicht wärmer anziehen als euch selbst.` : `Draußen ${ev.when}: ${ev.outdoor.length > 2 ? ev.outdoor.slice(0, 2).join(", ") + ` und ${ev.outdoor.length - 2} weitere` : ev.outdoor.join(" und ")}. Kinder frieren schnell, wenn sie vor dem Baum oder auf dem Eis stillstehen: eine Schicht wärmer als ihr selbst.`);
    else if (!ev.outdoor.length && ev.any) tips.push(`Die meisten Ausflüge ${ev.when} sind drinnen: Schichten, die sich leicht ausziehen lassen.`);
  }
  return { you, kids, tips };
}
function mdWearFr(d, ev, short) {
  const cold = d.feels !== null ? Math.min(d.feels, d.hi) : d.lo + (d.hi - d.lo) * 0.4, U = mdWxUnits(false), tips = [];
  const snow = d.sym && /snow|sleet/.test(d.sym.icon), wet = !snow && d.mm >= 0.5, night = wet && d.dayMm < d.mm * 0.3;
  const band = cold <= -7 ? 0 : cold <= 0 ? 1 : cold <= 5.5 ? 2 : cold <= 11 ? 3 : cold <= 18 ? 4 : 5;
  const you = ["Votre manteau le plus chaud, un bonnet, des gants et des bottes. Et aujourd’hui, on n’oublie pas l’écharpe.", "Le manteau d’hiver, le bonnet et les gants, avec une polaire en dessous.", "Un manteau chaud et un bonnet, et des gants dans le sac pour plus tard.", "Une polaire ou un pull de Noël sous une veste légère, c’est suffisant. Assortis, ils font les plus jolies photos.", "Une veste légère ou une polaire.", "Des couches légères, comme un pull de Noël. Le gros manteau peut rester à la maison."][band];
  const kids = short
    ? ["Combinaison de ski ou doudoune bien chaude, bonnet sur les oreilles, moufles et bottes.", "Doudoune, bonnet et moufles, avec une couche chaude en dessous.", "Une veste chaude sur une polaire, plus un bonnet et des gants.", "Une polaire ou une doudoune légère, avec un bonnet dans le sac.", "Un sweat ou une veste légère.", "Un t-shirt et une petite couche pour plus tard."][band]
    : ["Combinaison de ski ou leur doudoune la plus chaude, un bonnet qui couvre les oreilles, des moufles (avec une attache !), de grosses chaussettes et des bottes. Prévoyez une couverture pour la poussette.", "Doudoune, bonnet et moufles, avec une couche chaude en dessous. Les petites mains et les petits nez ont froid les premiers : glissez des moufles de rechange dans le sac.", "Une veste chaude sur une polaire, plus un bonnet et des gants. Misez sur les couches : vous les enlèverez dès que vous entrerez quelque part.", "Une polaire ou une doudoune légère, avec un bonnet dans le sac au cas où.", "Un sweat ou une veste légère à nouer autour de la taille.", "Un t-shirt et une petite couche pour plus tard."][band];
  const at = (h) => frTime(String(h).padStart(2, "0") + ":00");
  if (snow) tips.push(short ? "De la neige est annoncée : bottes de neige et moufles imperméables." : "De la neige est annoncée ! Bottes de neige et moufles imperméables, et une paire de chaussettes en plus dans le sac.");
  else if (wet && !night) tips.push(short ? "Pluie probable : imperméables, et bottes de pluie pour les enfants." : "Il va pleuvoir : prenez les imperméables et un parapluie, et la protection pluie de la poussette si vous en avez une. Des bottes de pluie pour les enfants vous éviteront les chaussettes trempées.");
  else if (night) tips.push(d.clears !== null ? `Il pleut tôt le matin mais ça devrait s’arrêter vers ${at(d.clears)} : des chaussures qui ne craignent pas les flaques pour tout le monde.` : short ? "La pluie de la nuit laisse des flaques : chaussures imperméables." : "La pluie de la nuit laisse des flaques le matin : des chaussures imperméables, c’est une bonne idée.");
  if (d.wind * 3.6 >= 29) tips.push(`Il y aura du vent${d.feels !== null ? `, avec un ressenti d’environ ${U.t(d.feels)}` : ""}. Une couche coupe-vent et un bonnet qui tient bien font toute la différence.`);
  if (ev) {
    const de = /^[aeiouéèh]/i.test(ev.when) ? "d’" + ev.when : "de " + ev.when;
    if (ev.evening && d.eve !== null && d.eve < d.hi - 2) tips.push(short ? `Le soir, il fait environ ${U.t(d.eve)}.` : `Une sortie en soirée ? La température descend à environ ${U.t(d.eve)}, alors prévoyez la couche en plus.`);
    if (ev.outdoor.length && d.hi < 13) tips.push(short ? `${ev.outdoor.length === 1 ? "1 sortie se passe" : ev.outdoor.length + " sorties se passent"} dehors : habillez les enfants d’une couche de plus que vous.` : `Dehors ${ev.when} : ${ev.outdoor.length > 2 ? ev.outdoor.slice(0, 2).join(", ") + ` et ${ev.outdoor.length - 2} autre${ev.outdoor.length > 3 ? "s" : ""}` : ev.outdoor.join(" et ")}. Les enfants ont vite froid quand ils attendent sans bouger devant un sapin ou sur la glace : habillez-les d’une couche de plus que vous.`);
    else if (!ev.outdoor.length && ev.any) tips.push(`La plupart des sorties ${de} sont en intérieur : des couches faciles à enlever.`);
  }
  return { you, kids, tips };
}
function mdWxUnits(us) {
  return us ? { t: (c) => Math.round(c * 9 / 5 + 32) + "°", w: (ms) => Math.round(ms * 2.23694) + " mph", p: (mm) => (mm < 0.25 ? "no rain" : (Math.round(mm / 25.4 * 10) / 10 || 0.1) + " in"), deg: "F" }
    : { t: (c) => Math.round(c) + "°", w: (ms) => Math.round(ms * 3.6) + " km/h", p: (mm) => (mm < 0.25 ? F("no rain", "pas de pluie", "kein Regen", "geen regen", "niente pioggia") : Math.round(mm) + " mm"), deg: "C" };
}
var MD_OUTDOOR = /tree lighting|lighting ceremony|skat|rink|parade|market|holiday fair|lights|light show|park|plaza|cruise|pier|menorah|village|garden|zoo|stroll|walk|square|carousel|outdoor/i;
var MD_INDOOR = /theat|museum|show|nutcracker|ballet|concert|chorus|spectacular|brunch|breakfast|library|hall|cinema|opera|carol(?!ousel)/i;
function mdOutdoor(c) { const t = mdText((c.name || "") + " " + (c.ty || "")); return MD_OUTDOOR.test(t) && !(MD_INDOOR.test(mdText(c.name || "")) && !/tree lighting|skat|rink|parade/i.test(t)); }
/* what to wear: a sentence or three, from the day's weather and its events */
/* what to wear, the way a mom would tell a friend: one line for you, one for the kids, then the tips that matter
   that day (rain, snow, wind, evening cold, outdoor events). Returns { you, kids, tips }. */
function mdWear(d, us, ev, short) {
  const F = (c) => c * 9 / 5 + 32, cold = F(d.feels !== null ? Math.min(d.feels, d.hi) : d.lo + (d.hi - d.lo) * 0.4), U = mdWxUnits(us), tips = [];
  const snow = d.sym && /snow|sleet/.test(d.sym.icon), wet = !snow && d.mm >= 0.5, night = wet && d.dayMm < d.mm * 0.3;
  const band = cold <= 20 ? 0 : cold <= 32 ? 1 : cold <= 42 ? 2 : cold <= 52 ? 3 : cold <= 65 ? 4 : 5;
  const you = ["Your warmest [[coat|coat]], a [[hat|hat]], [[gloves|gloves]] and boots. Don't skip the scarf today.", "Your winter [[coat|coat]], [[hat|hat]] and [[gloves|gloves]], with a [[fleece|fleece]] underneath.", "A warm [[coat|coat]] and a [[hat|hat]], and stick [[gloves|gloves]] in your bag for later.", "A [[fleece|fleece]] or a cozy [[sweat|matching Christmas sweatshirt]] under a light jacket is plenty. Matching ones make the best photos.", "A light jacket or a [[fleece|fleece]].", "Light layers, like a [[sweat|matching Christmas sweatshirt]]. Leave the heavy coat at home."][band];
  const kids = short
    ? ["Snowsuit or their warmest puffer, hat over the ears, mittens and boots.", "Puffer coat, hat and mittens, with a warm layer underneath.", "A warm jacket over a fleece, plus a hat and gloves.", "A fleece or light puffer, with a hat in the bag.", "A hoodie or light jacket.", "A T-shirt and a light layer for later."][band]
    : ["Snowsuit or their warmest puffer, a hat that covers the ears, mittens (clip them on!), thick socks and boots. Bring a blanket for the stroller.", "Puffer coat, hat and mittens with a warm layer underneath. Little hands and noses get cold first, so pack a spare pair of mittens.", "A warm jacket over a fleece, plus a hat and gloves. Layers are your friend, since you'll peel them off the minute you walk inside.", "A fleece or light puffer, with a hat tucked in the bag just in case.", "A hoodie or light jacket they can tie around their waist.", "A T-shirt and a light layer for later."][band];
  const at = (h) => mdShortTime(String(h).padStart(2, "0") + ":00");
  if (snow) tips.push(short ? "Snow's in the forecast: snow boots and waterproof mittens." : "Snow's in the forecast! Snow boots and waterproof mittens, and throw an extra pair of socks in the bag.");
  else if (wet && !night) tips.push(short ? "Rain's likely: rain jackets, and rain boots for the kids." : "It's going to be wet, so grab rain jackets and an umbrella, plus the stroller rain cover if you have one. Rain boots for the kids will save you from soggy socks.");
  else if (night) tips.push(d.clears !== null ? `It's raining early but should clear by ${at(d.clears)}, so puddle-proof shoes for everyone.` : short ? "Rain overnight means puddles, so waterproof shoes." : "Rain overnight means puddles in the morning, so waterproof shoes are a good call.");
  if (d.wind * 2.23694 >= 18) tips.push(`It'll be windy${d.feels !== null ? `, so it'll feel more like ${U.t(d.feels)}` : ""}. A windproof layer and a hat that stays on make a big difference.`);
  if (ev) {
    if (ev.evening && d.eve !== null && d.eve < d.hi - 2) tips.push(short ? `Evenings drop to about ${U.t(d.eve)}.` : `Heading to an evening event? It drops to about ${U.t(d.eve)}, so bring that extra layer.`);
    if (ev.outdoor.length && F(d.hi) < 55) tips.push(short ? `${ev.outdoor.length === 1 ? "1 event is" : ev.outdoor.length + " events are"} outdoors, so dress the kids one layer warmer than you.` : `Outdoors ${ev.when}: ${ev.outdoor.length > 2 ? ev.outdoor.slice(0, 2).join(", ") + ` and ${ev.outdoor.length - 2} more` : ev.outdoor.join(" and ")}. Kids get cold fast standing still at a tree lighting or out on the ice, so dress them one layer warmer than you.`);
    else if (!ev.outdoor.length && ev.any) tips.push(`Most of ${ev.when === "today" || ev.when === "tomorrow" ? ev.when + "'s" : ev.When + "'s"} picks are indoors, so wear layers you can peel off.`);
  }
  return { you, kids, tips };
}
var MD_OUTFITS = "/cutest-christmas-outfits-for-kids";
/* the shopping guides the advice points to; a tab opens with #mens, #womens (and for hats #cute, #funny, #couples) */
var MD_SHOP = {
  coat: { href: "/warm-christmas-coats-for-men-and-women", name: "Coats", tabs: [["mens", "Men's"], ["womens", "Women's"]] },
  gloves: { href: "/warm-christmas-gloves-for-men-and-women", name: "Gloves", tabs: [["mens", "Men's"], ["womens", "Women's"]] },
  hat: { href: "/christmas-hats-for-men-women-and-couples", name: "Hats", tabs: [["mens", "Men's"], ["womens", "Women's"], ["couples", "Couples"]] },
  fleece: { href: "/christmas-fleece-jackets-for-men-and-women", name: "Fleeces", tabs: [["mens", "Men's"], ["womens", "Women's"]] },
  sweat: { href: "/matching-christmas-sweatshirts-for-couples", name: "Matching sweatshirts", tabs: [] }
};
function mdShopKeys(t) { return [...new Set([...String(t).matchAll(/\[\[(\w+)\|/g)].map((m) => m[1]).filter((k) => MD_SHOP[k]))]; }
function mdShopHtml(t) { return mdEsc(t).replace(/\[\[(\w+)\|([^\]]+)\]\]/g, (m, k, w) => (MD_SHOP[k] ? `<a class="rtt-wx__shop" href="${MD_SHOP[k].href}" data-ag>${w}</a>` : w)); }
function mdShopText(t, md) { return String(t).replace(/\[\[(\w+)\|([^\]]+)\]\]/g, (m, k, w) => (md && MD_SHOP[k] ? `[${w}](${SITE_ORIGIN}${MD_SHOP[k].href})` : w)); }
function mdShopRow(keys) {
  if (!keys.length) return "";
  return `<span class="rtt-wx__look"><b>Shop the look</b>${keys.map((k) => { const x = MD_SHOP[k]; return `<span class="rtt-wx__lk"><a href="${x.href}" data-ag>${x.name}</a>${x.tabs.map((t) => `<a class="rtt-wx__tab" href="${x.href}#${t[0]}" data-ag>${t[1]}</a>`).join("")}</span>`; }).join("")}</span>`;
}
function mdWearHtml(w, outfits) { if (MD_IT) return `<p class="rtt-wx__wear"><b>Come vestirsi</b><span class="rtt-wx__who"><i>Voi</i>${mdEsc(w.you)}</span><span class="rtt-wx__who"><i>I bambini</i>${mdEsc(w.kids)}</span>${w.tips.length ? `<span class="rtt-wx__tip">${mdEsc(w.tips.join(" "))}</span>` : ""}</p>`; if (MD_NL) return `<p class="rtt-wx__wear"><b>Wat trek je aan?</b><span class="rtt-wx__who"><i>Jij</i>${mdEsc(w.you)}</span><span class="rtt-wx__who"><i>De kinderen</i>${mdEsc(w.kids)}</span>${w.tips.length ? `<span class="rtt-wx__tip">${mdEsc(w.tips.join(" "))}</span>` : ""}</p>`; if (MD_DE) return `<p class="rtt-wx__wear"><b>Was anziehen?</b><span class="rtt-wx__who"><i>Ihr</i>${mdEsc(w.you)}</span><span class="rtt-wx__who"><i>Die Kinder</i>${mdEsc(w.kids)}</span>${w.tips.length ? `<span class="rtt-wx__tip">${mdEsc(w.tips.join(" "))}</span>` : ""}</p>`; if (MD_FR) return `<p class="rtt-wx__wear"><b>Que porter</b><span class="rtt-wx__who"><i>Vous</i>${mdEsc(w.you)}</span><span class="rtt-wx__who"><i>Les enfants</i>${mdEsc(w.kids)}</span>${w.tips.length ? `<span class="rtt-wx__tip">${mdEsc(w.tips.join(" "))}</span>` : ""}</p>`; return `<p class="rtt-wx__wear"><b>What to wear</b><span class="rtt-wx__who"><i>You</i>${mdShopHtml(w.you)}</span>${outfits ? mdShopRow(mdShopKeys(w.you)) : ""}<span class="rtt-wx__who"><i>Kids</i>${mdEsc(w.kids)}${outfits ? ` <a class="rtt-wx__outfits" href="${MD_OUTFITS}" data-ag>See the cutest Christmas outfits for kids we recommend<span aria-hidden="true"> \u2192</span></a>` : ""}</span>${w.tips.length ? `<span class="rtt-wx__tip">${mdEsc(w.tips.join(" "))}</span>` : ""}</p>`; }
function mdWearText(w) { return `For you: ${mdShopText(w.you, true)} For the kids: ${w.kids}${w.tips.length ? " " + w.tips.join(" ") : ""}`; }
var MD_WX_ICON = {
  sun: '<circle cx="24" cy="24" r="9" fill="#f5b83d"/><g stroke="#f5b83d" stroke-width="3" stroke-linecap="round"><path d="M24 5v5M24 38v5M5 24h5M38 24h5M10.6 10.6l3.5 3.5M33.9 33.9l3.5 3.5M10.6 37.4l3.5-3.5M33.9 14.1l3.5-3.5"/></g>',
  partly: '<circle cx="18" cy="18" r="8" fill="#f5b83d"/><g stroke="#f5b83d" stroke-width="2.6" stroke-linecap="round"><path d="M18 3v4M3 18h4M7.4 7.4l2.8 2.8M28.6 7.4l-2.8 2.8"/></g><path d="M15 40h20a8 8 0 0 0 0-16 11 11 0 0 0-21 3 6.5 6.5 0 0 0 1 13z" fill="#e9e4dc" stroke="#b9b1a6" stroke-width="1.5"/>',
  cloud: '<path d="M12 38h24a9 9 0 0 0 0-18 12 12 0 0 0-23 3.5A7.3 7.3 0 0 0 12 38z" fill="#e9e4dc" stroke="#a79f94" stroke-width="1.6"/>',
  rain: '<path d="M12 30h24a8.5 8.5 0 0 0 0-17 11.5 11.5 0 0 0-22 3.3A6.9 6.9 0 0 0 12 30z" fill="#d9dde3" stroke="#8d97a3" stroke-width="1.6"/><g stroke="#3d7fd6" stroke-width="2.6" stroke-linecap="round"><path d="M16 35l-2 6M25 35l-2 6M34 35l-2 6"/></g>',
  snow: '<path d="M12 30h24a8.5 8.5 0 0 0 0-17 11.5 11.5 0 0 0-22 3.3A6.9 6.9 0 0 0 12 30z" fill="#e9eef4" stroke="#8d97a3" stroke-width="1.6"/><g fill="#7fb0e8"><circle cx="15" cy="37" r="2.4"/><circle cx="24" cy="41" r="2.4"/><circle cx="33" cy="37" r="2.4"/></g>',
  sleet: '<path d="M12 30h24a8.5 8.5 0 0 0 0-17 11.5 11.5 0 0 0-22 3.3A6.9 6.9 0 0 0 12 30z" fill="#e1e5ea" stroke="#8d97a3" stroke-width="1.6"/><path d="M17 35l-2 6M31 35l-2 6" stroke="#3d7fd6" stroke-width="2.6" stroke-linecap="round"/><circle cx="24" cy="39" r="2.4" fill="#7fb0e8"/>',
  fog: '<g stroke="#a79f94" stroke-width="3" stroke-linecap="round"><path d="M8 18h32M12 25h28M8 32h30M14 39h22"/></g>',
  storm: '<path d="M12 28h24a8.5 8.5 0 0 0 0-17 11.5 11.5 0 0 0-22 3.3A6.9 6.9 0 0 0 12 28z" fill="#cfd4db" stroke="#7d8793" stroke-width="1.6"/><path d="M25 30l-6 9h6l-3 7 9-11h-6l3-5z" fill="#f5b83d"/>'
};
function mdWxText(wx, o) {   // the same forecast and advice, as lines for the plain-text copy
  if (!wx) return "";
  const U = mdWxUnits(o.us), line = (k, d) => (d ? `- ${k}: ${d.sym ? d.sym.label : ""}, high ${U.t(d.hi)}${U.deg}, low ${U.t(d.lo)}${U.deg}, ${d.mm >= 0.25 ? "rain " + U.p(d.mm) + (d.clears !== null ? `, clearing by ${mdShortTime(String(d.clears).padStart(2, "0") + ":00")}` : "") : "no rain expected"}, wind ${U.w(d.wind)}. What to wear: ${mdWearText(mdWear(d, o.us, null))}` : "");
  const rows = [line(`${o.first}, ${mdLongNoYear(o.d0)}`, mdWxDay(wx, o.offMin, o.d0)).replace(/(For the kids: [^]*?)( (?:It's|It'll|Snow's|Rain|Heading|Outdoors|Most of)|$)/, (m, a, b) => `${a} See the cutest Christmas outfits for kids we recommend (${SITE_ORIGIN}${MD_OUTFITS}).${b}`), ...o.days.map((d) => line(mdLongNoYear(d), mdWxDay(wx, o.offMin, d)))].filter(Boolean);
  return rows.length ? `## Weather (forecast from MET Norway, yr.no)\n\n${rows.join("\n")}\n\n` : "";
}
function mdWxIcon(k) { return `<svg class="rtt-wx__i" viewBox="0 0 48 48" width="56" height="56" aria-hidden="true" focusable="false">${MD_WX_ICON[k] || MD_WX_ICON.cloud}</svg>`; }
/* the section: first day large with what to wear, the weekend days beside it */
function mdWxSection(wx, o) {
  if (!wx) return "";
  const { offMin, us, city, d0, first, days, label, ev0, evW, stamp } = o, U = mdWxUnits(us);
  const D0 = mdWxDay(wx, offMin, d0); if (!D0) return "";
  const meta = (d) => [d.mm >= 0.25 ? (d.sym && /snow|sleet/.test(d.sym.icon) ? F("Snow ", "Neige ", "Schnee ", "Sneeuw ", "Neve ") : F("Rain ", "Pluie ", "Regen ", "Regen ", "Pioggia ")) + U.p(d.mm) + (d.clears !== null ? F(`, clearing by ${mdShortTime(String(d.clears).padStart(2, "0") + ":00")}`, `, fin vers ${mdShortTime(String(d.clears).padStart(2, "0") + ":00")}`, `, endet gegen ${mdShortTime(String(d.clears).padStart(2, "0") + ":00")}`, `, droog vanaf ongeveer ${mdShortTime(String(d.clears).padStart(2, "0") + ":00")}`, `, smette verso le ${mdShortTime(String(d.clears).padStart(2, "0") + ":00")}`) : d.dayMm < d.mm * 0.3 ? F(", mostly overnight", ", surtout la nuit", ", vor allem nachts", ", vooral 's nachts", ", soprattutto di notte") : "") : F("No rain expected", "Pas de pluie prévue", "Kein Regen erwartet", "Geen regen verwacht", "Niente pioggia prevista"), F("Wind ", "Vent ", "Wind ", "Wind ", "Vento ") + U.w(d.wind), d.feels !== null && d.feels < d.lo + 3 ? F("Feels like ", "Ressenti ", "Gefühlt ", "Voelt als ", "Percepita ") + U.t(d.feels) : ""].filter(Boolean).join(" · ");
  const panel = (d, k, big, wear) => `<div class="rtt-wx__day${big ? " rtt-wx__day--main" : ""}"><p class="rtt-wx__k">${k}</p><div class="rtt-wx__row">${mdWxIcon(d.sym ? d.sym.icon : "cloud")}<div><p class="rtt-wx__t">${U.t(d.hi)}<span> / ${U.t(d.lo)}</span></p><p class="rtt-wx__c">${d.sym ? wxL(d.sym.label) : ""}${d.coarse ? `<span class="rtt-wx__ish">${F(" (early forecast)", " (prévision lointaine)", " (frühe Prognose)", " (vroege verwachting)", " (previsione a lungo termine)")}</span>` : ""}</p></div></div><p class="rtt-wx__m">${meta(d)}</p>${mdWearHtml(wear, big)}</div>`;
  const WD = days.map((d) => mdWxDay(wx, offMin, d));
  const wdN = (x) => (MD_FR ? frCap(FR_WDL[mdDate(x).getUTCDay()]) : MD_DE ? DE_WDL[mdDate(x).getUTCDay()] : MD_NL ? NL_WDL[mdDate(x).getUTCDay()] : MD_IT ? frCap(IT_WDL[mdDate(x).getUTCDay()]) : MD_WDL[mdDate(x).getUTCDay()]), noWd = (x) => mdLongNoYear(x).replace(MD_FR ? /^\S+ / : MD_DE ? /^\S+, / : MD_NL || MD_IT ? /^\S+ / : /^[A-Za-z]+, /, ""), wear = (d, ev, sh) => (MD_FR ? mdWearFr(d, ev, sh) : MD_DE ? mdWearDe(d, ev, sh) : MD_NL ? mdWearNl(d, ev, sh) : MD_IT ? mdWearIt(d, ev, sh) : mdWear(d, us, ev, sh));
  const side = WD.map((d, i) => d ? panel(d, `${days.length > 1 ? wdN(days[i]) : mdLabel(label)} <span>${noWd(days[i])}</span>`, false, wear(d, evW[i], true)) : `<div class="rtt-wx__day rtt-wx__day--na"><p class="rtt-wx__k">${wdN(days[i])} <span>${noWd(days[i])}</span></p><p class="rtt-wx__m">${F("The forecast reaches this day soon. Check back in a day or two.", "La prévision pour ce jour arrive bientôt. Revenez d’ici un jour ou deux.", "Die Vorhersage für diesen Tag kommt bald. Schaut in ein, zwei Tagen wieder vorbei.", "De verwachting voor deze dag komt binnenkort. Kijk over een dag of twee nog eens.", "La previsione per questo giorno arriva presto. Ripassate tra un giorno o due.")}</p></div>`).join("");
  const ua = Date.parse((wx.properties.meta || {}).updated_at || ""), upd = isFinite(ua) ? (() => { const t = new Date(ua + offMin * 60000); return (t.toISOString().slice(0, 10) === d0 ? "" : noWd(t.toISOString().slice(0, 10)) + F(" ", " à ", " um ", " om ", " alle ")) + mdClock(t.getUTCHours() * 60 + t.getUTCMinutes()); })() : "";
  if (MD_IT) return `<section class="rtt-wx" aria-labelledby="wk-wx"><div class="rtt-wx__hd"><h2 class="rtt-wx__h" id="wk-wx">Meteo ${itA(city)} ${first.toLowerCase()} e ${label === "Next weekend" ? "il prossimo weekend" : label === "Tomorrow" ? "domani" : "questo weekend"}</h2><p class="rtt-wx__src">Previsioni di <a href="https://www.met.no/en" rel="noopener" target="_blank">MET Norway</a> (yr.no)${upd ? `, aggiornate ${/^\d/.test(upd) ? "alle " : ""}${upd}` : ""}, in °C</p></div><div class="rtt-wx__grid">${panel(D0, `${first} <span>${mdLongNoYear(d0)}</span>`, true, wear(D0, ev0))}${side}</div></section>`;
  if (MD_NL) return `<section class="rtt-wx" aria-labelledby="wk-wx"><div class="rtt-wx__hd"><h2 class="rtt-wx__h" id="wk-wx">Het weer in ${city} ${first.toLowerCase()} en ${label === "Next weekend" ? "volgend weekend" : label === "Tomorrow" ? "morgen" : "dit weekend"}</h2><p class="rtt-wx__src">Verwachting van <a href="https://www.met.no/en" rel="noopener" target="_blank">MET Norway</a> (yr.no)${upd ? `, bijgewerkt ${/^\d/.test(upd) ? "om " : "op "}${upd}` : ""}, in °C</p></div><div class="rtt-wx__grid">${panel(D0, `${first} <span>${mdLongNoYear(d0)}</span>`, true, wear(D0, ev0))}${side}</div></section>`;
  if (MD_DE) return `<section class="rtt-wx" aria-labelledby="wk-wx"><div class="rtt-wx__hd"><h2 class="rtt-wx__h" id="wk-wx">Wetter in ${city} ${first.toLowerCase()} und ${label === "Next weekend" ? "am nächsten Wochenende" : label === "Tomorrow" ? "morgen" : "am Wochenende"}</h2><p class="rtt-wx__src">Vorhersage von <a href="https://www.met.no/en" rel="noopener" target="_blank">MET Norway</a> (yr.no)${upd ? `, aktualisiert ${/^\d/.test(upd) ? "um " : "am "}${upd}` : ""}, in °C</p></div><div class="rtt-wx__grid">${panel(D0, `${first} <span>${mdLongNoYear(d0)}</span>`, true, wear(D0, ev0))}${side}</div></section>`;
  if (MD_FR) return `<section class="rtt-wx" aria-labelledby="wk-wx"><div class="rtt-wx__hd"><h2 class="rtt-wx__h" id="wk-wx">Météo ${frA(city)} ${first.toLowerCase()} et ${label === "Next weekend" ? "le week-end prochain" : label === "Tomorrow" ? "demain" : "ce week-end"}</h2><p class="rtt-wx__src">Prévisions de <a href="https://www.met.no/en" rel="noopener" target="_blank">MET Norway</a> (yr.no)${upd ? `, mises à jour ${/^\d/.test(upd) ? "à " : "le "}${upd}` : ""}, en °C</p></div><div class="rtt-wx__grid">${panel(D0, `${first} <span>${mdLongNoYear(d0)}</span>`, true, wear(D0, ev0))}${side}</div></section>`;
  return `<section class="rtt-wx" aria-labelledby="wk-wx"><div class="rtt-wx__hd"><h2 class="rtt-wx__h" id="wk-wx">Weather in ${city} ${first.toLowerCase()} and ${label === "Next weekend" ? "next weekend" : label === "Tomorrow" ? "tomorrow" : "this weekend"}</h2><p class="rtt-wx__src">Forecast from <a href="https://www.met.no/en" rel="noopener" target="_blank">MET Norway</a> (yr.no)${upd ? `, updated ${upd}` : ""}, in °${U.deg}</p></div><div class="rtt-wx__grid">${panel(D0, `${first} <span>${mdLongNoYear(d0)}</span>`, true, mdWear(D0, us, ev0))}${side}</div></section>`;
}
var MD_WX_CSS = `.rtt-wx{margin:4px 0 18px;padding:18px 18px 16px;border-radius:18px;background:linear-gradient(180deg,#eef4fb 0%,#f8fafc 100%);border:1px solid #dbe6f2}
.rtt-wx__hd{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:2px 12px;margin:0 0 12px}
.rtt-post.rtt-post .rtt-wk .rtt-wx__h{margin:0!important;font:600 clamp(19px,3vw,22px)/1.25 "Fraunces",Georgia,serif!important;color:#1d2a3a}
.rtt-post.rtt-post .rtt-wk .rtt-wx__src{margin:0!important;font:600 12px/1.4 "Nunito",sans-serif!important;color:#6a7686}
.rtt-post .rtt-wk .rtt-wx__src a{color:#3d6fb0!important}
.rtt-wx__grid{display:grid;grid-template-columns:minmax(0,1.3fr) repeat(2,minmax(0,1fr));gap:12px;align-items:start}
.rtt-wx__grid:has(> :nth-child(2):last-child){grid-template-columns:minmax(0,1.3fr) minmax(0,1fr)}
.rtt-wx__day--main{border:2px solid #9fc0e6;box-shadow:0 10px 24px -20px rgba(29,42,58,.6)}
.rtt-wx__day{min-width:0;padding:14px 16px;border-radius:14px;background:#fff;border:1px solid #e1e9f2}
.rtt-post.rtt-post .rtt-wk .rtt-wx__k{margin:0 0 6px!important;font:800 14px/1.3 "Nunito",sans-serif!important;color:#1d2a3a}
.rtt-post.rtt-post .rtt-wk .rtt-wx__k span{font-weight:600;color:#6a7686}
.rtt-wx__row{display:flex;align-items:center;gap:10px}
.rtt-wx__i{flex:none}.rtt-wx__day:not(.rtt-wx__day--main) .rtt-wx__i{width:42px;height:42px}
.rtt-post.rtt-post .rtt-wk .rtt-wx__t{margin:0!important;font:600 30px/1 "Fraunces",Georgia,serif!important;color:#1d2a3a}
.rtt-post.rtt-post .rtt-wk .rtt-wx__day:not(.rtt-wx__day--main) .rtt-wx__t{font-size:22px!important}
.rtt-post.rtt-post .rtt-wk .rtt-wx__t span{font-size:.62em;color:#6a7686}
.rtt-post.rtt-post .rtt-wk .rtt-wx__c{margin:3px 0 0!important;font:700 14px/1.3 "Nunito",sans-serif!important;color:#33475e}
.rtt-wx__ish{font-weight:600;color:#5f6b7a}
.rtt-post.rtt-post .rtt-wk .rtt-wx__m{margin:8px 0 0!important;font:600 13px/1.45 "Nunito",sans-serif!important;color:#55657a}
.rtt-post.rtt-post .rtt-wk .rtt-wx__wear{margin:10px 0 0!important;padding:10px 12px;border-radius:10px;background:#f4f8fd;font:400 14px/1.5 "Nunito",sans-serif!important;color:#2b3a4c}
.rtt-post.rtt-post .rtt-wk .rtt-wx__day:not(.rtt-wx__day--main) .rtt-wx__wear{font-size:13px!important}
.rtt-wx__who{display:block;margin:4px 0 0}.rtt-wx__who i{display:inline-block;min-width:38px;margin-right:6px;padding:1px 7px;border-radius:999px;background:#dfeaf7;color:#2d5a91;font:800 11px/1.5 "Nunito",sans-serif;font-style:normal;text-align:center;letter-spacing:.04em;text-transform:uppercase;vertical-align:1px}
.rtt-post.rtt-post .rtt-wk a.rtt-wx__shop{color:#2d5a91!important;font-weight:700;text-decoration:underline!important;text-decoration-color:rgba(45,90,145,.4)!important;text-decoration-thickness:1.5px!important;text-underline-offset:3px}
.rtt-post.rtt-post .rtt-wk a.rtt-wx__shop:hover{color:#b8443a!important;text-decoration-color:#b8443a!important}
.rtt-wx__look{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;margin:8px 0 2px}
.rtt-wx__look>b{margin:0!important;font-size:10.5px!important}
.rtt-wx__lk{display:inline-flex;flex-wrap:wrap;max-width:100%;align-items:center;gap:0;border:1px solid #c9d8ea;border-radius:14px;background:#fff;overflow:hidden;font:800 12px/1 "Nunito",sans-serif}
.rtt-post.rtt-post .rtt-wk .rtt-wx__lk a{padding:6px 8px;color:#1d2a3a!important;text-decoration:none!important;white-space:nowrap}
.rtt-post.rtt-post .rtt-wk .rtt-wx__lk a.rtt-wx__tab{border-left:1px solid #e1e9f2;color:#2d5a91!important;font-weight:700}
.rtt-post.rtt-post .rtt-wk .rtt-wx__lk a:hover{background:#eef4fb}
.rtt-post.rtt-post .rtt-wk a.rtt-wx__outfits{display:inline;color:#b8443a!important;font-weight:800;text-decoration:underline!important;text-decoration-thickness:1.5px!important;text-underline-offset:3px}
.rtt-post.rtt-post .rtt-wk a.rtt-wx__outfits:hover{color:#8e1f28!important}
.rtt-wx__tip{display:block;margin:8px 0 0;padding-top:8px;border-top:1px dashed #c9d8ea}
.rtt-wx__wear b{display:block;margin:0 0 2px;font-weight:800;font-size:11.5px;letter-spacing:.08em;text-transform:uppercase;color:#3d6fb0}
@media (max-width:820px){.rtt-wx__grid,.rtt-wx__grid:has(> :nth-child(2):last-child){grid-template-columns:repeat(2,minmax(0,1fr))}.rtt-wx__day--main{grid-column:1/-1}}
@media (max-width:520px){.rtt-wx{padding:14px 12px}.rtt-wx__grid,.rtt-wx__grid:has(> :nth-child(2):last-child){grid-template-columns:minmax(0,1fr)}}`;
var MD_WK_LAUNCH = "2026-11-30";
/* Google Discover (Nov 30 2026): each today page gets its own large lead image, made from the Canva event-card
   template by images-worker/pipeline/render.py and stored in R2 (bucket rally-event-images, events/) beside the
   event images, so rtt-images serves it at /img/events/<city-slug>-this-weekend-16x9.jpg (1200x675) and
   /img/events/<city-slug>-this-weekend.jpg (1200x800). */
var MD_WK_IMG = new Set([...MD_PAGES].filter(mdHasWk));   // every switched-on city has its today-page image set (Nov 30 2026: NYC + waves 1, 2 and 3)
function mdWkImg(base) {
  if (!MD_WK_IMG.has(base)) return null;
  // same files and D1 record (rtt_event_images, slug "<city>/this-weekend") as the event images, so the page is
  // also in /event-image-sitemap.xml; the file name carries the year so a new season never meets an old cached copy
  const u = SITE_ORIGIN + "/img/events/christmas-events-" + base.split("/").pop() + "-today-this-weekend-2026";
  return { wide: { url: u + "-16x9.jpg", w: 1200, h: 675 }, social: { url: u + ".jpg", w: 1200, h: 800 }, more: [{ url: u + "-4x3.jpg", w: 1200, h: 900 }, { url: u + "-1x1.jpg", w: 1200, h: 1200 }] };
}
/* every page this Worker serves allows large image and video previews (Google Discover and Search) */
var MD_ROBOTS = "max-image-preview:large, max-snippet:-1, max-video-preview:-1";
function mdRobots(html) {
  const a = html.indexOf("</head>"); if (a < 0) return html;
  let head = html.slice(0, a), seen = false;
  head = head.replace(/<meta name="robots" content="([^"]*)"\s*\/?>/gi, (m, c) => { seen = true;
    const add = ["max-image-preview:large", "max-snippet:-1", "max-video-preview:-1"].filter((d) => !new RegExp(d.split(":")[0], "i").test(c));
    return add.length ? `<meta name="robots" content="${c ? c + ", " : ""}${add.join(", ")}">` : m; });
  if (!seen) head += `<meta name="robots" content="${MD_ROBOTS}">\n`;
  head = head.replace(/<meta name="twitter:card" content="summary"\s*\/?>/, '<meta name="twitter:card" content="summary_large_image"/>');
  return head + html.slice(a);
}
function mdWkSchema(o) {
  const { html, url, canon, cityT, h1, stamp, P, W, L0, LW, qa, sum } = o, more = (o.more || []).map((l) => SITE_ORIGIN + l.href);
  const meta = (p) => mdText((html.match(new RegExp(`<meta (?:property|name|itemprop)="${p}" content="([^"]*)"`)) || [])[1] || "");
  const lat = parseFloat(meta("og:latitude")), lng = parseFloat(meta("og:longitude")), img = meta("og:image").replace(/^http:\/\//, "https://");
  const city = { "@type": "City", name: cityT, ...(isFinite(lat) && isFinite(lng) && (lat || lng) ? { geo: { "@type": "GeoCoordinates", latitude: lat, longitude: lng } } : {}) };
  const yr = P.d0.slice(0, 4), id = (h) => ({ "@id": url + h }), site = (h) => ({ "@id": SITE_ORIGIN + "/" + h });
  return [
    { "@type": "CollectionPage", "@id": url, url, name: h1, headline: h1, description: sum, inLanguage: MD_LOC,
      datePublished: MD_PUB.has(canon.replace(/^https?:\/\/[^/]+/, "")) ? MD_PUB_FR : MD_WK_LAUNCH, dateModified: stamp, isPartOf: site("#website"), publisher: site("#org"), author: site("#kelsey"),
      about: { "@type": "Thing", name: F(`Christmas events in ${cityT} for kids, families and couples`, `Sorties de Noël ${frA(cityT)} avec les enfants, en famille et en amoureux`, `Weihnachten ${frA(cityT)} mit Kindern, für Familien und Paare`, `Kerst ${frA(cityT)} met kinderen, voor gezinnen en stelletjes`, `Natale ${frA(cityT)} con i bambini, per famiglie e coppie`) },
      audience: [{ "@type": "PeopleAudience", audienceType: "Families with children" }, { "@type": "PeopleAudience", audienceType: "Couples" }, { "@type": "PeopleAudience", audienceType: "Adults" }], contentLocation: city, spatialCoverage: city,
      ...(o.img ? { primaryImageOfPage: { "@id": url + "#image" }, image: [o.img.wide, o.img.social, ...(o.img.more || [])].map((x, i) => ({ "@type": "ImageObject", ...(i ? {} : { "@id": url + "#image" }), url: x.url, contentUrl: x.url, width: x.w, height: x.h,
          caption: F(`Christmas events for kids in ${cityT} this weekend`, `Sorties de Noël ${frA(cityT)} ce week-end`, `Weihnachtsausflüge ${frA(cityT)} an diesem Wochenende`, `Kerstuitjes ${frA(cityT)} dit weekend`, `Eventi di Natale ${frA(cityT)} questo weekend`), creditText: "Rally Takes the Train", creator: site("#org"), copyrightNotice: `© ${yr} Rally Takes the Train` })), thumbnailUrl: o.img.wide.url }
        : img ? { primaryImageOfPage: { "@type": "ImageObject", url: img }, image: img } : {}),
      breadcrumb: id("#breadcrumb"), mainEntity: [id("#today"), id("#weekend")], hasPart: [id("#today"), id("#weekend"), id("#qa")],
      relatedLink: [canon, SITE_ORIGIN + MD_LIVE_URL, ...more, ...(MD_FR || MD_DE || MD_NL || MD_IT ? [] : [SITE_ORIGIN + MD_OUTFITS, ...Object.values(MD_SHOP).map((x) => SITE_ORIGIN + x.href)])], significantLink: [canon, SITE_ORIGIN + MD_LIVE_URL],
      keywords: MD_IT ? [`cosa fare questo weekend a ${cityT}`, `Natale ${cityT} oggi`, `mercatini di Natale ${cityT} questo weekend`, `cosa fare con i bambini a ${cityT} nel weekend`, `Natale con i bambini ${cityT}`, `eventi di Natale gratis ${cityT}`, `Natale ${cityT} ${yr}`].join(", ") : MD_NL ? [`wat te doen dit weekend in ${cityT}`, `kerst ${cityT} vandaag`, `kerstmarkt ${cityT} dit weekend`, `uitjes met kinderen ${cityT} dit weekend`, `kerst met kinderen ${cityT}`, `gratis kerstuitjes ${cityT}`, `kerst ${cityT} ${yr}`].join(", ") : MD_DE ? [`was tun am Wochenende in ${cityT}`, `Weihnachten ${cityT} heute`, `Weihnachtsmarkt ${cityT} am Wochenende`, `Ausflüge mit Kindern ${cityT} am Wochenende`, `Weihnachten ${cityT} mit Kindern`, `kostenlose Weihnachtsausflüge ${cityT}`, `Weihnachten ${cityT} ${yr}`].join(", ") : MD_FR ? [`que faire ce week-end ${frA(cityT)}`, `sortie Noël ${cityT} ce week-end`, `Noël ${cityT} aujourd’hui`, `marché de Noël ${cityT} ce week-end`, `que faire avec les enfants ${frA(cityT)} ce week-end`, `sortie en amoureux ${frA(cityT)} Noël`, `sorties gratuites Noël ${cityT}`, `Noël ${cityT} ${yr}`].join(", ") : [`Christmas events in ${cityT} today and this weekend`, `Christmas events ${cityT} today`, `Christmas events ${cityT} this weekend`, `Christmas events near me`, `things to do with kids in ${cityT} this weekend`, `Christmas date ideas ${cityT}`, `free Christmas events ${cityT}`, `Christmas ${cityT} ${yr}`].join(", "),
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".rtt-wk__h1", ".rtt-ag__sum", ".rtt-wk__a"] } },
    { "@type": "BreadcrumbList", "@id": url + "#breadcrumb", itemListElement: MD_IT ? [{ "@type": "ListItem", position: 1, name: "Natale in Italia", item: SITE_ORIGIN + "/christmas-events/natale-con-i-bambini-italia" }, { "@type": "ListItem", position: 2, name: `Natale ${itA(cityT)}`, item: canon }, { "@type": "ListItem", position: 3, name: "Oggi e questo weekend", item: url }] : MD_NL ? [{ "@type": "ListItem", position: 1, name: NL_HUB[nlCountry(canon)][1], item: SITE_ORIGIN + NL_HUB[nlCountry(canon)][0] }, { "@type": "ListItem", position: 2, name: `Kerst in ${cityT}`, item: canon }, { "@type": "ListItem", position: 3, name: "Vandaag en dit weekend", item: url }] : MD_DE ? [{ "@type": "ListItem", position: 1, name: DE_HUB[deCountry(canon)][1], item: SITE_ORIGIN + DE_HUB[deCountry(canon)][0] }, { "@type": "ListItem", position: 2, name: `Weihnachten in ${cityT}`, item: canon }, { "@type": "ListItem", position: 3, name: "Heute und am Wochenende", item: url }] : MD_FR ? [{ "@type": "ListItem", position: 1, name: frC().name, item: SITE_ORIGIN + frC().hub }, { "@type": "ListItem", position: 2, name: `Noël ${frA(cityT)}`, item: canon }, { "@type": "ListItem", position: 3, name: "Aujourd’hui et ce week-end", item: url }] : [{ "@type": "ListItem", position: 1, name: "Christmas events for kids", item: SITE_ORIGIN + "/christmas-events-for-kids" }, { "@type": "ListItem", position: 2, name: `Christmas events for kids in ${cityT}`, item: canon }, { "@type": "ListItem", position: 3, name: "Today and this weekend", item: url }] },
    { "@type": "ItemList", "@id": url + "#today", name: F(`Christmas events in ${cityT} on ${mdLongNoYear(P.d0)}, ${yr}`, `Sorties de Noël ${frA(cityT)} le ${mdLongNoYear(P.d0)} ${yr}`, `Weihnachtsausflüge ${frA(cityT)} am ${mdLongNoYear(P.d0)} ${yr}`, `Kerstuitjes ${frA(cityT)} op ${mdLongNoYear(P.d0)} ${yr}`, `Eventi di Natale ${frA(cityT)} ${mdLongNoYear(P.d0)} ${yr}`), itemListOrder: "https://schema.org/ItemListOrderAscending", numberOfItems: L0.length, itemListElement: L0 },
    { "@type": "ItemList", "@id": url + "#weekend", name: F(`Christmas events in ${cityT}: ${P.days.map(mdLongNoYear).join(" and ")}, ${P.days[0].slice(0, 4)}`, `Sorties de Noël ${frA(cityT)} : ${P.days.map(mdLongNoYear).join(" et ")} ${P.days[0].slice(0, 4)}`, `Weihnachtsausflüge ${frA(cityT)}: ${P.days.map(mdLongNoYear).join(" und ")} ${P.days[0].slice(0, 4)}`, `Kerstuitjes ${frA(cityT)}: ${P.days.map(mdLongNoYear).join(" en ")} ${P.days[0].slice(0, 4)}`, `Eventi di Natale ${frA(cityT)}: ${P.days.map(mdLongNoYear).join(" e ")} ${P.days[0].slice(0, 4)}`), itemListOrder: "https://schema.org/ItemListOrderAscending", numberOfItems: LW.length, itemListElement: LW },
    { "@type": "FAQPage", "@id": url + "#qa", url: url + "#wk-qa", name: F(`Christmas events in ${cityT}: quick answers`, `Noël ${frA(cityT)} : en bref`, `Weihnachten ${frA(cityT)}: kurz und knapp`, `Kerst ${frA(cityT)}: kort antwoord`, `Natale ${frA(cityT)}: in breve`), isPartOf: { "@id": url }, inLanguage: MD_LOC, dateModified: stamp,
      mainEntity: qa.map((q) => ({ "@type": "Question", name: q[0], acceptedAnswer: { "@type": "Answer", text: q[1] } })) }
  ];
}
function mdWeekendPage(html, base, sv, wx) { return mdWithLang(mdLangOf(html, base), () => mdWeekendPage0(html, base, sv, wx)); }
function mdWeekendPage0(html, base, sv, wx) {
  const L = mdLocalNow(html), day = L ? L.day : refToday(), nm = L ? L.mins : 12 * 60;
  const A = mdAgendaData(html, day, nm); if (!A) return null;
  const P = A.P, find = mdEvIndex(html), canon = mdCanon(html) || SITE_ORIGIN + base, url = canon + MD_WK, cityT = mdText(A.city);
  const stamp = `${day}T${String(Math.floor(nm / 60)).padStart(2, "0")}:${String(nm % 60).padStart(2, "0")}${L ? L.off : ""}`;
  const short = (((html.match(/<title>([^<]*?) Christmas Events/) || [])[1]) || cityT).trim();
  const first = A.first, fl = first.toLowerCase(), liveToday = !P.tomorrow;
  const N = (k, w) => `${mdEvN(k)} ${w}`, aC = frA(A.city);
  const planData = {}, list = (xs, d, live) => (xs.length ? `<ul class="rtt-ag__list rtt-wk__list" role="list">${xs.map((x) => mdWkRow(x, d, live, find, planData)).join("")}</ul>` : "");
  const lastDay = (c) => (c.cal.d || []).reduce((m, r) => { const e = r[3] && r[3] > r[0] ? r[3] : r[0]; return /^\d{4}-\d{2}-\d{2}$/.test(e || "") && e > m ? e : m; }, "");
  const upN = A.cards.filter((c) => !c.past && (!lastDay(c) || lastDay(c) >= day)).length;
  // first day
  let body = `<section class="rtt-wk__sec" id="today" aria-labelledby="wk-today"${liveToday ? " data-live" : ""}><h2 class="rtt-wk__h2" id="wk-today">${first} <span>${mdLongNoYear(P.d0)}</span></h2>`
    + (A.ids0.size ? `<p class="rtt-ag__n">${N(A.ids0.size, P.tomorrow ? F("tomorrow", "demain", "morgen", "morgen", "domani") : P.finished ? F("still to come today", "encore à venir aujourd’hui", "heute noch", "vandaag nog", "ancora oggi") : F("today", "aujourd’hui", "heute", "vandaag", "oggi"))}${A.free0 ? `, ${mdFreeN(A.free0)}` : ""}</p>` + list(P.D0.timed, P.d0, liveToday) + (P.D0.runs.length ? (P.D0.timed.length ? `<h3 class="rtt-ag__wd">${F(`Also open ${fl}`, `À voir aussi ${fl}`, `Außerdem ${fl} geöffnet`, `Ook ${fl} open`, `Aperti anche ${fl}`)}</h3>` : "") + list(P.D0.runs, P.d0, liveToday) : "") : `<p class="rtt-ag__n">${F(`Nothing on our list ${fl}.`, `Rien sur notre liste ${fl}.`, `${frCap(fl)} steht nichts auf unserer Liste.`, `${frCap(fl)} staat er niets op onze lijst.`, `${frCap(fl)} non c’è niente nella nostra lista.`)}</p>`)
    + (P.finished ? `<p class="rtt-ag__more">${MD_IT ? (P.finished === 1 ? "1 evento di oggi è già finito." : P.finished + " eventi di oggi sono già finiti.") : MD_NL ? (P.finished === 1 ? "1 uitje van vandaag is al voorbij." : P.finished + " uitjes van vandaag zijn al voorbij.") : MD_DE ? (P.finished === 1 ? "1 Ausflug von heute ist schon vorbei." : P.finished + " Ausflüge von heute sind schon vorbei.") : MD_FR ? (P.finished === 1 ? "1 sortie plus tôt aujourd’hui est terminée." : P.finished + " sorties plus tôt aujourd’hui sont terminées.") : `${N(P.finished, "earlier today")} ${P.finished === 1 ? "has" : "have"} finished.`}</p>` : "") + `</section>`;
  // the weekend (or tomorrow / Sunday)
  const W = A.W, bothIds = new Set(A.both.map((x) => x.c.id));
  body += `<section class="rtt-wk__sec" id="weekend" aria-labelledby="wk-weekend"><h2 class="rtt-wk__h2" id="wk-weekend">${mdLabel(P.label)} <span>${MD_FR ? mdDaysFr(P.days) : MD_DE ? mdDaysDe(P.days) : MD_NL ? mdDaysNl(P.days) : MD_IT ? mdDaysIt(P.days) : P.days.map(mdLongNoYear).join(" and ")}</span></h2>`
    + (A.wAll.size ? `<p class="rtt-ag__n">${N(A.wAll.size, P.label === "Tomorrow" ? F("tomorrow", "demain", "morgen", "morgen", "domani") : P.label === "Also this weekend" ? F("on Sunday", "dimanche", "am Sonntag", "op zondag", "domenica") : P.label === "Next weekend" && MD_FR ? "le week-end prochain" : P.label === "Next weekend" && MD_DE ? "am nächsten Wochenende" : P.label === "Next weekend" && MD_NL ? "volgend weekend" : P.label === "Next weekend" && MD_IT ? "il prossimo weekend" : F("this weekend", "ce week-end", "an diesem Wochenende", "dit weekend", "questo weekend"))}${A.wFree ? `, ${mdFreeN(A.wFree)}` : ""}</p>` : `<p class="rtt-ag__n">${F("Nothing on our list yet.", "Rien sur notre liste pour l’instant.", "Noch nichts auf unserer Liste.", "Nog niets op onze lijst.", "Ancora niente nella nostra lista.")}</p>`)
    + W.map((w) => { const solo = w.runs.filter((x) => !bothIds.has(x.c.id)); return (W.length > 1 ? `<h3 class="rtt-wk__h3" id="d${w.d}">${mdLongNoYear(w.d)}</h3>` : `<span id="d${w.d}"></span>`) + list(w.timed, w.d, false) + (solo.length ? `<h4 class="rtt-ag__wd">${F(`Also open ${W.length > 1 ? "that day" : ""}`, `À voir aussi${W.length > 1 ? " ce jour-là" : ""}`, `Außerdem${W.length > 1 ? " an diesem Tag" : ""} geöffnet`, `Ook open${W.length > 1 ? " die dag" : ""}`, `Aperti anche${W.length > 1 ? " quel giorno" : ""}`)}</h4>` + list(solo, w.d, false) : "") + (!w.timed.length && !solo.length ? `<p class="rtt-ag__n">${A.both.length ? F("Nothing else that day on our list: see the events open all weekend below.", "Rien de plus ce jour-là sur notre liste : voir plus bas les sorties ouvertes tout le week-end.", "An diesem Tag sonst nichts auf unserer Liste: weiter unten stehen die Ausflüge, die das ganze Wochenende geöffnet sind.", "Verder niets op onze lijst die dag: hieronder staan de uitjes die het hele weekend open zijn.", "Nient’altro quel giorno nella nostra lista: più in basso trovate gli eventi aperti tutto il weekend.") : F("Nothing on our list that day yet.", "Rien de prévu ce jour-là sur notre liste pour l’instant.", "Für diesen Tag steht noch nichts auf unserer Liste.", "Voor die dag staat nog niets op onze lijst.", "Per quel giorno non c’è ancora niente nella nostra lista.")}</p>` : ""); }).join("")
    + (A.both.length ? `<h3 class="rtt-wk__h3" id="open">${W.length > 1 ? F("Open all weekend", "Tout le week-end", "Das ganze Wochenende", "Het hele weekend", "Tutto il weekend") : F("Also open", "À voir aussi", "Außerdem geöffnet", "Ook open", "Aperti anche")}</h3>` + list(A.both, W[0].d, false) : "") + `</section>`;
  // quick answers, written from the same lists
  const names = (xs, k) => [...new Map(xs.map((x) => [x.c.id, mdText(x.c.name)])).values()].slice(0, k);
  const join = (a) => (a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + F(" and ", " et ", " und ", " en ", " e ") + a[a.length - 1]);
  const freeW = [...A.wAll.values()].filter((c) => c.free).map((c) => mdText(c.name)).slice(0, 4);
  const wkFr = P.label === "Next weekend" ? "le week-end prochain" : "ce week-end";
  const wkDe = P.label === "Next weekend" ? "am nächsten Wochenende" : "an diesem Wochenende";
  const wkNl = P.label === "Next weekend" ? "volgend weekend" : "dit weekend";
  const wkIt = P.label === "Next weekend" ? "il prossimo weekend" : "questo weekend";
  const qa = MD_IT ? [
    [`Cosa fare ${fl.toLowerCase()} per Natale ${aC}?`, mdText(A.sum)],
    [`Cosa fare ${aC} ${wkIt}?`, A.wAll.size ? `${frCap(mdEvN(A.wAll.size))} ${P.days.length > 1 ? mdDaysIt(P.days) : mdLongNoYear(P.days[0])}${A.wFree ? `, di cui ${mdFreeN(A.wFree)}` : ""}, tra cui ${join(names([...W.flatMap((w) => w.timed), ...A.both], 4))}.` : "Ancora niente nella nostra lista."],
    [`Ci sono eventi di Natale gratis ${aC} ${wkIt}?`, freeW.length ? `Sì: ${join(freeW)}${A.wFree > freeW.length ? ` e altri ${A.wFree - freeW.length}` : ""}. Toccate «Solo gratis» qui sopra per vedere solo quelli.` : "Per il weekend non c’è ancora niente di gratis nella nostra lista."]
  ] : MD_NL ? [
    [`Wat is er ${fl.toLowerCase()} te doen met kerst ${aC}?`, mdText(A.sum)],
    [`Wat is er ${wkNl} te doen ${aC}?`, A.wAll.size ? `${mdEvN(A.wAll.size)} op ${P.days.length > 1 ? mdDaysNl(P.days) : mdLongNoYear(P.days[0])}${A.wFree ? `, waarvan ${A.wFree} gratis` : ""}, zoals ${join(names([...W.flatMap((w) => w.timed), ...A.both], 4))}.` : "Nog niets op onze lijst."],
    [`Zijn er ${wkNl} gratis kerstuitjes ${aC}?`, freeW.length ? `Ja: ${join(freeW)}${A.wFree > freeW.length ? ` en nog ${A.wFree - freeW.length}` : ""}. Tik hierboven op ‘Alleen gratis’ om alleen die te zien.` : "Voor het weekend staat nog niets gratis op onze lijst."]
  ] : MD_DE ? [
    [`Was ist ${fl.toLowerCase()} ${aC} an Weihnachtsausflügen los?`, mdText(A.sum)],
    [`Was ist ${aC} ${wkDe} los?`, A.wAll.size ? `${mdEvN(A.wAll.size)} ${P.days.length > 1 ? "am " + mdDaysDe(P.days) : "am " + mdLongNoYear(P.days[0])}${A.wFree ? `, davon ${A.wFree} kostenlos` : ""}, zum Beispiel ${join(names([...W.flatMap((w) => w.timed), ...A.both], 4))}.` : "Noch nichts auf unserer Liste."],
    [`Gibt es ${wkDe} kostenlose Weihnachtsausflüge ${aC}?`, freeW.length ? `Ja: ${join(freeW)}${A.wFree > freeW.length ? ` und ${A.wFree - freeW.length} weitere` : ""}. Oben auf „Nur kostenlose“ tippen, um nur diese zu sehen.` : "Für das Wochenende steht noch nichts Kostenloses auf unserer Liste."]
  ] : MD_FR ? [
    [`Que faire à Noël ${aC} ${fl} ?`, mdText(A.sum).split(/\s+(?=Et pour la suite)/)[0]],
    [`Que faire ${aC} ${wkFr} ?`, A.wAll.size ? `${frCap(mdEvN(A.wAll.size))} ${P.days.length > 1 ? "les " + mdDaysFr(P.days).replace(/^\S+ /, "").replace(/ et \S+ /, " et ") : "le " + mdLongNoYear(P.days[0])}${A.wFree ? `, dont ${mdFreeN(A.wFree)}` : ""}, avec notamment ${join(names([...W.flatMap((w) => w.timed), ...A.both], 4))}.` : "Rien sur notre liste pour l’instant."],
    [`Y a-t-il des sorties de Noël gratuites ${aC} ${wkFr} ?`, freeW.length ? `Oui : ${A.wFree > freeW.length ? freeW.join(", ") + ` et ${A.wFree - freeW.length} autre${A.wFree - freeW.length > 1 ? "s" : ""}` : join(freeW)}. Appuyez sur « Gratuit uniquement » plus haut pour ne voir qu’elles.` : "Rien de gratuit sur notre liste pour le week-end pour l’instant."]
  ].map((q) => q.map(frTypo)) : [
    [`What Christmas events are on in ${cityT} ${fl}?`, mdText(A.sum).split(/\s+(?=Planning ahead\?)/)[0]],
    [`What is on in ${cityT} ${P.label === "Next weekend" ? "next weekend" : "this weekend"}?`, A.wAll.size ? `${N(A.wAll.size, "")}on ${P.days.map(mdLongNoYear).join(" and ")}${A.wFree ? `, ${A.wFree} of them free` : ""}, including ${join(names([...W.flatMap((w) => w.timed), ...A.both], 4))}.` : "Nothing on our list yet."],
    [`Are there free Christmas events in ${cityT} this weekend?`, freeW.length ? `Yes: ${join(freeW)}${A.wFree > freeW.length ? ` and ${A.wFree - freeW.length} more` : ""}. Tap Free only above to see just those.` : "Nothing free on our list for the weekend yet."]
  ];
  body += `<section class="rtt-wk__sec rtt-wk__qa" aria-labelledby="wk-qa"><h2 class="rtt-wk__h2" id="wk-qa">${F("Quick answers", "En bref", "Kurz und knapp", "Kort antwoord", "In breve")}</h2>${qa.map((q) => `<h3 class="rtt-wk__q">${mdEsc(q[0])}</h3><p class="rtt-wk__a">${mdEsc(q[1])}</p>`).join("")}</section>`;
  body += `<a class="rtt-ag__all rtt-wk__guide" href="${canon.replace(/^https?:\/\/[^/]+/, "")}"><span>${F(`See all ${upN} Christmas events in ${A.city} this season`, upN === 1 ? `Voir la sortie de Noël encore à venir ${aC}` : `Voir les ${upN} sorties de Noël encore à venir ${aC}`, upN === 1 ? `Den kommenden Weihnachtsausflug ${frA(A.city)} ansehen` : `Alle ${upN} kommenden Weihnachtsausflüge ${frA(A.city)} ansehen`, upN === 1 ? `Het komende kerstuitje ${frA(A.city)} bekijken` : `Alle ${upN} komende kerstuitjes ${frA(A.city)} bekijken`, upN === 1 ? `Vedi il prossimo evento di Natale ${frA(A.city)}` : `Vedi tutti i ${upN} prossimi eventi di Natale ${frA(A.city)}`)}</span><span class="rtt-ag__all-go" aria-hidden="true">\u2192</span></a>`;
  const more = mdMoreLinks(base, A.city, sv); body += mdMoreHtml(more, A.city);
  const evFor = (xs, when) => { const cs = [...new Map(xs.map((x) => [x.c.id, x])).values()]; return { any: cs.length, outdoor: [...new Map(cs.filter((x) => mdOutdoor(x.c)).map((x) => [x.c.id, mdText(x.c.name)])).values()], evening: cs.some((x) => (mdMins(x.st) || 0) >= 16 * 60), when, When: when.charAt(0).toUpperCase() + when.slice(1) }; }, wdName = (d) => (MD_FR ? FR_WDL : MD_DE ? DE_WDL : MD_NL ? NL_WDL : MD_IT ? IT_WDL : MD_WDL)[mdDate(d).getUTCDay()];
  const usCity = !!MD_US[(base.split("/").pop().match(/-([a-z]{2})$/) || [])[1]];
  const wxHtml = mdWxSection(wx, { offMin: L ? L.tz : -300, us: usCity, city: A.city, d0: P.d0, first, days: P.days, label: P.label, stamp,
    ev0: evFor([...P.D0.timed, ...P.D0.runs], fl), evW: W.map((w) => evFor([...w.timed, ...w.runs], wdName(w.d))) });
  const chips = [[`#today`, first], ...(W.length > 1 ? W.map((w) => [`#d${w.d}`, MD_FR ? frCap(wdName(w.d)) : wdName(w.d)]) : [[`#weekend`, mdLabel(P.label)]]), ...(A.both.length ? [["#open", W.length > 1 ? F("Open all weekend", "Tout le week-end", "Das ganze Wochenende", "Het hele weekend", "Tutto il weekend") : F("Also open", "À voir aussi", "Außerdem geöffnet", "Ook open", "Aperti anche")]] : [])];
  const tz = L ? L.tz : -300, h1 = F(`Christmas Events in ${A.city} Today and This Weekend`, frTypo(`Noël ${aC} : que faire aujourd’hui et ce week-end`), `Weihnachten ${frA(A.city)}: Was heute und am Wochenende los ist`, `Kerst ${frA(A.city)}: wat te doen vandaag en dit weekend`, `Natale ${frA(A.city)}: cosa fare oggi e nel weekend`);
  const main = `<style id="rtt-wk-css">${MD_WK_CSS}${MD_WX_CSS}</style><div class="rtt-post"><div class="rtt-ag rtt-wk" data-wk-page data-day="${day}" data-tz="${tz}" data-city="${mdEsc(mdText(A.city))}">`
    + `<nav class="rtt-wk__bc" aria-label="${F("Breadcrumb", "Fil d’Ariane", "Brotkrumen-Navigation", "Kruimelpad", "Percorso")}">${MD_IT ? `<a href="/christmas-events/natale-con-i-bambini-italia">Natale in Italia</a>` : MD_NL ? `<a href="${NL_HUB[nlCountry(base)][0]}">${NL_HUB[nlCountry(base)][1]}</a>` : MD_DE ? `<a href="${DE_HUB[deCountry(base)][0]}">${DE_HUB[deCountry(base)][1]}</a>` : MD_FR ? `<a href="${frC().hub}">${frC().name}</a>` : `<a href="/christmas-events-for-kids">Christmas events</a>`}<span aria-hidden="true">/</span><a href="${canon.replace(/^https?:\/\/[^/]+/, "")}">${A.city}</a><span aria-hidden="true">/</span><span>${F("Today and this weekend", "Aujourd’hui et ce week-end", "Heute und am Wochenende", "Vandaag en dit weekend", "Oggi e questo weekend")}</span></nav>`
    + `<h1 class="rtt-wk__h1">${h1}</h1>`
    + `<p class="rtt-ag__sum" data-md-sum><time datetime="${stamp}">${F(`Updated ${mdClock(nm)}, ${mdLongNoYear(day)}, ${A.city} time.`, `Mis à jour le ${mdLongNoYear(day)} à ${mdClock(nm)} (heure ${frC().tz}).`, `Aktualisiert am ${mdLongNoYear(day)} um ${mdClock(nm)} (Ortszeit).`, `Bijgewerkt op ${mdLongNoYear(day)} om ${mdClock(nm)} (lokale tijd).`, `Aggiornato ${mdLongNoYear(day)} alle ${mdClock(nm)} (ora italiana).`)}</time> ${A.sum}</p>`
    + wxHtml + mdLiveCta()
    + `<nav class="rtt-wk__nav" aria-label="${F("On this page", "Sur cette page", "Auf dieser Seite", "Op deze pagina", "In questa pagina")}">${chips.map((c) => `<a href="${c[0]}">${c[1]}</a>`).join("")}<button type="button" class="rtt-wk__free" data-wk-free aria-pressed="false">${F("Free only", "Gratuit uniquement", "Nur kostenlose", "Alleen gratis", "Solo gratis")}</button></nav>`
    + body + `</div></div>${mdEvFromJs("today", mdText(A.city))}<script type="application/json" id="rtt-wk-plan" data-city="${base.split("/").pop()}">${JSON.stringify(planData).replace(/</g, "\\u003c")}</script>` + (MD_FR ? MD_WK_JS_FR : MD_DE ? MD_WK_JS_DE : MD_NL ? MD_WK_JS_NL : MD_IT ? MD_WK_JS_IT : MD_WK_JS);
  // structured data: the page, its breadcrumb and the two lists with their dated Events
  const items = (xs, d) => { const seen = new Set(), out = []; for (const x of xs) { if (seen.has(x.c.id)) continue; seen.add(x.c.id); const n = find(x.c, d, x.st); out.push(n ? { "@type": "ListItem", position: out.length + 1, item: { ...n, ...(x.c.free && n.isAccessibleForFree === undefined ? { isAccessibleForFree: true } : {}), url: /^https?:/.test(n.url || "") ? n.url : SITE_ORIGIN + mdHref(x.c), subjectOf: [{ "@type": "BlogPosting", "@id": canon + "#post", url: canon, headline: F(`Christmas Events for Kids in ${A.city} (${day.slice(0, 4)})`, `Noël ${aC} : que faire avec les enfants, en famille et en amoureux (${day.slice(0, 4)})`, `Weihnachten ${frA(A.city)} mit Kindern, als Familie und zu zweit (${day.slice(0, 4)})`, `Kerst ${frA(A.city)} met kinderen, met het gezin en met z’n tweeën (${day.slice(0, 4)})`, `Natale ${frA(A.city)} con i bambini, in famiglia e in coppia (${day.slice(0, 4)})`) }, { "@id": url }] } } : { "@type": "ListItem", position: out.length + 1, name: mdText(x.c.name), url: SITE_ORIGIN + mdHref(x.c) }); } return out; };
  const L0 = items([...P.D0.timed, ...P.D0.runs], P.d0), LW = items([...W.flatMap((w) => w.timed.map((x) => ({ ...x, _d: w.d }))), ...A.both], W[0].d);
  const wkImg = mdWkImg(base);
  const g = mdWkSchema({ html, url, canon, cityT, h1, stamp, P, W, L0, LW, qa, sum: mdText(A.sum), more, img: wkImg });
  const ld = `<script type="application/ld+json" id="rtt-wk-ld">${JSON.stringify({ "@context": "https://schema.org", "@graph": g }).replace(/</g, "\\u003c")}</script>`;
  // owner request (Nov 30 2026): search title and description lead with the broad phrase people type,
  // "Christmas events in <city> today and this weekend", not a kids-only phrase
  let title, desc;
  if (MD_IT) {
    const yr4 = day.slice(0, 4), wkw = P.label === "Next weekend" ? "il prossimo weekend" : "questo weekend", d0w = P.tomorrow ? "domani" : "oggi";
    title = [`Cosa fare ${wkw} ${itA(A.city)}? Natale ${yr4}`, `Natale ${itA(A.city)} ${d0w} e ${wkw} (${yr4})`, `Natale ${itA(A.city)} ${wkw}`].find((x) => x.length <= 62) || `Natale ${itA(A.city)}`;
    const counts = [A.ids0.size ? `${A.ids0.size} ${d0w}${A.free0 ? ` (${mdFreeN(A.free0)})` : ""}` : "", A.wAll.size ? `${A.wAll.size} ${wkw}` : ""].filter(Boolean).join(", ");
    const descs = [`Eventi di Natale ${itA(A.city)} ${d0w} e ${wkw}${counts ? `: ${counts}` : ""}. Orari, prezzi e meteo per le famiglie, aggiornati ogni giorno.`,
      `Eventi di Natale ${itA(A.city)} ${d0w} e ${wkw}${counts ? `: ${counts}` : ""}. Orari, prezzi e meteo.`,
      `Eventi di Natale ${itA(A.city)} ${d0w} e ${wkw}${counts ? `: ${counts}` : ""}.`];
    desc = descs.find((x) => x.length <= 160) || mdClip(descs[2], 158);
  } else if (MD_NL) {
    const yr4 = day.slice(0, 4), wkw = P.label === "Next weekend" ? "volgend weekend" : "dit weekend", d0w = P.tomorrow ? "morgen" : "vandaag";
    title = [`Wat te doen ${wkw} in ${A.city}? Kerst ${yr4}`, `Kerst in ${A.city} ${d0w} en ${wkw} (${yr4})`, `Kerst in ${A.city} ${wkw}`].find((x) => x.length <= 62) || `Kerst in ${A.city}`;
    const counts = [A.ids0.size ? `${A.ids0.size} ${d0w}${A.free0 ? ` (${A.free0} gratis)` : ""}` : "", A.wAll.size ? `${A.wAll.size} ${wkw}` : ""].filter(Boolean).join(", ");
    const descs = [`Kerstuitjes in ${A.city} ${d0w} en ${wkw}${counts ? `: ${counts}` : ""}. Tijden, prijzen en het weer voor gezinnen, elke dag bijgewerkt.`,
      `Kerstuitjes in ${A.city} ${d0w} en ${wkw}${counts ? `: ${counts}` : ""}. Tijden, prijzen en het weer.`,
      `Kerstuitjes in ${A.city} ${d0w} en ${wkw}${counts ? `: ${counts}` : ""}.`];
    desc = descs.find((x) => x.length <= 160) || mdClip(descs[2], 158);
  } else if (MD_DE) {
    const yr4 = day.slice(0, 4), wkw = P.label === "Next weekend" ? "am nächsten Wochenende" : "am Wochenende", d0w = P.tomorrow ? "morgen" : "heute";
    title = [`Was tun ${wkw} in ${A.city}? Weihnachten ${yr4}`, `Weihnachten in ${A.city} ${d0w} & ${wkw} (${yr4})`, `Weihnachten in ${A.city} ${wkw}`].find((x) => x.length <= 62) || `Weihnachten in ${A.city}`;
    const counts = [A.ids0.size ? `${A.ids0.size} ${d0w}${A.free0 ? ` (${A.free0} kostenlos)` : ""}` : "", A.wAll.size ? `${A.wAll.size} ${wkw}` : ""].filter(Boolean).join(", ");
    const descs = [`Weihnachtsausflüge in ${A.city} ${d0w} und ${wkw}${counts ? `: ${counts}` : ""}. Uhrzeiten, Preise und Wetter für Familien, täglich aktualisiert.`,
      `Weihnachtsausflüge in ${A.city} ${d0w} und ${wkw}${counts ? `: ${counts}` : ""}. Uhrzeiten, Preise und Wetter.`,
      `Weihnachtsausflüge in ${A.city} ${d0w} und ${wkw}${counts ? `: ${counts}` : ""}.`];
    desc = descs.find((x) => x.length <= 160) || mdClip(descs[2], 158);
  } else if (MD_FR) {
    const yr4 = day.slice(0, 4), wkw = P.label === "Next weekend" ? "le week-end prochain" : "ce week-end", d0w = P.tomorrow ? "demain" : "aujourd’hui";
    title = [`Que faire ${wkw} ${aC} ? Sorties de Noël ${yr4}`, `Que faire ${wkw} ${aC} ? Noël ${yr4}`, `Noël ${aC} ${wkw} (${yr4})`].find((x) => x.length <= 62) || `Noël ${aC} ${wkw}`;
    const counts = [A.ids0.size ? `${A.ids0.size} ${d0w}${A.free0 ? ` (${mdFreeN(A.free0)})` : ""}` : "", A.wAll.size ? `${A.wAll.size} ${wkw}` : ""].filter(Boolean).join(", ");
    const dd = P.days.length > 1 ? "les " + mdDaysFr(P.days).replace(/^\S+ /, "").replace(/ et \S+ /, " et ") : "le " + mdLongNoYear(P.days[0]), kinds = (() => { const ty = new Set([...A.wAll.values()].map((c) => c.ty || "").join(" ").split(" ")); return [ty.has("show") ? "spectacles" : "", ty.has("market") ? "marchés" : "", ty.has("lights") ? "illuminations" : ""].filter(Boolean).join(", "); })();
    const descs = [A.wAll.size ? `Que faire ${wkw} ${aC} ? ${A.wAll.size === 1 ? "1 sortie de Noël" : A.wAll.size + " sorties de Noël"} ${dd}${A.wFree ? `, dont ${mdFreeN(A.wFree)}` : ""}${kinds ? ` : ${kinds}` : ""}. Horaires et météo du jour.` : "",
      `Sorties de Noël ${aC} ${d0w} et ${wkw}${counts ? ` : ${counts}` : ""}. Horaires, tarifs et météo, mis à jour chaque jour.`,
      `Sorties de Noël ${aC} ${d0w} et ${wkw}${counts ? ` : ${counts}` : ""}, avec les horaires et la météo.`];
    desc = frTypo(descs.find((x) => x && x.length <= 160) || mdClip(descs[2], 158)); title = frTypo(title);
  } else {
  const yr4 = day.slice(0, 4), longT = `Christmas Events in ${cityT} Today & This Weekend (${yr4})`;
  title = longT.length <= 62 ? longT : `${short} Christmas Events Today & This Weekend (${yr4})`;
  const d0w = P.tomorrow ? "tomorrow" : "today", wkw = P.label === "Next weekend" ? "next weekend" : "this weekend";
  const counts = [A.ids0.size ? `${A.ids0.size} on ${d0w}${A.free0 ? ` (${A.free0} free)` : ""}` : "", A.wAll.size ? `${A.wAll.size} ${wkw}` : ""].filter(Boolean).join(", ");
  const descs = [
    `Christmas events in ${cityT} ${d0w} and ${wkw}${counts ? `: ${counts}` : ""}. Times, prices and weather for kids, families and couples, updated daily.`,
    `Christmas events in ${cityT} ${d0w} and ${wkw}${counts ? `: ${counts}` : ""}. Times, prices and weather for kids, families and couples.`,
    `Christmas events in ${cityT} ${d0w} and ${wkw}${counts ? `: ${counts}` : ""}, with times, prices and weather.`];
  desc = descs.find((x) => x.length <= 160) || mdClip(descs[2], 158);
  }
  let page = mdShell(html, { title, desc, url, md: base + ".md", body: main.replace(/href="#(ev-[a-z0-9-]+)"/g, (mm, id) => `href="${base}#${id}"`), ld, img: wkImg });
  if (MD_FR && page) page = page.replace(/(<html\b[^>]*\blang=")[^"]*"/, `$1${MD_LOC}"`).replace(/(<meta property="og:locale" content=")[^"]*"/, `$1${MD_LOC.replace("-", "_")}"`);
  if (MD_IT && page) page = page.replace(/(<html\b[^>]*\blang=")[^"]*"/, "$1it-IT\"").replace(/(<meta property="og:locale" content=")[^"]*"/, "$1it_IT\"");
  if (MD_NL && page) { const loc = "nl-" + nlCountry(base); page = page.replace(/(<html\b[^>]*\blang=")[^"]*"/, `$1${loc}"`).replace(/(<meta property="og:locale" content=")[^"]*"/, `$1${loc.replace("-", "_")}"`); }
  if (MD_DE && page) { const loc = "de-" + deCountry(base); page = page.replace(/(<html\b[^>]*\blang=")[^"]*"/, `$1${loc}"`).replace(/(<meta property="og:locale" content=")[^"]*"/, `$1${loc.replace("-", "_")}"`); }
  // wave 2 (Nov 30 2026): a small city can have nothing on today or this weekend. That page stays up for visitors
  // but asks search engines not to index it until something is on; it flips back by itself on the next render.
  if (A.ids0.size || A.wAll.size) return page;
  return /<meta name="robots"[^>]*>/.test(page) ? page.replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex, follow">') : page.replace("</head>", '<meta name="robots" content="noindex, follow"></head>');
}
/* the site's own page around new content: same header, menu and footer; this page's title, description,
   canonical and sharing tags; none of the city page's structured data or scripts that only make sense there */
function mdShell(html, o) {
  const a = html.indexOf('<main id="page"'), b = a < 0 ? -1 : html.indexOf("</main>", a); if (a < 0 || b < 0) return null;
  const T = mdEsc(o.title), D = mdEsc(o.desc);
  const dropLd = (m) => (/"(?:Article|BlogPosting|Event|ItemList|FAQPage|BreadcrumbList|WebPage)"/.test(m) && !/"Book"|"WebSite"/.test(m) ? "" : m);   // the site-wide graphs (WebSite, Organization and Book) stay
  let head = html.slice(0, a).replace(/<title>[\s\S]*?<\/title>/, `<title>${T}</title>`)
    .replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${o.url}"/>`)
    .replace(/(<meta (?:name="description"|property="og:title"|name="twitter:title"|itemprop="name"|itemprop="headline"|property="og:description"|name="twitter:description"|itemprop="description"|property="og:url"|name="twitter:url"|itemprop="url") content=")[^"]*/g, (m, k) => k + (/title|name"|headline/.test(k) ? T : /url/.test(k) ? o.url : D))
    .replace(/<link rel="alternate" hreflang="[^"]*"[^>]*>\s*/g, "")
    .replace(/(<meta (?:property="og:image"|name="twitter:image"|itemprop="image"|itemprop="thumbnailUrl") content=")[^"]*/g, (m, k) => (o.img ? k + o.img.wide.url : m))
    .replace(/(<link rel="image_src" href=")[^"]*/, (m, k) => (o.img ? k + o.img.wide.url : m))
    .replace(/(<meta property="og:image:width" content=")\d+/, (m, k) => (o.img ? k + o.img.wide.w : m))
    .replace(/(<meta property="og:image:height" content=")\d+/, (m, k) => (o.img ? k + o.img.wide.h : m))
    .replace(/<link rel="alternate" type="text\/markdown"[^>]*>/, `<link rel="alternate" type="text/markdown" href="${o.md}" title="${F("Today and this weekend as plain text", "Aujourd’hui et ce week-end en texte brut", "Heute und am Wochenende als reiner Text", "Vandaag en dit weekend als platte tekst", "Oggi e questo weekend in testo semplice")}">`)
    .replace(/<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/g, dropLd);
  const tail = html.slice(b + 7).replace(/<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/g, dropLd).replace(/<script id="rtt-md-js">[\s\S]*?<\/script>/, "").replace(/<style id="rtt-rail-css">[\s\S]*?<\/script>/, "").replace(/<script id="rtt-ev-from">[\s\S]*?<\/script>/, "");
  if (o.img) { const w = o.img.wide, add = [["og:image", `<meta property="og:image" content="${w.url}"/>`], ["og:image:width", `<meta property="og:image:width" content="${w.w}"/>`], ["og:image:height", `<meta property="og:image:height" content="${w.h}"/>`], ["twitter:image", `<meta name="twitter:image" content="${w.url}"/>`]]
    .filter(([k]) => !new RegExp(`<meta (?:property|name)="${k}"`).test(head)).map((x) => x[1]).join(""); if (add) head = head.replace("</head>", add + "</head>"); }
  return head.replace("</head>", o.ld + "</head>") + `<main id="page" class="container" role="main">${o.body}</main>` + tail;
}
var MD_PLUS = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
var MD_CHECK = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
var MD_WK_CSS = `@import url("https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Nunito:wght@400;600;700;800;900&display=swap");
.rtt-wk{max-width:780px;margin:0 auto!important;padding:calc(var(--header-height,120px) + 28px) 18px 64px!important;border:0!important;box-shadow:none!important;background:none!important}
.rtt-wk__bc{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 14px;font:700 13px/1.4 "Nunito",sans-serif;color:#6b625b}
.rtt-post .rtt-wk__bc a{color:#b8443a!important;text-decoration:none!important}
.rtt-post.rtt-post .rtt-wk .rtt-wk__h1{margin:0 0 12px!important;font:600 clamp(30px,5.4vw,46px)/1.1 "Fraunces",Georgia,serif!important;letter-spacing:-.01em;color:#2b2622}
.rtt-wk__nav{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 6px}
.rtt-post.rtt-post .rtt-wk__nav a,.rtt-wk__free{display:inline-flex;align-items:center;padding:8px 14px;border-radius:999px;background:#fff;border:1px solid rgba(43,38,34,.14);color:#2b2622!important;font:800 13px/1 "Nunito",sans-serif;text-decoration:none!important;cursor:pointer}
.rtt-post.rtt-post .rtt-wk__nav a:hover,.rtt-wk__free:hover{border-color:#b8443a;color:#b8443a!important}
.rtt-wk__free[aria-pressed="true"]{background:#1f6b45;border-color:#1f6b45;color:#fff!important}
.rtt-wk__sec{margin:18px 0 0;padding:20px 18px 14px;border-radius:18px;background:#fbf8f2;scroll-margin-top:calc(var(--header-height,120px) + 12px)}
.rtt-post.rtt-post .rtt-wk .rtt-wk__h2{margin:0 0 4px!important;font:600 clamp(22px,3.6vw,28px)/1.2 "Fraunces",Georgia,serif!important;color:#2b2622}
.rtt-post.rtt-post .rtt-wk .rtt-wk__h2 span{font-family:"Nunito",sans-serif!important;font-weight:600;font-size:.7em;color:#6b625b}
.rtt-post.rtt-post .rtt-wk .rtt-wk__h3{margin:18px 0 4px!important;padding-top:12px;border-top:1px solid rgba(43,38,34,.08);font:800 15px/1.3 "Nunito",sans-serif!important;letter-spacing:.04em;text-transform:uppercase;color:#7a5643;scroll-margin-top:calc(var(--header-height,120px) + 12px)}
.rtt-post .rtt-wk .rtt-wk__list li>a:first-child{padding:10px 10px!important}
.rtt-wk__meta{grid-row:3;grid-column:1/-1}.rtt-wk__ds{grid-row:4;grid-column:1/-1}
.rtt-post.rtt-post .rtt-wk .rtt-wk__meta{margin-top:2px;font:700 13px/1.4 "Nunito",sans-serif!important;color:#6b625b}
.rtt-post.rtt-post .rtt-wk .rtt-wk__ds{margin-top:3px;font:400 14px/1.5 "Nunito",sans-serif!important;color:#4a423c}
.rtt-post.rtt-post .rtt-wk .rtt-ag__nm{font-size:16px!important}
.rtt-post .rtt-wk .rtt-wk__list li{display:grid!important;grid-template-columns:minmax(0,1fr) auto;align-items:center;column-gap:4px;padding:2px 0 12px!important;border-bottom:1px solid rgba(43,38,34,.07)}
.rtt-post .rtt-wk .rtt-wk__list li:last-child{border-bottom:0}
.rtt-wk__acts{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:8px;padding:2px 10px 0}
.rtt-wk__plan,.rtt-post.rtt-post .rtt-wk a.rtt-wk__det{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:40px;padding:9px 16px;border-radius:999px;font:800 14px/1.1 "Nunito",sans-serif!important;text-decoration:none!important;cursor:pointer;-webkit-tap-highlight-color:transparent;white-space:nowrap;transition:background .15s ease,color .15s ease,border-color .15s ease,transform .12s ease}
.rtt-post .rtt-wk button.rtt-wk__plan{height:auto!important;min-height:40px!important;margin:0!important;line-height:1.1!important;letter-spacing:0!important;text-transform:none!important;width:auto}
.rtt-wk__plan{border:2px solid #24553f;background:#24553f;color:#fff;box-shadow:0 2px 0 #173a2b}
.rtt-wk__plan:hover{background:#1d4a35}.rtt-wk__plan:active,.rtt-wk a.rtt-wk__det:active{transform:scale(.97)}
.rtt-wk__plan[aria-pressed="true"]{background:#fffdf8;color:#24553f;box-shadow:none}
.rtt-wk__plan:focus-visible,.rtt-wk a.rtt-wk__det:focus-visible{outline:3px solid #2b2622;outline-offset:2px}
.rtt-post.rtt-post .rtt-wk a.rtt-wk__det{border:2px solid rgba(43,38,34,.18);background:#fff;color:#2b2622!important}
.rtt-post.rtt-post .rtt-wk a.rtt-wk__det:hover{border-color:#2b2622}
.rtt-wk__sr{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.rtt-wk__toast{position:fixed;left:50%;bottom:96px;z-index:2147483000;transform:translate(-50%,12px);opacity:0;display:flex;align-items:center;gap:12px;max-width:calc(100vw - 32px);padding:12px 14px 12px 18px;border-radius:14px;background:#172235;color:#fff;font:700 14.5px/1.3 "Nunito",sans-serif;box-shadow:0 18px 40px -16px rgba(0,0,0,.6);transition:opacity .2s ease,transform .2s ease;pointer-events:none}
.rtt-wk__toast.is-on{opacity:1;transform:translate(-50%,0);pointer-events:auto}
.rtt-wk__toast button{flex:none;padding:8px 12px;border-radius:999px;border:0;background:#fff;color:#172235;font:900 13px/1 "Nunito",sans-serif;cursor:pointer}
@media (max-width:560px){.rtt-wk__acts{padding:4px 6px 0}.rtt-wk__plan,.rtt-post.rtt-post .rtt-wk a.rtt-wk__det{flex:1 1 auto}}
.rtt-wk li.is-done{display:none!important}
.rtt-wk.only-free .rtt-wk__list li:not(.is-free){display:none!important}
.rtt-post.rtt-post .rtt-wk .rtt-wk__q{margin:14px 0 2px!important;font:800 16px/1.35 "Nunito",sans-serif!important;color:#2b2622}
.rtt-post.rtt-post .rtt-wk .rtt-wk__a{margin:0!important;font:400 15px/1.55 "Nunito",sans-serif!important;color:#4a423c}
.rtt-wk__guide{margin-top:22px!important}
.rtt-wk__more{margin:34px 0 0;scroll-margin-top:calc(var(--header-height,120px) + 12px)}
.rtt-post.rtt-post .rtt-wk .rtt-wk__more .rtt-wk__h2{margin:0 0 12px!important}
.rtt-post .rtt-wk .rtt-wk__mlist{list-style:none!important;margin:0!important;padding:0!important;display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px}
.rtt-post .rtt-wk .rtt-wk__mlist li{margin:0!important;padding:0!important}.rtt-wk__mlist li::before{display:none!important;content:none!important}
.rtt-post.rtt-post .rtt-wk .rtt-wk__mlist a{position:relative;display:flex;flex-direction:column;gap:4px;height:100%;box-sizing:border-box;padding:16px 46px 16px 18px;border-radius:16px;background:#fff;border:1px solid rgba(43,38,34,.12);color:#2b2622!important;text-decoration:none!important;transition:border-color .15s ease,transform .15s ease,box-shadow .15s ease}
.rtt-post.rtt-post .rtt-wk .rtt-wk__mlist a:hover{border-color:#b8443a;transform:translateY(-2px);box-shadow:0 14px 28px -22px rgba(43,38,34,.6)}
.rtt-post.rtt-post .rtt-wk .rtt-wk__mk{font:800 11.5px/1.3 "Nunito",sans-serif!important;letter-spacing:.1em;text-transform:uppercase;color:#b8443a}
.rtt-post.rtt-post .rtt-wk .rtt-wk__mt{font:600 18px/1.25 "Fraunces",Georgia,serif!important;color:#2b2622}
.rtt-post.rtt-post .rtt-wk .rtt-wk__md{font:400 14px/1.45 "Nunito",sans-serif!important;color:#5a514a}
.rtt-wk__mgo{position:absolute;right:16px;top:50%;transform:translateY(-50%);display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:#fbf8f2;color:#b8443a;font-size:16px;transition:transform .15s ease}
.rtt-wk__mlist a:hover .rtt-wk__mgo{transform:translate(3px,-50%)}
@media (max-width:560px){.rtt-wk{padding:calc(var(--header-height,90px) + 16px) 12px 48px!important}.rtt-wk__sec{padding:16px 10px 10px}}`;
var MD_WK_JS = String.raw`<script id="rtt-wk-js">(function(){function planName(){[].forEach.call(document.querySelectorAll('.rpl-sheet[aria-labelledby]'),function(sh){if(!document.getElementById(sh.getAttribute('aria-labelledby'))&&!sh.getAttribute('aria-label'))sh.setAttribute('aria-label','Your Christmas plan')})}planName();window.addEventListener('load',function(){planName();setTimeout(planName,3000)});var root=document.querySelector("[data-wk-page]");if(!root)return;
function p2(n){return (n<10?"0":"")+n;}function mins(t){var m=/^(\d{1,2}):(\d{2})/.exec(t||"");return m?+m[1]*60+ +m[2]:null;}
function cityNow(){var n=new Date(),tz=+root.getAttribute("data-tz");return isNaN(tz)?n:new Date(n.getTime()+(tz+n.getTimezoneOffset())*60000);}
function tick(){var d=cityNow(),iso=d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate()),nm=d.getHours()*60+d.getMinutes();
 if(iso!==root.getAttribute("data-day")){var k="rtt-wk-r"+iso;try{if(!sessionStorage.getItem(k)){sessionStorage.setItem(k,"1");location.reload();return;}}catch(e){}}
 var sec=root.querySelector("#today[data-live]");if(!sec)return;
 [].forEach.call(sec.querySelectorAll("li[data-st]"),function(li){var st=mins(li.getAttribute("data-st")),en=mins(li.getAttribute("data-en")),done=st!==null&&(en!==null?nm>en:nm>st+120),on=!done&&st!==null&&nm>=st;
  li.classList.toggle("is-done",done);li.classList.toggle("is-now",on);var t=li.querySelector(".rtt-ag__t");if(t)t.innerHTML='<span class="rtt-ag__ld" aria-hidden="true"></span>'+(on?"Live now":t.getAttribute("data-t"));});}
var fb=root.querySelector("[data-wk-free]");if(fb)fb.addEventListener("click",function(){var on=fb.getAttribute("aria-pressed")!=="true";fb.setAttribute("aria-pressed",on?"true":"false");root.classList.toggle("only-free",on);try{if(window.gtag)window.gtag("event","christmas_weekend_free",{on:on});}catch(e){}});
document.addEventListener("click",function(ev){var a=ev.target.closest&&ev.target.closest("[data-ag],[data-md-live]");if(!a||!window.gtag)return;try{if(a.hasAttribute("data-md-live"))window.gtag("event","christmas_live_click",{mode:"live",page:"weekend",transport_type:"beacon"});else window.gtag("event","christmas_weekend_click",{link_url:a.getAttribute("href"),transport_type:"beacon"});}catch(e){}});
var PD={},CITY="";try{var pe=document.getElementById("rtt-wk-plan");PD=JSON.parse(pe.textContent);CITY=pe.getAttribute("data-city")||"";}catch(e){}
var KEY="rtt-plan-v1",PLUS='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',CHECK='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
function load(){try{var p=JSON.parse(localStorage.getItem(KEY)||"null");if(p&&p.items&&typeof p.items==="object")return p;}catch(e){}return {v:1,items:{}};}
function paint(){var p=load();[].forEach.call(root.querySelectorAll("[data-wk-plan]"),function(b){var on=!!p.items[b.getAttribute("data-wk-plan")],sr=b.querySelector(".rtt-wk__sr");if((b.getAttribute("aria-pressed")==="true")===on&&b.firstChild)return;b.setAttribute("aria-pressed",on?"true":"false");b.innerHTML=(on?CHECK+"<span>On my plan</span>":PLUS+"<span>Add to my plan</span>")+(sr?sr.outerHTML:"");});}
function core(){var s=document.querySelector('script[src*="rtt-plan-core"]');return s&&s.src;}
function wake(){var R=window.RallyPlan;if(document.querySelector(".rpl-bar")){try{window.dispatchEvent(new StorageEvent("storage",{key:KEY}));}catch(e){}return;}
 var src=core();if(!src)return;try{delete window.RallyPlan;}catch(e){window.RallyPlan=undefined;}var s=document.createElement("script");s.src=src;s.defer=true;document.head.appendChild(s);}
var tt;function toast(msg,open){var t=document.querySelector(".rtt-wk__toast");if(!t){t=document.createElement("div");t.className="rtt-wk__toast";t.setAttribute("role","status");document.body.appendChild(t);}
 t.innerHTML="<span></span>"+(open?'<button type="button">See my plan</button>':"");t.firstChild.textContent=msg;var b=t.querySelector("button");if(b)b.addEventListener("click",function(){try{window.RallyPlan&&window.RallyPlan.open();}catch(e){}t.classList.remove("is-on");});
 t.classList.add("is-on");clearTimeout(tt);tt=setTimeout(function(){t.classList.remove("is-on");},4200);}
root.addEventListener("click",function(ev){var b=ev.target.closest&&ev.target.closest("[data-wk-plan]");if(!b)return;var k=b.getAttribute("data-wk-plan"),d=PD[k];if(!d)return;
 var p=load(),on=!!p.items[k];if(on){delete p.items[k];}else{p.items[k]={k:k,n:d.n,l:d.l,m:d.m,d:d.d,c:CITY,f:d.f,ty:d.ty,p:null,t:Date.now()};p.touched=1;}
 p.v=p.v||1;try{localStorage.setItem(KEY,JSON.stringify(p));}catch(e){toast("Your browser would not save the plan.");return;}
 paint();wake();toast(on?"Removed from your plan":"Added to your Christmas plan",!on);
 try{if(window.gtag)window.gtag("event",on?"plan_remove":"plan_add",{event_slug:k,source:"weekend",city:CITY});}catch(e){}});
paint();setInterval(paint,2000);document.addEventListener("visibilitychange",paint);
tick();setInterval(tick,60000);})();</script>`;
async function mdCityHtml(base, request, ctx, env) {
  const live = await getLive(ctx, env);
  if (healerFor(base, live) !== "city") return null;
  const hd = new Headers(); for (const k of ["user-agent", "accept", "accept-language"]) { const v = request.headers.get(k); if (v) hd.set(k, v); }   // never a visitor's cookies: the result is shared
  const h = await healed(new Request(new URL(base, request.url).toString(), { headers: hd }), base, "city", live, ctx, env);
  return h && h.html ? h : null;
}
/* Dec 1 2026: a city page and its translation (Paris in English and in French) each have a today page; the two today
   pages point at each other the same way (hreflang), when both exist. x-default follows the city page's. */
function mdWkHreflang(links, base) {
  const out = [], has = (u) => { try { return mdHasWk(normPath(new URL(u).pathname)); } catch (e) { return false; } };
  let self = false, n = 0;
  for (const m of String(links || "").matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)) {
    const u = m[2].replace(/&amp;/g, "&"); if (!has(u)) continue;
    if (m[1] !== "x-default") { n++; try { if (normPath(new URL(u).pathname) === base) self = true; } catch (e) {} }
    out.push(`<link rel="alternate" hreflang="${m[1]}" href="${escapeXml(u.replace(/\/$/, "") + MD_WK)}">`);
  }
  return self && n >= 2 ? out.join("") : "";
}
/* Dec 1 2026 (owner: every today page has the weather, as agreed for New York): the city's own coordinates come
   from the page (og:latitude, set from its events by mdGeoHead) or, when the page has none, from the database's
   places table (US-<state>/<city> for /christmas-events/<city>-<st>, FR/<city> for the France pages). Cached 30 days. */
function mdPlaceId(path) {
  const s = String(path || "").replace(/^\/christmas-events\//, "").replace(/\/.*$/, "");
  let m = s.match(/^weihnachten-mit-kindern-(.+)$/); if (m) return deCountry("/" + s) + "/" + m[1];
  m = s.match(/^kerst-met-kinderen-(.+)$/); if (m) return nlCountry("/" + s) + "/" + m[1];
  m = s.match(/^natale-con-i-bambini-(.+)$/); if (m) return "IT/" + m[1];
  m = s.match(/^noel-avec-les-enfants-(.+)$/); if (m) return frCountry("/" + s) + "/" + m[1];
  m = s.match(/^christmas-in-(.+)-with-kids$/); if (m) return "FR/" + m[1];
  m = s.match(/^(.+)-([a-z]{2})$/); if (m) return `US-${m[2].toUpperCase()}/${m[1]}`;
  if (s === "nyc") return "US-NY/new-york";
  return "";
}
async function mdGeo(html, path, ctx, env) {
  const g = (p) => parseFloat((String(html || "").match(new RegExp(`<meta property="og:${p}" content="([-\\d.]+)"`)) || [])[1]);
  const la = g("latitude"), lo = g("longitude");
  if (isFinite(la) && isFinite(lo) && (la || lo) && !(String(la) === MD_SITE_GEO[0] && !/\/christmas-events\/(?:new-york-ny|nyc)(?:\/|$)/.test(path))) return [la, lo];
  const id = mdPlaceId(path); if (!id || !env || !env.EVENTS_DB) return null;
  const key = `https://rtt-heal.internal/geo/${encodeURIComponent(id)}`;
  try { const hit = await caches.default.match(key); if (hit) { const j = await hit.json(); return j && j.ll; } } catch (e) { }
  let ll = null;
  try {
    let r = await env.EVENTS_DB.prepare("SELECT lat, lng FROM places WHERE place_id = ? AND lat IS NOT NULL").bind(id).first();
    if (!r) { const [c, slug] = id.split("/"); r = await env.EVENTS_DB.prepare("SELECT lat, lng FROM places WHERE kind = 'city' AND (slug = ? OR place_id LIKE ?) AND " + (c === "FR" ? "country_iso2 = 'FR'" : "subdivision_iso = ?") + " AND lat IS NOT NULL ORDER BY population DESC LIMIT 1").bind(...(c === "FR" ? [slug, "FR/" + slug + "%"] : [slug, c + "/" + slug + "%", c])).first(); }
    if (!r) { const [c, slug] = id.split("/"); r = await env.EVENTS_DB.prepare("SELECT lat, lng FROM places WHERE kind IN ('city','district') AND (slug LIKE ? OR replace(lower(name),' ','-') LIKE ?) AND country_iso2 = ? " + (c === "FR" ? "" : "AND subdivision_iso = ? ") + "AND lat IS NOT NULL ORDER BY population DESC LIMIT 1").bind(...(c === "FR" ? [slug + "%", slug + "%", "FR"] : [slug + "%", slug + "%", "US", c])).first(); }
    if (r && isFinite(r.lat) && isFinite(r.lng)) ll = [Number(r.lat), Number(r.lng)];
  } catch (e) { ll = null; }
  // last resort: the middle of the page's own events (their GeoCoordinates)
  if (!ll) { const pts = [...String(html || "").matchAll(/"GeoCoordinates"\s*,\s*"latitude"\s*:\s*(-?\d+(?:\.\d+)?)\s*,\s*"longitude"\s*:\s*(-?\d+(?:\.\d+)?)/g)].map((m) => [Number(m[1]), Number(m[2])]).filter(([a, b]) => Math.abs(a) <= 90 && Math.abs(b) <= 180 && !(Math.abs(a - 40.7207559) < 1e-6));
    if (pts.length) { const med = (xs) => { const v = [...xs].sort((x, y) => x - y), k = v.length >> 1; return v.length % 2 ? v[k] : (v[k - 1] + v[k]) / 2; }; ll = [med(pts.map((p) => p[0])), med(pts.map((p) => p[1]))]; } }
  ctx.waitUntil(caches.default.put(key, new Response(JSON.stringify({ ll }), { headers: { "content-type": "application/json", "cache-control": `public, max-age=${ll ? 2592000 : 86400}` } })).catch(() => { }));
  return ll;
}
async function serveWeekend(base, path, request, ctx, env) {
  const key = `https://rtt-heal.internal${path}?t=${Math.floor(Date.now() / 6e5)}&b=${BUILD}`, head = request.method === "HEAD";
  try { const hit = await caches.default.match(key); if (hit) return new Response(head ? null : hit.body, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache", "x-rtt-wk": "hit" } }); } catch (e) { }
  const h = await mdCityHtml(base, request, ctx, env);
  let sv = null; try { sv = await getServices(ctx); } catch (e) { sv = null; }
  let wx = null; if (h) { try { const ll = await mdGeo(h.html, base, ctx, env); wx = ll ? await mdForecast(ll[0], ll[1], ctx) : null; } catch (e) { wx = null; } }
  let page = null; try { page = h ? mdWeekendPage(h.html, base, sv, wx) : null; } catch (e) { console.log("weekend page", e && e.message); }
  if (!page) return new Response("Not found", { status: 404 });
  try { const ix = await getIndex(ctx), en = ix && ix.byPath.get(base), hl = en ? mdWkHreflang(en.links, base) : ""; if (hl) page = page.replace("</head>", hl + "</head>"); } catch (e) { }
  // a page built without its weather (forecast down) is kept 1 minute, not 10, so the next visitor gets it rebuilt
  ctx.waitUntil(caches.default.put(key, new Response(page, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": `public, max-age=${wx ? 600 : 60}` } })).catch(() => { }));
  return new Response(head ? null : page, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache", "x-rtt-wk": h.status, "x-rtt-wx": wx ? "1" : "0" } });
}
async function serveMd(base, request, ctx, env) {
  const h = await mdCityHtml(base, request, ctx, env);
  let wx = null; if (h) { try { const ll = await mdGeo(h.html, base, ctx, env); wx = ll ? await mdForecast(ll[0], ll[1], ctx) : null; } catch (e) { wx = null; } }
  const md = h ? mdMarkdown(h.html, base, wx) : null;
  if (!md) return new Response("Not found", { status: 404 });
  return new Response(request.method === "HEAD" ? null : md, { headers: { "content-type": "text/markdown; charset=utf-8", "cache-control": "public, max-age=900", "link": `<${SITE_ORIGIN}${base}${mdHasWk(base) ? MD_WK : ""}>; rel="canonical"`, "x-rtt-md": h.status } });
}
/* the sitemap says these pages change every day (they do: today's list) */
/* Nov 30 2026: Squarespace fills sitemap0.xml to the 50,000-URL limit, so a today page added into it made Google
   reject the file ("Too many URLs"). Today pages now live in their own file, /sitemap-today-pages.xml, listed in the
   index; the Squarespace files only get the city pages' daily lastmod and changefreq, never extra URLs. */
var MD_WK_JS_FR = frWkJs(MD_WK_JS);
var MD_WK_JS_DE = deWkJs(MD_WK_JS);
var MD_WK_JS_NL = nlWkJs(MD_WK_JS);
var MD_WK_JS_IT = itWkJs(MD_WK_JS);
/* for the tests (a Worker module may only export functions and handlers) */
function mdFrScripts() { return { md: MD_JS_FR, wk: MD_WK_JS_FR, rail: MD_RAIL_FR || (MD_RAIL_FR = frRail(MD_RAIL)) }; }
var MD_WK_SITEMAP = "/sitemap-today-pages.xml";
function mdSitemap(xml, day) {
  let out = xml;
  if (/<\/sitemapindex>\s*$/.test(out)) {
    if (out.includes(SITE_ORIGIN + MD_WK_SITEMAP + "<")) return out;
    return out.replace(/<\/sitemapindex>\s*$/, `  <sitemap>\n    <loc>${SITE_ORIGIN}${MD_WK_SITEMAP}</loc>\n    <lastmod>${day}</lastmod>\n  </sitemap>\n</sitemapindex>\n`);
  }
  // a today page that an older build put in a Squarespace file comes out again
  for (const p of MD_PAGES) out = out.replace(new RegExp(`\\s*<url>\\s*<loc>${(SITE_ORIGIN + p + MD_WK).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}</loc>[\\s\\S]*?</url>`), "");
  for (const p of MD_PAGES) out = out.replace(new RegExp(`(<loc>${(SITE_ORIGIN + p).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}</loc>[\\s\\S]*?)</url>`), (all, a) => a.replace(/<changefreq>[^<]*<\/changefreq>/, "<changefreq>daily</changefreq>").replace(/<lastmod>[^<]*<\/lastmod>/, `<lastmod>${day}</lastmod>`) + "</url>");
  return out;
}
function mdTodaySitemap(day) {
  const urls = [...MD_PAGES].filter(mdHasWk).map((p) => {
    const im = mdWkImg(p);
    return `  <url>\n    <loc>${SITE_ORIGIN}${p}${MD_WK}</loc>\n    <changefreq>daily</changefreq>\n    <priority>0.6</priority>\n    <lastmod>${day}</lastmod>${im ? [im.wide, im.social].map((x) => `\n    <image:image>\n      <image:loc>${x.url}</image:loc>\n    </image:image>`).join("") : ""}\n  </url>\n`;
  }).join("");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}</urlset>\n`;
}
/* structured data: one Event per date. A series (every Sunday) becomes one Event for each Sunday with its own times;
   a long run stays one Event, and each special date inside it (a tree lighting at 5:30 pm) gets its own. */
function mdLd(html, ids, mod) {
  ids = ids || new Map();
  const cards = mdCards(html), byUrl = new Map();
  for (const c of cards) if (c.href) byUrl.set(c.href.replace(/^https?:\/\/[^/]+/, ""), c);
  const offAny = (html.match(/"startDate":\s*"\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2})?([+-]\d{2}:\d{2})"/) || [])[1] || "";
  return html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (all, a, body, b) => {
    let j; try { j = JSON.parse(body); } catch (e) { return all; }
    const g = j && j["@graph"]; if (!Array.isArray(g)) return all;
    let changed = false; const out = [];
    for (let n of g) {
      if (mod && n && n["@type"] === "BlogPosting") { n = { ...n, dateModified: mod }; changed = true; }
      const isEv = n && (n["@type"] === "Event" || (Array.isArray(n["@type"]) && n["@type"].includes("Event")));
      const c = isEv && n.url ? byUrl.get(String(n.url).replace(/^https?:\/\/[^/]+/, "")) : null;
      if (!c) { out.push(n); continue; }
      const E = (c.cal.d || []).filter((r) => /^\d{4}-\d{2}-\d{2}$/.test(r[0] || ""));
      const range = E.filter((r) => r[3] && r[3] > r[0]).sort((x, y) => (y[3] > x[3] ? 1 : -1))[0];
      const occ = E.filter((r) => r !== range).sort((x, y) => (x[0] + (x[1] || "") > y[0] + (y[1] || "") ? 1 : -1));
      if (n["@id"]) ids.set(c.id, n["@id"]);
      if (!range && occ.length < 2) { out.push(n); continue; }
      const off = ((String(n.startDate || "").match(/T\d{2}:\d{2}(?::\d{2})?([+-]\d{2}:\d{2})$/) || [])[1]) || offAny;
      const at = (d, t) => (t ? `${d}T${t.length === 5 ? t + ":00" : t}${off}` : d);
      const one = (r, i) => { const e = { ...n }; if (i > 0) e["@id"] = `${n["@id"] || n.url}-${r[0].replace(/-/g, "")}${r[1] ? r[1].replace(":", "") : ""}`; e.startDate = at(r[0], r[1]); e.endDate = r[2] ? at(r[0], r[2]) : r[1] ? at(r[0], r[1]) : r[0]; if (!r[2] && r[1]) delete e.endDate; if (e["@id"]) { ids.set(`${c.id}|${r[0]}|${r[1] || ""}`, e["@id"]); if (!ids.has(`${c.id}|${r[0]}`)) ids.set(`${c.id}|${r[0]}`, e["@id"]); } return e; };
      if (range) {
        const e = { ...n }; if (e["@id"]) ids.set(c.id, e["@id"]); e.startDate = range[1] ? at(range[0], range[1]) : range[0]; e.endDate = range[2] ? at(range[3], range[2]) : range[3]; out.push(e);
        occ.filter((r) => r[0] >= range[0] && r[0] <= range[3] && r[1]).forEach((r) => out.push(one(r, 1)));
      } else occ.forEach((r, i) => out.push(one(r, i)));
      changed = true;
    }
    if (!changed) return all;
    j["@graph"] = out;
    return a + JSON.stringify(j).replace(/</g, "\\u003c") + b;
  });
}
/* ---- Nov 30 2026 (owner request): the link groups under a heading on a city page ("Where to see Santa in New
   York City", "Free Christmas events in New York City": a heading and a wall of pill links) open on demand. The
   heading becomes the button, with how many there are; the links stay in the page (search engines read content
   inside <details>) and open with a tap. ---- */
function mdCollapseLinks(html) {
  return html.replace(/<h3>([^<]{3,120})<\/h3>(<p class="rb-n rb-c">)([\s\S]*?)(<\/p>)/g, (all, title, a, links, b) => {
    const n = (links.match(/<a\b/g) || []).length; if (n < 4) return all;
    const what = MD_IT ? (/^(?:dove|where)\b/i.test(title) ? "luoghi" : "eventi") : MD_NL ? (/^(?:waar|where)\b/i.test(title) ? "plekken" : "uitjes") : MD_DE ? (/^(?:wo|where)\b/i.test(title) ? "Orte" : "Ausflüge") : MD_FR ? (/^(?:où|where)\b/i.test(title) ? "lieux" : "sorties") : /^where\b/i.test(title) ? "places" : "events";
    return `<details class="rtt-lx"><summary><h3>${title}</h3><span class="rtt-lx__n">${n} ${what}</span><span class="rtt-lx__go"><span class="rtt-lx__show">${F("Show", "Afficher", "Anzeigen", "Tonen", "Mostra")}</span><span class="rtt-lx__hide">${F("Hide", "Masquer", "Ausblenden", "Verbergen", "Nascondi")}</span></span></summary>${a}${links}${b}</details>`;
  });
}
/* ---- Nov 30 2026 (owner request): the "Rally's promise to parents" box (aside.rtt-vf, rewritten in the page by the
   rtt-vf-v2 script) becomes a smaller one that says plainly that every event was researched and confirmed, with
   what we check folded away. New class (rtt-conf) so the old script leaves it alone. ---- */
var MD_CF_CHECKS = ["Dates, times and the exact address", "Ticket prices for adults, kids and families", "Age range and what kids can do", "Parking and public transit", "Restrooms, changing stations and stroller access", "Accessibility and sensory-friendly options", "Indoors or outdoors, and the bad-weather plan", "How big a crowd to expect"];
var MD_CHECK_SVG = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
function mdConfirmBox(city) {
  if (MD_FR) return mdFoundBoxFr(MD_FR_HTML, city);
  if (MD_DE) return mdFoundBoxDe(MD_FR_HTML, city);
  if (MD_NL) return mdFoundBoxNl(MD_FR_HTML, city);
  if (MD_IT) return mdFoundBoxIt(MD_FR_HTML, city);
  return `<aside class="rtt-conf" aria-labelledby="rtt-conf-h"><div class="rtt-conf__top"><span class="rtt-conf__badge" aria-hidden="true">${MD_CHECK_SVG.replace('width="14" height="14"', 'width="22" height="22"')}</span><div><p class="rtt-conf__k">Researched and confirmed</p><h2 class="rtt-conf__h" id="rtt-conf-h">Rally Takes the Train has confirmed all ${city} Christmas events</h2></div></div>`
    + `<p class="rtt-conf__p">We researched every event and confirmed the details parents ask about most on the organizer’s own website, so you don’t have to. You can plan your Christmas with confidence.</p>`
    + `<details class="rtt-conf__x"><summary><span>See the details parents ask about most</span><span class="rtt-conf__n">${MD_CF_CHECKS.length}</span></summary><ul class="rtt-conf__l">${MD_CF_CHECKS.map((c) => `<li>${MD_CHECK_SVG}<span>${c}</span></li>`).join("")}</ul></details>`
    + `<p class="rtt-conf__o">Organizers run these events, not Rally Takes the Train, and we publish what they tell us. Organizing one of these events? <a href="/verify-your-christmas-event">Verify your listing</a> or <a href="/list-your-christmas-event">add it free</a>, and get free analytics for your event.</p></aside>`;
}
/* where the "Coming up" card goes: right under the Top picks box (nav#rtt-big), owner request Nov 30 2026; if a page
   has no Top picks box, just above the filters as before */
function mdAfterTopPicks(html) {
  const st = html.indexOf('<nav id="rtt-big"');
  if (st >= 0) { const re = /<(\/?)nav\b[^>]*>/g; re.lastIndex = st; let depth = 0, m; while ((m = re.exec(html))) { depth += m[1] ? -1 : 1; if (!depth) return m.index + m[0].length; } }
  return html.indexOf('<div class="rtt-xf" id="find"');
}
/* ---- Nov 30 2026 (owner request): "What Rally found in <city>" (div.rtt-post__tldr) and the confirmed box become one
   simpler box. The heading carries the page's main phrase and its count ("53 Christmas events for kids in New York
   City, researched and confirmed"); the facts that help a parent decide stay (free events, Santa, parades and tree
   lightings, the season); the confirmation says what was checked and when; the checklist stays folded. ---- */
function mdFoundBox(tldr, city) {
  if (MD_FR) return mdFoundBoxFr(MD_FR_HTML, city);
  if (MD_DE) return mdFoundBoxDe(MD_FR_HTML, city);
  if (MD_NL) return mdFoundBoxNl(MD_FR_HTML, city);
  if (MD_IT) return mdFoundBoxIt(MD_FR_HTML, city);
  const lis = [...tldr.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((m) => m[1].trim());
  const total = (lis.map((l) => l.match(/<strong>([\d,]+) Christmas events? for kids<\/strong>/)).find(Boolean) || [])[1];
  const when = (lis.map((l) => l.match(/checked on the host[\s\S]*? on ([A-Z][a-z]+ \d{1,2}, \d{4})/)).find(Boolean) || [])[1];
  const keep = lis.filter((l) => /free events|Meet Santa:|Parades and tree lightings:|Season:/.test(l));
  const iso = when ? (() => { const d = new Date(when + " 12:00 UTC"); return isNaN(d) ? "" : d.toISOString().slice(0, 10); })() : "";
  const h = total ? `${total} Christmas events in ${city}, researched and confirmed` : `Every Christmas event in ${city}, researched and confirmed`;
  return `<section class="rtt-conf rtt-conf--found" aria-labelledby="rtt-conf-h"><div class="rtt-conf__top"><span class="rtt-conf__badge" aria-hidden="true">${MD_CHECK_SVG.replace('width="14" height="14"', 'width="22" height="22"')}</span><div><p class="rtt-conf__k">What Rally found</p><h2 class="rtt-conf__h" id="rtt-conf-h">${h}</h2></div></div>`
    + (keep.length ? `<ul class="rtt-conf__f">${keep.map((l) => `<li>${l}</li>`).join("")}</ul>` : "")
    + `<p class="rtt-conf__p">We confirmed the details parents ask about most on each organizer’s own website, so you don’t have to${when ? `. Last checked <time datetime="${iso}">${when}</time>` : ""}.</p>`
    + `<details class="rtt-conf__x"><summary><span>See the details parents ask about most</span><span class="rtt-conf__n">${MD_CF_CHECKS.length}</span></summary><ul class="rtt-conf__l">${MD_CF_CHECKS.map((c) => `<li>${MD_CHECK_SVG}<span>${c}</span></li>`).join("")}</ul></details>`
    + `<p class="rtt-conf__o">Organizers run these events, not Rally Takes the Train, and we publish what they tell us. Organizing one of these events? <a href="/verify-your-christmas-event">Verify your listing</a> or <a href="/list-your-christmas-event">add it free</a>, and get free analytics for your event.</p></section>`;
}
/* Dec 1 2026 (owner request, after the French audit): every number a French page states is the page's own count, the
   same one saved to the database (rtt_page_counts, from pageCountsOf): the season's events and free events, past ones
   included. The page's older sentences are rewritten to it; the section jump links, which count what is still to come,
   say so; finished events leave the "grands rendez-vous" lists; "dates encore provisoires" goes (every date on the
   page is confirmed); and the theme's leftovers (Previous / Next, English tags) are French or hidden. */
/* Dec 1 2026: German pages (Germany, Austria, Switzerland). Same aims as mdFrTrust: nothing finished, nothing
   English, no number that disagrees with the cards. */
/* Dec 1 2026: German cards whose category disagrees with their own name ("Berliner Weihnachtszeit" filed as a story
   hour, a rink filed as a light trail) get the category the name says, and the label on the card follows its
   category, so filters, counts and labels agree. Only strong name signals move a card. */
var DE_TY_LABEL = { market: "Weihnachtsmarkt", show: "Weihnachtstheater", story: "Weihnachtliche Vorlesestunde", crafts: "Weihnachtsbasteln", santa: "Nikolaus & Weihnachtsmann", lights: "Lichterglanz", parade: "Weihnachtsumzug", outing: "Familienangebot zu Weihnachten", trains: "Weihnachtszug", food: "Weihnachtliches Essen" };
var DE_TY_LABEL_AT = { market: "Christkindlmarkt", show: "Kindertheater", story: "Märchen & Geschichten", santa: "Besuch vom Nikolo", lights: "Lichterpfad", parade: "Weihnachtsumzug", outing: "Familienangebot zu Weihnachten", trains: "Weihnachtszug", crafts: "Weihnachtsbasteln", food: "Weihnachtliches Essen" };
var DE_TY_LABEL_CH = { market: "Weihnachtsmarkt", show: "Weihnachtsvorstellung", story: "Geschichten", santa: "Samichlaus", lights: "Lichter", parade: "Chlausumzug", outing: "Ausflug", trains: "Weihnachtszug", crafts: "Basteln", food: "Backen" };
var DE_LABEL_TY = { "Kindertheater": "show", "Besuch vom Nikolo": "santa", "Christkindlmarkt mit Kinderprogramm": "market", "Christkindlmarkt": "market", "Weihnachtsmusik für Kinder": "show", "Märchen & Geschichten": "story", "Rund ums Christkind": "santa", "Samichlaus": "santa", "Chlausumzug": "parade", "Weihnachtsmarkt mit Kinderprogramm": "market", "Weihnachtsmarkt": "market", "Weihnachtstheater": "show", "Weihnachtsvorstellung": "show", "Weihnachtssingen": "show", "Weihnachtliche Vorlesestunde": "story", "Geschichten": "story", "Weihnachtsbasteln": "crafts", "Basteln": "crafts", "Backen": "crafts", "Nikolaus & Weihnachtsmann": "santa", "Nikolaus und Weihnachtsmann": "santa", "Vorlesen mit dem Nikolaus": "santa", "Frühstück mit dem Weihnachtsmann": "santa", "Lichterpfad": "lights", "Lichter": "lights", "Lichterglanz": "lights", "Adventsbeleuchtung": "lights", "Weihnachtsumzug": "parade", "Umzug": "parade", "Familienangebot zu Weihnachten": "outing", "Ausflug": "outing", "Eislaufen": "outing", "Weihnachtszug": "trains" };
function mdDeNameTy(name) {
  const n = String(name || "").toLowerCase();
  if (/(?:weihnachts|advents|christkindl?e?s?|christ|winter|nikolaus|lichter|kunsthandwerker|kinder\w*|sternschnuppen|nostalgie|mittelalter\w*|wald)markt|weihnachtsmärkte|weihnachtsdorf|weihnachtsrummel|budenzauber|winterwelt\b|winterland\b|weihnachtszeit (?:am|auf|im|an)\b/.test(n) && !/basteln|werkstatt|lesung|vorlese|konzert|theater|singen/.test(n)) return "market";
  if (n.split(/[^a-zäöüß]+/).some((w) => /^[a-zäöüß]{3,}markt$/.test(w) && !/^(?:neu|alt|heu|korn|fisch|ober|unter|haupt|holz|kohl|wein|vieh|pferde|roß|ross|butter|salz|kräuter)markt$/.test(w)) && !/basteln|werkstatt|lesung|vorlese|konzert|theater|singen/.test(n)) return "market";
  if (/eisbahn|eislauf|schlittschuh|eisstock/.test(n) && !/markt/.test(n)) return "rink";
  if (/(?:dampf|nikolaus|weihnachts|advents|park)(?:zug|bahn|eisenbahn)|zugfahrt|bahnfahrt/.test(n) && !/eisbahn/.test(n)) return "trains";
  return "";
}
function mdDeTypes(html) {
  return html.replace(/<section class="rtt-pe-ride[^"]*"[^>]*>[\s\S]*?(?=<section class="rtt-pe-ride|<\/main>|$)/g, (card) => {
    const name = mdText((card.match(/<h3[^>]*>(?:<a[^>]*>)?([^<]*)/) || [])[1] || ""), tyM = card.match(/\bdata-xf-ty="([^"]*)"/);
    if (!tyM) return card;
    const tys = tyM[1].split(/\s+/).filter(Boolean), want = mdDeNameTy(name);
    let ty = tys[0] || "", label = null;
    if (want === "market" && ty !== "market") { ty = "market"; label = "Weihnachtsmarkt"; }
    else if (want === "rink" && !["outing", "market"].includes(ty)) { ty = "outing"; label = "Eislaufen"; }
    else if (want === "trains" && ty !== "trains") { ty = "trains"; label = "Weihnachtszug"; }
    let out = card;
    if (ty !== tys[0]) out = out.replace(tyM[0], `data-xf-ty="${[ty, ...tys.filter((t) => t !== ty && !(want === "rink" && t === "lights"))].join(" ")}"`);
    // the visible label: keep it when it already belongs to the card's category, else the category's own label
    out = out.replace(/(<p class="rtt-pe-ride__op">)<span class="rtt-pe-tag(?: rtt-pe-tag--\w+)?">([^<]*)<\/span>/, (m, a, lab) => {
      if (lab === "Kostenlos") return m;
      const TL = MD_LOC === "de-AT" ? DE_TY_LABEL_AT : MD_LOC === "de-CH" ? DE_TY_LABEL_CH : DE_TY_LABEL, lt = DE_LABEL_TY[lab.replace(/&amp;/g, "&")], next = (label && (TL[ty] || label)) || (lt && lt !== ty && TL[ty]) || null;
      return next ? `${a}<span class="rtt-pe-tag">${mdEsc(next)}</span>` : m;
    });
    return out;
  });
}
/* Dec 1 2026: German research text left in the pages. Sentences about how we researched ("bei der Recherche", "die
   Quellen nennen") and last year's specifics given as reference ("2024 lagen sie bei 8 Euro", "2025 lief der Markt
   vom 17.") go; history stays ("seit 2023", "1434"). Sentences are split the German way: "17. Dezember" and "z. B."
   do not end a sentence. Visible text and the FAQ data get the same treatment so they keep matching. */
var DE_NOTE = /bei (?:unserer|der) Recherche|(?:nennen?|nennt) (?:die|keine der) Quellen|(?:in den|laut den) (?:geprüften |verfügbaren )?Quellen|die Quellen? (?:nennt|nennen)|Broschüre|Pressemitteilung|laut Übersicht|Übersicht (?:der|aller) [^.]* von 20\d\d|\(Stand \d|macht die Seite keine Angaben|nennt die Seite nicht|wird nicht genannt\.|sind hier nicht bestätigt|ist hier nicht bestätigt/;
var DE_STALE = /\b(?:201[5-9]|202[0-5])\b/, DE_DETAIL = /Euro|€|Franken|CHF|\bUhr\b|\blief\b|kostete|\blagen?\b|\bvom \d|bis zum|geöffnet|öffnete|eröffnete|Eintritt|\bfand\b|statt\b|besuchte|Gäste|Besucher|\bgab es\b|\bgab\b|Programm|\bwaren\b|\bwar\b|\bstand\b|\bhatte\b|\bnennt\b|zählte|Ausgabe/;
function deSentences(t) {
  const out = []; let cur = "";
  const parts = t.split(/(?<=[.!?])(\s+)/);
  for (let i = 0; i < parts.length; i += 2) {
    cur += parts[i] + (parts[i + 1] || "");
    const tail = parts[i].trim(), next = (parts[i + 2] || "").trim();
    const abbr = /(?:^|\s)(?:\d{1,2}|z|B|ca|Nr|St|u|a|bzw|inkl|ggf|Dr|Str|evtl|usw|Hl|Jh|bspw|Mio|Mrd|Tel|Abs|vgl|d|h|o|ä)\.$/.test(tail);
    if (!next || (!abbr && /^[A-ZÄÖÜ„"(0-9]/.test(next))) { out.push(cur); cur = ""; }
  }
  if (cur) out.push(cur);
  return out;
}
function deCleanText(t) {
  if (!DE_STALE.test(t) && !DE_NOTE.test(t)) return t;
  const keep = deSentences(t).filter((x) => !(DE_NOTE.test(x) || (DE_STALE.test(x) && DE_DETAIL.test(x) && !/\b202[67]\b/.test(x) && !/\b(?:seit|bis heute|Anfang|gegründet)\b/i.test(x))));
  return keep.join("").trim();
}
function mdDeStale(html) {
  const a = html.indexOf("<article"), b = html.lastIndexOf("</article>");
  if (a < 0 || b < a) return html;
  let mid = html.slice(a, b);
  // paragraphs and tips in the article (text-only ones: a paragraph with links or markup is left as it is)
  mid = mid.replace(/(<p(?: class="[^"]*")?>)([^<]{20,4000})(<\/p>)/g, (m, x, t, y) => { const c = deCleanText(t); return c === t ? m : c ? x + c + y : ""; });
  // the FAQ data says the same as the page
  mid = mid.replace(/(<script type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g, (m, x, j, y) => { try { const o = JSON.parse(j); let ch = false; const walk = (v) => { if (v && typeof v === "object") { for (const k of Object.keys(v)) { if (k === "text" && typeof v[k] === "string") { const c = deCleanText(v[k]); if (c !== v[k]) { v[k] = c; ch = true; } } else walk(v[k]); } } }; walk(o); return ch ? x + JSON.stringify(o).replace(/</g, "\\u003c") + y : m; } catch (e) { return m; } });
  // "Rally hat 28 weitere Veranstaltung" reads "Veranstaltungen" when it is more than one
  mid = mid.replace(/(<b data-ul-count>(\d+)<\/b> weitere )Veranstaltung( in )/g, (m, x, n, y) => (+n === 1 ? m : x + "Veranstaltungen" + y));
  return html.slice(0, a) + mid + html.slice(b);
}
/* Dec 1 2026: Dutch pages (the Netherlands and Flanders): the same checks as German pages, in Dutch. */
var NL_TY_LABEL = { market: "Kerstmarkt", show: "Kerstvoorstelling", story: "Voorlezen", crafts: "Knutselen", santa: "Sinterklaas", lights: "Lichtjes", parade: "Optocht", outing: "Gezinsactiviteit", trains: "Kersttrein", food: "Kerstontbijt" };
var NL_LABEL_TY = { "Sinterklaas": "santa", "Kerstman": "santa", "Bezoek van de Kerstman": "santa", "Ontbijt met de Kerstman": "santa", "Kerstmarkt": "market", "Markt": "market", "Kerstvoorstelling": "show", "Sinterklaasvoorstelling": "show", "Kerstliedjes zingen": "show", "Schaatsen": "outing", "Schaatsbaan": "outing", "Kerstuitje met het gezin": "outing", "Gezinsactiviteit": "outing", "Gezinsactiviteit met kerst": "outing", "Lichtroute": "lights", "Lichtjes": "lights", "Kerstboom aansteken": "lights", "Knutselen": "crafts", "Kerstknutselen": "crafts", "Sinterklaasknutselen": "crafts", "Optocht": "parade", "Kerstvoorlezen": "story", "Voorlezen": "story", "Kersttrein": "trains", "Kerstontbijt": "food" };
function mdNlNameTy(name) {
  const n = String(name || "").toLowerCase();
  if (/(?:kerst|winter|advent|sinterklaas|kunst|cadeau|lichtjes|dickens)\w*markt|kerstdorp|kerstfair|kerstmarkten/.test(n) && !/knutsel|workshop|voorlees|concert|voorstelling|zingen/.test(n)) return "market";
  if (/schaats|ijsbaan|ijspiste/.test(n) && !/markt/.test(n)) return "rink";
  if (/(?:stoom|kerst|sint|sinterklaas)(?:trein|tram)|treinrit|tramrit/.test(n)) return "trains";
  return "";
}
function mdNlTypes(html) {
  return html.replace(/<section class="rtt-pe-ride[^"]*"[^>]*>[\s\S]*?(?=<section class="rtt-pe-ride|<\/main>|$)/g, (card) => {
    const name = mdText((card.match(/<h3[^>]*>(?:<a[^>]*>)?([^<]*)/) || [])[1] || ""), tyM = card.match(/\bdata-xf-ty="([^"]*)"/);
    if (!tyM) return card;
    const tys = tyM[1].split(/\s+/).filter(Boolean), want = mdNlNameTy(name);
    let ty = tys[0] || "", label = null;
    if (want === "market" && ty !== "market") { ty = "market"; label = "Kerstmarkt"; }
    else if (want === "rink" && !["outing", "market"].includes(ty)) { ty = "outing"; label = "Schaatsen"; }
    else if (want === "trains" && ty !== "trains") { ty = "trains"; label = "Kersttrein"; }
    let out = card;
    if (ty !== tys[0]) out = out.replace(tyM[0], `data-xf-ty="${[ty, ...tys.filter((t) => t !== ty && !(want === "rink" && t === "lights"))].join(" ")}"`);
    out = out.replace(/(<p class="rtt-pe-ride__op">)<span class="rtt-pe-tag(?: rtt-pe-tag--\w+)?">([^<]*)<\/span>/, (m, a, lab) => {
      if (lab === "Gratis") return m;
      const lt = NL_LABEL_TY[lab.replace(/&amp;/g, "&")], next = label || (lt && lt !== ty && NL_TY_LABEL[ty]) || null;
      return next ? `${a}<span class="rtt-pe-tag">${mdEsc(next)}</span>` : m;
    });
    return out;
  });
}
var NL_NOTE = /bij (?:ons|het) onderzoek|(?:de|geen van de) bronnen|vermeldt de (?:pagina|site|bron) (?:niet|geen)|(?:pagina|site) noemt (?:geen|niet)|wordt niet (?:vermeld|genoemd)\.|brochure|persbericht|\(stand \d|op het moment van schrijven|toen deze pagina werd geschreven/i;
var NL_DETAIL = /euro|€|\buur\b|\bliep\b|kostte|\blagen?\b|\bvan \d|tot en met|t\/m|\bopen\b|opende|toegang|entree|vond plaats|bezoekers|\bwas\b|\bwaren\b|\bstond\b|\bhad\b|programma|editie/i;
function nlSentences(t) {
  const out = []; let cur = "";
  const parts = t.split(/(?<=[.!?])(\s+)/);
  for (let i = 0; i < parts.length; i += 2) {
    cur += parts[i] + (parts[i + 1] || "");
    const tail = parts[i].trim(), next = (parts[i + 2] || "").trim();
    const abbr = /(?:^|\s)(?:o\.a|bijv|ca|nr|st|mr|dr|incl|excl|zgn|m\.u\.v|t\.m|a\.s|i\.p\.v|enz|bv)\.$/i.test(tail);
    if (!next || (!abbr && /^[A-Z’'„"(0-9]/.test(next))) { out.push(cur); cur = ""; }
  }
  if (cur) out.push(cur);
  return out;
}
function nlCleanText(t) {
  if (!DE_STALE.test(t) && !NL_NOTE.test(t)) return t;
  const keep = nlSentences(t).filter((x) => !(NL_NOTE.test(x) || (DE_STALE.test(x) && NL_DETAIL.test(x) && !/\b202[67]\b/.test(x) && !/\b(?:sinds|al sinds|opgericht|traditie)\b/i.test(x))));
  return keep.join("").trim();
}
var IT_NOTE = /(?:durante|nella) (?:nostra |la )?ricerca|le fonti (?:non )?(?:indicano|riportano|citano)|nessuna (?:delle )?fonti?|(?:la pagina|il sito) non (?:indica|riporta|precisa)|non (?:è |viene )?(?:indicato|riportato)\.|brochure|comunicato stampa|\(aggiornato al \d|al momento della stesura/i;
var IT_DETAIL = /euro|€|\bore\b|\balle \d|costava|costavano|\bdal \d|fino al|aperto|apertura|ingresso|si è svolt|visitatori|\bera\b|\berano\b|\bc’era\b|\bc'era\b|programma|edizione/i;
function itCleanText(t) {
  if (!DE_STALE.test(t) && !IT_NOTE.test(t)) return t;
  const keep = nlSentences(t).filter((x) => !(IT_NOTE.test(x) || (DE_STALE.test(x) && IT_DETAIL.test(x) && !/\b202[67]\b/.test(x) && !/\b(?:dal|sin dal|fondat|tradizione)\b/i.test(x) )));
  return keep.join("").trim();
}
function mdItTrust(html, today) {
  const [N] = pageCountsOf(html); if (!N) return html;
  let out = html;
  const a = out.indexOf("<article"), b = out.lastIndexOf("</article>");
  if (a >= 0 && b > a) {
    let mid = out.slice(a, b);
    mid = mid.replace(/(<p(?: class="[^"]*")?>)([^<]{20,4000})(<\/p>)/g, (m, x, t, y) => { const c = itCleanText(t); return c === t ? m : c ? x + c + y : ""; });
    mid = mid.replace(/(<script type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g, (m, x, j, y) => { try { const o = JSON.parse(j); let ch = false; const walk = (v) => { if (v && typeof v === "object") { for (const k of Object.keys(v)) { if (k === "text" && typeof v[k] === "string") { const c = itCleanText(v[k]); if (c !== v[k]) { v[k] = c; ch = true; } } else walk(v[k]); } } }; walk(o); return ch ? x + JSON.stringify(o).replace(/</g, "\\u003c") + y : m; } catch (e) { return m; } });
    out = out.slice(0, a) + mid + out.slice(b);
  }
  out = out.replace(/<section class="rtt-ul"[^>]*>(?:(?!<\/section>)[\s\S])*?<b data-ul-count>0<\/b>[\s\S]*?<\/section>/, "");
  out = out.replace(/(<span class="rtt-ul__more">\+(\d+)<\/span>[\s\S]{0,600}?<b data-ul-count>)\d+(<\/b>)/g, "$1$2$3");
  out = out.replace(/(<span class="rtt-xc__v">(?:<a [^>]*>)?)([^<,]{4,70}), \2(?=[,<])/g, "$1$2");
  out = out.replace(/<a href="(\/christmas-events\/[^"]+)" class="item-pagination-link item-pagination-link--(?:prev|next)">[\s\S]*?<\/a>/g, (m, h) => (/^\/christmas-events\/natale-con-i-bambini-/.test(h) ? m : ""));
  out = out.replace(/(<div class="(?:visually-hidden|item-pagination-prev-next)">)Previous(<\/div>)/g, "$1Precedente$2").replace(/(<div class="(?:visually-hidden|item-pagination-prev-next)">)Next(<\/div>)/g, "$1Successivo$2")
    .replace(/<div class="blog-meta-item blog-meta-item--tags"/, '<div hidden class="blog-meta-item blog-meta-item--tags"');
  return out;
}
/* Dec 1 2026: an Italian page with no events yet promised "arrivano a fine novembre": after November it says plainly
   that the dates are still being checked, in Italian, with the right language tags */
function mdItSoon(html) {
  if (!html || !html.includes('class="rtt-soon"')) return null;
  return html.replace(/(<html\b[^>]*\blang=")[^"]*"/, '$1it-IT"').replace(/(<meta property="og:locale" content=")[^"]*"/, '$1it_IT"')
    .replace(/Gli eventi di Natale (20\d\d) arrivano a fine novembre/g, "Eventi di Natale $1: stiamo ancora verificando le date")
    .replace(/(Gli )?eventi di Natale (20\d\d) arrivano a fine novembre\./g, (m, g, y) => `${g ? "Gli e" : "E"}venti di Natale ${y}: stiamo ancora verificando le date.`)
    .replace(/arrivano a fine novembre/g, "arriveranno appena verificati")
    .replace(/((?:esc[eo]|escono|pubblica(?:no)?|arriva(?:no)?)[^.<]{0,40}?) a fine novembre/g, "$1 tra fine novembre e inizio dicembre")
    .replace(/(<a [^>]*class="blog-item-category[^"]*"[^>]*>)Christmas Events for Kids(<\/a>)/g, "$1Natale con i bambini$2").replace(/(data-content-field="author">)Written by /, "$1Di ")
    .replace(/"inLanguage":"en(?:-[A-Z]{2})?"/g, '"inLanguage":"it-IT"');
}
function mdNlTrust(html, today) {
  const [N, F] = pageCountsOf(html); if (!N) return html;
  let out = html;
  const a = out.indexOf("<article"), b = out.lastIndexOf("</article>");
  if (a >= 0 && b > a) {
    let mid = out.slice(a, b);
    mid = mid.replace(/(<p(?: class="[^"]*")?>)([^<]{20,4000})(<\/p>)/g, (m, x, t, y) => { const c = nlCleanText(t); return c === t ? m : c ? x + c + y : ""; });
    mid = mid.replace(/(<script type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g, (m, x, j, y) => { try { const o = JSON.parse(j); let ch = false; const walk = (v) => { if (v && typeof v === "object") { for (const k of Object.keys(v)) { if (k === "text" && typeof v[k] === "string") { const c = nlCleanText(v[k]); if (c !== v[k]) { v[k] = c; ch = true; } } else walk(v[k]); } } }; walk(o); return ch ? x + JSON.stringify(o).replace(/</g, "\\u003c") + y : m; } catch (e) { return m; } });
    out = out.slice(0, a) + mid + out.slice(b);
  }
  out = out.replace(/<section class="rtt-ul"[^>]*>(?:(?!<\/section>)[\s\S])*?<b data-ul-count>0<\/b>[\s\S]*?<\/section>/, "");
  out = out.replace(/(<b data-ul-count>(\d+)<\/b> )activiteit( in )/g, (m, x, n, y) => (+n === 1 ? m : x + "activiteiten" + y));
  const known = (slug) => MD_PAGES.has("/christmas-events/" + slug) || /^kerst-met-kinderen-(?:nederland|belgie)$/.test(slug) || NL_KNOWN.has(slug);
  out = out.replace(/<li><a href="\/christmas-events\/(kerst-met-kinderen-[a-z0-9-]+)">[^<]*<\/a><\/li>/g, (m, slug) => (known(slug) ? m : ""));
  const ended = new Set(), cards = mdCardList(html);
  const pastAt = html.indexOf('id="town-past-events"');
  if (pastAt > 0) for (const m of html.slice(pastAt).matchAll(/<section class="rtt-pe-ride[^"]*" id="([^"]+)"|data-rtt-evp="([a-z0-9-]+)"/g)) ended.add(m[1] ? "#" + m[1] : m[2]);
  for (const c of cards) if (c.last && today && c.last < today) { if (c.slug) ended.add(c.slug); if (c.id) ended.add("#" + c.id); }
  const endedLink = (h) => ended.has(h.startsWith("#") ? h : h.replace(/^\/christmas-events\//, ""));
  out = out.replace(/<nav id="rtt-big"[\s\S]*?<\/nav>/, (nav) => nav.replace(/<li>(?:(?!<\/li>)[\s\S])*?href="((?:\/christmas-events\/[a-z0-9-]+)|#ev-[a-z0-9-]+)"(?:(?!<\/li>)[\s\S])*?<\/li>/g, (li, h) => (endedLink(h) ? "" : li)));
  out = out.replace(/(<p class="rb-n rb-c">)([\s\S]*?)(<\/p>)/g, (m, a, body, b) => a + body.replace(/<a href="([^"]+)"[^>]*>[\s\S]*?<\/a>/g, (x, h) => (endedLink(h) ? "" : x)).replace(/(?:\s*(?:·|,)\s*){2,}/g, " · ").replace(/^\s*(?:·|,)\s*|\s*(?:·|,)\s*$/g, "") + b);
  out = out.replace(/(<span class="rtt-ul__more">\+(\d+)<\/span>[\s\S]{0,600}?<b data-ul-count>)\d+(<\/b>)/g, "$1$2$3");
  out = out.replace(/(<span class="rtt-xc__v">(?:<a [^>]*>)?)([^<,]{4,70}), \2(?=[,<])/g, "$1$2");
  // the byline date: the day the page was last rebuilt
  if (today) out = out.replace(/(<p class="rtt-post__meta"><span>Bijgewerkt )<time datetime="[^"]*">[^<]*<\/time>/, (m, x) => `${x}<time datetime="${today}">${mdDate(today).getUTCDate()} ${NL_MOL[mdDate(today).getUTCMonth()]} ${today.slice(0, 4)}</time>`);
  out = out.replace(/<a href="(\/christmas-events\/[^"]+)" class="item-pagination-link item-pagination-link--(?:prev|next)">[\s\S]*?<\/a>/g, (m, h) => (/^\/christmas-events\/kerst-met-kinderen-/.test(h) ? m : ""));
  out = out.replace(/(<div class="(?:visually-hidden|item-pagination-prev-next)">)Previous(<\/div>)/g, "$1Vorige$2").replace(/(<div class="(?:visually-hidden|item-pagination-prev-next)">)Next(<\/div>)/g, "$1Volgende$2")
    .replace(/<div class="blog-meta-item blog-meta-item--tags"/, '<div hidden class="blog-meta-item blog-meta-item--tags"');
  return out;
}
function mdDeTrust(html, today) {
  const [N, F] = pageCountsOf(html); if (!N) return html;
  let out = mdDeStale(html);
  out = out.replace(/<section class="rtt-ul"[^>]*>(?:(?!<\/section>)[\s\S])*?<b data-ul-count>0<\/b>[\s\S]*?<\/section>/, "");
  // links to German city pages that no longer exist (Wesel) leave the "other cities" lists
  const known = (slug) => MD_PAGES.has("/christmas-events/" + slug) || DE_KNOWN.has(slug) || DE_AT.has(slug.replace(/^weihnachten-mit-kindern-/, "")) || DE_CH.has(slug.replace(/^weihnachten-mit-kindern-/, ""));
  out = out.replace(/<li><a href="\/christmas-events\/(weihnachten-mit-kindern-[a-z0-9-]+)">[^<]*<\/a><\/li>/g, (m, slug) => (known(slug) ? m : ""));
  const ended = new Set(), cards = mdCardList(html);
  const pastAt = html.indexOf('id="town-past-events"');
  if (pastAt > 0) for (const m of html.slice(pastAt).matchAll(/<section class="rtt-pe-ride[^"]*" id="([^"]+)"|data-rtt-evp="([a-z0-9-]+)"/g)) ended.add(m[1] ? "#" + m[1] : m[2]);
  for (const c of cards) if (c.last && today && c.last < today) { if (c.slug) ended.add(c.slug); if (c.id) ended.add("#" + c.id); }
  const endedLink = (h) => ended.has(h.startsWith("#") ? h : h.replace(/^\/christmas-events\//, ""));
  out = out.replace(/<nav id="rtt-big"[\s\S]*?<\/nav>/, (nav) => nav.replace(/<li>(?:(?!<\/li>)[\s\S])*?href="((?:\/christmas-events\/[a-z0-9-]+)|#ev-[a-z0-9-]+)"(?:(?!<\/li>)[\s\S])*?<\/li>/g, (li, h) => (endedLink(h) ? "" : li)));
  out = out.replace(/(<p class="rb-n rb-c">)([\s\S]*?)(<\/p>)/g, (m, a, body, b) => a + body.replace(/<a href="([^"]+)"[^>]*>[\s\S]*?<\/a>/g, (x, h) => (endedLink(h) ? "" : x)).replace(/(?:\s*(?:·|,)\s*){2,}/g, " · ").replace(/^\s*(?:·|,)\s*|\s*(?:·|,)\s*$/g, "") + b);
  out = out.replace(/(<span class="rtt-ul__more">\+(\d+)<\/span>[\s\S]{0,600}?<b data-ul-count>)\d+(<\/b>)/g, "$1$2$3");
  out = out.replace(/(<span class="rtt-xc__v">(?:<a [^>]*>)?)([^<,]{4,70}), \2(?=[,<])/g, "$1$2");
  out = out.replace(/<a href="(\/christmas-events\/[^"]+)" class="item-pagination-link item-pagination-link--(?:prev|next)">[\s\S]*?<\/a>/g, (m, h) => (/^\/christmas-events\/weihnachten-mit-kindern-/.test(h) ? m : ""));
  out = out.replace(/(<div class="(?:visually-hidden|item-pagination-prev-next)">)Previous(<\/div>)/g, "$1Zurück$2").replace(/(<div class="(?:visually-hidden|item-pagination-prev-next)">)Next(<\/div>)/g, "$1Weiter$2")
    .replace(/<div class="blog-meta-item blog-meta-item--tags"/, '<div hidden class="blog-meta-item blog-meta-item--tags"');
  return out;
}
function mdFrTrust(html, today) {
  const [N, F] = pageCountsOf(html); if (!N) return html;
  const cm = maskCards(html); let out = cm.out;
  const sg = (n, w) => `${n} ${w}${n > 1 ? "s" : ""}`;
  out = out.replace(/(en recense )\d+( sur )\d+/g, (m, a, b) => a + F + b + N)
    .replace(/(Voir les activités gratuites )\(\d+\)/g, (m, a) => `${a}(${F})`)
    .replace(/Cette page recense \d+ activités? de Noël, dont \d+ en accès gratuit/g, () => `Cette page recense ${sg(N, "activité")} de Noël, dont ${F} en accès gratuit`)
    .replace(/Cette page recense \d+ activités? vérifiées?/g, () => `Cette page recense ${sg(N, "activité")} ${N > 1 ? "vérifiées" : "vérifiée"}`)
    .replace(/(^|[^\d])\d+( des )\d+( activités sont gratuites)/g, (m, pre, a, b) => `${pre}${F}${a}${N}${b}`)
    .replace(/Nous avons vérifié \d+ activités?/g, () => `Nous avons vérifié ${sg(N, "activité")}`)
    .replace(/(Oui[.,]\s*)\d+ sur \d+(\s*(?:sont gratuites|:|,|et dont|dont))?/g, (m, a, b) => `${a}${F} sur ${N}${b && /dont/.test(b) ? ", dont" : b || ""}`)
    .replace(/(?:L’une|L'une|l’une|l'une) des \d+ activités est gratuite/g, () => (F === 1 ? `L’une des ${N} activités est gratuite` : `${F} des ${N} activités sont gratuites`))
    .replace(/\s*\((?:dates? encore provisoires?|date à confirmer)\)/g, "");
  out = cm.restore(out);
  // the jump links count the sections under them: what is still to come
  out = out.replace(/(<p class="rtt-fp__jump"[^>]*>[\s\S]*?<\/p>)/, (j) => j.replace(/>Gratuit </, ">Gratuites à venir <").replace(/>Payant ou tarif à vérifier </, ">Payantes à venir <"));
  // the sign-up panel that says "0 autres activités" on a one-event page goes
  out = out.replace(/<section class="rtt-ul"[^>]*>(?:(?!<\/section>)[\s\S])*?<b data-ul-count>0<\/b>[\s\S]*?<\/section>/, "");
  // finished events leave the lists of highlights
  const ended = new Set(), lastOf = new Map();
  const cards = mdCardList(html), endedNames = new Set();
  for (const c of cards) if (c.last) { if (c.slug) lastOf.set(c.slug, c.last); if (c.id) lastOf.set("#" + c.id, c.last); }
  const pastAt = html.indexOf('id="town-past-events"');
  if (pastAt > 0) for (const m of html.slice(pastAt).matchAll(/<section class="rtt-pe-ride[^"]*" id="([^"]+)"|data-rtt-evp="([a-z0-9-]+)"/g)) ended.add(m[1] ? "#" + m[1] : m[2]);
  for (const [k, v] of lastOf) if (today && v < today) ended.add(k);
  const endedLink = (h) => ended.has(h.startsWith("#") ? h : h.replace(/^\/christmas-events\//, ""));
  for (const c of cards) if (c.name && ((c.slug && ended.has(c.slug)) || (c.id && ended.has("#" + c.id)))) endedNames.add(mdEsc(mdText(c.name)));
  out = out.replace(/<nav id="rtt-big"[\s\S]*?<\/nav>/, (nav) => nav
    .replace(/<li>(?:(?!<\/li>)[\s\S])*?href="((?:\/christmas-events\/[a-z0-9-]+)|#ev-[a-z0-9-]+)"(?:(?!<\/li>)[\s\S])*?<\/li>/g, (li, h) => (endedLink(h) ? "" : li))
    // link lists ("Où voir le père Noël"): the finished ones go
    .replace(/(<p class="rb-n rb-c">)([\s\S]*?)(<\/p>)/g, (m, a, body, b) => a + body.replace(/<a href="([^"]+)"[^>]*>[\s\S]*?<\/a>/g, (x, h) => (endedLink(h) ? "" : x)) + b)
    // a sentence naming a finished event drops its name: "A, B et C" -> "A et C"
    .replace(/(<dd>)([\s\S]*?)(<\/dd>)/g, (m, a, body, b) => { let t = body; for (const x of [...body.matchAll(/<a href="([^"]+)"[^>]*>[\s\S]*?<\/a>/g)]) if (endedLink(x[1])) t = t.replace(new RegExp(`(?:,\\s*|\\s+et\\s+)?${x[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`), ""); for (const nm of endedNames) for (const v of [nm, mdText(nm)]) { const e = v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+"); if (new RegExp(`(?:^|[\\s:,>])${e}(?=[,.]|\\s+et\\s)`).test(t)) t = t.replace(new RegExp(`(,\\s*|\\s+et\\s+)${e}(?=[,.]|\\s+et\\s)|${e}(,\\s*|\\s+et\\s+)`), (m0, p1, p2) => (p1 && /et/.test(p1) ? "" : p2 && /et/.test(p2) ? "" : "")); } t = t.replace(/:\s*,\s*/, " : ").replace(/,\s+([^,<]*<a [^>]*>[^<]*<\/a>)\s*\./, " et $1."); return a + t + b; }));
  // one-event pages: "1 activité", not "Les 1 activité"
  if (N === 1) out = out.replace(/(data-xf-count>)Les 1 activité</, "$11 activité<").replace(/&quot;all&quot;:&quot;Les \{t\} activités&quot;/, "&quot;all&quot;:&quot;{t} activité&quot;");
  // the filter chips: "1 marché", not "1 Marchés" is the chip's label, so it stays; the FAQ line about sign-ups only when one is needed
  out = out.replace(/ Certaines demandent tout de même une inscription\./g, "");
  // a list's own count is the number of names it shows; the button keeps the season's total
  out = out.replace(/(<h3>([^<]*)<\/h3>\s*<span class="rtt-lx__n">)\d+ (sorties?)( <span class="rtt-ok">[^<]*<\/span>)?(<\/span>[\s\S]*?<\/summary>)(\s*<p class="rb-n rb-c">)([\s\S]*?)(<\/p>)/g, (m, a, h3, w, ok, mid, p0, body, p1) => { const up = cards.filter((c) => !(c.last && today && c.last < today) && !endedNames.has(mdEsc(mdText(c.name))));
      const k = /gratuit/i.test(h3) ? up.filter((c) => c.fl.includes("free")).length : /p[èe]re no[ëe]l/i.test(h3) ? up.filter((c) => c.ty.includes("santa")).length : (body.match(/<a href="(?:\/christmas-events\/|#ev-)/g) || []).length; return `${a}${k} ${k > 1 ? "sorties" : "sortie"} à venir${ok || ""}${mid}${p0}${body}${p1}`; });
  out = out.replace(/(Voir les activités gratuites) \((\d+)\)/g, (m, a, n) => `Toutes les activités gratuites de la saison (${n})`);
  // French punctuation after a link: no space before a comma or a full stop
  out = out.replace(/<\/a>[ \t]+([,.])(?=\s|<)/g, "</a>$1");
  // after a colon, a heading carries on in lower case ("Gratuit : activités de Noël…")
  out = out.replace(/((?:Gratuit|Payant ou tarif à vérifier)\s*(?:&nbsp;|\u00a0|\u202f)?:\s*)Activités/g, "$1activités");
  // every list of event links on the page (markets, free, père Noël): finished events go
  out = out.replace(/(<p class="rb-n rb-c">)([\s\S]*?)(<\/p>)/g, (m, a, body, b) => a + body.replace(/<a href="([^"]+)"[^>]*>[\s\S]*?<\/a>/g, (x, h) => (endedLink(h) ? "" : x)) + b);
  // the card date tiles too: "sam. / 5 / déc.", "du / 27 / nov. au 3 janv.", "dès le / 5 / déc. · 2 dates"
  out = out.replace(/<span class="rtt-xt__m">([^<]{2,8})<\/span><span class="rtt-xt__d">(\d{1,2})<\/span><span class="rtt-xt__s">([^<]{0,24})<\/span>/g, (m, mo, d, x) => {
    const [t, b] = /^au\s/.test(x) ? ["du", `${mo} ${x}`] : /^\d+ (?:dates?|jours?)$/.test(x) ? ["dès le", `${mo} · ${x}`] : x ? [x, mo] : ["", mo];
    return `<span class="rtt-xt__m">${t}</span><span class="rtt-xt__d">${d}</span><span class="rtt-xt__s">${b}</span>`; });
  // "Rally le corgi a trouvé N autres activités" says the same number as its "+N" badge
  out = out.replace(/(<span class="rtt-ul__more">\+(\d+)<\/span>[\s\S]{0,600}?<b data-ul-count>)\d+(<\/b>)/g, "$1$2$3");
  // the highlights heading counts what it shows
  out = out.replace(/<nav id="rtt-big"[\s\S]*?<\/nav>/, (nav) => { const k = nav.split("<li>").length - 1; return k ? nav.replace(/Les \d+ rendez-vous/, `Les ${k} rendez-vous`).replace(/\b(?:Les|les) (?:deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze) (rendez-vous|sorties)\b/, `les ${k} $1`) : nav; });
  // an address that repeats itself ("Cours Mirabeau, Cours Mirabeau, Aix")
  out = out.replace(/(<span class="rtt-xc__v">(?:<a [^>]*>)?)([^<,]{4,70}), \2(?=[,<])/g, "$1$2");
  // research notes that were never meant for parents
  out = out.replace(/(<p>|<p class="rtt-ev__tip">(?:<b>[^<]*<\/b>\s*)?)([^<]*)(<\/p>)/g, (m, a, t, b) => { const u = t.replace(/(?:^|(?<=[.!?]\s))[^.!?]*(?:est déduit|La fiche (?:parle|ne précise|reprend|indique)|la fiche reprend|selon une autre source|selon (?:la|une) source|quand cette page a été écrite|Nous n’avons pas trouvé|Les noms sont traduits)[^.!?]*[.!?]\s*/g, ""); return u.trim() ? a + u + b : a + t + b; });
  // date tiles read the French way: "ven. 4 déc.", "du 27 nov. au 3 janv."
  out = out.replace(/<span class="rb-d"><i>([^<]{2,8})<\/i><b>(\d{1,2})<\/b><em>([^<]{0,24})<\/em><\/span>/g, (m, mo, d, x) => /^\d+ dates?$/.test(x) ? `<span class="rb-d"><i>dès le</i><b>${d}</b><em>${mo} · ${x}</em></span>` : /^au\s/.test(x)
    ? `<span class="rb-d"><i>du</i><b>${d}</b><em style="white-space:normal">${mo} ${x}</em></span>`
    : x ? `<span class="rb-d"><i>${x}</i><b>${d}</b><em>${mo}</em></span>` : `<span class="rb-d"><i>&nbsp;</i><b>${d}</b><em>${mo}</em></span>`);
  // a holding block left from before the season ("Les sorties de Noël 2026 arrivent fin novembre") goes once there are events
  out = out.replace(/<div class="box"><h2>Les sorties de Noël \d{4} arrivent [^<]*<\/h2>(?:(?!<\/div>)[\s\S])*<\/div>\s*/g, "");
  // the byline date: the day the page was last rebuilt, not the day the post was first written
  if (today) out = out.replace(/(<p class="rtt-post__meta"><span>)Mis à jour le <time datetime="[^"]*">[^<]*<\/time>(?: · \d+ min de lecture)?/, (m, a) => `${a}Mis à jour le <time datetime="${today}">${frN(mdDate(today).getUTCDate())} ${FR_MOL[mdDate(today).getUTCMonth()]} ${today.slice(0, 4)}</time>`);
  // the Christmas Eve tracker keeps a French name
  out = out.replace(/(?:le |Le )?Christmas Eve Express de Rally/g, (m) => (/^Le /.test(m) ? "Le " : /^le /.test(m) ? "le " : "") + "Noël en direct de Rally").replace(/Christmas Eve Express/g, "Noël en direct");
  // previous / next posts in English (other countries' guides) leave the French page
  out = out.replace(/<a href="(\/christmas-events\/[^"]+)" class="item-pagination-link item-pagination-link--(?:prev|next)">[\s\S]*?<\/a>/g, (m, h) => (/^\/christmas-events\/noel-/.test(h) ? m : ""));
  // research notes written in early November read as stale on the page: drop their date stamps
  out = mdFrStale(out);
  // theme leftovers
  out = out.replace(/(<div class="(?:visually-hidden|item-pagination-prev-next)">)Previous(<\/div>)/g, "$1Précédent$2").replace(/(<div class="(?:visually-hidden|item-pagination-prev-next)">)Next(<\/div>)/g, "$1Suivant$2")
    .replace(/<div class="blog-meta-item blog-meta-item--tags"/, '<div hidden class="blog-meta-item blog-meta-item--tags"');
  return out;
}
/* Dec 1 2026: sentences written while the season was being researched ("n'étaient pas encore publiés début
   novembre", "Au 7 novembre 2026, …", "attendu le 13 novembre") lose their past date stamps and speak in the present */
function mdFrStale(html) {
  const A = "(?:’|'|&rsquo;|&#x27;|&#39;)", S = "(?:\\s|&nbsp;|\u00a0|\u202f)";
  const R = (re, to) => (html = html.replace(new RegExp(re, "g"), to));
  R(`(?:Début|Fin|Au début de|À la fin de) (?:novembre|octobre)(?: 2026)?, ([a-zéèêàâîôûç])`, (m, c) => c.toUpperCase());
  R(`Au \\d{1,2} (?:novembre|octobre) 2026, ([a-zéèêàâîôûç])`, (m, c) => c.toUpperCase());
  html = html.replace(/[^.!?<>]{0,400}?(?:\bpas\b|\baucune?\b|\bn’a été\b)[^.!?<>]{0,400}?[.!?]/g, (sent) => sent
    .replace(new RegExp(`${S}+(?:en${S}+)?(?:au début de|début|fin|en|à la mi-|mi-)${S}*(?:novembre|octobre)(?:${S}2026)?(?=${S}*(?:dans les sources consultées)?${S}*[.;:,)])`, "g"), "")
    .replace(new RegExp(`${S}+(?:au moment de la consultation|dans les sources consultées|à ce jour|à ce stade)(?=${S}*[.;:,)])`, "g"), ""));
  R(`n${A}étai(t|ent)${S}+pas${S}+(encore${S}+)?`, (m, t) => (t === "t" ? "n’est pas " : "ne sont pas ") + (m.includes("encore") ? "encore " : ""));
  R(`n${A}avai(t|ent)${S}+pas${S}+(encore${S}+)?publié`, (m, t) => (t === "t" ? "n’a pas " : "n’ont pas ") + "encore publié");
  R(`Le programme (complet|détaillé)(?: de l${A}édition 2026)? est (?:attendu|annoncé) (?:le \\d{1,2} novembre(?: 2026)?|pour l${A}automne 2026|en novembre)\\.`, (m, k) => `Le programme ${k} est sur le site de l’organisateur.`);
  R(`Programme complet attendu le \\d{1,2} novembre(?: 2026)?\\.`, "Programme complet sur le site de l’organisateur.");
  R(`${S}*[:;]${S}*(?:le )?programme (?:complet|détaillé) (?:de l${A}édition 2026 )?est (?:attendu|annoncé) (?:le \\d{1,2} novembre(?: 2026)?|pour l${A}automne 2026|en novembre)`, "");
  R(`les fêtes d${A}Antibes commencent le 5 décembre`, "les fêtes d’Antibes commencent le 5 décembre");
  return html;
}
/* the same box in French, built from the cards (the French pages' own summary box is written differently) */
var MD_FR_HTML = "";
var MD_CF_CHECKS_FR = ["Les dates, les horaires et l’adresse exacte", "Les tarifs adultes, enfants et familles", "L’âge conseillé et ce que les enfants peuvent faire", "Le stationnement et les transports en commun", "Les toilettes, les tables à langer et l’accès poussette", "L’accessibilité et les options adaptées", "En intérieur ou en extérieur, et le plan B s’il pleut", "L’affluence à prévoir"];
function mdFoundBoxFr(html, city) { return frTypo(mdFoundBoxFr0(html, city)); }
var MD_CF_CHECKS_DE = ["Termine, Uhrzeiten und die genaue Adresse", "Eintrittspreise für Erwachsene, Kinder und Familien", "Empfohlenes Alter und was Kinder dort machen können", "Parken und öffentliche Verkehrsmittel", "Toiletten, Wickelräume und Zugang mit Kinderwagen", "Barrierefreiheit und reizarme Angebote", "Drinnen oder draußen, und was bei schlechtem Wetter passiert", "Wie voll es wird"];
var MD_CF_CHECKS_NL = ["Data, tijden en het precieze adres", "Prijzen voor volwassenen, kinderen en gezinnen", "Leeftijd en wat kinderen er kunnen doen", "Parkeren en openbaar vervoer", "Toiletten, verschoontafels en toegang met de buggy", "Toegankelijkheid en prikkelarme opties", "Binnen of buiten, en wat er gebeurt bij slecht weer", "Hoe druk het wordt"];
var MD_CF_CHECKS_IT = ["Date, orari e indirizzo esatto", "Prezzi per adulti, bambini e famiglie", "Età consigliata e cosa possono fare i bambini", "Parcheggio e mezzi pubblici", "Bagni, fasciatoi e accesso con il passeggino", "Accessibilità e opzioni a bassa stimolazione", "Al chiuso o all’aperto, e cosa succede col maltempo", "Quanta gente aspettarsi"];
function mdFoundBoxIt(html, city) {
  const [n, f] = pageCountsOf(html || ""), cs = mdCardList(html || "");
  const chip = (t) => cs.filter((c) => c.ty.includes(t)).length, santa = chip("santa"), lights = chip("lights"), parade = chip("parade"), market = chip("market");
  const firsts = cs.map((c) => c.first).filter(Boolean).sort(), lasts = cs.map((c) => c.last).filter(Boolean).sort();
  const md = (d) => `${mdDate(d).getUTCDate()} ${IT_MOL[mdDate(d).getUTCMonth()]}`;
  const facts = [
    f ? `<strong>${f === n ? (n === 1 ? "È gratuito" : `Tutti i ${n} sono gratuiti`) : "Eventi gratuiti:"}</strong>${f !== n ? ` ${f} in questa stagione` : ""}` : "",
    santa ? `<strong>Babbo Natale:</strong> ${santa}` : "",
    market ? `<strong>Mercatini di Natale:</strong> ${market}` : "",
    lights ? `<strong>Luminarie:</strong> ${lights}` : "",
    parade ? `<strong>Parate:</strong> ${parade}` : "",
    firsts.length && lasts.length ? (() => { const main = lasts[Math.floor((lasts.length - 1) * 0.85)], end = lasts[lasts.length - 1]; const late = lasts.length >= 5 && (mdDate(end) - mdDate(main)) / 864e5 > 14; return `<strong>La stagione:</strong> dal ${md(firsts[0])} al ${md(late ? main : end)}${late ? `, e qualche spettacolo fino al ${md(end)}` : ""}`; })() : "",
  ].filter(Boolean);
  const h = n ? `${n === 1 ? "1 evento di Natale" : n + " eventi di Natale"} ${itA(city)}, verificati uno per uno` : `Tutti gli eventi di Natale ${itA(city)}, verificati uno per uno`;
  return `<section class="rtt-conf rtt-conf--found" aria-labelledby="rtt-conf-h"><div class="rtt-conf__top"><span class="rtt-conf__badge" aria-hidden="true">${MD_CHECK_SVG.replace('width="14" height="14"', 'width="22" height="22"')}</span><div><p class="rtt-conf__k">Cosa ha trovato Rally</p><h2 class="rtt-conf__h" id="rtt-conf-h">${h}</h2></div></div>`
    + (facts.length ? `<ul class="rtt-conf__f">${facts.map((l) => `<li>${l}</li>`).join("")}</ul>` : "")
    + `<p class="rtt-conf__p">Per ogni evento controlliamo sul sito dell’organizzatore quello che i genitori chiedono più spesso. A voi resta solo da scegliere.</p>`
    + `<details class="rtt-conf__x"><summary><span>Cosa controlliamo</span><span class="rtt-conf__n">${MD_CF_CHECKS_IT.length}</span></summary><ul class="rtt-conf__l">${MD_CF_CHECKS_IT.map((c) => `<li>${MD_CHECK_SVG}<span>${c}</span></li>`).join("")}</ul></details>`
    + `<p class="rtt-conf__o">Rally Takes the Train non organizza questi eventi: pubblichiamo le informazioni date dagli organizzatori. Organizzate uno di questi eventi? <a href="/verify-your-christmas-event">Verificate la scheda</a> o <a href="/list-your-christmas-event">aggiungetelo gratis</a> (pagine in inglese), con statistiche gratuite per il vostro evento.</p></section>`;
}
function mdFoundBoxNl(html, city) {
  const [n, f] = pageCountsOf(html || ""), cs = mdCardList(html || "");
  const chip = (t) => cs.filter((c) => c.ty.includes(t)).length, santa = chip("santa"), lights = chip("lights"), parade = chip("parade"), market = chip("market");
  const firsts = cs.map((c) => c.first).filter(Boolean).sort(), lasts = cs.map((c) => c.last).filter(Boolean).sort();
  const md = (d) => `${mdDate(d).getUTCDate()} ${NL_MOL[mdDate(d).getUTCMonth()]}`;
  const facts = [
    f ? `<strong>${f === n ? (n === 1 ? "Het is gratis" : `Alle ${n} zijn gratis`) : "Gratis uitjes:"}</strong>${f !== n ? ` ${f} dit seizoen` : ""}` : "",
    santa ? `<strong>Sinterklaas en de Kerstman:</strong> ${santa}` : "",
    market ? `<strong>Kerstmarkten:</strong> ${market}` : "",
    lights ? `<strong>Lichtjes:</strong> ${lights}` : "",
    parade ? `<strong>Optochten:</strong> ${parade}` : "",
    firsts.length && lasts.length ? (() => { const main = lasts[Math.floor((lasts.length - 1) * 0.85)], end = lasts[lasts.length - 1]; const late = lasts.length >= 5 && (mdDate(end) - mdDate(main)) / 864e5 > 14; return `<strong>Het seizoen:</strong> van ${md(firsts[0])} tot ${md(late ? main : end)}${late ? `, en een paar voorstellingen tot ${md(end)}` : ""}`; })() : "",
  ].filter(Boolean);
  const h = n ? `${n === 1 ? "1 kerstuitje" : n + " kerstuitjes"} in ${city}, één voor één gecheckt` : `Alle kerstuitjes in ${city}, één voor één gecheckt`;
  return `<section class="rtt-conf rtt-conf--found" aria-labelledby="rtt-conf-h"><div class="rtt-conf__top"><span class="rtt-conf__badge" aria-hidden="true">${MD_CHECK_SVG.replace('width="14" height="14"', 'width="22" height="22"')}</span><div><p class="rtt-conf__k">Wat Rally vond</p><h2 class="rtt-conf__h" id="rtt-conf-h">${h}</h2></div></div>`
    + (facts.length ? `<ul class="rtt-conf__f">${facts.map((l) => `<li>${l}</li>`).join("")}</ul>` : "")
    + `<p class="rtt-conf__p">Voor elk uitje checken we op de website van de organisator wat ouders het vaakst willen weten. Jij hoeft alleen nog te kiezen.</p>`
    + `<details class="rtt-conf__x"><summary><span>Wat we checken</span><span class="rtt-conf__n">${MD_CF_CHECKS_NL.length}</span></summary><ul class="rtt-conf__l">${MD_CF_CHECKS_NL.map((c) => `<li>${MD_CHECK_SVG}<span>${c}</span></li>`).join("")}</ul></details>`
    + `<p class="rtt-conf__o">Rally Takes the Train organiseert deze uitjes niet: we publiceren wat de organisatoren vertellen. Organiseer je er zelf een? <a href="/verify-your-christmas-event">Bevestig je vermelding</a> of <a href="/list-your-christmas-event">voeg het gratis toe</a> (pagina’s in het Engels), met gratis statistieken voor je evenement.</p></section>`;
}
function mdFoundBoxDe(html, city) {
  const [n, f] = pageCountsOf(html || ""), cs = mdCardList(html || "");
  const chip = (t) => cs.filter((c) => c.ty.includes(t)).length, santa = chip("santa"), lights = chip("lights"), parade = chip("parade"), market = chip("market");
  const firsts = cs.map((c) => c.first).filter(Boolean).sort(), lasts = cs.map((c) => c.last).filter(Boolean).sort();
  const md = (d) => `${mdDate(d).getUTCDate()}. ${deMol()[mdDate(d).getUTCMonth()]}`;
  const facts = [
    f ? `<strong>${f === n ? (n === 1 ? "Er ist kostenlos" : `Alle ${n} sind kostenlos`) : "Kostenlose Ausflüge:"}</strong>${f !== n ? ` ${f} in dieser Saison` : ""}` : "",
    santa ? `<strong>${deSanta("und")}:</strong> ${santa}` : "",
    market ? `<strong>Weihnachtsmärkte:</strong> ${market}` : "",
    lights ? `<strong>Lichterglanz:</strong> ${lights}` : "",
    parade ? `<strong>Umzüge:</strong> ${parade}` : "",
    firsts.length && lasts.length ? (() => { const main = lasts[Math.floor((lasts.length - 1) * 0.85)], end = lasts[lasts.length - 1]; const late = lasts.length >= 5 && (mdDate(end) - mdDate(main)) / 864e5 > 14; return `<strong>Die Saison:</strong> vom ${md(firsts[0])} bis ${md(late ? main : end)}${late ? `, einzelne Aufführungen bis ${md(end)}` : ""}`; })() : "",
  ].filter(Boolean);
  const h = n ? `${n === 1 ? "1 Weihnachtsausflug" : n + " Weihnachtsausflüge"} in ${city}, einzeln geprüft` : `Alle Weihnachtsausflüge in ${city}, einzeln geprüft`;
  return `<section class="rtt-conf rtt-conf--found" aria-labelledby="rtt-conf-h"><div class="rtt-conf__top"><span class="rtt-conf__badge" aria-hidden="true">${MD_CHECK_SVG.replace('width="14" height="14"', 'width="22" height="22"')}</span><div><p class="rtt-conf__k">Was Rally gefunden hat</p><h2 class="rtt-conf__h" id="rtt-conf-h">${h}</h2></div></div>`
    + (facts.length ? `<ul class="rtt-conf__f">${facts.map((l) => `<li>${l}</li>`).join("")}</ul>` : "")
    + `<p class="rtt-conf__p">Für jeden Ausflug prüfen wir auf der Seite des Veranstalters, was Eltern am häufigsten wissen wollen. Ihr müsst nur noch auswählen.</p>`
    + `<details class="rtt-conf__x"><summary><span>Was wir prüfen</span><span class="rtt-conf__n">${MD_CF_CHECKS_DE.length}</span></summary><ul class="rtt-conf__l">${MD_CF_CHECKS_DE.map((c) => `<li>${MD_CHECK_SVG}<span>${c}</span></li>`).join("")}</ul></details>`
    + `<p class="rtt-conf__o">Rally Takes the Train veranstaltet diese Ausflüge nicht: Wir veröffentlichen, was die Veranstalter angeben. Ihr veranstaltet einen davon? <a href="/verify-your-christmas-event">Eintrag bestätigen</a> oder <a href="/list-your-christmas-event">kostenlos eintragen</a> (Seiten auf Englisch), mit kostenloser Statistik für eure Veranstaltung.</p></section>`;
}
function mdFoundBoxFr0(html, city) {
  const [n, f] = pageCountsOf(html || ""), cs = mdCardList(html || "");
  const chip = (t) => cs.filter((c) => c.ty.includes(t)).length, santa = chip("santa"), lights = chip("lights"), parade = chip("parade"), market = chip("market");
  const firsts = cs.map((c) => c.first).filter(Boolean).sort(), lasts = cs.map((c) => c.last).filter(Boolean).sort();
  const md = (d) => `${frN(mdDate(d).getUTCDate())} ${FR_MOL[mdDate(d).getUTCMonth()]}`;
  const facts = [
    f ? `<strong>${f === n ? (n === 1 ? "Elle est gratuite" : `Les ${n} sont gratuites`) : `Sorties gratuites :`}</strong>${f !== n ? ` ${f} cette saison` : ""}` : "",
    santa ? `<strong>Rencontres avec le père Noël :</strong> ${santa}` : "",
    market ? `<strong>Marchés de Noël :</strong> ${market}` : "",
    lights ? `<strong>Illuminations :</strong> ${lights}` : "",
    parade ? `<strong>Parades :</strong> ${parade}` : "",
    firsts.length && lasts.length ? (() => { const main = lasts[Math.floor((lasts.length - 1) * 0.85)], end = lasts[lasts.length - 1]; const late = lasts.length >= 5 && (mdDate(end) - mdDate(main)) / 864e5 > 14; return `<strong>La saison :</strong> du ${md(firsts[0])} au ${md(late ? main : end)}${late ? `, et quelques spectacles jusqu’au ${md(end)}` : ""}`; })() : "",
  ].filter(Boolean);
  const h = n ? `${n === 1 ? "1 sortie de Noël" : n + " sorties de Noël"} ${frA(city)}, vérifiées une à une` : `Toutes les sorties de Noël ${frA(city)}, vérifiées une à une`;
  return `<section class="rtt-conf rtt-conf--found" aria-labelledby="rtt-conf-h"><div class="rtt-conf__top"><span class="rtt-conf__badge" aria-hidden="true">${MD_CHECK_SVG.replace('width="14" height="14"', 'width="22" height="22"')}</span><div><p class="rtt-conf__k">Ce que Rally a trouvé</p><h2 class="rtt-conf__h" id="rtt-conf-h">${h}</h2></div></div>`
    + (facts.length ? `<ul class="rtt-conf__f">${facts.map((l) => `<li>${l}</li>`).join("")}</ul>` : "")
    + `<p class="rtt-conf__p">Pour chaque sortie, nous vérifions sur le site de l’organisateur ce que les parents demandent le plus. Vous n’avez plus qu’à choisir.</p>`
    + `<details class="rtt-conf__x"><summary><span>Ce que nous vérifions</span><span class="rtt-conf__n">${MD_CF_CHECKS_FR.length}</span></summary><ul class="rtt-conf__l">${MD_CF_CHECKS_FR.map((c) => `<li>${MD_CHECK_SVG}<span>${c}</span></li>`).join("")}</ul></details>`
    + `<p class="rtt-conf__o">Rally Takes the Train n’organise pas ces événements : nous publions les informations fournies par leurs organisateurs. Vous organisez l’un d’eux ? <a href="/verify-your-christmas-event">Revendiquez votre fiche</a> ou <a href="/list-your-christmas-event">ajoutez-le gratuitement</a>, avec des statistiques gratuites pour votre événement.</p></section>`;
}
/* owner request (Nov 30 2026): one email sign-up at the end of the page instead of one inside every event card;
   each card keeps a small button that jumps to it */
const MD_BELL = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>';
const MD_EMAIL_T = "Get weekly emails of the best Christmas events all season long";
const MD_EMAIL_T_FR = "Recevez chaque semaine les meilleures sorties de Noël";
const MD_EMAIL_T_DE = "Jede Woche die besten Weihnachtsausflüge per E-Mail";
const MD_EMAIL_T_NL = "Elke week de beste kerstuitjes in je mailbox";
const MD_EMAIL_T_IT = "Ogni settimana i migliori eventi di Natale via email";
function mdEmailButtons(html, city) {
  const at = html.indexOf('<h2 id="faq"');
  const re = /<div class="rtt-alc"[^>]*><div class="rtt-alc__p">[\s\S]*?<\/div><\/div>/g;
  if (at < 0 || !re.test(html)) return html;   // no place for the one sign-up: leave the cards as they are
  re.lastIndex = 0;
  const c = mdEsc(city || "your city"), ET = MD_FR ? MD_EMAIL_T_FR : MD_DE ? MD_EMAIL_T_DE : MD_NL ? MD_EMAIL_T_NL : MD_IT ? MD_EMAIL_T_IT : MD_EMAIL_T;
  const end = MD_IT ? `<section class="rtt-alc rtt-alc--end" id="weekly-emails" data-al-src="page_end"><div class="rtt-alc__p"><h4>${MD_BELL}<span>${ET}</span></h4><p>Rally cerca ogni giorno nuovi eventi di Natale ${mdEsc(itA(city || ""))}. Ricevete un’email a settimana con i migliori, fino a Natale.</p><p class="rtt-alc__on">Siete iscritti. Ogni settimana vi manderemo i migliori nuovi eventi di Natale ${mdEsc(itA(city || ""))}.  <button type="button" class="rtt-alc__other">Iscrivi un altro indirizzo</button></p><form data-al novalidate><label class="sr" for="rtt-alc-end">La vostra email</label><input id="rtt-alc-end" type="email" autocomplete="email" placeholder="La vostra email" required><button type="submit">Iscrivetemi</button></form><p class="rtt-alc__err" role="alert"></p><p class="rtt-alc__fine">Gratis. Disiscrizione con un clic. <a href="/privacy" target="_blank" rel="noopener">Privacy<span class="sr"> (si apre in una nuova scheda)</span></a></p></div></section>` : MD_NL ? `<section class="rtt-alc rtt-alc--end" id="weekly-emails" data-al-src="page_end"><div class="rtt-alc__p"><h4>${MD_BELL}<span>${ET}</span></h4><p>Rally zoekt elke dag naar kerstuitjes in ${c}. Krijg één e-mail per week met de beste nieuwe, tot aan kerst.</p><p class="rtt-alc__on">Je staat op de lijst. Elke week sturen we je de beste nieuwe kerstuitjes in ${c}.  <button type="button" class="rtt-alc__other">Ander e-mailadres aanmelden</button></p><form data-al novalidate><label class="sr" for="rtt-alc-end">Je e-mailadres</label><input id="rtt-alc-end" type="email" autocomplete="email" placeholder="Je e-mailadres" required><button type="submit">Aanmelden</button></form><p class="rtt-alc__err" role="alert"></p><p class="rtt-alc__fine">Gratis. Altijd af te melden. <a href="/privacy" target="_blank" rel="noopener">Privacybeleid<span class="sr"> (opent in een nieuw tabblad)</span></a></p></div></section>` : MD_DE ? `<section class="rtt-alc rtt-alc--end" id="weekly-emails" data-al-src="page_end"><div class="rtt-alc__p"><h4>${MD_BELL}<span>${ET}</span></h4><p>Rally sucht jeden Tag nach Weihnachtsausflügen in ${c}. Bekommt einmal pro Woche eine E-Mail mit den besten neuen, bis Weihnachten.</p><p class="rtt-alc__on">Ihr seid dabei. Jede Woche schicken wir euch die besten neuen Weihnachtsausflüge in ${c}.  <button type="button" class="rtt-alc__other">Andere E-Mail-Adresse eintragen</button></p><form data-al novalidate><label class="sr" for="rtt-alc-end">Eure E-Mail-Adresse</label><input id="rtt-alc-end" type="email" autocomplete="email" placeholder="Eure E-Mail-Adresse" required><button type="submit">Eintragen</button></form><p class="rtt-alc__err" role="alert"></p><p class="rtt-alc__fine">Kostenlos. Jederzeit abbestellbar. <a href="/privacy" target="_blank" rel="noopener">Datenschutz<span class="sr"> (öffnet in einem neuen Tab)</span></a></p></div></section>` : MD_FR ? `<section class="rtt-alc rtt-alc--end" id="weekly-emails" data-al-src="page_end"><div class="rtt-alc__p"><h4>${MD_BELL}<span>${ET}</span></h4><p>Rally cherche chaque jour les sorties de Noël ${mdEsc(frA(city))}. Recevez un e-mail par semaine avec les meilleures nouveautés, d’ici à Noël.</p><p class="rtt-alc__on">C’est noté. Chaque semaine, vous recevrez les meilleures nouvelles sorties de Noël ${mdEsc(frA(city))}.  <button type="button" class="rtt-alc__other">Inscrire une autre adresse</button></p><form data-al novalidate><label class="sr" for="rtt-alc-end">Votre adresse e-mail</label><input id="rtt-alc-end" type="email" autocomplete="email" placeholder="Votre adresse e-mail" required><button type="submit">Je m’inscris</button></form><p class="rtt-alc__err" role="alert"></p><p class="rtt-alc__fine">Gratuit. Désinscription en un clic. <a href="/privacy" target="_blank" rel="noopener">Politique de confidentialité<span class="sr"> (s’ouvre dans un nouvel onglet)</span></a></p></div></section>` : `<section class="rtt-alc rtt-alc--end" id="weekly-emails" data-al-src="page_end"><div class="rtt-alc__p"><h4>${MD_BELL}<span>${MD_EMAIL_T}</span></h4><p>Rally researches ${c} Christmas events every day. Get one email a week with the best new ones we find, from now until Christmas.</p><p class="rtt-alc__on">You\u2019re on the list. Every week we\u2019ll send you the best new ${c} Christmas events we find,  <button type="button" class="rtt-alc__other">Sign up a different email</button></p><form data-al novalidate><label class="sr" for="rtt-alc-end">Your email</label><input id="rtt-alc-end" type="email" autocomplete="email" placeholder="Your email" required><button type="submit">Get weekly emails</button></form><p class="rtt-alc__err" role="alert"></p><p class="rtt-alc__fine">Free. Unsubscribe anytime. <a href="/privacy" target="_blank" rel="noopener">Privacy policy<span class="sr"> (opens in a new tab)</span></a></p></div></section>`
    + `<script id="rtt-alc-js">document.addEventListener("click",function(e){var o=e.target.closest&&e.target.closest("button.rtt-alc__other");if(o){document.documentElement.classList.remove("ke-subd");var j=document.getElementById("rtt-alc-end");if(j)try{j.focus();}catch(x){}try{if(typeof gtag==="function")gtag("event","christmas_alert_other_email",{});}catch(x){}return;}var a=e.target.closest&&e.target.closest("a.rtt-alc-go");if(!a)return;var i=document.getElementById("rtt-alc-end");if(!i)return;e.preventDefault();var s=document.getElementById("weekly-emails");s.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"center"});setTimeout(function(){try{i.focus({preventScroll:true});}catch(x){}},450);try{if(typeof gtag==="function")gtag("event","christmas_alert_jump",{placement:"event_card",event_id:a.getAttribute("data-al-ev")||""});}catch(x){}});</script>`;
  const out = html.replace(re, (m) => { const ev = (/data-al-ev="([^"]*)"/.exec(m) || [])[1] || "";
    return `<a class="rtt-alc-go" href="#weekly-emails" data-al-ev="${ev}">${MD_BELL}<span>${ET}</span></a>`; });
  const at2 = out.indexOf('<h2 id="faq"');
  return out.slice(0, at2) + end + out.slice(at2);
}
/* remove one element by its opening tag, nested elements of the same kind included */
function mdDropElement(html, openRe, tag) {
  const m = openRe.exec(html); if (!m) return html;
  const re = new RegExp(`<(/?)${tag}\\b[^>]*>`, "g"); re.lastIndex = m.index; let depth = 0, t;
  while ((t = re.exec(html))) { depth += t[1] ? -1 : 1; if (!depth) return html.slice(0, m.index) + html.slice(t.index + t[0].length); }
  return html;
}
/* owner request (Nov 30 2026): the opening of the city page is written for kids, families and couples, says what the
   guide is and how to use it, and links to the parts of the site that help. Counts come from the cards on the page.
   MD_INTRO holds the hand-written opening line for each city; cities without one get the plain version. */
var MD_INTRO = {
  "/christmas-events/new-york-ny": {
    hook: 'Christmas in New York is pure magic, and a lot to take in. There’s {a:the-rink-at-rockefeller-center-ice-skating-new-york-ny|skating under the tree at Rockefeller Center}, {a:macys-santaland-at-herald-square-new-york-ny|Santa at Macy’s}, {a:bank-of-america-winter-village-at-bryant-park-new-york-ny|the holiday shops at Bryant Park}, and a light show on what feels like every other block.',
  },
  "/christmas-events/los-angeles-ca": {
    hook: "Christmas in Los Angeles trades real snow for sparkle, and then makes its own anyway. There’s {a:nightly-snowfall-at-the-grove-los-angeles-ca|snow falling every night at The Grove}, {a:l-a-zoo-lights-los-angeles-ca|L.A. Zoo Lights}, {a:pershing-square-holiday-ice-rink-los-angeles-ca|skating in Pershing Square} and {a:north-pole-railway-at-travel-town-los-angeles-ca|a North Pole train ride at Travel Town}.",
  },
  "/christmas-events/chicago-il": {
    hook: "Chicago does Christmas big and bundled up. There’s {a:christkindlmarket-chicago-il|the Christkindlmarket in Daley Plaza}, {a:zoolights-presented-by-invesco-and-comed-chicago-il|ZooLights at Lincoln Park Zoo}, {a:mccormick-tribune-ice-rink-chicago-il|skating in Millennium Park} and {a:cta-holiday-train-and-holiday-bus-chicago-il|the CTA Holiday Train} rolling through the neighborhoods.",
  },
  "/christmas-events/houston-tx": {
    hook: "Houston’s Christmas season runs warm and bright. There’s {a:galaxy-lights-at-space-center-houston-tx|Galaxy Lights at Space Center Houston}, {a:txu-energy-presents-zoo-lights-houston-tx|Zoo Lights}, {a:ice-rink-at-discovery-green-houston-tx|skating at Discovery Green} and {a:holiday-train-on-the-hermann-park-railroad-houston-tx|a holiday train circling Hermann Park}.",
  },
  "/christmas-events/phoenix-az": {
    hook: "Phoenix swaps snow for luminarias, and it works beautifully. There’s {a:las-noches-de-las-luminarias-phoenix-az|Las Noches de las Luminarias}, {a:zoolights-phoenix-az|ZooLights}, {a:jingle-at-jw-marriott-phoenix-desert-ridge-az|Jingle at Desert Ridge} and {a:aps-electric-light-parade-phoenix-az|the APS Electric Light Parade} lighting up the streets.",
  },
  "/christmas-events/philadelphia-pa": {
    hook: "Philadelphia wraps its history in lights every December. There’s {a:christmas-village-in-philadelphia-pa|Christmas Village by City Hall}, {a:holidays-in-franklin-square-electrical-spectacle-light-show-philadelphia-pa|the light show in Franklin Square}, {a:rothman-orthopaedics-ice-rink-and-wintergarden-at-dilworth-park-philadelphia-pa|skating at Dilworth Park} and {a:holiday-garden-railway-at-morris-arboretum-philadelphia-pa|the holiday railway at Morris Arboretum}.",
  },
  "/christmas-events/san-antonio-tx": {
    hook: "San Antonio may be the most magical place in Texas at Christmas. There’s {a:holiday-lights-on-the-river-walk-san-antonio-tx|the River Walk lit end to end}, {a:ford-holiday-boat-caroling-on-the-san-antonio-river-walk-tx|carols on a river boat}, {a:zoo-lights-powered-by-cps-energy-san-antonio-tx|Zoo Lights} and {a:la-gran-tamalada-at-historic-market-square-san-antonio-tx|tamales at Market Square}.",
  },
  "/christmas-events/san-diego-ca": {
    hook: "San Diego celebrates Christmas by the water. There’s {a:san-diego-bay-parade-of-lights-ca|the Bay Parade of Lights}, {a:jungle-bells-at-the-san-diego-zoo-ca|Jungle Bells at the San Diego Zoo}, {a:christmas-in-old-town-at-fiesta-de-reyes-san-diego-ca|Christmas in Old Town} and {a:swiss-winter-village-at-liberty-station-san-diego-ca|a Swiss winter village at Liberty Station}.",
  },
  "/christmas-events/dallas-tx": {
    hook: "Dallas goes all in on Christmas. There’s {a:holiday-at-the-arboretum-the-12-days-of-christmas-one-final-chorus-dallas-tx|the 12 Days of Christmas at the Dallas Arboretum}, {a:dallas-zoo-lights-tx|Dallas Zoo Lights}, {a:trains-at-northpark-dallas-tx|the model trains at NorthPark} and {a:santaland-at-galleria-dallas-tx|Santaland at the Galleria}.",
  },
  "/christmas-events/fort-worth-tx": {
    hook: "Fort Worth does Christmas with a little cowboy in it. There’s {a:stockyards-rodeo-rink-fort-worth-tx|skating at the Stockyards Rodeo Rink}, {a:christmas-in-the-garden-fort-worth-tx|Christmas in the Garden}, {a:ice-featuring-harry-potter-and-lone-star-christmas-at-gaylord-texan-grapevine-tx|ICE! at the Gaylord Texan} and {a:santas-north-pole-express-grapevine-tx|the North Pole Express in Grapevine}.",
  },
  "/christmas-events/jacksonville-fl": {
    hook: "Jacksonville’s Christmas is a coastal one. There’s {a:zoolights-jacksonville-fl|ZOOLights}, {a:jax-artist-walk-on-ice-jacksonville-fl|skating at Artist Walk on Ice}, {a:24th-annual-gingerbread-extravaganza-jacksonville-fl|the Gingerbread Extravaganza} and {a:springfield-holiday-tree-lighting-and-lantern-parade-jacksonville-fl|a lantern parade in Springfield}.",
  },
  "/christmas-events/austin-tx": {
    hook: "Christmas in Austin is a little quirky and full of lights. There’s {a:austin-trail-of-lights-tx|the Trail of Lights}, {a:zilker-holiday-tree-lighting-austin-tx|the Zilker Holiday Tree}, {a:armadillo-christmas-bazaar-austin-tx|the Armadillo Christmas Bazaar} and {a:peppermint-in-the-park-at-cotaland-austin-tx|Peppermint in the Park at COTA}.",
  },
  "/christmas-events/san-jose-ca": {
    hook: "San Jose has done Christmas in the Park for decades, and it still steals the show. There’s {a:christmas-in-the-park-downtown-park-experience-san-jose-ca|Christmas in the Park downtown}, {a:snow-showers-at-santana-row-san-jose-ca|snow showers at Santana Row}, {a:the-original-san-jose-nutcracker-ca|the Original San Jose Nutcracker} and {a:willow-glen-christmas-lights-pedicab-tours-san-jose-ca|pedicab light tours in Willow Glen}.",
  },
  "/christmas-events/charlotte-nc": {
    hook: "Charlotte’s holiday season fills every weekend. There’s {a:winterfest-charlotte-nc|WinterFest}, {a:carolina-holiday-light-spectacular-charlotte-nc|the Carolina Holiday Light Spectacular}, {a:light-the-knights-festival-charlotte-nc|Light the Knights} and {a:uptown-holiday-market-charlotte-nc|the Uptown Holiday Market}.",
  },
  "/christmas-events/columbus-oh": {
    hook: "Columbus lights up from downtown to Dublin. There’s {a:wanderlights-in-downtown-columbus-oh|Wanderlights}, {a:wildlights-powell-oh|Wildlights at the Columbus Zoo}, {a:conservatory-aglow-columbus-oh|Conservatory Aglow at Franklin Park} and {a:christkindlmarkt-dublin-oh|the Christkindlmarkt in Dublin}.",
  },
  "/christmas-events/indianapolis-in": {
    hook: "Indianapolis puts on one of the Midwest’s best Christmas seasons. There’s {a:christmas-at-the-zoo-indianapolis-in|Christmas at the Zoo}, {a:jingle-rails-the-great-western-adventure-indianapolis-in|Jingle Rails at the Eiteljorg}, {a:winterfaire-at-the-childrens-museum-indianapolis-in|WinterFaire at The Children’s Museum} and {a:christmas-nights-of-lights-at-the-indiana-state-fairgrounds-indianapolis-in|Christmas Nights of Lights at the fairgrounds}.",
  },
  "/christmas-events/san-francisco-ca": {
    hook: "San Francisco does Christmas with a view. There’s {a:the-safeway-holiday-ice-rink-in-union-square-san-francisco-ca|skating in Union Square}, {a:lightscape-at-san-francisco-botanical-garden-ca|Lightscape at the Botanical Garden}, {a:gingerbread-house-lighting-ceremony-san-francisco-ca|a life-size gingerbread house} and {a:zoolights-san-francisco-ca|ZooLights by the ocean}.",
  },
  "/christmas-events/seattle-wa": {
    hook: "Seattle’s Christmas is cozy, rain or shine. There’s {a:seattle-center-winterfest-wa|Winterfest at Seattle Center}, {a:westlake-park-holiday-carousel-seattle-wa|the carousel in Westlake Park}, {a:gingerbread-village-at-sheraton-grand-seattle-wa|the Gingerbread Village} and {a:seattle-christmas-market-wa|the Seattle Christmas Market}.",
  },
  "/christmas-events/denver-co": {
    hook: "Denver brings the snow and the lights. There’s {a:denver-christkindlmarket-co|the Christkindlmarket downtown}, {a:blossoms-of-light-denver-co|Blossoms of Light at the Botanic Gardens}, {a:zoo-lights-denver-co|Zoo Lights} and {a:9news-parade-of-lights-denver-co|the 9NEWS Parade of Lights}.",
  },
  "/christmas-events/nashville-tn": {
    hook: "Nashville goes big at Christmas. There’s {a:ice-featuring-home-alone-nashville-tn|ICE! featuring Home Alone at Opryland}, {a:glow-wild-at-nashville-zoo-tn|Glow Wild at the Nashville Zoo}, {a:holiday-lights-nashville-tn|Holiday LIGHTS at Cheekwood} and {a:holiday-central-at-nashville-yards-tn|Holiday Central at Nashville Yards}.",
  },
  "/christmas-events/oklahoma-city-ok": {
    hook: "Oklahoma City sparkles at Christmas, from Scissortail Park to the Myriad Gardens. There’s {a:sparkle-holiday-walk-at-scissortail-park-oklahoma-city-ok|the SPARKLE holiday walk}, {a:devon-ice-rink-oklahoma-city-ok|skating at the Devon Ice Rink}, {a:safari-lights-oklahoma-city-ok|Safari Lights at the zoo} and {a:the-polar-express-train-ride-oklahoma-city-ok|THE POLAR EXPRESS train ride}.",
  },
  "/christmas-events/el-paso-tx": {
    hook: "El Paso does Christmas in the heart of downtown. There’s {a:winterfest-lights-at-san-jacinto-plaza-el-paso-tx|WinterFest lights in San Jacinto Plaza}, {a:the-rink-at-winterfest-el-paso-tx|an ice rink right beside them} and {a:christmas-on-broadway-el-paso-tx|Christmas on Broadway} to start the season.",
  },
  "/christmas-events/las-vegas-nv": {
    hook: "Las Vegas brings its own kind of sparkle to Christmas. There’s {a:glittering-lights-at-las-vegas-motor-speedway-nv|Glittering Lights at the Speedway}, {a:enchant-las-vegas-nv|Enchant’s light maze}, {a:rock-rink-and-holiday-train-at-downtown-summerlin-las-vegas-nv|skating and a holiday train in Downtown Summerlin} and {a:george-balanchines-the-nutcracker-las-vegas-nv|Balanchine’s Nutcracker}.",
  },
  "/christmas-events/boston-ma": {
    hook: "Boston does Christmas with a little history and a lot of lights. There’s {a:snowport-holiday-market-boston-ma|the Snowport market on the waterfront}, {a:boston-common-tree-lighting-ma|the Boston Common tree lighting}, {a:the-nutcracker-boston-ma|Boston Ballet’s Nutcracker} and {a:winterlights-at-eleanor-cabot-bradley-estate-canton-ma|Winterlights at the Bradley Estate}.",
  },
  "/christmas-events/detroit-mi": {
    hook: "Detroit’s Christmas glows from downtown to Dearborn. There’s {a:winter-at-the-station-detroit-mi|Winter at the Station}, {a:holly-trolley-in-downtown-detroit-mi|the Holly Trolley downtown}, {a:holiday-nights-in-greenfield-village-dearborn-mi|Holiday Nights in Greenfield Village} and {a:twas-the-night-before-by-cirque-du-soleil-detroit-mi|Cirque du Soleil’s ’Twas the Night Before}.",
  },
  "/christmas-events/louisville-ky": {
    hook: "Louisville has one of the most unusual Christmas sights anywhere. There’s {a:lights-under-louisville-ky|Lights Under Louisville in an underground cavern}, {a:fete-de-noel-winter-holiday-festival-at-paristown-louisville-ky|Fête de Noël at Paristown}, {a:gardens-aglimmer-louisville-ky|Gardens Aglimmer} and {a:the-brown-forman-nutcracker-louisville-ky|the Brown-Forman Nutcracker}.",
  },
  "/christmas-events/portland-or": {
    hook: "Portland’s Christmas shines brightest on the water. There’s {a:christmas-ships-parade-portland-or|the Christmas Ships Parade on the rivers}, {a:peacock-lane-portland-or|Peacock Lane’s famous lights}, {a:omsi-on-ice-holiday-skating-rink-portland-or|skating at OMSI on Ice} and {a:pittock-mansion-home-for-the-holidays-portland-or|Pittock Mansion dressed for the holidays}.",
  },
  "/christmas-events/memphis-tn": {
    hook: "Memphis does Christmas with a lot of soul. There’s {a:graceland-christmas-tours-memphis-tn|Christmas at Graceland}, {a:memphis-zoo-lantern-festival-tn|the Memphis Zoo Lantern Festival}, {a:starry-nights-memphis-tn|Starry Nights} and {a:ballet-memphis-the-nutcracker-tn|Ballet Memphis’s Nutcracker}.",
  },
  "/christmas-events/baltimore-md": {
    hook: "Baltimore’s Christmas runs from the harbor to Hampden. There’s {a:charm-city-lights-at-druid-hill-park-baltimore-md|Charm City Lights in Druid Hill Park}, {a:the-mayors-christmas-parade-baltimore-md|the Mayor’s Christmas Parade}, {a:fells-point-olde-tyme-christmas-baltimore-md|an Olde Tyme Christmas in Fells Point} and {a:the-polar-express-train-ride-baltimore-md|THE POLAR EXPRESS train ride}.",
  },
  "/christmas-events/milwaukee-wi": {
    hook: "Milwaukee goes all in on old-world Christmas. There’s {a:deck-the-streets-and-village-milwaukee-wi|Deck the Streets and Village}, {a:holiday-show-milwaukee-wi|the Domes Holiday Show}, {a:milwaukee-ballet-the-nutcracker-wi|Milwaukee Ballet’s Nutcracker} and {a:a-christmas-carol-at-milwaukee-rep-wi|A Christmas Carol at the Rep}.",
  },
  "/christmas-events/albuquerque-nm": {
    hook: "Albuquerque does Christmas by luminaria light. There’s {a:river-of-lights-albuquerque-nm|the River of Lights}, {a:abq-ride-luminaria-tour-albuquerque-nm|the Christmas Eve luminaria tour}, {a:twinkle-light-parade-albuquerque-nm|the Twinkle Light Parade} and {a:old-town-plaza-tree-lighting-albuquerque-nm|the tree lighting in Old Town Plaza}.",
  },
  "/christmas-events/fresno-ca": {
    hook: "Fresno has a Christmas tradition the whole Valley drives in for. There’s {a:christmas-tree-lane-fresno-ca|Christmas Tree Lane}, {a:97th-annual-downtown-fresno-christmas-parade-ca|the 97th Downtown Christmas Parade}, {a:christmas-at-kearney-sounds-of-the-season-fresno-ca|Christmas at Kearney Mansion} and {a:world-ballet-company-the-nutcracker-fresno-ca|The Nutcracker}.",
  },
  "/christmas-events/tucson-az": {
    hook: "Tucson swaps snow for desert lights, and it’s beautiful. There’s {a:winterhaven-festival-of-lights-tucson-az|the Winterhaven Festival of Lights}, {a:lightsup-a-festival-of-illumination-at-tucson-botanical-gardens-az|LightsUp at Tucson Botanical Gardens}, {a:zoolights-holiday-magic-at-reid-park-zoo-tucson-az|ZooLights at Reid Park Zoo} and {a:32nd-annual-downtown-parade-of-lights-and-festival-tucson-az|the Downtown Parade of Lights}.",
  },
  "/christmas-events/sacramento-ca": {
    hook: "Sacramento’s Christmas season has a lot to ride and skate. There’s {a:downtown-sacramento-ice-rink-ca|the Downtown Sacramento Ice Rink}, {a:imaginarium-at-cal-expo-sacramento-ca|Imaginarium at Cal Expo}, {a:the-polar-express-train-ride-sacramento-ca|THE POLAR EXPRESS train ride} and {a:sacramento-christmas-night-market-ca|the Christmas Night Market}.",
  },
  "/christmas-events/atlanta-ga": {
    hook: "Atlanta does Christmas big, from Midtown to Stone Mountain. There’s {a:garden-lights-holiday-nights-atlanta-ga|Garden Lights, Holiday Nights}, {a:atlanta-ballets-the-nutcracker-ga|Atlanta Ballet’s Nutcracker}, {a:rudolph-the-red-nosed-reindeer-atlanta-ga|Rudolph at the Center for Puppetry Arts} and {a:stone-mountain-christmas-ga|Stone Mountain Christmas}.",
  },
  "/christmas-events/kansas-city-mo": {
    hook: "Kansas City glows from the Plaza to Crown Center at Christmas. There’s {a:crown-center-ice-terrace-kansas-city-mo|skating at the Crown Center Ice Terrace}, {a:hallmark-christmas-experience-kansas-city-mo|the Hallmark Christmas Experience}, {a:a-christmas-carol-kansas-city-mo|A Christmas Carol} and {a:winter-magic-drive-through-light-show-kansas-city-mo|Winter Magic’s drive-through lights}.",
  },
  "/christmas-events/mesa-az": {
    hook: "Mesa’s Christmas mixes desert nights with a little snow-day fun. There’s {a:mesa-temple-lights-az|the Mesa Temple Lights}, {a:winter-wonderland-ice-rink-at-merry-main-street-mesa-az|skating on Merry Main Street}, {a:vertuccio-farms-christmas-fest-mesa-az|Christmas Fest at Vertuccio Farms} and {a:mesa-santa-express-az|the Mesa Santa Express}.",
  },
  "/christmas-events/raleigh-nc": {
    hook: "Raleigh’s Christmas is full of hometown traditions. There’s {a:state-capitol-state-tree-lighting-ceremony-raleigh-nc|the State Capitol tree lighting}, {a:holiday-express-at-pullen-park-raleigh-nc|the Holiday Express at Pullen Park}, {a:carolina-ballet-the-nutcracker-raleigh-nc|Carolina Ballet’s Nutcracker} and {a:fieldstream-farm-christmas-light-show-raleigh-nc|the Fieldstream Farm light show}.",
  },
  "/christmas-events/colorado-springs-co": {
    hook: "Colorado Springs does Christmas with mountain views. There’s {a:electric-safari-colorado-springs-co|Electric Safari at Cheyenne Mountain Zoo}, {a:skate-in-the-park-at-acacia-park-colorado-springs-co|skating in Acacia Park}, {a:christmas-at-flying-w-ranch-cowboy-christmas-jubilee-colorado-springs-co|a Cowboy Christmas Jubilee at Flying W Ranch} and {a:festival-of-lights-parade-colorado-springs-co|the Festival of Lights Parade}.",
  },
  "/christmas-events/miami-fl": {
    hook: "Miami’s Christmas is warm, bright and a little tropical. There’s {a:luminosa-holiday-lights-at-jungle-island-miami-fl|Luminosa at Jungle Island}, {a:christmas-wonderland-miami-fl|Christmas Wonderland}, {a:george-balanchines-the-nutcracker-miami-fl|Balanchine’s Nutcracker} and {a:santas-elf-express-at-gold-coast-railroad-museum-miami-fl|Santa’s Elf Express at the Gold Coast Railroad Museum}.",
  },
  "/christmas-events/omaha-ne": {
    hook: "Omaha lights up the whole downtown for Christmas. There’s {a:holiday-lights-festival-lighting-ceremony-and-displays-in-omaha-ne|the Holiday Lights Festival}, {a:zoolightful-at-omahas-henry-doorly-zoo-and-aquarium-ne|Zoolightful at Henry Doorly Zoo}, {a:season-of-lights-at-midtown-crossing-omaha-ne|Season of Lights at Midtown Crossing} and {a:the-nutcracker-by-american-midwest-ballet-at-the-orpheum-theater-omaha-ne|The Nutcracker at the Orpheum}.",
  },
  "/christmas-events/virginia-beach-va": {
    hook: "Virginia Beach does Christmas by the ocean. There’s {a:bayport-credit-union-holiday-trail-of-lights-virginia-beach-va|the Holiday Trail of Lights on the Boardwalk}, {a:snow-globe-spectacular-at-town-center-virginia-beach-va|the Snow Globe Spectacular at Town Center}, {a:lynnhaven-inlet-christmas-boat-parade-virginia-beach-va|the Lynnhaven Inlet boat parade} and {a:holiday-parade-at-the-beach-virginia-beach-va|the Holiday Parade at the Beach}.",
  },
  "/christmas-events/long-beach-ca": {
    hook: "Long Beach keeps Christmas close to the shore. There’s {a:belmont-shore-christmas-parade-long-beach-ca|the Belmont Shore Christmas Parade}, {a:visit-long-beach-tree-lighting-long-beach-ca|the Long Beach tree lighting} and {a:the-nutcracker-long-beach-ballet-ca|Long Beach Ballet’s Nutcracker}.",
  },
  "/christmas-events/oakland-ca": {
    hook: "Oakland’s Christmas is homegrown and full of glow. There’s {a:glowfari-oakland-ca|Glowfari at the Oakland Zoo}, {a:montclair-village-holiday-stroll-oakland-ca|the Montclair Village Holiday Stroll}, {a:selfies-with-santa-at-jack-london-square-oakland-ca|Santa at Jack London Square} and {a:graham-lustigs-the-nutcracker-oakland-ca|Graham Lustig’s Nutcracker}.",
  },
  "/christmas-events/minneapolis-mn": {
    hook: "Minneapolis embraces winter, and Christmas is the best part. There’s {a:minneapolis-christmas-light-tour-on-a-heated-holiday-trolley-mn|a light tour on a heated trolley}, {a:gingerbread-wonderland-minneapolis-mn|Gingerbread Wonderland}, {a:a-christmas-carol-minneapolis-mn|the Guthrie’s A Christmas Carol} and {a:loyce-houltons-nutcracker-fantasy-at-the-state-theatre-minneapolis-mn|Nutcracker Fantasy at the State Theatre}.",
  },
  "/christmas-events/bakersfield-ca": {
    hook: "Bakersfield’s Christmas centers on one big glowing tradition. There’s {a:holidaylights-at-calm-zoo-bakersfield-ca|HolidayLights at CALM}, {a:53rd-annual-nor-christmas-parade-oildale-ca|the NOR Christmas Parade}, {a:christmas-in-the-alley-bakersfield-ca|Christmas in the Alley} and {a:the-nutcracker-bakersfield-ca|The Nutcracker}.",
  },
  "/christmas-events/tulsa-ok": {
    hook: "Tulsa’s Christmas is cozy and community-made. There’s {a:botanic-garden-of-lights-tulsa-ok|the Botanic Garden of Lights}, {a:sweets-with-santa-tulsa-ok|Sweets with Santa}, {a:movies-in-the-cove-holiday-films-tulsa-ok|holiday films in the Cove} and {a:an-evening-with-santa-broken-arrow-ok|an Evening with Santa in Broken Arrow}.",
  },
  "/christmas-events/tampa-fl": {
    hook: "Tampa does Christmas on the water and in the wild. There’s {a:holiday-spectacular-at-the-tampa-riverwalk-fl|the Holiday Spectacular on the Riverwalk}, {a:winter-village-presented-by-the-tampa-bay-lightning-fl|Winter Village in Curtis Hixon Park}, {a:christmas-town-tampa-fl|Christmas Town at Busch Gardens} and {a:christmas-in-the-wild-tampa-fl|Christmas in the Wild at ZooTampa}.",
  },
  "/christmas-events/aurora-co": {
    hook: "Aurora’s Christmas comes with a resort-sized sparkle. There’s {a:christmas-at-gaylord-rockies-aurora-co|Christmas at Gaylord Rockies}, {a:ice-featuring-disney-tim-burtons-the-nightmare-before-christmas-aurora-co|ICE! featuring The Nightmare Before Christmas}, {a:holiday-tree-lighting-aurora-co|the city tree lighting} and {a:visit-santa-on-the-trolley-aurora-co|Santa on the trolley}.",
  },
  "/christmas-events/arlington-tx": {
    hook: "Arlington keeps its Christmas close to home. There’s {a:texas-christkindl-market-arlington-tx|the Texas Christkindl Market}, {a:arlington-tree-lighting-ceremony-with-letters-to-santa-tx|the tree lighting with letters to Santa}, {a:arlington-holiday-lights-parade-tx|the Holiday Lights Parade} and {a:a-magical-cirque-christmas-arlington-tx|A Magical Cirque Christmas}.",
  },
  "/christmas-events/wichita-ks": {
    hook: "Wichita lights up the prairie at Christmas. There’s {a:illuminations-at-botanica-wichita-ks|Illuminations at Botanica}, {a:watsons-christmas-express-wichita-ks|the Christmas Express at Watson Park}, {a:merry-and-bright-union-station-lighting-event-and-toy-drive-wichita-ks|Union Station lit up merry and bright} and {a:ballet-wichitas-52nd-nutcracker-at-century-ii-ks|Ballet Wichita’s 52nd Nutcracker}.",
  },
  "/christmas-events/cleveland-oh": {
    hook: "Cleveland’s Christmas is one big homecoming. There’s {a:a-christmas-carol-cleveland-oh|A Christmas Carol at Playhouse Square}, {a:wild-winter-lights-presented-by-nopec-cleveland-oh|Wild Winter Lights at the zoo}, {a:tower-city-for-the-holidays-cleveland-oh|Tower City dressed for the holidays} and {a:tropical-holiday-presented-by-jpmorganchase-cleveland-oh|a Tropical Holiday at the Botanical Garden}.",
  },
  "/christmas-events/new-orleans-la": {
    hook: "New Orleans does Christmas like nowhere else. There’s {a:celebration-in-the-oaks-new-orleans-la|Celebration in the Oaks}, {a:caroling-in-jackson-square-new-orleans-la|caroling in Jackson Square}, {a:the-polar-express-train-ride-at-new-orleans-union-passenger-terminal-la|THE POLAR EXPRESS train ride} and {a:holidays-at-audubon-zoo-papa-noel-new-orleans-la|Papa Noël at the Audubon Zoo}.",
  },
  "/christmas-events/henderson-nv": {
    hook: "Henderson’s Christmas is sweet, literally. There’s {a:33rd-annual-holiday-cactus-garden-lights-at-ethel-m-chocolates-henderson-nv|the Cactus Garden lights at Ethel M Chocolates}, {a:the-great-migratory-elf-hunt-at-henderson-bird-viewing-preserve-nv|an elf hunt at the Bird Viewing Preserve} and {a:winterfest-henderson-nv|WinterFest}.",
  },
  "/christmas-events/honolulu-hi": {
    hook: "Honolulu celebrates Christmas the island way. There’s {a:honolulu-city-lights-opening-night-and-public-workers-electric-light-parade-hi|Honolulu City Lights and its Electric Light Parade}, {a:photos-with-santa-and-holiday-hula-shows-at-ala-moana-center-honolulu-hi|Santa and holiday hula at Ala Moana}, {a:waikiki-trolley-holiday-lights-tour-to-honolulu-city-lights-hi|a trolley lights tour from Waikiki} and {a:the-nutcracker-honolulu-hi|The Nutcracker}.",
  },
  "/christmas-events/anaheim-ca": {
    hook: "Anaheim is home to one of the most famous Christmases on earth. There’s {a:holidays-at-the-disneyland-resort-anaheim-ca|the holidays at Disneyland Resort}, {a:anaheim-tree-lighting-ceremony-in-downtown-anaheim-ca|the downtown tree lighting} and {a:fancy-nancy-splendiferous-christmas-at-chance-theater-anaheim-ca|a splendiferous Fancy Nancy Christmas}.",
  },
  "/christmas-events/orlando-fl": {
    hook: "Orlando might be the Christmas capital of Florida. There’s {a:holidays-at-universal-orlando-resort-fl|the holidays at Universal Orlando}, {a:seaworlds-christmas-celebration-orlando-fl|SeaWorld’s Christmas Celebration}, {a:dazzling-nights-at-harry-p-leu-gardens-orlando-fl|Dazzling Nights at Leu Gardens} and {a:eola-wonderland-christmas-tree-show-orlando-fl|the Eola Wonderland tree show downtown}.",
  },
  "/christmas-events/lexington-ky": {
    hook: "Lexington’s Christmas glows across horse country. There’s {a:southern-lights-holiday-festival-lexington-ky|Southern Lights at the Kentucky Horse Park}, {a:downtown-lexington-holiday-parade-and-holiday-tree-and-menorah-lighting-ky|the downtown parade with tree and menorah lighting} and {a:the-nutcracker-by-lexington-ballet-ky|Lexington Ballet’s Nutcracker}.",
  },
  "/christmas-events/stockton-ca": {
    hook: "Stockton’s Christmas sparkles on the waterfront. There’s {a:45th-annual-lighted-boat-parade-stockton-ca|the Lighted Boat Parade}, {a:daily-snowfall-on-the-brickwalk-stockton-ca|daily snowfall on the Brickwalk} and {a:christmas-with-the-grinch-free-family-festival-stockton-ca|Christmas with the Grinch}.",
  },
  "/christmas-events/newark-nj": {
    hook: "Newark’s Christmas season is small but special. There’s {a:the-nutcracker-the-state-ballet-theatre-of-ukraine-newark-nj|The Nutcracker by the State Ballet Theatre of Ukraine}, {a:cirque-dreams-holidaze-newark-nj|Cirque Dreams Holidaze} and {a:kwanzaa-family-festival-and-marketplace-newark-nj|a Kwanzaa family festival}.",
  },
  "/christmas-events/riverside-ca": {
    hook: "Riverside has one of Southern California’s most famous Christmases. There’s {a:mission-inn-hotel-and-spa-festival-of-lights-riverside-ca|the Festival of Lights at the Mission Inn}, {a:holiday-magic-at-candy-lane-at-albert-s-white-park-riverside-ca|Candy Lane at Albert S. White Park}, {a:riversides-nutcracker-ca|Riverside’s Nutcracker} and {a:santas-electric-light-parade-temecula-ca|Santa’s Electric Light Parade in Temecula}.",
  },
  "/christmas-events/irvine-ca": {
    hook: "Irvine’s Christmas is all about lights. There’s {a:hikari-festival-of-lights-at-tanaka-farms-irvine-ca|Hikari at Tanaka Farms}, {a:ice-skating-at-irvine-spectrum-center-ca|skating at Irvine Spectrum}, {a:palm-lights-musical-delights-irvine-ca|Palm Lights, Musical Delights} and {a:festival-ballet-theatre-the-nutcracker-at-irvine-barclay-theatre-ca|The Nutcracker at the Irvine Barclay}.",
  },
  "/christmas-events/salt-lake-city-ut": {
    hook: "Salt Lake City does Christmas with mountain snow and city lights. There’s {a:hogle-holidays-zoolights-salt-lake-city-ut|ZooLights at Hogle Zoo}, {a:gallivan-center-ice-rink-salt-lake-city-ut|skating at the Gallivan Center}, {a:aquarium-lantern-festival-draper-ut|the Aquarium Lantern Festival} and {a:christmas-in-the-village-west-jordan-ut|Christmas in the Village}.",
  },
  "/christmas-events/fort-myers-fl": {
    hook: "Fort Myers does Christmas the Gulf Coast way. There’s {a:51st-annual-holiday-nights-celebration-fort-myers-fl|Holiday Nights at the Edison and Ford Winter Estates}, {a:fort-myers-festival-of-trees-downtown-fort-myers-fl|the Festival of Trees}, {a:holiday-lights-fort-myers-fl|holiday lights} and {a:holiday-boat-a-long-cape-coral-fl|the Holiday Boat-a-Long in Cape Coral}.",
  },
  "/christmas-events/richmond-va": {
    hook: "Richmond’s Christmas glows from the gardens to the grand hotels. There’s {a:dominion-energy-gardenfest-of-lights-richmond-va|GardenFest of Lights}, {a:holidays-at-the-jefferson-richmond-va|the holidays at The Jefferson}, {a:winterworld-presented-by-servpro-richmond-va|WinterWorld} and {a:light-up-the-tracks-ashland-va|Light Up the Tracks in Ashland}.",
  },
  "/christmas-events/west-palm-beach-fl": {
    hook: "West Palm Beach makes its own snow for Christmas. There’s {a:nightly-snowfall-and-wishing-tree-lightshow-west-palm-beach-fl|nightly snowfall and the Wishing Tree light show}, {a:holiday-in-paradise-sandis-music-and-light-shows-west-palm-beach-fl|Sandi’s music and light shows}, {a:ballet-palm-beach-the-nutcracker-west-palm-beach-fl|Ballet Palm Beach’s Nutcracker} and {a:delray-beach-100-ft-christmas-tree-lighting-fl|Delray Beach’s 100-foot tree}.",
  },
  "/christmas-events/st-petersburg-fl": {
    hook: "St. Petersburg celebrates Christmas on the water. There’s {a:downtown-st-pete-lighted-christmas-boat-parade-st-petersburg-fl|the Downtown St. Pete Lighted Boat Parade}, {a:holiday-lights-and-displays-st-petersburg-fl|holiday lights and displays}, {a:oakdale-christmas-house-light-display-st-petersburg-fl|the Oakdale Christmas House} and {a:merry-beach-market-and-holiday-festival-at-roc-park-madeira-beach-fl|the Merry Beach Market}.",
  },
  "/christmas-events/grand-rapids-mi": {
    hook: "Grand Rapids does an old-world Christmas. There’s {a:grand-rapids-christkindl-markt-mi|the Christkindl Markt}, {a:christmas-and-holiday-traditions-grand-rapids-mi|Christmas and Holiday Traditions at the Public Museum}, {a:the-polar-express-for-1-grand-rapids-mi|The Polar Express for $1} and {a:holiday-stroll-at-breton-village-grand-rapids-mi|the Breton Village holiday stroll}.",
  },
  "/christmas-events/plano-tx": {
    hook: "Plano and its neighbors light up the whole north side of Dallas. There’s {a:lights-on-the-farmstead-plano-tx|Lights on the Farmstead}, {a:holiday-lights-at-assembly-park-plano-tx|holiday lights at Assembly Park}, {a:christmas-in-the-square-frisco-tx|Christmas in the Square in Frisco} and {a:red-white-and-merry-plano-holiday-parade-tx|the Plano Holiday Parade}.",
  },
  "/christmas-events/winston-salem-nc": {
    hook: "Winston-Salem has one of the South’s oldest Christmas traditions. There’s {a:joy-of-christmas-evening-tours-at-old-salem-winston-salem-nc|Joy of Christmas evening tours at Old Salem}, {a:caroling-fridays-at-reynolda-winston-salem-nc|caroling at Reynolda}, {a:camel-train-a-pop-up-holiday-extravaganza-at-muse-winston-salem-nc|Camel Train at MUSE} and {a:winston-salem-holiday-parade-and-tree-lighting-nc|the holiday parade and tree lighting}.",
  },
  "/christmas-events/sarasota-fl": {
    hook: "Sarasota does Christmas with a circus twist. There’s {a:wonderland-circus-home-for-the-holidays-sarasota-fl|the Wonderland Circus}, {a:lights-in-bloom-sarasota-fl|Lights in Bloom at Selby Gardens}, {a:the-rink-at-utc-sarasota-fl|The Rink at UTC} and {a:holiday-night-of-lights-on-st-armands-circle-sarasota-fl|the Night of Lights on St. Armands Circle}.",
  },
  "/christmas-events/lancaster-pa": {
    hook: "Lancaster’s Christmas runs on trains, farms and old traditions. There’s {a:santas-paradise-express-at-strasburg-rail-road-ronks-pa|Santa’s Paradise Express on the Strasburg Rail Road}, {a:dutch-winter-wonderland-at-dutch-wonderland-lancaster-pa|Dutch Winter Wonderland}, {a:the-christmas-show-winter-wonderland-lancaster-pa|the Christmas show at Sight & Sound} and {a:yuletide-at-wheatland-lancaster-pa|Yuletide at Wheatland}.",
  },
  "/christmas-events/knoxville-tn": {
    hook: "Knoxville sits at the doorstep of the Smokies at Christmas. There’s {a:dollywoods-smoky-mountain-christmas-pigeon-forge-tn|Dollywood’s Smoky Mountain Christmas}, {a:christmas-lantern-express-knoxville-tn|the Christmas Lantern Express}, {a:a-christmas-carol-knoxville-tn|A Christmas Carol} and {a:wivk-christmas-parade-knoxville-tn|the WIVK Christmas Parade}.",
  },
  "/christmas-events/baton-rouge-la": {
    hook: "Baton Rouge lights up the bayou for Christmas. There’s {a:louisiana-lights-baton-rouge-la|Louisiana Lights}, {a:zoo-lights-baton-rouge-la|Zoo Lights}, {a:festival-of-lights-baton-rouge-la|the Festival of Lights} and {a:festive-first-sunday-at-louisianas-old-state-capitol-baton-rouge-la|Festive First Sunday at the Old State Capitol}.",
  },
  "/christmas-events/akron-oh": {
    hook: "Akron’s Christmas mixes zoo lights with a big downtown winter park. There’s {a:wild-lights-akron-oh|Wild Lights at the Akron Zoo}, {a:lock-3-winterblast-akron-oh|Lock 3 Winterblast}, {a:a-christmas-carol-akron-oh|A Christmas Carol} and {a:deck-the-hall-holidays-through-the-decades-akron-oh|Deck the Hall at Stan Hywet}.",
  },
  "/christmas-events/tacoma-wa": {
    hook: "Tacoma does Christmas with glowing lights and Puget Sound views. There’s {a:zoolights-at-point-defiance-zoo-and-aquarium-tacoma-wa|ZooLights at Point Defiance}, {a:winter-glow-at-lakewold-gardens-lakewood-wa|Winter Glow at Lakewold Gardens}, {a:the-30th-annual-model-train-festival-tacoma-wa|the Model Train Festival} and {a:tacoma-city-ballet-the-nutcracker-wa|Tacoma City Ballet’s Nutcracker}.",
  },
  "/christmas-events/springfield-mo": {
    hook: "Springfield’s Christmas glows all over the Ozarks. There’s {a:sea-of-lights-enchanted-christmas-springfield-mo|the Sea of Lights}, {a:gardens-aglow-springfield-mo|Gardens Aglow}, {a:festival-of-lights-free-ice-skating-springfield-mo|free skating at the Festival of Lights} and {a:c-street-christmas-market-springfield-mo|the C-Street Christmas Market}.",
  },
  "/christmas-events/pittsburgh-pa": {
    hook: "Pittsburgh does Christmas in a big, glowing way. There’s {a:phipps-holiday-magic-winter-flower-show-and-light-garden-pittsburgh-pa|Holiday Magic at Phipps}, {a:the-upmc-rink-at-ppg-place-pittsburgh-pa|The Rink at PPG Place}, {a:holiday-lights-at-kennywood-west-mifflin-pa|Holiday Lights at Kennywood} and {a:the-nutcracker-pittsburgh-pa|The Nutcracker}.",
  },
  "/christmas-events/corpus-christi-tx": {
    hook: "Corpus Christi does Christmas by the bay. There’s {a:artesian-park-winter-wonderland-corpus-christi-tx|Winter Wonderland in Artesian Park}, {a:holly-days-at-the-gardens-corpus-christi-tx|Holly-Days at the Gardens}, {a:a-christmas-carol-corpus-christi-tx|A Christmas Carol} and {a:holiday-lights-at-whitecap-corpus-christi-tx|holiday lights at Whitecap}.",
  },
  "/christmas-events/st-louis-mo": {
    hook: "St. Louis does Christmas with gardens, trains and a lot of light. There’s {a:garden-glow-st-louis-mo|Garden Glow}, {a:the-polar-express-train-ride-st-louis-mo|THE POLAR EXPRESS train ride}, {a:wild-lights-st-louis-mo|Wild Lights at the zoo} and {a:winterfest-at-kiener-plaza-st-louis-mo|Winterfest at Kiener Plaza}.",
  },
  "/christmas-events/savannah-ga": {
    hook: "Savannah’s squares look their prettiest at Christmas. There’s {a:savannah-christmas-market-ga|the Savannah Christmas Market}, {a:festival-of-trees-savannah-ga|the Festival of Trees}, {a:december-nights-and-holiday-lights-savannah-ga|December Nights and Holiday Lights} and {a:lighted-christmas-street-parade-savannah-ga|the Lighted Christmas Parade}.",
  },
  "/christmas-events/reno-nv": {
    hook: "Reno’s Christmas comes with Sierra snow and old mining-town charm. There’s {a:electric-holiday-train-o-lights-virginia-city-nv|the Electric Holiday Train O’ Lights}, {a:santa-train-carson-city-nv|the Santa Train in Carson City}, {a:deck-the-halls-at-reno-public-market-nv|Deck the Halls at Reno Public Market} and {a:reno-phil-presents-spirit-of-the-season-hometown-holidays-nv|the Reno Phil’s holiday concert}.",
  },
  "/christmas-events/lansing-mi": {
    hook: "Lansing’s Christmas is cozy and full of lights. There’s {a:wonderland-of-lights-lansing-mi|Wonderland of Lights at Potter Park Zoo}, {a:holiday-nights-of-lights-at-frances-park-lansing-mi|Holiday Nights of Lights at Frances Park}, {a:night-lights-christmas-parade-and-festivities-grand-ledge-mi|Grand Ledge’s Night Lights parade} and {a:winter-wonder-llama-rama-lansing-mi|Winter Wonder Llama-rama}.",
  },
  "/christmas-events/greensboro-nc": {
    hook: "Greensboro’s Christmas season is full of lights and live shows. There’s {a:winter-wonderlights-greensboro-nc|Winter Wonderlights}, {a:cone-health-winterfest-ice-skating-greensboro-nc|Winterfest ice skating}, {a:greensboro-ballet-the-nutcracker-nc|Greensboro Ballet’s Nutcracker} and {a:mclaurin-farms-christmas-festival-greensboro-nc|the McLaurin Farms Christmas Festival}.",
  },
  "/christmas-events/gainesville-fl": {
    hook: "Gainesville’s Christmas is a string of small-town celebrations. There’s {a:holiday-lights-celebration-at-city-hall-plaza-gainesville-fl|the holiday lights at City Hall Plaza}, {a:light-up-micanopy-holiday-weekend-fl|Light Up Micanopy}, {a:high-springs-museum-christmas-train-event-fl|the Christmas train in High Springs} and {a:alachua-christmas-parade-on-main-street-fl|the Alachua Christmas Parade}.",
  },
  "/christmas-events/durham-nc": {
    hook: "Durham does Christmas with a bit of Bull City flair. There’s {a:festibull-of-lights-durham-nc|the FestiBull of Lights}, {a:christmas-by-candlelight-at-duke-homestead-durham-nc|Christmas by Candlelight at Duke Homestead}, {a:twas-the-night-before-by-cirque-du-soleil-at-dpac-durham-nc|Cirque du Soleil at DPAC} and {a:durham-holiday-parade-nc|the Durham Holiday Parade}.",
  },
  "/christmas-events/roanoke-va": {
    hook: "Roanoke’s Christmas is warm and hometown. There’s {a:candy-cane-celebration-roanoke-va|the Candy Cane Celebration}, {a:roanoke-county-tree-lighting-va|the Roanoke County tree lighting}, {a:nutcracker-tea-party-roanoke-va|a Nutcracker tea party} and {a:the-grinch-at-main-roanoke-va|the Grinch at Main}.",
  },
  "/christmas-events/des-moines-ia": {
    hook: "Des Moines does an old-world Christmas right downtown. There’s {a:christkindlmarket-des-moines-ia|the Christkindlmarket}, {a:holiday-promenade-in-the-historic-east-village-des-moines-ia|the Holiday Promenade in the East Village}, {a:dome-for-the-holidays-des-moines-ia|Dome for the Holidays at the Botanical Garden} and {a:ballet-des-moines-the-nutcracker-ia|Ballet Des Moines’s Nutcracker}.",
  },
  "/christmas-events/birmingham-al": {
    hook: "Birmingham does Christmas with lanterns and lights. There’s {a:glow-wild-a-holiday-lantern-festival-for-everyone-birmingham-al|Glow Wild at the zoo}, {a:lights-of-noel-drive-thru-light-show-birmingham-al|the Lights of Noel drive-thru}, {a:red-mountain-theatre-holiday-spectacular-birmingham-al|Red Mountain Theatre’s Holiday Spectacular} and {a:holiday-family-films-at-the-alabama-theatre-birmingham-al|holiday films at the Alabama Theatre}.",
  },
  "/christmas-events/waukegan-il": {
    hook: "Waukegan and the North Shore keep Christmas classic. There’s {a:cpkc-holiday-train-in-gurnee-il|the CPKC Holiday Train in Gurnee}, {a:rudolph-the-red-nosed-reindeer-the-musical-waukegan-il|Rudolph the musical}, {a:santa-parade-in-libertyville-il|the Santa Parade in Libertyville} and {a:the-polar-express-holiday-movie-at-the-genesee-theatre-waukegan-il|The Polar Express at the Genesee Theatre}.",
  },
  "/christmas-events/south-bend-in": {
    hook: "South Bend does Christmas with lights, skating and history. There’s {a:holiday-lights-on-the-diamond-south-bend-in|Holiday Lights on the Diamond}, {a:christmas-at-copshaholm-south-bend-in|Christmas at Copshaholm}, {a:german-winter-market-south-bend-in|the German Winter Market} and {a:dtsb-holiday-light-parade-south-bend-in|the downtown Holiday Light Parade}.",
  },
  "/christmas-events/shreveport-la": {
    hook: "Shreveport does Christmas with roses, lights and a little snow. There’s {a:christmas-in-roseland-at-the-american-rose-center-shreveport-la|Christmas in Roseland}, {a:believe-lights-the-night-at-shreveport-aquarium-la|BELIEVE Lights the Night at the aquarium}, {a:snoport-arctic-blast-at-sci-port-discovery-center-shreveport-la|SnoPort at Sci-Port} and {a:world-ballet-company-the-nutcracker-at-the-strand-theatre-shreveport-la|The Nutcracker at the Strand}.",
  },
  "/christmas-events/little-rock-ar": {
    hook: "Little Rock’s Christmas glows from the zoo to the river. There’s {a:glowild-little-rock-ar|GloWild}, {a:christmas-spectacular-light-show-at-rock-creek-little-rock-ar|the Rock Creek light show}, {a:the-nutcracker-spectacular-little-rock-ar|the Nutcracker Spectacular} and {a:little-rock-holiday-parade-ar|the Little Rock Holiday Parade}.",
  },
  "/christmas-events/cincinnati-oh": {
    hook: "Cincinnati has some of the Midwest’s best-loved Christmas traditions. There’s {a:pnc-festival-of-lights-cincinnati-oh|the PNC Festival of Lights}, {a:holiday-junction-featuring-the-duke-energy-holiday-trains-cincinnati-oh|the Duke Energy holiday trains}, {a:cincinnati-christkindlmarkt-oh|the Christkindlmarkt} and {a:the-shillitos-elves-cincinnati-oh|Shillito’s Elves}.",
  },
  "/christmas-events/springfield-il": {
    hook: "Springfield, Illinois, does Christmas in Lincoln’s hometown. There’s {a:zoo-lights-at-the-henson-robinson-zoo-springfield-il|Zoo Lights at the Henson Robinson Zoo}, {a:holiday-lights-parade-in-downtown-springfield-il|the Holiday Lights Parade downtown}, {a:winter-holiday-floral-show-springfield-il|the Winter Holiday Floral Show} and {a:caroling-at-the-carillon-springfield-il|caroling at the Carillon}.",
  },
  "/christmas-events/montgomery-al": {
    hook: "Montgomery’s Christmas is full of Southern charm. There’s {a:christmas-lights-festival-montgomery-al|the Christmas Lights Festival}, {a:ballpark-lights-montgomery-al|Ballpark Lights}, {a:governors-mansion-holiday-candlelight-tours-montgomery-al|candlelight tours of the Governor’s Mansion} and {a:capital-city-christmas-parade-montgomery-al|the Capital City Christmas Parade}.",
  },
  "/christmas-events/hartford-ct": {
    hook: "Hartford does Christmas the New England way. There’s {a:winterfest-hartford-ct|skating at Winterfest in Bushnell Park}, {a:a-christmas-carol-hartford-ct|A Christmas Carol at Hartford Stage}, {a:festival-of-trees-and-traditions-hartford-ct|the Festival of Trees and Traditions} and {a:magic-of-lights-east-hartford-ct|Magic of Lights}.",
  },
  "/christmas-events/athens-ga": {
    hook: "Athens does Christmas with a college-town glow. There’s {a:winter-wonderlights-athens-ga|Winter WonderLights}, {a:downtown-parade-of-lights-athens-ga|the Downtown Parade of Lights}, {a:athens-symphony-christmas-concerts-ga|the Athens Symphony’s Christmas concerts} and {a:jolly-jamboree-at-lay-park-athens-ga|the Jolly Jamboree}.",
  },
  "/christmas-events/allentown-pa": {
    hook: "Allentown sits right next to Christmas City. There’s {a:christkindlmarkt-bethlehem-pa|Christkindlmarkt Bethlehem}, {a:lights-in-the-parkway-allentown-pa|Lights in the Parkway}, {a:easton-winter-village-pa|the Easton Winter Village} and {a:jim-thorpes-olde-time-christmas-pa|Jim Thorpe’s Olde Time Christmas}.",
  },
  "/christmas-events/syracuse-ny": {
    hook: "Syracuse does Christmas with real snow and a lakeside light show. There’s {a:lights-on-the-lake-liverpool-ny|Lights on the Lake}, {a:festival-of-trees-and-light-syracuse-ny|the Festival of Trees and Light}, {a:gingerbread-gallery-syracuse-ny|the Gingerbread Gallery} and {a:holiday-nights-syracuse-ny|Holiday Nights}.",
  },
  "/christmas-events/scottsdale-az": {
    hook: "Scottsdale does Christmas in the desert sunshine. There’s {a:north-scottsdale-christmas-festival-az|the North Scottsdale Christmas Festival}, {a:winter-at-the-waterfront-scottsdale-az|Winter at the Waterfront}, {a:merry-merchantile-market-scottsdale-az|the Merry Merchantile Market} and {a:starlight-movie-night-elf-at-scottsdale-civic-center-az|Elf under the stars}.",
  },
  "/christmas-events/norfolk-va": {
    hook: "Norfolk does Christmas on the waterfront. There’s {a:dominion-energy-garden-of-lights-norfolk-va|the Garden of Lights}, {a:skate-the-riverwalk-at-towne-point-park-norfolk-va|skating on the Riverwalk}, {a:a-merry-little-christmas-carol-norfolk-va|A Merry Little Christmas Carol} and {a:holiday-yule-log-bonfire-and-holiday-marketplace-norfolk-va|the Yule Log bonfire}.",
  },
  "/christmas-events/mobile-al": {
    hook: "Mobile’s Christmas glows along the Gulf Coast. There’s {a:christmas-nights-in-lights-mobile-al|Christmas Nights in Lights at Bellingrath Gardens}, {a:mobile-ballet-presents-the-nutcracker-al|Mobile Ballet’s Nutcracker}, {a:lighting-up-midtown-festival-mobile-al|Lighting Up Midtown} and {a:the-polar-express-experience-mobile-al|The Polar Express Experience}.",
  },
  "/christmas-events/dubuque-ia": {
    hook: "Dubuque’s Christmas has river-town charm. There’s {a:the-polar-express-dubuque-ia|The Polar Express}, {a:a-merry-millwork-market-dubuque-ia|A Merry Millwork Market}, {a:scuba-santa-dubuque-ia|Scuba Santa at the river museum} and {a:the-nutcracker-symphony-of-lights-dubuque-ia|The Nutcracker: Symphony of Lights}.",
  },
  "/christmas-events/charleston-sc": {
    hook: "Charleston does Christmas by candlelight and on the water. There’s {a:holiday-festival-of-lights-charleston-sc|the Holiday Festival of Lights}, {a:aquarium-aglow-at-the-south-carolina-aquarium-charleston-sc|Aquarium Aglow}, {a:charleston-holiday-parade-and-tree-lighting-at-marion-square-sc|the parade and tree lighting at Marion Square} and {a:a-christmas-carol-charleston-sc|A Christmas Carol}.",
  },
  "/christmas-events/port-saint-lucie-fl": {
    hook: "Port St. Lucie lights up its whole riverfront for Christmas. There’s {a:pslinlights-at-the-port-district-port-st-lucie-fl|PSLinLights at The Port District}, {a:garden-of-lights-at-heathcote-botanical-gardens-fort-pierce-fl|the Garden of Lights at Heathcote}, {a:st-lucie-county-christmas-boat-parade-fort-pierce-fl|the Christmas Boat Parade} and {a:winter-wonderland-at-the-community-center-port-st-lucie-fl|Winter Wonderland at the Community Center}.",
  },
  "/christmas-events/new-haven-ct": {
    hook: "New Haven’s Christmas comes with carolers, trains and the Green. There’s {a:winterfair-new-havens-holiday-market-ct|Winterfair}, {a:north-pole-express-at-essex-steam-train-ct|the North Pole Express}, {a:the-nutcracker-new-haven-ballet-ct|New Haven Ballet’s Nutcracker} and {a:a-c-gilberts-american-flyer-train-show-hamden-ct|the American Flyer Train Show}.",
  },
  "/christmas-events/waco-tx": {
    hook: "Waco does Christmas with a hometown parade and a famous farm. There’s {a:christmas-at-the-silos-waco-tx|Christmas at the Silos}, {a:waco-wonderland-tx|Waco Wonderland}, {a:wild-lights-waco-tx|Wild Lights} and {a:a-christmas-carol-the-musical-waco-tx|A Christmas Carol: The Musical}.",
  },
  "/christmas-events/port-orange-fl": {
    hook: "Port Orange and Daytona do Christmas by the beach. There’s {a:magic-of-lights-daytona-daytona-beach-fl|Magic of Lights Daytona}, {a:47th-annual-port-orange-holiday-parade-fl|the Port Orange Holiday Parade}, {a:volusia-civic-ballet-the-nutcracker-daytona-beach-fl|The Nutcracker} and {a:daytona-beach-christmas-parade-fl|the Daytona Beach Christmas Parade}.",
  },
  "/christmas-events/madison-wi": {
    hook: "Madison does a cozy Wisconsin Christmas. There’s {a:zoo-lights-madison-wi|Zoo Lights}, {a:holiday-express-model-train-and-flower-show-at-olbrich-botanical-madison-wi|the Holiday Express at Olbrich}, {a:madison-ballets-the-nutcracker-at-overture-hall-wi|Madison Ballet’s Nutcracker} and {a:cave-of-lights-at-cave-of-the-mounds-blue-mounds-wi|the Cave of Lights}.",
  },
  "/christmas-events/lincoln-ne": {
    hook: "Lincoln’s Christmas is full of lights and music. There’s {a:nebraska-christmas-lights-show-lincoln-ne|the Nebraska Christmas Lights Show}, {a:zoo-lights-powered-by-les-lincoln-ne|Zoo Lights}, {a:holiday-carols-concert-at-the-state-capitol-lincoln-ne|carols at the State Capitol} and {a:the-nutcracker-lincoln-midwest-ballet-company-ne|The Nutcracker}.",
  },
  "/christmas-events/eugene-or": {
    hook: "Eugene does Christmas the homegrown Oregon way. There’s {a:saturday-markets-holiday-market-eugene-or|the Holiday Market}, {a:candlelight-tours-at-shelton-mcmurphey-johnson-house-eugene-or|candlelight tours at the Shelton McMurphey Johnson House}, {a:eugene-ballet-the-nutcracker-or|Eugene Ballet’s Nutcracker} and {a:40th-annual-christmas-tree-lighting-at-oakway-center-eugene-or|the Oakway Center tree lighting}.",
  },
  "/christmas-events/buffalo-ny": {
    hook: "Buffalo does Christmas with real snow and a lot of heart. There’s {a:poinsettias-after-dark-buffalo-ny|Poinsettias After Dark at the Botanical Gardens}, {a:jingle-falls-usa-niagara-falls-ny|Jingle Falls USA}, {a:the-nutcracker-with-neglia-ballet-buffalo-ny|Neglia Ballet’s Nutcracker} and {a:community-bank-presents-the-downtown-christmas-tree-lighting-buffalo-ny|the downtown tree lighting}.",
  },
  "/christmas-events/brooklyn-ny": {
    hook: "Brooklyn has its own Christmas, separate from Manhattan’s. There’s {a:dyker-heights-christmas-lights-tour-brooklyn-ny|the Dyker Heights lights}, {a:lightscape-at-brooklyn-botanic-garden-ny|Lightscape at Brooklyn Botanic Garden}, {a:skate-with-santa-at-lakeside-in-prospect-park-brooklyn-ny|skating at Lakeside in Prospect Park} and {a:the-brooklyn-nutcracker-ny|The Brooklyn Nutcracker}.",
  },
  "/christmas-events/tallahassee-fl": {
    hook: "Tallahassee does Christmas with old oaks and soft lights. There’s {a:holiday-light-display-at-dorothy-b-oven-park-tallahassee-fl|the lights at Dorothy B. Oven Park}, {a:40th-annual-winter-festival-tallahassee-fl|the Winter Festival}, {a:christmas-cruise-at-wakulla-springs-fl|a Christmas cruise at Wakulla Springs} and {a:the-nutcracker-40th-anniversary-tallahassee-fl|The Nutcracker}.",
  },
  "/christmas-events/santa-rosa-ca": {
    hook: "Santa Rosa does Christmas wine-country style, with a little Snoopy. There’s {a:northern-lights-winter-lights-art-walk-at-luther-burbank-center-santa-rosa-ca|the Northern Lights art walk}, {a:a-very-merry-ice-show-at-snoopys-home-ice-santa-rosa-ca|the ice show at Snoopy’s Home Ice}, {a:historic-railroad-square-horse-and-carriage-rides-santa-rosa-ca|carriage rides in Railroad Square} and {a:home-for-the-holidays-santa-rosa-symphony-ca|the Santa Rosa Symphony}.",
  },
  "/christmas-events/saint-paul-mn": {
    hook: "Saint Paul does a true northern Christmas. There’s {a:european-christmas-market-saint-paul-mn|the European Christmas Market}, {a:holiday-flower-show-at-como-park-zoo-and-conservatory-saint-paul-mn|the Holiday Flower Show at Como}, {a:holidays-on-the-hill-at-the-james-j-hill-house-saint-paul-mn|the James J. Hill House for the holidays} and {a:cpkc-holiday-train-at-union-depot-saint-paul-mn|the CPKC Holiday Train}.",
  },
  "/christmas-events/naperville-il": {
    hook: "Naperville lights up its whole riverwalk for Christmas. There’s {a:naper-lights-naperville-il|Naper Lights}, {a:naperville-trolley-holiday-lights-tour-il|the trolley lights tour}, {a:holiday-magic-at-brookfield-zoo-chicago-il|Holiday Magic at Brookfield Zoo} and {a:illumination-tree-lights-lisle-il|Illumination at the Morton Arboretum}.",
  },
  "/christmas-events/worcester-ma": {
    hook: "Worcester’s Christmas is a classic New England season. There’s {a:night-lights-fantastical-forest-boylston-ma|Night Lights at Tower Hill}, {a:a-christmas-carol-worcester-ma|A Christmas Carol}, {a:frosty-festival-worcester-ma|the Frosty Festival} and {a:worcester-wonderland-festival-ma|the Worcester Wonderland Festival}.",
  },
  "/christmas-events/topeka-ks": {
    hook: "Topeka’s Christmas is full of lights and hometown traditions. There’s {a:zoo-lights-joy-to-the-world-topeka-ks|Zoo Lights}, {a:winter-wonderland-a-celebration-of-lights-benefitting-tarc-topeka-ks|Winter Wonderland at Lake Shawnee}, {a:miracle-on-kansas-avenue-parade-topeka-ks|the Miracle on Kansas Avenue Parade} and {a:ballet-midwest-presents-the-nutcracker-topeka-ks|Ballet Midwest’s Nutcracker}.",
  },
  "/christmas-events/fort-wayne-in": {
    hook: "Fort Wayne does Christmas big for its size. There’s {a:wild-lights-at-the-fort-wayne-zoo-in|Wild Lights at the zoo}, {a:festival-of-gingerbread-fort-wayne-in|the Festival of Gingerbread}, {a:fort-wayne-ballet-the-nutcracker-in|Fort Wayne Ballet’s Nutcracker} and {a:indiana-christmas-train-pleasant-lake-in|the Indiana Christmas Train}.",
  },
  "/christmas-events/evansville-in": {
    hook: "Evansville’s Christmas glows along the Ohio River. There’s {a:ritzys-fantasy-of-lights-evansville-in|Ritzy’s Fantasy of Lights}, {a:winterfest-evansville-in|WinterFest}, {a:christmas-in-new-harmony-in|Christmas in New Harmony} and {a:ballet-indiana-presents-the-nutcracker-evansville-in|Ballet Indiana’s Nutcracker}.",
  },
  "/christmas-events/eau-claire-wi": {
    hook: "Eau Claire’s Christmas is a snowy Wisconsin classic. There’s {a:christmas-village-in-irvine-park-chippewa-falls-wi|the Christmas Village in Irvine Park}, {a:schoolhouse-christmas-trolley-express-eau-claire-wi|the Schoolhouse Christmas Trolley Express}, {a:bridge-to-wonderland-parade-and-christmas-tree-lighting-chippewa-falls-wi|the Bridge to Wonderland Parade} and {a:nutcracker-magical-christmas-ballet-eau-claire-wi|The Nutcracker}.",
  },
  "/christmas-events/albany-ny": {
    hook: "Albany does Christmas as New York’s capital. There’s {a:new-york-state-tree-lighting-and-fireworks-festival-albany-ny|the State Tree Lighting and fireworks}, {a:empire-state-plaza-ice-rink-albany-ny|the Empire State Plaza ice rink}, {a:70th-annual-holiday-greens-show-albany-ny|the Holiday Greens Show} and {a:a-very-fairy-christmas-village-albany-ny|A Very FAIRy Christmas Village}.",
  },
  "/christmas-events/west-chester-pa": {
    hook: "West Chester’s Christmas is small-town Pennsylvania at its best. There’s {a:christmas-tree-train-at-west-chester-railroad-pa|the Christmas Tree Train}, {a:caroling-in-downtown-west-chester-pa|caroling downtown}, {a:irving-berlins-white-christmas-west-chester-pa|White Christmas} and {a:the-nutcracker-west-chester-pa|The Nutcracker}.",
  },
  "/christmas-events/vancouver-wa": {
    hook: "Vancouver, Washington, does Christmas on the Columbia River. There’s {a:christmas-ships-parade-vancouver-wa|the Christmas Ships Parade}, {a:chelatchie-prairie-railroad-christmas-special-yacolt-wa|the Chelatchie Prairie Christmas train}, {a:columbia-dance-presents-a-nutcracker-rooted-in-1840s-fort-vancouver-wa|an 1840s Fort Vancouver Nutcracker} and {a:holiday-pops-vancouver-wa|Holiday Pops}.",
  },
  "/christmas-events/spokane-wa": {
    hook: "Spokane does a snowy Inland Northwest Christmas. There’s {a:kendall-yards-night-market-winter-festival-spokane-wa|the Kendall Yards winter night market}, {a:wheatland-bank-horse-and-carriage-rides-spokane-wa|horse and carriage rides downtown}, {a:winter-wonderland-at-orchard-park-liberty-lake-wa|Winter Wonderland at Orchard Park} and {a:the-nutcracker-ballet-spokane-wa|The Nutcracker}.",
  },
  "/christmas-events/columbia-sc": {
    hook: "Columbia’s Christmas glows from the zoo to the ballpark. There’s {a:wild-lights-columbia-sc|Wild Lights at Riverbanks}, {a:fireflies-holiday-lights-columbia-sc|the Fireflies Holiday Lights}, {a:west-columbia-holiday-parade-of-lights-and-parade-day-sc|the West Columbia Parade of Lights} and {a:holiday-planetarium-lighting-columbia-sc|the holiday planetarium lighting}.",
  },
  "/christmas-events/bowling-green-ky": {
    hook: "Bowling Green does Christmas with skating and small-town lights. There’s {a:soky-ice-rink-bowling-green-ky|the SoKY Ice Rink}, {a:trees-of-christmas-bowling-green-ky|Trees of Christmas}, {a:bg-wc-jaycees-70th-christmas-parade-bowling-green-ky|the 70th Christmas Parade} and {a:skypac-community-christmas-tree-lighting-light-up-bgky-bowling-green-ky|Light Up BGKY}.",
  },
  "/christmas-events/sioux-falls-sd": {
    hook: "Sioux Falls lights up its famous falls for Christmas. There’s {a:winter-wonderland-at-the-falls-sioux-falls-sd|Winter Wonderland at the Falls}, {a:homes-that-shine-light-tour-sioux-falls-sd|the Homes That Shine light tour}, {a:downtown-christmas-market-sioux-falls-sd|the Downtown Christmas Market} and {a:elf-the-musical-sioux-falls-sd|Elf: The Musical}.",
  },
  "/christmas-events/salem-or": {
    hook: "Salem’s Christmas is cozy and historic. There’s {a:deepwood-holiday-open-house-salem-or|the Deepwood holiday open house}, {a:holidays-in-hudson-hall-salem-or|Holidays in Hudson Hall}, {a:annual-tree-lighting-ceremony-salem-or|the tree lighting} and {a:american-ballet-academy-a-childrens-nutcracker-salem-or|a children’s Nutcracker}.",
  },
  "/christmas-events/port-arthur-tx": {
    hook: "Port Arthur and the Golden Triangle do Christmas along the Gulf. There’s {a:christmas-strolls-at-shangri-la-gardens-orange-tx|Christmas strolls at Shangri La Gardens}, {a:reindeer-trail-at-the-stark-museum-of-art-orange-tx|the Reindeer Trail at the Stark Museum}, {a:port-arthur-holiday-parade-tx|the Port Arthur Holiday Parade} and {a:the-nutcracker-by-beaumont-civic-ballet-tx|Beaumont Civic Ballet’s Nutcracker}.",
  },
  "/christmas-events/longmont-co": {
    hook: "Longmont’s Christmas comes with Front Range views. There’s {a:longmont-lights-holiday-parade-co|the Longmont Lights parade}, {a:holiday-tours-at-historic-hoverhome-in-longmont-co|holiday tours of the Hoverhome}, {a:scrooge-at-jesters-dinner-theatre-in-longmont-co|Scrooge at Jesters Dinner Theatre} and {a:the-nutcracker-with-the-longmont-symphony-and-boulder-ballet-co|The Nutcracker with the Longmont Symphony}.",
  },
  "/christmas-events/leavenworth-wa": {
    hook: "Leavenworth turns into a Bavarian Christmas village. There’s {a:village-of-lights-christmastown-leavenworth-wa|the Village of Lights}, {a:live-holiday-music-at-the-gazebo-and-strolling-carolers-leavenworth-wa|carolers and music at the gazebo}, {a:magical-strings-celtic-yuletide-leavenworth-wa|a Celtic Yuletide concert} and {a:christmas-spectacular-with-manuela-horn-and-her-slay-belles-leavenworth-wa|Manuela Horn’s Christmas Spectacular}.",
  },
  "/christmas-events/lakeland-fl": {
    hook: "Lakeland does Christmas around its lakes. There’s {a:snowfall-and-sparkle-at-lakeside-village-lakeland-fl|Snowfall and Sparkle at Lakeside Village}, {a:lakeland-christmas-parade-fl|the Lakeland Christmas Parade}, {a:north-pole-express-air-mail-edition-lakeland-fl|the North Pole Express} and {a:lakeland-symphony-orchestra-christmas-carols-at-florida-southern-college-fl|carols with the Lakeland Symphony}.",
  },
  "/christmas-events/kissimmee-fl": {
    hook: "Kissimmee does Christmas big, right next to the theme parks. There’s {a:ice-featuring-the-polar-express-at-christmas-at-gaylord-palms-kissimmee-fl|ICE! at Gaylord Palms}, {a:festival-of-lights-and-snow-at-kissimmee-lakefront-park-fl|the Festival of Lights and Snow at the lakefront}, {a:cozy-cow-christmas-festival-at-boggy-creek-airboat-adventures-kissimmee-fl|the Cozy Cow Christmas Festival} and {a:festival-of-lights-parade-and-holiday-festival-kissimmee-fl|the Festival of Lights Parade}.",
  },
  "/christmas-events/chandler-az": {
    hook: "Chandler does Christmas desert-style. There’s {a:tumbleweed-tree-lighting-ceremony-and-parade-of-lights-chandler-az|the Tumbleweed tree lighting and Parade of Lights}, {a:chandler-for-the-holidays-lego-winter-village-az|the LEGO Winter Village}, {a:40th-anniversary-of-the-nutcracker-chandler-az|the 40th-anniversary Nutcracker} and {a:polar-express-at-tumbleweed-recreation-center-chandler-az|The Polar Express at Tumbleweed}.",
  },
  "/christmas-events/champaign-il": {
    hook: "Champaign-Urbana’s Christmas reaches out into the prairie. There’s {a:night-lights-at-lake-of-the-woods-mahomet-il|Night Lights at Lake of the Woods}, {a:the-polar-express-train-ride-at-monticello-railway-museum-il|THE POLAR EXPRESS at the Monticello Railway Museum}, {a:holiday-glow-at-allerton-park-monticello-il|Holiday GLOW at Allerton Park} and {a:cu-ballets-the-nutcracker-champaign-il|CU Ballet’s Nutcracker}.",
  },
  "/christmas-events/cary-nc": {
    hook: "Cary does Christmas with lanterns and a skating square. There’s {a:nc-chinese-lantern-festival-cary-nc|the NC Chinese Lantern Festival}, {a:skate-the-square-at-fenton-cary-nc|Skate the Square at Fenton}, {a:victorian-christmas-at-the-page-walker-cary-nc|a Victorian Christmas at the Page-Walker} and {a:cary-jaycees-christmas-parade-nc|the Cary Christmas Parade}.",
  },
  "/christmas-events/anchorage-ak": {
    hook: "Anchorage has the snowiest Christmas on this list. There’s {a:zoo-lights-anchorage-ak|Zoo Lights}, {a:the-north-pole-express-christmas-lights-tour-anchorage-ak|the North Pole Express lights tour}, {a:winter-solstice-festival-anchorage-ak|the Winter Solstice Festival} and {a:an-alaskan-holiday-featuring-the-land-of-the-sweets-anchorage-ak|An Alaskan Holiday}.",
  },
  "/christmas-events/rock-hill-sc": {
    hook: "Rock Hill turns its downtown into ChristmasVille. There’s {a:christmasville-rock-hill-sc|ChristmasVille}, {a:christmasville-horse-and-carriage-rides-rock-hill-sc|carriage rides through town}, {a:christmas-candlelight-tours-at-historic-brattonsville-mcconnells-sc|candlelight tours at Historic Brattonsville} and {a:rock-hill-christmas-parade-sc|the Rock Hill Christmas Parade}.",
  },
  "/christmas-events/modesto-ca": {
    hook: "Modesto’s Christmas is a Central Valley hometown celebration. There’s {a:celebration-of-lights-holiday-parade-modesto-ca|the Celebration of Lights parade}, {a:central-west-ballet-the-nutcracker-modesto-ca|Central West Ballet’s Nutcracker}, {a:model-train-show-turlock-ca|the model train show in Turlock} and {a:strut-performing-arts-presents-the-twelve-gifts-of-christmas-modesto-ca|The Twelve Gifts of Christmas}.",
  },
  "/christmas-events/mcallen-tx": {
    hook: "McAllen does Christmas with a Rio Grande Valley glow. There’s {a:south-pole-illuminated-festival-mcallen-tx|the South Pole Illuminated Festival}, {a:imas-guild-christmas-tree-forest-mcallen-tx|the Christmas Tree Forest at IMAS}, {a:mcallen-holiday-parade-tx|the McAllen Holiday Parade} and {a:the-nutcracker-by-rio-grande-valley-ballet-mcallen-tx|Rio Grande Valley Ballet’s Nutcracker}.",
  },
  "/christmas-events/lafayette-la": {
    hook: "Lafayette’s Christmas season is Cajun and close to home. There’s {a:city-of-rayne-annual-christmas-parade-la|the Rayne Christmas Parade}, {a:cookies-and-cocoa-with-santa-at-rocknbowl-lafayette-la|cookies and cocoa with Santa at Rock’n’Bowl}, {a:live-at-the-public-library-holiday-music-concert-south-regional-lafayette-la|a holiday music concert} and {a:gingerbread-house-workshop-main-library-lafayette-la|a gingerbread house workshop}.",
  },
  "/christmas-events/kankakee-il": {
    hook: "Kankakee County keeps Christmas small-town and free. There’s {a:kankakee-christmas-parade-il|the Kankakee Christmas Parade}, {a:bradley-lighted-christmas-parade-stars-stripes-and-christmas-lights-il|Bradley’s lighted parade}, {a:lion-wreathing-and-city-of-kankakee-tree-lighting-il|the Lion Wreathing and tree lighting} and {a:christmas-in-manteno-il|Christmas in Manteno}.",
  },
  "/christmas-events/jonesboro-ar": {
    hook: "Jonesboro’s Christmas is warm and hometown. There’s {a:christmas-at-the-park-jonesboro-ar|Christmas at the Park}, {a:lights-at-reynolds-lake-paragould-ar|the lights at Reynolds Lake}, {a:79th-annual-jonesboro-christmas-parade-ar|the 79th Christmas Parade} and {a:scrooge-the-musical-jonesboro-ar|Scrooge the Musical}.",
  },
  "/christmas-events/high-point-nc": {
    hook: "High Point’s Christmas glows at the ballpark and the lake. There’s {a:winter-glow-at-the-point-at-truist-point-stadium-high-point-nc|Winter Glow at Truist Point}, {a:winter-wonderpark-at-high-point-city-lake-park-nc|Winter WonderPark at City Lake}, {a:a-christmas-carol-the-musical-at-high-point-theatre-nc|A Christmas Carol: The Musical} and {a:high-point-university-community-christmas-drive-nc|the High Point University Christmas drive}.",
  },
  "/christmas-events/harrisburg-pa": {
    hook: "Harrisburg sits next door to the sweetest Christmas in America. There’s {a:hersheypark-christmas-candylane-pa|Hersheypark Christmas Candylane}, {a:christmas-at-fort-hunter-mansion-harrisburg-pa|Christmas at Fort Hunter Mansion}, {a:the-christmas-tree-showcase-at-hershey-gardens-pa|the Christmas Tree Showcase at Hershey Gardens} and {a:george-balanchines-the-nutcracker-central-pennsylvania-youth-harrisburg-pa|Balanchine’s Nutcracker}.",
  },
  "/christmas-events/fort-lauderdale-fl": {
    hook: "Fort Lauderdale does Christmas on the water. There’s {a:winterfest-boat-parade-viewing-area-fort-lauderdale-fl|the Winterfest Boat Parade}, {a:hoffmans-chocolates-winter-wonderland-at-flamingo-gardens-davie-fl|Hoffman’s Winter Wonderland at Flamingo Gardens}, {a:holiday-magic-whimsical-wonderland-at-bonnet-house-fort-lauderdale-fl|Holiday Magic at Bonnet House} and {a:christmas-on-las-olas-fort-lauderdale-fl|Christmas on Las Olas}.",
  },
  "/christmas-events/wilmington-de": {
    hook: "Wilmington does Christmas in the grand estates of the Brandywine Valley. There’s {a:yuletide-at-winterthur-de|Yuletide at Winterthur}, {a:noel-at-nemours-wilmington-de|Noël at Nemours}, {a:holidays-at-hagley-wilmington-de|Holidays at Hagley} and {a:santa-claus-express-wilmington-de|the Santa Claus Express}.",
  },
  "/christmas-events/pensacola-fl": {
    hook: "Pensacola does Christmas on the Gulf with a surfing Santa. There’s {a:winterfest-christmas-special-stage-show-pensacola-fl|Winterfest}, {a:surfin-santa-beach-parade-pensacola-beach-fl|the Surfin’ Santa Beach Parade}, {a:cox-pensacola-christmas-parade-fl|the Pensacola Christmas Parade} and {a:ballet-pensacolas-the-nutcracker-fl|Ballet Pensacola’s Nutcracker}.",
  },
  "/christmas-events/palm-beach-fl": {
    hook: "Palm Beach does Christmas with a touch of Gilded Age glamour. There’s {a:holiday-evening-tours-at-whitehall-palm-beach-fl|holiday evening tours at Whitehall}, {a:holidays-on-worth-tree-lighting-palm-beach-fl|the Worth Avenue tree lighting}, {a:nightly-snowfall-and-light-show-at-cityplace-west-palm-beach-fl|nightly snowfall at CityPlace} and {a:carols-on-the-lawn-with-the-palm-beach-atlantic-university-concert-choir-fl|carols on the lawn}.",
  },
  "/christmas-events/olympia-wa": {
    hook: "Olympia does Christmas at the foot of the Capitol. There’s {a:oly-on-ice-olympia-wa|Oly on Ice}, {a:the-nutcracker-by-ballet-northwest-olympia-wa|Ballet Northwest’s Nutcracker}, {a:olympia-symphony-presents-the-snowman-wa|The Snowman with the Olympia Symphony} and {a:yelm-hot-cocoa-trail-wa|the Yelm Hot Cocoa Trail}.",
  },
  "/christmas-events/niles-il": {
    hook: "Niles sits in the middle of the North Shore’s Christmas. There’s {a:lightscape-at-chicago-botanic-garden-glencoe-il|Lightscape at Chicago Botanic Garden}, {a:iceland-santas-hollyday-follies-ice-show-niles-il|Santa’s Hollyday Follies ice show}, {a:santa-comes-to-town-parade-morton-grove-il|the Santa Comes to Town Parade} and {a:festival-of-trees-holiday-celebration-glenview-il|the Festival of Trees}.",
  },
  "/christmas-events/littleton-co": {
    hook: "Littleton has an old-fashioned Main Street Christmas. There’s {a:original-dickens-carolers-and-santa-on-main-street-littleton-co|Dickens carolers on Main Street}, {a:trail-of-lights-littleton-co|the Trail of Lights}, {a:hudson-holidays-littleton-co|Hudson Holidays} and {a:holidays-evening-at-littleton-museum-co|a holiday evening at the Littleton Museum}.",
  },
  "/christmas-events/huntsville-al": {
    hook: "Huntsville does Christmas with rockets and lights. There’s {a:galaxy-of-lights-huntsville-al|the Galaxy of Lights}, {a:tinsel-trail-huntsville-al|the Tinsel Trail}, {a:huntsville-christmas-parade-al|the Huntsville Christmas Parade} and {a:the-nutcracker-huntsville-ballet-al|Huntsville Ballet’s Nutcracker}.",
  },
  "/christmas-events/green-bay-wi": {
    hook: "Green Bay does Christmas with lights and trains. There’s {a:garden-of-lights-green-bay-wi|the Garden of Lights}, {a:the-polar-express-train-ride-at-the-national-railroad-museum-green-bay-wi|THE POLAR EXPRESS at the National Railroad Museum}, {a:merry-and-bright-canopy-lights-suamico-wi|the Merry & Bright canopy lights} and {a:bruce-the-spruce-green-bay-wi|Bruce the Spruce}.",
  },
  "/christmas-events/davenport-ia": {
    hook: "Davenport and the Quad Cities do Christmas along the Mississippi. There’s {a:fejervary-holiday-lights-davenport-ia|the Fejervary holiday lights}, {a:the-polar-express-pajama-party-davenport-ia|The Polar Express pajama party}, {a:skate-with-santa-davenport-ia|skating with Santa} and {a:indoor-movie-in-the-park-the-grinch-moline-il|the Grinch movie night in Moline}.",
  },
  "/christmas-events/columbus-ga": {
    hook: "Columbus, Georgia, has a cozy Christmas along the Chattahoochee. There’s {a:gingerbread-village-columbus-ga|the Gingerbread Village}, {a:holidays-with-the-wave-columbus-ga|Holidays with The WAVE}, {a:12-days-of-christmas-sing-along-columbus-ga|a 12 Days of Christmas sing-along} and {a:a-cozy-holiday-mystery-columbus-ga|A Cozy Holiday Mystery}.",
  },
  "/christmas-events/bossier-city-la": {
    hook: "Bossier City does Christmas along the Red River boardwalk. There’s {a:reindeer-trails-christmas-light-park-in-greenwood-la|the Reindeer Trails light park}, {a:big-at-the-boardwalk-christmas-weekends-bossier-city-la|Christmas weekends at The Boardwalk}, {a:bass-pro-christmas-parade-at-louisiana-boardwalk-bossier-city-la|the Christmas parade at the Louisiana Boardwalk} and {a:christmas-on-caddo-fireworks-festival-in-oil-city-la|Christmas on Caddo with fireworks}.",
  },
  "/christmas-events/augusta-ga": {
    hook: "Augusta’s Christmas runs along the Savannah River. There’s {a:holiday-market-at-the-marina-augusta-ga|the Holiday Market at the Marina}, {a:christmas-in-columbia-county-evans-ga|Christmas in Columbia County}, {a:home-alone-live-in-concert-augusta-ga|Home Alone in concert} and {a:downtown-aiken-christmas-parade-sc|the Aiken Christmas Parade}.",
  },
  "/christmas-events/annapolis-md": {
    hook: "Annapolis does Christmas on the Chesapeake. There’s {a:eastport-yacht-club-lights-parade-annapolis-md|the Eastport Yacht Club Lights Parade}, {a:lights-on-the-bay-at-sandy-point-state-park-annapolis-md|Lights on the Bay}, {a:1776-yuletide-in-revolutionary-annapolis-md|Yuletide in Revolutionary Annapolis} and {a:annapolis-gingerbread-houses-md|the Annapolis gingerbread houses}.",
  },
};
/* Nov 30 2026 (wave 5): hand-written openings for the city pages whose events are too plain for the automatic hook
   (Santa visits, library programs and crafts), so none of them opens with the stock line. */
Object.assign(MD_INTRO, Object.fromEntries(Object.entries({
  "maple-grove-mn": "Maple Grove’s Christmas is mostly about Santa, and he gets around. He’s at {a:santa-at-the-shoppes-at-arbor-lakes-maple-grove-mn|The Shoppes at Arbor Lakes} and {a:santa-at-the-loop-maple-grove-mn|the Loop}, holds a quiet {a:sensory-santa-maple-grove-mn|sensory-friendly visit}, and shows up with Mrs. Claus at {a:santa-and-mrs-claus-at-heidis-growhaus-in-corcoran-mn|Heidi’s GrowHaus} in nearby Corcoran.",
  "avon-in": "Avon keeps Christmas in its parks. Blue Heron Park holds the {a:avon-tree-lighting-and-carriage-rides-at-blue-heron-park-in|tree lighting with carriage rides}, Washington Township Park runs {a:the-polar-express-experience-at-washington-township-park-avon-in|The Polar Express Experience}, and Pecar Nature Center hosts a {a:sensory-santa-at-pecar-nature-center-avon-in|sensory-friendly Santa}.",
  "new-berlin-wi": "New Berlin’s Christmas reaches across western Waukesha County. Santa runs a {a:santa-workshop-new-berlin-wi|workshop} in town, visits {a:santa-and-mrs-claus-at-the-muskego-public-library-wi|the Muskego library} with Mrs. Claus, and serves {a:brunch-with-santa-at-the-ingleside-hotel-waukesha-wi|brunch at the Ingleside Hotel}.",
  "ortonville-mi": "Ortonville keeps Christmas small-town and homemade. The village holds {a:christmas-in-the-village-santa-bake-and-craft-sale-ortonville-mi|Christmas in the Village} with Santa and a bake sale, a dulcimer troupe plays a {a:mountain-echoes-dulcimer-troupe-christmas-concert-ortonville-mi|Christmas concert}, and Stonegate Farm in Lapeer serves {a:dinner-with-santa-and-mrs-claus-at-stonegate-farm-lapeer-mi|dinner with Santa and Mrs. Claus}.",
  "salisbury-nc": "Salisbury’s Christmas runs on rails. Downtown hosts a {a:holiday-night-out-and-free-photos-with-santa-in-downtown-salisbury-nc|holiday night out with free Santa photos}, Spencer’s museum of dolls and toys pours {a:cookies-cocoa-and-christmas-with-mrs-claus-at-the-nc-museum-of-dolls-spencer-nc|cocoa with Mrs. Claus}, and {a:the-polar-express-train-ride-spencer-nc|The Polar Express} rolls out of the old railroad yards.",
  "snohomish-wa": "Snohomish does Christmas in its antique-shop downtown and out on the farms. {a:santa-in-the-shops-snohomish-wa|Santa visits the shops}, the city {a:snohomish-tree-lighting-wa|lights its tree}, Hidden Meadows holds a {a:hometown-country-christmas-at-hidden-meadows-snohomish-wa|Hometown Country Christmas} with a train, and Santa flies in at the {a:santa-in-flight-at-the-snohomish-carnegie-wa|old Carnegie library}.",
  "leesburg-fl": "Leesburg celebrates on the water in Lake County. {a:light-up-venetian-gardens-and-leesburg-christmas-boat-parade-fl|Venetian Gardens lights up} for a Christmas boat parade, and the {a:leesburg-christmas-festival-and-59th-annual-christmas-parade-fl|59th Christmas parade and festival} fills downtown a week later.",
  "kenosha-wi": "Kenosha’s Christmas makes the rounds of its museums. The city {a:city-of-kenosha-christmas-tree-lighting-wi|lights its tree}, and Santa visits the {a:santa-at-kenosha-public-museum-wi|Public Museum}, the {a:santa-at-kenosha-history-center-wi|History Center} and the {a:santa-at-kenosha-symphony-orchestra-wi|symphony}.",
  "keystone-heights-fl": "Keystone Heights does Christmas at the library, one story at a time. December brings storytimes about {a:preschool-storytime-elves-keystone-heights-fl|elves}, {a:family-storytime-reindeer-keystone-heights-fl|reindeer} and {a:family-storytime-christmas-trees-keystone-heights-fl|Christmas trees}, plus a {a:america-250-family-storytime-santa-claus-keystone-heights-fl|family storytime about Santa Claus}.",
  "dunwoody-ga": "Dunwoody’s Christmas mixes a park full of lights with an old farmstead. {a:dunwoody-holiday-lights-at-brook-run-park-ga|Brook Run Park} glows all season, the Donaldson-Bannister Farm opens for a {a:donaldson-bannister-farm-country-christmas-open-house-dunwoody-ga|country Christmas}, and Santa and Mrs. Claus read stories at {a:story-time-with-santa-and-mrs-claus-at-high-street-dunwoody-ga|High Street}.",
  "kailua-hi": "Kailua celebrates Christmas Hawaiian style on Oʻahu’s windward side. Adventist Health Castle {a:adventist-health-castle-christmas-tree-lighting-with-free-trolley-kailua-hi|lights its tree with a free trolley}, a church holds a {a:christmas-kanikapila-and-lights-at-kailua-assembly-of-god-hi|Christmas kanikapila} with music and lights, and Waimānalo’s library hosts {a:santa-claus-story-time-at-waimanalo-public-library-hi|Santa story time}.",
  "orangeburg-ny": "Orangeburg’s Christmas is a parade town in Rockland County. The {a:orangeburg-holiday-parade-ny|Orangeburg Holiday Parade} comes through in mid-December, Suffern holds {a:village-of-suffern-holiday-parade-ny|its own parade} a week before, and the library builds {a:gingerbread-houses-grades-k-2-orangeburg-ny|gingerbread houses} with the youngest kids.",
  "windsor-ct": "Windsor keeps Christmas crafty at the library, with gingerbread, candy piñatas and a sing-along storytime, plus a grown-up {a:cross-stitching-nightmare-before-christmas-windsor-ct|Nightmare Before Christmas cross-stitch} night.",
  "bogart-ga": "Bogart’s Christmas spreads across the small towns around Athens. Bogart {a:bogarts-annual-christmas-tree-lighting-ga|lights its tree} before Thanksgiving, Watkinsville pairs a {a:watkinsville-christmas-parade-and-tree-lighting-ga|parade with its tree lighting}, and Jefferson holds a {a:jefferson-christmas-parade-and-stroll-ga|Christmas parade and stroll}.",
  "shelbyville-in": "Shelbyville gathers on its Public Square for Christmas. The {a:mistletoe-market-and-holiday-parade-shelbyville-in|Mistletoe Market and holiday parade} open the season, Santa sets up a {a:santas-workshop-on-the-public-square-shelbyville-in|workshop on the square}, and the Civic Center serves {a:breakfast-with-santa-at-the-shelbyville-civic-center-in|breakfast with Santa}.",
  "delafield-wi": "Delafield’s Christmas leans on reindeer. The {a:the-great-reindeer-roundup-delafield-wi|Great Reindeer Roundup} brings them to town, families stay for {a:breakfast-with-reindeer-in-delafield-wi|breakfast with the reindeer}, and Santa reads a story at the {a:santa-storytime-at-the-delafield-common-council-chambers-wi|council chambers}.",
  "neosho-mo": "Neosho’s Christmas runs through southwest Missouri’s small towns. Diamond Grove Adventures holds a {a:jolly-grove-christmas-at-diamond-grove-adventures-mo|Jolly Grove Christmas} with a train and lights, Racine Christian Church stages a walk-through {a:journey-to-bethlehem-at-racine-christian-church-mo|Journey to Bethlehem}, and the library throws {a:christmas-at-the-library-neosho-mo|Christmas at the Library}.",
  "american-canyon-ca": "American Canyon sits at the gateway to Napa Valley, and its Christmas is a hometown one. The city holds a {a:magic-of-the-season-holiday-marketplace-and-tree-lighting-in-american-canyon-ca|holiday marketplace and tree lighting}, runners head out for the {a:16th-annual-reindeer-run-american-canyon-ca|16th Reindeer Run}, and the library makes {a:saturday-crafternoons-christmas-wreaths-american-canyon-ca|Christmas wreaths}.",
  "bentonville-ar": "Bentonville’s Christmas has a Grinch problem. He throws a {a:whoville-holiday-whobilation-with-the-grinch-bentonville-ar|Whoville Whobilation}, Santa answers with {a:brunch-with-santa-at-ac-hotel-bentonville-ar|brunch at the AC Hotel}, and families carve {a:rocking-horse-ornament-workshop-with-jmb-custom-woodcrafts-bentonville-ar|wooden ornaments} at a woodcraft workshop.",
  "carmichael-ca": "Carmichael celebrates by the American River. {a:winter-on-the-parkway-family-fun-day-carmichael-ca|Winter on the Parkway} brings a family fun day, the Nutcracker gets a {a:nutcracker-reimagined-pancake-breakfast-and-sugar-plum-brunch-carmichael-ca|pancake breakfast and Sugar Plum brunch}, and kids {a:holiday-makers-workshop-paint-your-own-nutcracker-carmichael-ca|paint their own nutcrackers}.",
  "garden-city-mi": "Garden City opens Christmas with the {a:santaland-parade-in-downtown-garden-city-mi|Santaland Parade} downtown. Santa then moves to the {a:santa-at-the-straight-farmhouse-garden-city-mi|Straight Farmhouse}, poses for {a:kiwanis-and-rotary-selfies-with-santa-at-barsons-greenhouse-garden-city-mi|selfies at Barson’s Greenhouse} and runs an {a:elf-workshop-garden-city-mi|elf workshop}.",
  "hammond-wi": "Hammond’s Christmas reaches across the St. Croix valley. Pets get their {a:photo-with-santa-pets-and-their-humans-hammond-wi|own Santa photos}, Hudson hosts {a:santa-and-his-critters-in-hudson-wi|Santa and his critters}, and Tattersall in River Falls serves a {a:breakfast-buffet-with-santa-show-at-tattersall-river-falls-wi|breakfast buffet with a Santa show}.",
  "libertyville-il": "Libertyville does a Victorian Christmas. Downtown turns into {a:dickens-of-a-holiday-in-downtown-libertyville-il|Dickens of a Holiday}, the Ansel B. Cook Home opens for a {a:victorian-christmas-open-house-at-the-ansel-b-cook-home-libertyville-il|Victorian Christmas}, and O’Toole’s serves {a:dinner-with-santa-at-otooles-libertyville-il|dinner with Santa}.",
  "mill-creek-wa": "Mill Creek’s Christmas centers on its Town Center. {a:holidays-on-main-at-mill-creek-town-center-wa|Holidays on Main} brings a parade, the tree and Santa, and families decorate {a:gingerbread-house-decorating-event-at-town-and-country-market-mill-creek-wa|gingerbread houses} at Town & Country Market and {a:kids-ginger-fun-cookie-decorating-at-mill-creek-city-hall-north-wa|cookies} at City Hall.",
  "national-city-ca": "National City celebrates in Kimball Park and at the library. {a:a-kimball-holiday-at-kimball-park-national-city-ca|A Kimball Holiday} fills the park, the library turns into {a:welcome-to-whoville-at-the-national-city-public-library-ca|Whoville}, and Plaza Bonita has {a:photos-with-santa-at-plaza-bonita-national-city-ca|Santa photos} and a {a:sensory-friendly-santa-experience-at-plaza-bonita-national-city-ca|sensory-friendly visit}.",
  "prospect-heights-il": "Prospect Heights keeps Christmas neighborly. The city holds its {a:prospect-heights-annual-tree-lighting-and-santa-arrival-il|tree lighting with Santa’s arrival}, the {a:holiday-trolley-express-prospect-heights-il|Holiday Trolley Express} tours the lights, and Rob Roy Golf Course serves {a:breakfast-with-santa-at-rob-roy-golf-course-prospect-heights-il|breakfast with Santa}.",
  "ramona-ca": "Ramona celebrates in its Old Town in San Diego’s back country. The town {a:ramona-christmas-tree-lighting-in-old-town-ramona-ca|lights its tree}, the heritage museum holds a {a:candlelight-christmas-dinner-with-santa-at-the-ramona-heritage-museum-ca|candlelight dinner with Santa}, and kids pick up {a:free-kids-stockings-and-photos-with-santa-at-tb-the-brokerage-in-ramona-ca|free stockings with their Santa photos}.",
  "swampscott-ma": "Swampscott keeps Christmas by the sea on the North Shore. The {a:holiday-festival-and-parade-on-the-town-hall-lawn-in-swampscott-ma|holiday festival and parade} fills the Town Hall lawn, and the Clarke School hosts {a:gingerbread-house-decorating-at-the-clarke-school-swampscott-ma|gingerbread decorating} and an {a:elf-workshop-at-the-clarke-school-swampscott-ma|elf workshop}.",
  "auburn-hills-mi": "Auburn Hills does Christmas indoors at Great Lakes Crossing. SEA LIFE runs a {a:the-sea-star-search-with-the-elf-on-the-shelf-at-sea-life-auburn-hills-mi|Sea Star Search with The Elf on the Shelf}, LEGOLAND Discovery Center opens a {a:the-holiday-workshop-at-legoland-discovery-center-michigan-auburn-hills-mi|Holiday Workshop}, and Rainforest Cafe serves {a:breakfast-with-santa-at-rainforest-cafe-great-lakes-crossing-auburn-hills-mi|breakfast with Santa}.",
  "greensburg-in": "Greensburg’s library carries Christmas through December. It starts with {a:santa-day-greensburg-in|Santa Day}, then families make an {a:family-night-make-an-edible-christmas-tree-forest-greensburg-in|edible Christmas tree forest}, and teens get a {a:teen-tween-holiday-movie-day-greensburg-in|holiday movie day}.",
  "grosse-pointe-mi": "Grosse Pointe dresses up for Christmas along Lake St. Clair. The Ford House opens {a:home-for-the-holidays-at-ford-house-grosse-pointe-shores-mi|Home for the Holidays}, families sit down to a {a:the-nutcracker-tea-grosse-pointe-mi|Nutcracker Tea}, and Santa hosts {a:brunch-with-santa-grosse-pointe-mi|brunch} the weekend before Christmas.",
  "hooksett-nh": "Hooksett’s library makes a cozy Christmas. Santa throws a {a:santa-party-hooksett-nh|party}, kids come in pajamas for a {a:polar-express-pajama-storytime-hooksett-nh|Polar Express storytime}, and families decorate {a:gingerbread-house-decorating-hooksett-nh|gingerbread houses}.",
  "keller-tx": "Keller’s library does Christmas with a wink. Teens dress up for {a:late-night-at-the-library-the-yule-ball-keller-tx|the Yule Ball}, families decorate {a:christmas-cookie-decorating-with-sprinkle-school-keller-tx|cookies with Sprinkle School}, and everyone settles in for {a:family-movie-elf-keller-tx|Elf} just before Christmas.",
  "manlius-ny": "Manlius keeps Christmas cozy outside Syracuse. Santa joins a {a:holiday-musicfest-with-donna-b-and-santa-manlius-ny|holiday musicfest with Donna B}, kids sing over {a:kids-club-cocoa-and-carols-manlius-ny|cocoa and carols}, and the library reads Christmas stories to {a:toddler-story-time-christmas-manlius-ny|toddlers}.",
  "mayfield-heights-oh": "Mayfield Heights celebrates in Cleveland’s eastern suburbs. The city throws a {a:holiday-fest-mayfield-heights-oh|Holiday Fest}, Mayfield Village lights a {a:menorah-and-tree-lighting-mayfield-village-oh|menorah and tree together}, and Beachwood Place has {a:pictures-with-santa-at-beachwood-place-oh|pictures with Santa}.",
  "norwood-ma": "Norwood’s Christmas has two breakfasts and a ballet. Santa serves {a:breakfast-with-santa-norwood-ma|breakfast} early in December and a {a:pancake-breakfast-with-santa-at-balch-elementary-school-in-norwood-ma|pancake breakfast at Balch Elementary} later, and {a:the-nutcracker-norwood-ma|The Nutcracker} plays in between.",
  "somers-ct": "Somers keeps Christmas at its library. Santa holds two {a:santa-celebration-10-30-a-m-program-somers-ct|Santa Celebrations} in one morning, and kids come back for a {a:special-christmas-storytime-somers-ct|Christmas storytime} and a {a:pajama-storytime-gingerbread-night-somers-ct|gingerbread pajama night}.",
  "bryant-ar": "Bryant’s Christmas has a symphony at its heart. The Saline Symphony Orchestra plays {a:sleigh-rides-saline-symphony-orchestra-holiday-concert-bryant-ar|Sleigh Rides}, Santa makes a {a:santa-visit-bryant-ar|visit}, and the library reads a {a:gingerbread-storytime-bryant-ar|gingerbread story}.",
  "daly-city-ca": "Daly City is home to one of California’s biggest holiday fairs. {a:the-great-dickens-christmas-fair-daly-city-ca|The Great Dickens Christmas Fair} turns the Cow Palace into Victorian London, and Serramonte Center adds a {a:frosty-snow-fest-at-serramonte-center-daly-city-ca|Frosty Snow Fest}.",
  "hopkinton-ma": "Hopkinton gathers on its Town Common for Christmas. The {a:hopkinton-holiday-stroll-and-tree-lighting-on-the-town-common-ma|Holiday Stroll and tree lighting} brings the town out, and the Center for the Arts hosts a {a:santas-meet-and-greet-for-children-with-disabilities-at-hopkinton-center-ma|Santa meet-and-greet for children with disabilities}.",
  "los-altos-ca": "Los Altos keeps Christmas in its downtown village. The {a:holiday-tree-celebration-los-altos-ca|Holiday Tree Celebration} lights things up, the {a:downtown-los-altos-holiday-market-ca|downtown holiday market} follows, and grown-ups craft at an {a:an-evening-gala-of-christmas-crafting-los-altos-ca|evening gala}.",
  "marblehead-ma": "Marblehead does Christmas the coastal New England way. The {a:christmas-walk-and-holiday-stroll-marblehead-ma|Christmas Walk} lights the harbor town, Santa traditionally arrives by lobster boat, and Marblehead Bank offers {a:free-photos-with-santa-at-marblehead-bank-ma|free photos with Santa}.",
  "muskegon-mi": "Muskegon celebrates on Lake Michigan’s shore. The city {a:community-holiday-tree-lighting-muskegon-mi|lights its tree}, kids drop letters in {a:letters-to-santa-mailbox-in-hackley-park-muskegon-mi|Santa’s mailbox in Hackley Park}, and Michigan’s Adventure opens for {a:happiness-is-christmas-at-michigans-adventure-muskegon-mi|Happiness Is Christmas}.",
  "pahrump-nv": "Pahrump’s Christmas happens in the desert west of Las Vegas. KNYE holds its {a:knyes-13th-annual-community-christmas-tree-lighting-pahrump-nv|13th tree lighting}, McCullough Rodeo Arena throws a {a:winter-wonder-slam-at-mccullough-rodeo-arena-pahrump-nv|Winter Wonder Slam}, and the town shares a {a:free-community-christmas-dinner-with-the-pahrump-holiday-task-force-nv|free Christmas Eve dinner}.",
  "alsip-il": "Alsip keeps Christmas close to home. Santa lands at {a:winter-fest-and-santas-landing-alsip-il|Winter Fest}, the library throws a {a:family-holiday-celebration-at-alsip-merrionette-park-library-il|family holiday celebration}, and the village serves {a:breakfast-with-santa-alsip-il|breakfast with Santa}.",
  "haughton-la": "Haughton’s Christmas ends with fireworks. The {a:christmas-in-haughton-parade-festival-and-fireworks-la|Christmas in Haughton parade and festival} lights up mid-December, and the East 80 library hosts a {a:gingerbread-house-decorating-contest-at-east-80-library-haughton-la|gingerbread contest} and {a:christmas-with-red-river-santa-and-mrs-claus-at-east-80-library-haughton-la|Red River Santa and Mrs. Claus}.",
  "bridgeville-pa": "Bridgeville’s library fills December for preschoolers, with reindeer races, elf catapults and Santa’s parachute. Pittsburgh Ballet Theatre also stops in to {a:dance-the-story-featuring-the-nutcracker-with-pittsburgh-ballet-bridgeville-pa|dance the story of The Nutcracker}.",
  "wellington-fl": "Wellington spreads Christmas across December. Santa is in for {a:photos-with-santa-wellington-fl|photos} from mid-November, pets get {a:pet-photos-with-santa-wellington-fl|their own turn}, and Mrs. Claus reads at a {a:storytime-with-mrs-claus-wellington-fl|storytime}.",
  "villa-rica-ga": "Villa Rica gathers downtown for {a:christmas-on-main-in-villa-rica-ga|Christmas on Main}, with a parade, lights and Santa. The library follows with a {a:santa-storytime-villa-rica-ga|Santa storytime}, and the town serves {a:breakfast-with-santa-in-villa-rica-ga|breakfast with Santa}.",
  "york-pa": "York’s Christmas is a Polar Express town. Families can hear the story read aloud at {a:the-polar-express-storytelling-event-york-pa|storytelling nights} all month, and {a:a-motown-christmas-york-pa|A Motown Christmas} brings the music.",
}).filter(([k]) => !MD_INTRO["/christmas-events/" + k]).map(([k, v]) => ["/christmas-events/" + k, { hook: v }])));
/* Nov 30 2026: hand-written openings for the 80 city pages whose guide text was most like every other page's
   (small suburbs and towns with fewer events). Each names that town's own events, in its own words. */
Object.assign(MD_INTRO, Object.fromEntries(Object.entries({
  "palatine-il": "Palatine keeps Christmas close to home and full of music. The village {a:village-of-palatines-annual-tree-lighting-il|lights its tree} the weekend before Thanksgiving, then the {a:palatine-concert-band-holiday-concert-il|Palatine Concert Band}, the {a:palatine-childrens-chorus-winter-concert-il|Children’s Chorus} and {a:jingle-mingle-with-the-melodeers-palatine-il|the Melodeers} take turns on stage, with a {a:family-gingerbread-house-decorating-palatine-il|family gingerbread night} in between.",
  "round-lake-beach-il": "Round Lake Beach does Christmas the small-town way, with Santa in the park and everyone invited. The {a:round-lake-beach-tree-lighting-il|village tree lighting} starts the season, {a:santa-in-the-park-and-puppy-grinchmas-round-lake-beach-il|Puppy Grinchmas} brings the dogs along, and {a:supper-with-santa-and-craft-fair-round-lake-beach-il|Supper with Santa} pairs dinner with a craft fair.",
  "crown-point-in": "Crown Point builds its Christmas around the old courthouse square. Santa poses for {a:photos-with-santa-at-the-courthouse-crown-point-in|photos at the Courthouse}, the {a:santa-parade-crown-point-in|Santa Parade} rolls through downtown, and a {a:tour-of-lights-trolley-crown-point-in|trolley tour of lights} shows off the neighborhoods after dark.",
  "oak-lawn-il": "Oak Lawn packs a lot of Santa into one December. He arrives for {a:santa-on-the-green-and-tree-lighting-oak-lawn-il|Santa on the Green and the tree lighting}, laces up for {a:skate-with-santa-oak-lawn-il|Skate with Santa}, and shares the ice with the {a:holly-days-holiday-ice-show-oak-lawn-il|Holly Days ice show}, which is free.",
  "lockport-il": "Lockport’s Christmas has a soft spot for little ones. Kids can mail notes through {a:rudolphs-reindeer-mail-express-lockport-il|Rudolph’s Reindeer Mail Express}, dance at the {a:jingle-bell-jam-lockport-il|Jingle Bell Jam}, ride along with {a:the-polar-express-experience-lockport-il|The Polar Express Experience} and even go {a:swimming-with-santa-lockport-il|swimming with Santa}.",
  "delano-ca": "From Delano, Christmas is a short drive in either direction up and down the valley. Bakersfield has its {a:bakersfield-christmas-parade-ca|Christmas parade} and {a:holidaylights-at-calm-bakersfield-ca|HolidayLights at CALM}, and Tulare answers with the {a:tulare-county-sheriffs-winter-wonderland-ca|Sheriff’s Winter Wonderland} and {a:the-north-pole-market-at-the-international-agri-center-tulare-ca|the North Pole Market}.",
  "fort-walton-beach-fl": "Fort Walton Beach trades snow for sand and keeps the lights. Downtown kicks off with the {a:downtown-fort-walton-beach-holiday-market-and-light-up-the-night-fl|holiday market and Light Up the Night}, the {a:fort-walton-beach-christmas-parade-fort-walton-beach-fl|Christmas parade} follows, and Okaloosa Island throws {a:a-beachy-little-christmas-at-the-island-fort-walton-beach-fl|A Beachy Little Christmas}.",
  "casper-wy": "Casper’s Christmas centers on downtown’s David Street Station. Families {a:skate-with-santa-at-david-street-station-casper-wy|skate with Santa} there and shop the {a:hallmarket-at-david-street-station-casper-wy|Hallmarket}, the {a:casper-christmas-parade-let-it-glow-wy|Let It Glow parade} lights up the streets, and {a:world-ballet-company-the-nutcracker-with-a-live-orchestra-casper-wy|The Nutcracker} plays with a live orchestra.",
  "ormond-beach-fl": "Ormond Beach celebrates along the Halifax River. The {a:home-for-the-holidays-nighttime-parade-and-tree-lighting-ormond-beach-fl|nighttime parade and tree lighting} draws the whole town, {a:holidays-at-the-casements-ormond-beach-fl|Holidays at The Casements} fills the historic house with music, and {a:movies-on-the-halifax-the-santa-clause-2-ormond-beach-fl|Movies on the Halifax} screens a Santa favorite outdoors.",
  "occoquan-va": "Occoquan is a tiny river town that goes all in on the first Saturday in December. {a:santa-comes-to-occoquan-va|Santa comes to town}, the {a:holiday-artisan-market-occoquan-va|artisan market} fills the streets, and the {a:occoquan-gingerbread-house-contest-va|gingerbread house contest} is free to browse. Down the road, {a:christmastide-at-gunston-hall-storytime-and-santa-mason-neck-va|Gunston Hall} adds a colonial Christmas.",
  "pico-rivera-ca": "Pico Rivera starts at home with its {a:holiday-festival-and-tree-lighting-ceremony-pico-rivera-ca|holiday festival and tree lighting}, then the city’s own trips head out to {a:enchant-los-angeles-trip-pico-rivera-ca|Enchant} and {a:festival-of-lights-trip-to-the-mission-inn-pico-rivera-ca|the Mission Inn’s Festival of Lights}. Next door, {a:santas-big-day-pancake-breakfast-at-citadel-outlets-commerce-ca|Citadel Outlets} serves pancakes with Santa.",
  "daphne-al": "Daphne sits on the Eastern Shore of Mobile Bay, and its Christmas has a bayside feel. The city {a:daphnes-annual-tree-lighting-al|lights its tree}, holds its {a:daphnes-christmas-parade-al|Christmas parade}, and goes {a:skating-with-santa-daphne-al|skating with Santa}, while Point Clear’s {a:grand-holiday-stroll-point-clear-al|Grand Holiday Stroll} is a short drive south.",
  "wichita-falls-tx": "Wichita Falls is a city of lights at Christmas. Midwestern State University’s {a:msu-burns-fantasy-of-lights-wichita-falls-tx|Fantasy of Lights} is the big one, {a:electricritters-lighted-christmas-display-wichita-falls-tx|ElectriCritters} glows for free, and the Wichita Theatre stages {a:rudolph-the-red-nosed-reindeer-at-the-wichita-theatre-wichita-falls-tx|Rudolph the Red-Nosed Reindeer}.",
  "crystal-lake-il": "Crystal Lake mixes old traditions with a few surprises. The {a:festival-of-lights-parade-crystal-lake-il|Festival of Lights Parade} opens the season, the {a:luminaria-walk-at-veteran-acres-crystal-lake-il|Luminaria Walk} glows at Veteran Acres, McHenry County College runs {a:the-christmas-star-planetarium-show-at-mchenry-county-college-crystal-lake-il|a planetarium Christmas Star show}, and {a:saint-lucia-a-swedish-holiday-tea-crystal-lake-il|Saint Lucia} gets a Swedish tea.",
  "warner-robins-ga": "Warner Robins brings aviation into Christmas. The Museum of Aviation hosts a {a:festival-of-trees-at-the-museum-of-aviation-robins-afb-ga|Festival of Trees} and a {a:planes-and-trains-model-railroad-display-robins-afb-ga|Planes and Trains model railroad}, Perkins Park {a:warner-robins-christmas-tree-lighting-at-perkins-park-ga|lights the city tree}, and the {a:warner-robins-christmas-parade-ga|Christmas parade} follows.",
  "northbrook-il": "Northbrook’s Christmas starts early with the {a:willow-hill-lights-drive-thru-holiday-show-northbrook-il|Willow Hill Lights drive-thru}, open from mid-November. Then come {a:skate-with-santa-northbrook-il|Skate with Santa}, {a:breakfast-with-santa-at-neiman-marcus-northbrook-il|breakfast with Santa at Neiman Marcus}, and the community theatre’s {a:yes-virginia-there-is-a-santa-claus-at-northbrook-community-theatre-il|Yes, Virginia, There Is a Santa Claus}.",
  "holly-springs-nc": "A town named Holly Springs takes Christmas seriously. {a:light-the-springs-holly-springs-nc|Light the Springs} turns on the season, the {a:happy-holly-days-parade-holly-springs-nc|Happy Holly Days Parade} follows, and the Cultural Center stages {a:the-best-christmas-pageant-ever-at-holly-springs-cultural-center-nc|The Best Christmas Pageant Ever}. {a:santa-cares-sensory-friendly-santa-visit-holly-springs-nc|Santa Cares} offers a quiet, sensory-friendly visit.",
  "moraga-ca": "Moraga keeps Christmas small and sweet in the hills east of Berkeley. The town {a:moraga-holiday-tree-lighting-ca|lights its tree}, Santa answers kids through {a:letters-from-santa-moraga-ca|Letters from Santa}, and Saint Mary’s College hosts {a:breakfast-with-santa-at-saint-marys-college-moraga-ca|breakfast with Santa}, with two local Nutcrackers to choose from.",
  "evanston-il": "Evanston rings in Christmas on the North Shore with lights, music and a famous train. The {a:downtown-evanston-holiday-light-celebration-il|Downtown Holiday Light Celebration} comes first, the {a:cta-holiday-train-on-the-purple-line-in-evanston-il|CTA Holiday Train} rolls down the Purple Line, and the Robert Crown Center stages {a:nutcracker-on-ice-at-robert-crown-center-evanston-il|Nutcracker on Ice}.",
  "gurnee-il": "Gurnee’s Christmas stretches across northern Lake County. {a:holiday-lights-at-welton-plaza-gurnee-il|Holiday Lights at Welton Plaza} glow from November, Lindenhurst throws a {a:holiday-palooza-and-tree-lighting-in-lindenhurst-il|Holiday Palooza}, and kids can {a:post-a-letter-to-santa-from-a-pony-at-susanna-farms-lake-villa-il|post a letter to Santa from a pony} at Susanna Farms.",
  "oak-park-il": "Oak Park’s Christmas has a storybook look. Santa and Mrs. Claus lead a {a:candlelight-walk-with-santa-and-mrs-claus-oak-park-il|candlelight walk}, Cheney Mansion serves {a:breakfast-lunch-and-tea-with-santa-at-cheney-mansion-oak-park-il|breakfast, lunch and tea with Santa}, and downtown holds a {a:winterfest-and-cookie-walk-in-downtown-oak-park-il|Winterfest and Cookie Walk}.",
  "yorkville-il": "Yorkville’s Christmas is mostly free and mostly downtown. The {a:deck-the-trees-holiday-walk-yorkville-il|Deck the Trees walk} lines the streets, kids sign up for {a:elf-in-training-in-downtown-yorkville-il|Elf in Training}, NCG runs a {a:holiday-free-film-fest-at-ncg-cinema-yorkville-il|free holiday film fest}, and Lyon Farm hosts {a:christmas-at-the-farm-at-lyon-farm-yorkville-il|Christmas at the Farm}.",
  "wheeling-il": "Wheeling’s park district makes Christmas easy on families. Kids drop off {a:letters-to-santa-at-the-wheeling-park-district-il|letters to Santa}, wander {a:lollipop-lane-wheeling-il|Lollipop Lane}, celebrate at {a:holiday-hoopla-wheeling-il|Holiday Hoopla} and meet Santa in a {a:winter-wonderland-with-santa-and-bubbles-wheeling-il|winter wonderland of bubbles}, all for free.",
  "dekalb-il": "DeKalb pairs a college-town Christmas with old-house charm. {a:lights-on-lincoln-and-santa-comes-to-town-dekalb-il|Lights on Lincoln} brings Santa to town, {a:visits-with-santa-at-santas-house-dekalb-il|Santa’s House} opens for visits, Ellwood House holds {a:holiday-tours-and-holiday-open-house-at-ellwood-house-dekalb-il|holiday tours}, and the Egyptian Theatre shows {a:holiday-movies-at-the-egyptian-theatre-dekalb-il|holiday movies}.",
  "natchitoches-la": "Natchitoches is famous for Christmas lights on Cane River Lake, and this year the festival turns 100. The {a:natchitoches-christmas-festival-of-lights-la|Festival of Lights} glows all season, the {a:festival-of-lights-parade-and-100th-annual-christmas-festival-natchitoches-la|100th Christmas Festival and parade} fills the riverbank, and a {a:lighted-boat-parade-on-cane-river-natchitoches-la|lighted boat parade} follows.",
  "wilmette-il": "Wilmette celebrates on the lakefront and on the ice. {a:wilmette-holiday-happenings-and-tree-lighting-wilmette-il|Holiday Happenings} lights the village tree, the {a:santa-photos-at-the-cta-holiday-train-linden-station-wilmette-il|CTA Holiday Train} stops at Linden for Santa photos, and Centennial Ice Rinks hosts a {a:holiday-exhibition-at-centennial-ice-rinks-wilmette-il|holiday exhibition} and {a:skate-with-santa-on-christmas-eve-at-centennial-ice-rinks-wilmette-il|a Christmas Eve skate with Santa}.",
  "hialeah-fl": "Hialeah makes its own winter. {a:santas-snow-blast-hialeah-fl|Santa’s Snow Blast} brings the snow, {a:ripleys-believe-it-or-not-christmas-park-hialeah-fl|Ripley’s Christmas Park} brings the lights, and kids can hear {a:stories-with-mrs-claus-hialeah-fl|stories with Mrs. Claus} or build a train at a {a:holiday-train-kids-workshop-at-the-home-depot-east-hialeah-fl|free kids workshop}.",
  "monroe-la": "Monroe celebrates on the Ouachita River. {a:christmas-on-the-river-festival-weekend-parades-and-fireworks-downtown-monroe-la|Christmas on the River} brings parades and fireworks downtown, the Biedenharn, home of the first Coca-Cola bottler, holds a {a:christmas-open-house-at-the-biedenharn-monroe-la|Christmas open house}, and the {a:coca-cola-christmas-truck-night-monroe-la|Coca-Cola Christmas truck} rolls in.",
  "league-city-tx": "League City’s Christmas runs from its historic park to the water. {a:holiday-in-the-park-at-league-park-league-city-tx|Holiday in the Park} fills League Park, {a:nutcracker-in-the-park-league-city-tx|Nutcracker in the Park} glows for free, and nearby Clear Lake hosts its {a:christmas-boat-parade-on-clear-lake-kemah-tx|Christmas boat parade}.",
  "kennesaw-ga": "Kennesaw’s Christmas has a railroad heart. The Southern Museum invites families {a:all-aboard-for-holiday-fun-at-the-southern-museum-kennesaw-ga|all aboard for holiday fun}, downtown holds the {a:illuminate-holly-days-parade-kennesaw-ga|Illuminate Holly Days Parade}, and a {a:glimmer-and-glee-drone-show-in-kennesaw-ga|Glimmer and Glee drone show} lights the sky.",
  "oxford-ms": "Oxford gives Christmas a college-town glow around the Square. The Ford Center builds a {a:ford-center-holiday-village-oxford-ms|Holiday Village}, {a:oxford-on-ice-ms|Oxford on Ice} opens for skating, the {a:walk-of-lights-at-holly-jolly-holidays-oxford-ms|Walk of Lights} sparkles, and Theatre Oxford stages {a:the-best-christmas-pageant-ever-theatre-oxford-ms|The Best Christmas Pageant Ever}.",
  "folsom-ca": "Folsom does Christmas with a Gold Rush backdrop. The {a:historic-folsom-ice-rink-folsom-ca|Historic Folsom ice rink} opens early, {a:santas-whistlestop-adventure-train-at-oak-station-folsom-ca|Santa’s Whistlestop Adventure Train} leaves from Oak Station, and the zoo sanctuary hosts {a:wild-nights-and-holiday-lights-at-the-folsom-zoo-sanctuary-ca|Wild Nights and Holiday Lights}.",
  "skokie-il": "Skokie’s Christmas leans on ice and rail. The Skatium hosts {a:holiday-themed-skates-at-the-skatium-skokie-il|holiday skates} and a {a:holiday-skating-exhibition-at-the-skatium-skokie-il|free skating exhibition}, the Exploritorium serves {a:breakfast-with-santa-at-the-exploritorium-skokie-il|breakfast with Santa}, and the {a:cta-holiday-trains-on-the-yellow-line-in-skokie-il|CTA Holiday Train} runs the Yellow Line.",
  "issaquah-wa": "Issaquah, in the foothills east of Seattle, keeps Christmas cozy. The {a:issaquah-reindeer-festival-wa|Reindeer Festival} brings real reindeer, Santa and Mrs. Claus lead {a:caroling-at-the-depot-with-santa-and-mrs-claus-issaquah-wa|caroling at the depot}, and the {a:santa-chalet-at-issaquah-commons-wa|Santa Chalet} opens at Issaquah Commons.",
  "indio-ca": "Indio and the Coachella Valley do Christmas in the desert sun. The Living Desert glows with {a:wildlights-at-the-living-desert-palm-desert-ca|WildLights}, Palm Springs holds its {a:palm-springs-festival-of-lights-parade-ca|Festival of Lights Parade}, and Cathedral City trucks in snow for {a:snowfest-cathedral-city-ca|Snowfest}.",
  "frankfort-ky": "Frankfort’s Christmas runs through Kentucky’s capital and the towns around it. The {a:frankfort-christmas-parade-a-holly-dolly-christmas-ky|Holly Dolly Christmas parade} rolls downtown, Liberty Hall pours a {a:holiday-tea-at-liberty-hall-frankfort-ky|holiday tea}, and Lexington’s {a:southern-lights-holiday-festival-lexington-ky|Southern Lights} is a short drive east.",
  "woodstock-il": "Woodstock’s Square looks made for Christmas, and the town knows it. The {a:lighting-of-the-square-woodstock-il|Lighting of the Square} opens the season, the Opera House hosts a {a:christmas-tree-walk-at-the-woodstock-opera-house-il|Christmas tree walk} and {a:the-nutcracker-ballet-at-the-woodstock-opera-house-woodstock-il|The Nutcracker}, and the {a:woodstock-christmas-parade-and-cookies-and-churros-with-santa-il|Christmas parade} ends with cookies and churros.",
  "nashua-nh": "Nashua’s Christmas starts with the {a:nashua-winter-stroll-and-city-tree-lighting-nh|Winter Stroll and city tree lighting} downtown. The Vienna Boys Choir brings {a:vienna-boys-choir-christmas-in-vienna-nashua-nh|Christmas in Vienna}, and nearby Derry’s {a:labelle-lights-walk-through-light-show-derry-nh|LaBelle Lights} is a walk-through light show worth the short drive.",
  "prattville-al": "Prattville brings Christmas to its creekside downtown. There’s an {a:christmas-ice-skating-rink-at-spillway-park-prattville-al|ice rink at Spillway Park}, {a:christmas-carriage-rides-prattville-al|carriage rides}, a {a:christmas-market-and-pictures-with-santa-prattville-al|market with Santa photos} and the {a:prattville-christmas-parade-al|Christmas parade}, and much of it is free.",
  "mountain-view-ca": "Mountain View’s Christmas sits in the middle of Silicon Valley, and most of it is free. The city {a:community-tree-lighting-celebration-mountain-view-ca|lights its tree}, {a:quaint-victorian-holiday-with-the-lyric-theatre-victorian-mountain-view-ca|Victorian carolers} stroll, the library hosts {a:western-ballet-presents-the-nutcracker-at-the-library-mountain-view-ca|a Nutcracker preview}, and Atherton holds {a:athertons-hometown-holidays-ca|Hometown Holidays}.",
  "meridian-ms": "Meridian’s Christmas mixes a children’s museum and a grand old house. The Mississippi Children’s Museum builds a {a:winter-wonderland-at-mississippi-childrens-museum-meridian-ms|Winter Wonderland}, Merrehope dresses up for {a:trees-of-christmas-at-merrehope-a-season-to-sparkle-meridian-ms|Trees of Christmas}, and the {a:cpkc-holiday-train-meridian-ms|CPKC Holiday Train} stops in town.",
  "dunedin-fl": "Dunedin celebrates on the Gulf with a boat parade and an old-fashioned main street. The {a:dunedin-holiday-boat-parade-and-tree-lighting-at-edgewater-park-fl|holiday boat parade} lights up the water at Edgewater Park, the {a:dunedin-holiday-parade-and-old-fashioned-christmas-fl|Old Fashioned Christmas} parade follows, and {a:santas-calling-in-dunedin-fl|Santa calls} kids at home.",
  "clemmons-nc": "Clemmons’ Christmas is built around Tanglewood Park. The {a:tanglewood-festival-of-lights-clemmons-nc|Tanglewood Festival of Lights} is the drive families come back for, the village holds its {a:clemmons-annual-tree-lighting-clemmons-nc|tree lighting}, and the library hosts {a:storytime-with-santa-clemmons-nc|story time with Santa} and a {a:grinch-day-clemmons-nc|Grinch Day}.",
  "brighton-co": "Brighton’s Christmas runs from Main Street out to Barr Lake. The city holds a {a:tree-lighting-ceremony-and-winter-market-brighton-co|tree lighting and winter market}, the {a:festival-of-lights-parade-brighton-co|Festival of Lights Parade} follows, and Barr Lake State Park lights a {a:holiday-trail-of-lights-and-chili-cook-off-at-barr-lake-brighton-co|trail of lights with a chili cook-off}.",
  "danville-ca": "Danville’s Christmas centers on its Old Town. Kids drop letters in {a:santas-mailbox-danville-ca|Santa’s Mailbox}, {a:christmas-at-the-livery-in-danville-ca|Christmas at the Livery} fills downtown, and the Museum of the San Ramon Valley sets up {a:holidays-in-the-valley-at-the-museum-of-the-san-ramon-valley-danville-ca|model trains for Holidays in the Valley}.",
  "jonesboro-ar": "Jonesboro’s Christmas is a full month in northeast Arkansas. The {a:79th-annual-jonesboro-christmas-parade-ar|79th Christmas parade} rolls downtown, {a:downtown-joyfest-jonesboro-ar|Downtown JoyFest} follows, {a:christmas-at-the-park-jonesboro-ar|Christmas at the Park} lights up with a train, and the Delta Symphony plays {a:delta-symphony-orchestra-jonesboros-sounds-of-christmas-ar|Sounds of Christmas}.",
  "fishers-in": "Fishers’ Christmas leans on Conner Prairie. {a:a-merry-prairie-holiday-fishers-in|A Merry Prairie Holiday} lights up the living history museum, which also hosts {a:breakfast-with-santa-at-conner-prairie-fishers-in|breakfast with Santa}, and the city kicks off with {a:night-lights-city-of-fishers-tree-lighting-and-kickoff-celebration-in|Night Lights}, its tree lighting.",
  "park-ridge-il": "Park Ridge’s park district keeps Santa busy. He leads a {a:santa-trail-park-ridge-il|Santa Trail}, jogs in the {a:santa-stroll-jingle-jog-for-kids-park-ridge-il|Jingle Jog}, swims, skates and shows up at {a:santas-reindeer-at-olsons-ace-hardware-park-ridge-il|Olson’s Ace with his reindeer}, while the Grinch hides candy canes for a {a:grinch-candy-cane-hunt-park-ridge-il|hunt}.",
  "salinas-ca": "Salinas celebrates in the heart of the valley. The {a:salinas-holiday-parade-of-lights-in-downtown-salinas-ca|Holiday Parade of Lights} rolls downtown, the {a:tree-for-peace-lighting-ceremony-in-downtown-salinas-ca|Tree for Peace} lights up, and {a:christmas-in-closter-park-in-salinas-ca|Christmas in Closter Park} and {a:country-christmas-at-the-salinas-sports-complex-ca|Country Christmas} are free for families.",
  "cocoa-fl": "Cocoa’s Christmas runs from the historic village to the beach. Cocoa Village holds a {a:hot-cocoa-crawl-in-historic-cocoa-village-fl|hot cocoa crawl} and a {a:holiday-bike-parade-in-historic-cocoa-village-fl|bike parade}, the {a:cocoa-beach-christmas-boat-parade-fl|Cocoa Beach boat parade} lights the river, and the {a:surfing-santas-of-cocoa-beach-fl|Surfing Santas} ride waves on Christmas Eve.",
  "garland-tx": "Garland gathers on its downtown square for Christmas. {a:a-garland-christmas-on-the-square-tx|A Garland Christmas on the Square} brings Santa and lights, the Landmark Museum opens its {a:christmas-at-the-pullman-at-the-garland-landmark-museum-tx|Pullman car for Christmas}, and Garland Civic Theatre stages {a:the-best-christmas-pageant-ever-by-garland-civic-theatre-tx|The Best Christmas Pageant Ever}.",
  "cornelius-nc": "Cornelius celebrates on the shore of Lake Norman. {a:light-up-cornelius-nc|Light Up Cornelius} starts the season with a train and a market, the {a:cornelius-christmas-parade-and-town-hall-festivities-nc|Christmas parade} ends at Town Hall, and kids race in the {a:flashlight-candy-cane-dash-cornelius-nc|Flashlight Candy Cane Dash}.",
  "bozeman-mt": "Bozeman’s Christmas has a mountain-town glow. The {a:46th-annual-christmas-stroll-bozeman-mt|Christmas Stroll} fills Main Street, two companies dance the Nutcracker, {a:montana-ballet-companys-43rd-annual-nutcracker-bozeman-mt|Montana Ballet} and {a:yellowstone-ballet-companys-35th-annual-the-nutcracker-bozeman-mt|Yellowstone Ballet}, and the Museum of the Rockies holds a {a:homestead-holiday-at-museum-of-the-rockies-bozeman-mt|Homestead Holiday}.",
  "richardson-tx": "Richardson is a Nutcracker town at Christmas. The Eisemann Center hosts {a:royale-ballets-24th-annual-nutcracker-at-the-eisemann-center-richardson-tx|Royale Ballet} and {a:the-nutcracker-by-tuzer-ballet-at-the-eisemann-center-richardson-tx|Tuzer Ballet}, and between the ballets, families head to {a:santas-village-at-huffhines-park-richardson-tx|Santa’s Village at Huffhines Park} and the {a:richardson-christmas-parade-tx|Christmas parade}.",
  "monroeville-pa": "Monroeville’s Christmas sits just east of Pittsburgh. The {a:monroeville-festival-of-trees-pa|Festival of Trees} is free to browse, the parks department builds a {a:recreation-and-parks-winter-wonderland-monroeville-pa|Winter Wonderland}, and the library tours {a:grinchmas-around-the-world-monroeville-pa|Grinchmas around the world}.",
  "grapevine-tx": "Grapevine calls itself the Christmas Capital of Texas, and the calendar backs it up. The {a:47th-annual-parade-of-lights-grapevine-tx|Parade of Lights} fills Main Street, the Gaylord Texan does {a:christmas-at-gaylord-texan-grapevine-tx|Christmas big}, and {a:santas-north-pole-express-grapevine-tx|Santa’s North Pole Express} runs on the Grapevine Vintage Railroad.",
  "vista-ca": "Vista celebrates in its village and on the old rancho. The {a:68th-annual-vista-christmas-parade-ca|68th Vista Christmas Parade} comes first, the {a:vista-village-tree-lighting-ca|Village tree lighting} follows, {a:rancho-christmas-at-rancho-guajome-adobe-vista-ca|Rancho Christmas} opens the historic adobe, and the {a:vista-cowboy-christmas-ca|Cowboy Christmas} adds a market.",
  "boothbay-me": "Boothbay Harbor does Christmas by the sea, with Santa arriving the Maine way. He comes {a:santa-and-friends-arrive-by-boat-boothbay-harbor-me|by boat}, the {a:lighted-boat-parade-and-sparkle-fireworks-boothbay-harbor-me|lighted boat parade} ends in fireworks, and Coastal Maine Botanical Gardens glows with {a:gardens-aglow-boothbay-me|Gardens Aglow}.",
  "westland-mi": "Westland’s Christmas is close to home and mostly free. The city {a:city-hall-tree-lighting-ceremony-westland-mi|lights the tree at City Hall}, the {a:westland-winter-market-mi|Winter Market} glows, the Historic Village Park hosts {a:santa-day-at-westland-historic-village-park-mi|Santa Day}, and {a:wayne-county-lightfest-westland-mi|Wayne County LightFest} is a drive-through classic.",
  "north-charleston-sc": "North Charleston throws one of the Lowcountry’s big Christmas parties. The {a:christmas-parade-and-festival-north-charleston-sc|Christmas parade and festival} fills the city, the {a:christmas-tree-lighting-north-charleston-sc|tree lighting} comes first, and the city hosts {a:cirque-dreams-holidaze-north-charleston-sc|Cirque Dreams Holidaze}.",
  "san-marcos-ca": "San Marcos celebrates by the lake and in the new downtown. {a:lakehouse-winter-wonderland-at-lake-san-marcos-ca|Lakehouse Winter Wonderland} lights up Lake San Marcos with {a:santa-sundays-at-lakehouse-winter-wonderland-san-marcos-ca|Santa Sundays}, and North City holds a {a:san-marcos-holly-jolly-holiday-market-at-north-city-ca|Holly Jolly Holiday Market}.",
  "deer-park-tx": "Deer Park keeps its Christmas playful. The {a:reindeer-park-at-jimmy-burke-activity-center-tx|Reindeer Park} opens at Jimmy Burke, kids go {a:swimming-with-santa-deer-park-tx|swimming with Santa}, {a:geocaching-twas-the-night-at-dow-park-deer-park-tx|geocache through ’Twas the Night} and sign up for {a:elf-camp-deer-park-tx|Elf Camp}.",
  "clearwater-fl": "Clearwater does Christmas on the water. The yacht club’s {a:clearwater-yacht-club-annual-holiday-lighted-boat-parade-fl|lighted boat parade} cruises the harbor, the Marine Aquarium hosts {a:breakfast-with-santa-at-clearwater-marine-aquarium-fl|breakfast with Santa}, and Santas race on the sand in the {a:santa-beach-dash-on-clearwater-beach-fl|Santa Beach Dash}.",
  "poway-ca": "Poway’s Christmas runs on an old railroad. {a:poways-christmas-in-the-park-ca|Christmas in the Park} fills Old Poway Park, the {a:poway-midland-railroad-train-rides-at-old-poway-park-ca|Poway-Midland Railroad} gives train rides, and families watch {a:winter-movie-in-the-park-the-polar-express-poway-ca|The Polar Express under the stars}.",
  "lenexa-ks": "Lenexa’s Christmas centers on its Public Market and parks. Sar-Ko-Par Trails Park lights up for {a:sar-ko-aglow-lighting-ceremony-lenexa-ks|Sar-Ko Aglow}, Santa visits {a:santa-at-the-market-at-lenexa-public-market-ks|the market}, and kids sell their own crafts at the {a:holiday-kid-makers-market-in-lenexa-ks|Holiday Kid Makers Market}.",
  "great-falls-mt": "Great Falls brings Christmas to the Missouri River with music and a downtown stroll. The {a:downtown-great-falls-christmas-stroll-mt|Christmas Stroll} lights up downtown, the symphony plays {a:the-nutcracker-ballet-with-the-great-falls-symphony-mt|The Nutcracker} and a {a:great-falls-symphony-christmas-concert-mt|Christmas concert}, and Gibson Park hosts a {a:holiday-story-walk-in-gibson-park-great-falls-mt|holiday story walk}.",
  "schertz-tx": "Schertz celebrates just northeast of San Antonio. The city {a:deck-the-city-hall-tree-lighting-at-schertz-city-hall-tx|decks City Hall}, holds a {a:festival-of-angels-parade-schertz-tx|Festival of Angels parade}, and throws {a:holiday-hoopla-with-mt-schertz-tx|Holiday Hoopla} at Mt. Schertz, all free.",
  "oviedo-fl": "Oviedo’s Christmas fills its city center and amphitheatre. The {a:oviedo-tree-lighting-fl|tree lighting} and {a:oviedo-winter-parade-fl|Winter Parade} come first, runners dress up for the {a:oviedo-santa-run-fl|Santa Run}, and University Carillon hosts a {a:campfire-christmas-at-university-carillon-oviedo-fl|Campfire Christmas}.",
  "redmond-wa": "Redmond turns its downtown into an art walk of light. {a:redmond-lights-kick-off-wa|Redmond Lights} opens with a kick-off, {a:redmond-lights-art-light-installations-wa|art and light installations} line the way, and Farrel-McWhirter Park marks the {a:solstice-at-the-farm-at-farrel-mcwhirter-park-redmond-wa|solstice at the farm}.",
  "mercer-island-wa": "Mercer Island celebrates in the middle of Lake Washington. The island {a:holiday-tree-lighting-mercer-island-wa|lights its tree}, two young companies take on the Nutcracker, and the {a:argosy-christmas-ship-at-luther-burbank-mercer-island-wa|Argosy Christmas Ship} sails up to Luther Burbank Park with carolers aboard.",
  "hyattsville-md": "Hyattsville keeps Christmas neighborly, just outside Washington, DC. The {a:hyattsville-holiday-cookie-crawl-md|Holiday Cookie Crawl} winds through town, Santa makes {a:calls-from-santa-city-of-hyattsville-md|phone calls}, and {a:nuestra-navidad-la-pastorela-hyattsville-md|Nuestra Navidad} stages a traditional pastorela.",
  "coral-springs-fl": "Coral Springs lights up its downtown for December. {a:downtown-in-december-holiday-lights-coral-springs-fl|Downtown in December} brings the lights, {a:light-up-the-lawn-tree-lighting-coral-springs-fl|Light Up the Lawn} lights the tree, the {a:coral-springs-holiday-parade-fl|holiday parade} rolls through, and First Church stages {a:bethlehem-revisited-at-first-church-of-coral-springs-fl|Bethlehem Revisited}.",
  "janesville-wi": "Janesville’s Christmas mixes gardens, an old mansion and a parade. Rotary Botanical Gardens holds a {a:holiday-light-show-at-rotary-botanical-gardens-janesville-wi|holiday light show}, the Lincoln-Tallman House fills with a {a:holiday-tree-show-at-the-lincoln-tallman-house-janesville-wi|holiday tree show}, and {a:janesvilles-jolly-jingle-wi|Janesville’s Jolly Jingle} brings Santa downtown.",
  "denison-tx": "Denison, on the edge of Lake Texoma, does Christmas on Main Street. The {a:tree-lighting-christmas-parade-and-hot-cocoa-competition-denison-tx|tree lighting, parade and hot cocoa competition} share one night, {a:denison-on-ice-tx|Denison on Ice} opens for skating, and the old depot hosts {a:christmas-at-the-depot-denison-tx|Christmas at the Depot}.",
  "golden-co": "Golden does a Western Christmas at the foot of the Rockies. The {a:olde-golden-candlelight-walk-co|Olde Golden Candlelight Walk} opens the season, the {a:golden-holiday-parade-western-winter-wonderland-co|Western Winter Wonderland parade} follows, and downtown offers {a:free-holiday-carriage-rides-in-downtown-golden-co|free carriage rides}.",
  "rogers-ar": "Rogers’ Christmas spreads across Northwest Arkansas. The {a:rogers-christmas-parade-and-christmas-village-ar|Christmas parade and village} fills downtown, the historical museum holds a {a:rogers-historical-museum-holiday-open-house-ar|holiday open house}, and Fayetteville’s {a:lights-of-the-ozarks-fayetteville-ar|Lights of the Ozarks} is a short drive south.",
  "hendersonville-tn": "Hendersonville celebrates on Old Hickory Lake. The {a:deck-the-hulls-christmas-boat-parade-hendersonville-tn|Deck the Hulls boat parade} lights up the water, Historic Rock Castle hosts {a:a-merry-castle-christmas-at-historic-rock-castle-hendersonville-tn|A Merry Castle Christmas}, and {a:holidayfest-christmas-parade-and-tree-lighting-hendersonville-tn|HolidayFest} brings a parade and tree lighting.",
  "kernersville-nc": "Kernersville’s Christmas has a famous old house at its center. Körner’s Folly opens for {a:christmas-by-candlelight-at-korners-folly-kernersville-nc|Christmas by Candlelight} and a {a:german-christmas-market-at-korners-folly-kernersville-nc|German Christmas market}, and the town holds its {a:kernersvilles-hometown-christmas-nc|Hometown Christmas} and {a:kernersville-christmas-parade-kernersville-nc|Christmas parade}.",
  "joliet-il": "Joliet’s Christmas runs through the Rialto Square Theatre. The Rialto stages {a:a-magical-cirque-christmas-at-the-rialto-joliet-il|A Magical Cirque Christmas} and {a:the-wizards-of-winter-at-the-rialto-joliet-il|The Wizards of Winter}, the {a:festival-of-the-gnomes-50th-anniversary-joliet-il|Festival of the Gnomes} turns 50, and Santa poses for {a:underwater-photos-with-santa-at-inwood-athletic-club-joliet-il|underwater photos}.",
  "fairbanks-ak": "Fairbanks has one of the darkest, coziest Christmases on this site, and the North Pole next door. Kids can {a:visit-santa-at-santa-claus-house-north-pole-ak|visit Santa at Santa Claus House} in North Pole, Fairbanks marks the {a:winter-solstice-festival-fairbanks-ak|Winter Solstice Festival}, and the Drama Association stages {a:a-christmas-carol-at-fairbanks-drama-association-ak|A Christmas Carol}.",
}).filter(([k]) => !MD_INTRO["/christmas-events/" + k]).map(([k, v]) => ["/christmas-events/" + k, { hook: v }])));
/* wave 4 (Nov 30 2026): cities without a hand-written hook get one built from their own cards when the page is
   rendered, so it always names events that are still to come: up to four headline events (season-long runs, light
   shows, markets, parades, ballets and shows first; library crafts, story times and Santa photo sessions last), each
   linked to its own page, after an opening line that fits what the city has most of. */
var MD_HOOK_TOP = /\b(?:lights?|illuminat|glow|lantern|market|christkindl|markt|village|parade|nutcracker|ballet|carol|zoo|garden|festival|wonderland|skat|rink|express|train|trolley|boat|symphony|pops|concert|musical|cirque|candlelight|tour|mansion|museum)/i;
var MD_HOOK_LOW = /\b(?:library|story ?time|storytime|craft|crafternoon|toddler|preschool|sensory|baby|babies|bingo|class|workshop|church|chapel|ministr|worship|service|photos? with|pictures with|breakfast|brunch|pancake|lunch|dinner|cookies? with|letters? (?:to|from)|mailbox|toy drive|giveaway|open house|club|meeting|run\b|5k|jog|scavenger|ornament|slime|decorat|grades?|teens?|homeschool|stem|steam|lab\b|stuffie|sleepover|costume contest|giveaway|drive\b(?!-))/i;
var MD_HOOK_OPEN = [
  (C) => `Christmas in ${C} has more going on than most people expect.`,
  (C) => `${C} has its own way of doing Christmas.`,
  (C) => `Christmas goes a long way in ${C}.`,
  (C) => `${C} makes the most of the Christmas season.`,
  (C) => `Christmas in ${C} is close to home and full of tradition.`,
  (C) => `${C} fills December with things to do.`,
];
var MD_HOOK_TYPE = {
  lights: (C) => `${C} lights up for Christmas.`,
  market: (C) => `${C} does Christmas with markets, music and lights.`,
  parade: (C) => `${C} celebrates Christmas out on its streets.`,
  show: (C) => `${/s$/i.test(C) ? C + "’" : C + "’s"} Christmas season is full of shows and music.`,
  trains: (C) => `${C} does Christmas with trains, lights and Santa.`,
};
function mdHookName(n) {
  let t = String(n || "").replace(/&#x27;|&#39;/g, "’").replace(/'/g, "’").replace(/&amp;/g, "&").replace(/^\d{4}\s+/, "").replace(/^\d+(?:st|nd|rd|th) Annual /i, "").replace(/^Annual /i, "").replace(/\s*\([^)]*\)\s*/g, " ").replace(/!+/g, "").replace(/\s+/g, " ").trim().replace(/\s+\d{4}$/, "");
  if (t.length > 48) t = t.replace(/ (?:at|in) (?:the )?[A-Z][^,]*$/, "");
  if (t.length > 48) t = t.replace(/:.*$/, "");
  return t.length > 56 ? "" : t;
}
/* the page's strongest events, one of each kind (shared by the opening hook, the meta description and the FAQ) */
var MD_PLAIN_RE = /\b(?:the|a|an|and|of|with|at|in|on|for|to|our|annual|christmas|holiday|holidays|xmas|tree|trees|lighting|lightings|ceremony|santa|claus|winter|festival|fest|concert|parade|party|celebration|celebrate|wonderland|market|movie|night|nights|light|lights|family|families|kids|community|day|show|merry|bright|jolly|season|seasonal|event|celebrations|visit|visits|photo|photos|pictures|meet|greet)\b|[^a-z]+/g;
function mdPlainName(n) { return !String(n).toLowerCase().replace(MD_PLAIN_RE, "").trim(); }
function mdPickScore(c) { const plain = mdPlainName; return (plain(c.name) ? -4 : 0) + (c.run ? 3 : 0) + (MD_HOOK_TOP.test(c.name) ? 3 : 0) + (c.ty.some((t) => ["lights", "market", "parade", "show", "trains"].includes(t)) ? 1 : 0) - (MD_HOOK_LOW.test(c.name) ? 6 : 0) - (/\bsanta\b/i.test(c.name) && !MD_HOOK_TOP.test(c.name) ? 2 : 0); }
function mdTopPicks(html, today, max) {
  const cs = mdCardList(html).filter((c) => c.slug && c.name && (!c.last || c.last >= today) && html.includes(`href="/christmas-events/${c.slug}"`));
  const plain = mdPlainName, score = mdPickScore;
  const seen = new Set(), kinds = new Set(), heads = new Set(), picks = [];
  for (const c of cs.map((c, i) => [c, score(c), i]).sort((a, b) => b[1] - a[1] || a[2] - b[2]).map((x) => x[0])) {
    const t = mdHookName(c.name), k = t.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    // one of each kind (one Nutcracker, one Christmas Carol, one parade) and no near-repeats ("Winter Concert with …")
    const kind = (/nutcracker|christmas carol|polar express|tree lighting|parade|santa|concert/i.exec(t) || [""])[0].toLowerCase(), k3 = k.split(" ").slice(0, 3).join(" ");
    if (!t || /\?/.test(t) || score(c) < -2 || (plain(c.name) && t.split(" ").length <= 2) || (kind && kinds.has(kind)) || heads.has(k3) || [...seen].some((x) => k.startsWith(x) || x.startsWith(k))) continue;
    seen.add(k); heads.add(k3); if (kind) kinds.add(kind); picks.push([c, t]);
    if (picks.length === max) break;
  }
  return { cs, picks };
}
function mdAutoHook(html, city, today) {
  const C = mdEsc(city);
  const { cs, picks } = mdTopPicks(html, today, 4);
  if (cs.length < 2) return null;
  if (picks.length < 2) return null;
  const tc = {}; for (const c of cs) for (const t of c.ty) tc[t] = (tc[t] || 0) + 1;
  const top = ["lights", "market", "parade", "show", "trains"].sort((a, b) => (tc[b] || 0) - (tc[a] || 0))[0];
  let h = 0; for (const ch of city) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  // Nov 30 2026: a third of cities open on their own dates and a third on their own count, so the first sentence is
  // rarely word for word another city's
  const md0 = (d) => MD_MOL[mdDate(d).getUTCMonth()] + " " + mdDate(d).getUTCDate();
  const firsts = cs.map((c) => c.first).filter(Boolean).sort(), lasts = cs.map((c) => c.last).filter(Boolean).sort();
  const dated = firsts.length && lasts.length && lasts[lasts.length - 1] > firsts[0] ? `Christmas in ${C} runs from ${md0(firsts[0] < today ? today : firsts[0])} to ${md0(lasts[lasts.length - 1])} this year.` : "";
  const counted = cs.length >= 3 ? [`${C} has ${cs.length} Christmas events lined up this season.`, `There are ${cs.length} Christmas events on the calendar in ${C} this year.`, `${C} packs ${cs.length} Christmas events into this season.`][(h >> 5) % 3] : "";
  const TYW = { lights: "light displays", parade: "parades", market: "holiday markets", show: "shows", trains: "train rides", santa: "Santa visits", crafts: "craft days", story: "story times", food: "holiday treats", tree: "tree lightings", skating: "skating", music: "music" };
  const mix = Object.keys(TYW).filter((t) => tc[t]).sort((a, b) => tc[b] - tc[a] || a.localeCompare(b)).slice(0, 3).map((t) => TYW[t]);
  const mixed = mix.length === 3 ? [`${C} does Christmas with ${mdAnd(mix)}.`, `In ${C}, December means ${mdAnd(mix)}.`, `${mix[0].replace(/^./, (x) => x.toUpperCase())}, ${mix[1]} and ${mix[2]} fill ${/s$/i.test(C) ? C + "’" : C + "’s"} Christmas calendar.`][(h >> 3) % 3] : "";
  const pick = [dated, counted, mixed, mixed][h % 4];
  const open = pick || ((tc[top] || 0) >= 3 && h % 2 ? MD_HOOK_TYPE[top](C) : MD_HOOK_OPEN[h % MD_HOOK_OPEN.length](C));
  const links = picks.map(([c, t]) => `<a href="/christmas-events/${c.slug}">${mdEsc(t)}</a>`);
  return `${open.replace(/^./, (x) => x.toUpperCase())} There’s ${mdAnd(links)}.`;
}
// Wave 6 (Nov 30 2026): small cities (one to three events, or only plain-named ones such as Santa visits and library
// programs) gave mdAutoHook too little to work with, and opened on the stock line. This hook names every upcoming event
// on the page (up to three) with its own date, after an opening picked for the city, so each page opens on its own events.
var MD_SMALL_ONE = [
  (C, e) => `Christmas in ${C} centers on ${e}.`,
  (C, e) => `The Christmas event to know in ${C} this year is ${e}.`,
  (C, e) => `${C} keeps Christmas simple this year, with ${e}.`,
  (C, e) => `For Christmas in ${C}, put ${e} on the calendar.`
];
var MD_SMALL_MANY = [
  (C, e) => `Christmas in ${C} comes down to ${e}.`,
  (C, e) => `${C} keeps Christmas close to home this year, with ${e}.`,
  (C, e) => `The Christmas calendar in ${C} has ${e}.`,
  (C, e) => `In ${C}, Christmas this year means ${e}.`,
  (C, e) => `${C} celebrates Christmas with ${e}.`,
  (C, e) => `Plan Christmas in ${C} around ${e}.`
];
function mdSmallHook(html, city, today) {
  const C = mdEsc(city), seen = new Set(), pick = [];
  for (const c of mdCardList(html)) {
    if (!c.name || (c.last && c.last < today)) continue;
    const ln = c.slug && html.includes(`href="/christmas-events/${c.slug}"`);   // a card without its own event page is named, not linked
    const t = (mdHookName(c.name) || c.name).trim(), k = t.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    if (!t || seen.has(k)) continue;
    seen.add(k); pick.push(`${ln ? `<a href="/christmas-events/${c.slug}">${mdEsc(t)}</a>` : mdEsc(t)} (${mdWhen(c, today)})`);
    if (pick.length === 3) break;
  }
  if (!pick.length) return null;
  let h = 0; for (const ch of city) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const T = pick.length === 1 ? MD_SMALL_ONE : MD_SMALL_MANY;
  return T[h % T.length](C, mdAnd(pick)).replace(/^./, (x) => x.toUpperCase());
}
function mdIntro(html, path) {
  if (MD_FR) return mdIntroFr(html, path);
  if (MD_DE) return mdIntroDe(html, path);
  if (MD_NL) return mdIntroNl(html, path);
  if (MD_IT) return mdIntroIt(html, path);
  const city = mdCity(html); if (city === "this city") return null;
  const [n, f] = pageCountsOf(html); if (!n) return null;
  const yr = (html.match(/<title>[^<]*\b(20\d\d)\b/) || [])[1] || "";
  const tys = [...html.matchAll(CARD_RE)].map((m) => (/\bdata-xf-ty="([^"]*)"/.exec(m[0]) || [])[1] || "");
  const chip = (t) => tys.filter((x) => x.split(" ").includes(t)).length;
  const has = (slug) => html.includes(`href="/christmas-events/${slug}"`);
  const link = (slug, t) => (has(slug) ? `<a href="/christmas-events/${slug}">${t}</a>` : t);
  const cfg = MD_INTRO[path] || {}, C = mdEsc(city);
  const auto = cfg.hook ? null : mdAutoHook(html, city, refToday()) || mdSmallHook(html, city, refToday());
  const hook = cfg.hook ? cfg.hook.replace(/\{a:([a-z0-9-]+)\|([^}]+)\}/g, (m, slug, t) => link(slug, t)) : auto || `Christmas in ${C} comes with more to do than one December can hold.`;
  const nE = n === 1 ? "1 Christmas event" : `${n} Christmas events`;
  const free = f === n ? (n === 1 ? "and it’s free" : "and every one is free") : f ? `${f} of them free` : "";
  // owner request (Nov 30 2026): lead with what is confirmed. The count is the cards that carry the "Confirmed" badge.
  // owner (Nov 30 2026): every event on the site is confirmed, so the intro always says so
  const ok = n, all = true, cE = nE.replace(/ Christmas event/, " confirmed Christmas event");
  const chk = (html.match(/Last checked <time datetime="[^"]*">([^<]+)<\/time>/) || html.match(/checked on the host[^<]*?(?:<[^>]+>[^<]*?){0,4}? on ([A-Z][a-z]+ \d{1,2}, \d{4})/) || [])[1] || "", chkS = chk.replace(/, 20\d\d$/, "");
  const conf = all ? `We confirm every date and detail on the organizer’s own website${chkS ? ` (last checked ${chkS})` : ""}, and every listing links straight there.`
    : ok ? `${ok} of them are confirmed for ${yr || "this season"} on the organizer’s own website${chkS ? ` (last checked ${chkS})` : ""}, and every listing links straight there.`
    : "We check every date on the organizer’s own website, and every listing links straight there.";
  const lede = `<p class="rtt-post__lede">${hook} This guide puts it all in one place: ${cE} in ${C}${yr ? " for " + yr : ""}${free ? ", " + free : ""}, picked for kids, for the whole family and for a night out together. ${conf}</p>`;
  const santa = chip("santa"), lights = chip("lights") + chip("parade"), show = chip("show"), trains = chip("trains"), market = chip("market") + chip("food");
  // Nov 30 2026: each line names one of this page's own events, so the box reads differently in every city
  const usedS = new Set([...hook.matchAll(/href="\/christmas-events\/([a-z0-9-]+)"/g)].map((m) => m[1]));
  const cl = mdCardList(html).filter((c) => c.slug && c.name && has(c.slug) && (!c.last || c.last >= refToday())).map((c, i) => [c, mdPickScore(c), i]).sort((a, b) => b[1] - a[1] || a[2] - b[2]).map((x) => x[0]);
  const ex = (ts, re) => { const ok = (c) => !usedS.has(c.slug) && !(re && MD_HOOK_LOW.test(c.name)); const c = (re && cl.find((c) => ok(c) && re.test(c.name))) || cl.find((c) => ok(c) && c.ty.some((t) => ts.includes(t))); if (!c) return ""; usedS.add(c.slug); return link(c.slug, mdEsc(mdHookName(c.name) || c.name)); };
  const exK = ex(["santa", "story", "trains", "crafts"]), exF = ex(["lights", "parade", "show", "tree"]), exC = ex(["market", "lights"], /concert|ballet|nutcracker|\btea\b|carol|symphony|lights|market|stroll|candlelight|skat/i);
  let hh = 0; for (const ch of city) hh = (hh * 31 + ch.charCodeAt(0)) >>> 0;
  const say = (k, x) => (x ? " " + [["Start with", "Try", "A good first pick:"], ["Don’t miss", "Put", "Look for"], ["Try", "Think", "Consider"]][k][(hh + k) % 3] + " " + x + [[".", ".", "."], [".", " on the list.", "."], [".", " for a date.", "."]][k][(hh + k) % 3] : "");
  const who = [
    santa || trains ? `<li><strong>With kids:</strong> ${santa ? `${santa === 1 ? "1 confirmed chance" : santa + " confirmed chances"} to meet Santa` : ""}${santa && trains ? ", plus holiday train shows, story times and crafts" : trains ? "Holiday train shows, story times and crafts" : ", plus story times and crafts"}.${say(0, exK)}</li>` : "",
    lights || show ? `<li><strong>With the whole family:</strong> ${lights ? (lights === 1 ? "1 confirmed tree lighting, parade or light display" : `${lights} confirmed tree lightings, parades and light displays`) : ""}${lights && show ? ", plus " : ""}${show ? `${show} holiday ${show === 1 ? "show" : "shows"}` : ""}.${f ? f === n ? " Every one is free." : " Plenty of them are free." : ""}${say(1, exF)}</li>` : "",
    lights || show || market ? `<li><strong>As a couple:</strong> ${mdAnd([market ? "the holiday markets" : "", lights ? "the light displays" : "", show ? "the evening shows" : ""].filter(Boolean))} make a lovely date night.${say(2, exC)}</li>` : "",
  ].filter(Boolean).join("");
  const wk = path + "/this-weekend", hasFind = html.includes('id="find"'), hasPlan = html.includes('id="planner"'), hasMail = html.includes('id="weekly-emails"');
  // owner request (Nov 30 2026): the filters are the main way to use the guide, so they come first and are named
  const steps = [
    hasFind ? `<li class="rtt-how__f"><strong><a href="#find">Use the filters</a></strong> to see only what fits you: tap Santa, Free, Story time or This weekend, or pick a town to find Christmas events near you.</li>` : "",
    !MD_NO_WK.has(path) ? `<li><strong><a href="${wk}">See what’s on today and this weekend</a></strong>, with times, the weather and what to wear.</li>` : "",
    `<li><strong>Open any event</strong> for photos, prices, hours and directions, then add it to your calendar in one tap.</li>`,
    hasPlan ? `<li><strong><a href="#planner">See the whole season at a glance</a></strong> on the Christmas calendar, from the first tree lighting to the last show.</li>` : "",
    hasMail ? `<li><strong><a href="#weekly-emails">Get one email a week</a></strong> with the best new events we find, all season long.</li>` : "",
  ].filter(Boolean).join("");
  const stN = mdStateName(html), st = stN ? "/christmas-events/" + stN.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") : "";
  // Nov 30 2026 link audit: only 414 of the 662 cities have a Christmas Eve services page; the rest link to the
  // services finder (the city link 404'd). MD_SV is the services index, loaded before the page is healed.
  const eve = path.replace("/christmas-events/", "/christmas-eve-services/"), hasEve = !!(MD_SV && ((MD_SV.cities && MD_SV.cities[eve]) || (MD_SV.guides && MD_SV.guides[eve])));
  const ctry = !st && /^\/christmas-events\/christmas-in-[a-z-]+-with-kids$/.test(path) && html.includes('href="/christmas-events/christmas-in-france-with-kids"') ? "/christmas-events/christmas-in-france-with-kids" : "";
  const more = [st ? `<a href="${st}">Christmas events across ${mdEsc(mdStateName(html) || "the state")}</a>` : ctry ? `<a href="${ctry}">Christmas events across France</a>` : "", path.startsWith("/christmas-events/") ? (hasEve ? `<a href="${eve}">Christmas Eve services in ${C}</a>` : `<a href="${SERVICES_HUB}">Christmas Eve services near you</a>`) : "", `<a href="/christmas-live-around-the-world">Christmas live around the world</a>`].filter(Boolean);
  const box = `<section class="rtt-how" aria-labelledby="rtt-how-h">${who ? `<ul class="rtt-how__who">${who}</ul>` : ""}<h2 class="rtt-how__h" id="rtt-how-h">How to use this guide</h2><ol class="rtt-how__steps">${steps}</ol>`
    + `<p class="rtt-how__more">More Christmas: ${mdAnd(more)}.</p></section>`;
  return lede + box;
}
/* cards whose badge says "Confirmed" (dates checked on the organizer's own site) */
function mdConfirmedCount(html) {
  let k = 0;
  for (const m of html.matchAll(CARD_RE)) { const end = sectionEnd(html, m.index); if (/>\s*(?:<[^>]+>\s*)*Confirmed\b/.test(html.slice(m.index, end > 0 ? end : m.index + 30000))) k++; }
  return k;
}
function mdAnd(xs) { return xs.length > 1 ? xs.slice(0, -1).join(", ") + " and " + xs[xs.length - 1] : xs[0] || ""; }
function mdStateName(html) { const m = html.match(/<a href="\/christmas-events\/[a-z]{2}"[^>]*>([^<]*?) Christmas events/); return m ? mdText(m[1]) : ""; }
/* owner request (Nov 30 2026): audience expansion. The city page is for kids, families and couples, not only kids:
   its title, description, main heading and section headings say so (the counts stay the page's own). */
var MD_SAME = null;
function mdSameName(base) {
  if (!MD_SAME) { const c = {}; for (const p of MD_PAGES) { const m = /\/christmas-events\/([a-z0-9-]+)-[a-z]{2}$/.exec(p); if (m) c[m[1]] = (c[m[1]] || 0) + 1; } MD_SAME = new Set(Object.keys(c).filter((k) => c[k] > 1)); }
  return MD_SAME.has(base);
}
function mdAudience(html) {
  if (MD_FR) return mdAudienceFr(html);
  if (MD_DE) return mdAudienceDe(html);
  if (MD_NL) return mdAudienceNl(html);
  if (MD_IT) return mdAudienceIt(html);
  const city = mdCity(html); if (city === "this city") return html;
  const [n, f] = pageCountsOf(html); if (!n) return html;
  const oldT = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || "", yr = (oldT.match(/\b(20\d\d)\b/) || [])[1] || "";
  let short = (oldT.match(/^(.+?) Christmas Events for Kids\b/) || [])[1] || mdText(city);
  if (!/[A-Za-z]/.test(short) || /^\d/.test(short)) short = mdText(city);   // "42 Christmas Events for Kids in Charlotte", "3 Free Christmas Events for Kids in Bryan, TX": a count is not a name
  const H1 = /(<h1\b[^>]*>)((?:(?!<\/h1>)[\s\S])*?Christmas Events (?:for Kids|in [^<]{2,40}? for Kids)(?:(?!<\/h1>)[\s\S])*?)(<\/h1>)/, oldH = (html.match(H1) || [])[2] || "";
  // titles stay 65 characters or fewer: drop the count, then "Families", before a long city name is cut
  // same-name cities (Norwalk, CT and Norwalk, CA) carry the state in the title too, so no two titles match
  { const cp0 = (mdCanon(html).match(/\/christmas-events\/([a-z0-9-]+)-([a-z]{2})\/?$/) || []); if (cp0[1] && mdSameName(cp0[1]) && !/,\s*[A-Z]{2}$/.test(short) && !short.includes(",")) short = `${short}, ${cp0[2].toUpperCase()}`; }
  let T = `${short} Christmas Events ${yr}: ${n} for Kids, Families & Couples`.replace(/\s+/g, " ");
  if (T.length > 65) T = `${short} Christmas Events ${yr} for Kids, Families & Couples`.replace(/\s+/g, " ");
  if (T.length > 65) T = `${short} Christmas Events ${yr} for Kids & Couples`.replace(/\s+/g, " ");
  // two city pages with the same name (Concord, CA and Concord, NC) get the state in their main heading
  const cp = (mdCanon(html).match(/\/christmas-events\/([a-z0-9-]+)-([a-z]{2})\/?$/) || []), hcity = cp[1] && mdSameName(cp[1]) && !city.includes(",") ? `${city}, ${cp[2].toUpperCase()}` : city;
  const H = `Christmas Events in ${hcity} for Kids, Families and Couples${yr ? ` (${yr})` : ""}`;
  const ty = new Set([...html.matchAll(CARD_RE)].flatMap((m) => ((/\bdata-xf-ty="([^"]*)"/.exec(m[0]) || [])[1] || "").split(" ")));
  const what = [ty.has("santa") ? "Santa visits" : "", ty.has("lights") ? "tree lightings" : "", ty.has("market") || ty.has("food") ? "holiday markets" : "", ty.has("show") ? "shows" : ""].filter(Boolean);
  // Nov 30 2026: each description names the page's own top events, so no two cities share a search snippet
  const lead = `${n} confirmed Christmas events in ${mdText(city)}${yr ? ` for ${yr}` : ""}${f ? `, ${f === n ? "all" : f} free` : ""}`;
  let tops = []; try { tops = mdTopPicks(html, refToday(), 3).picks.map((x) => mdText(x[1])); } catch (e) {}
  const kinds = mdAnd(what.length ? what : ["festive things to do"]);
  let D = "";
  for (let k = Math.min(tops.length, 3); k >= 1 && !D; k--) for (const x of [`${lead}, including ${mdAnd(tops.slice(0, k))}, for kids, families and couples.`, `${lead}, including ${mdAnd(tops.slice(0, k))}.`]) if (!D && x.length <= 160) D = x;
  if (!D) { D = `${lead}: ${kinds} for kids, families and couples. Every date checked.`; if (D.length > 160) D = D.replace(" Every date checked.", ""); }
  const e = mdEsc, oT = mdEsc(mdText(oldT)), oH = mdText(oldH.replace(/<br\s*\/?>/g, " ")).replace(/\s+/g, " ").trim();
  const a = html.indexOf("</head>"); if (a < 0) return html;
  let head = html.slice(0, a), body = html.slice(a);
  head = head.replace(/<title>[^<]*<\/title>/, `<title>${e(T)}</title>`)
    .replace(/(<meta (?:property="og:title"|name="twitter:title"|itemprop="name") content=")[^"]*/g, (m, k) => k + e(T))
    .replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description"|itemprop="description") content=")[^"]*/g, (m, k) => k + e(D))
    .replace(/(<meta itemprop="headline" content=")[^"]*/, (m, k) => k + e(H));
  // structured data: the page's own headline and name
  const sw = (x, a, b) => (a && a.length > 8 ? x.split(JSON.stringify(a).slice(1, -1)).join(JSON.stringify(b).slice(1, -1)) : x);
  const fixLd = (x) => sw(sw(x, mdText(oldT), T), oH, H);
  head = head.replace(/(<script type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g, (m, x, j, y) => x + (oT ? fixLd(j) : j) + y);
  body = body.replace(/(<script type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g, (m, x, j, y) => x + (oT ? fixLd(j) : j) + y);
  body = body.replace(H1, (m, x, t, y) => x + e(H) + y)
    .replace(/(<h[23][^>]*>)([^<]*?)Christmas events and activities for kids in /g, "$1$2Christmas events and activities in ")
    .replace(/(<h2\b[^>]*class="rtt-fp__h[^"]*"[^>]*>(?:(?!<\/h2>)[\s\S])*?) Christmas events for kids in /g, "$1 Christmas events in ")
    .replace(/(<h2[^>]*>)([^<]*?) Christmas events for kids: (?:<em>)?questions parents ask(?:<\/em>)?/, (m, x, c) => `${x}Christmas events in ${c}: <em>questions families ask</em>`);
  return head + body;
}
/* ---- Dec 1 2026: the French city page. Same parts as the English one (opening, who it is for, how to use the guide,
   title, description, main heading and couples questions), written in French for French readers and for how people in
   France search: "que faire à Noël à <ville>", "marché de Noël <ville> 2026", "en famille", "en amoureux". ---- */
function mdFrSlug(path) { return String(path || "").replace(/^\/christmas-events\/noel-avec-les-enfants-/, ""); }
/* French typography: a no-break space before : and », a narrow one before ; ! ?, and after « */
function frTypo(s) { return String(s).replace(/ ([:»])/g, "\u00a0$1").replace(/ ([;!?])/g, "\u202f$1").replace(/« /g, "«\u00a0"); }
function frCap(s) { return String(s).replace(/^./, (x) => x.toUpperCase()); }
function frAnd(xs) { return xs.length > 1 ? xs.slice(0, -1).join(", ") + " et " + xs[xs.length - 1] : xs[0] || ""; }
function mdWhenFr(c, today) {
  const md = (d) => `${frN(mdDate(d).getUTCDate())} ${FR_MOL[mdDate(d).getUTCMonth()]}`;
  if (c.run) return c.first > today ? `du ${md(c.first)} au ${md(c.last)}` : `jusqu’au ${md(c.last)}`;
  const up = (c.dates || []).filter((d) => d >= today), nx = up[0] || c.first;
  return "le " + md(nx) + (up.length > 1 ? " et d’autres dates" : "");
}
/* a French event name as it reads in a sentence: no "(Puteaux)" tail, no long subtitle after a colon */
function frName(n) { n = mdText(String(n || "")).replace(/\s*\([^)]*\)\s*$/, "").replace(/\s+[-–—]\s+.*$/, "").replace(/\u00a0/g, " ").trim(); const k = n.search(/\s:\s/); return k > 12 ? n.slice(0, k).trim() : n; }
function mdFrPicks(html, today, max, skip) {
  const cl = mdCardList(html).filter((c) => c.name && (!c.last || c.last >= today) && !(skip && skip.has(c.slug)));
  const home = String(mdCity(html) || "").toLowerCase();
  const score = (c) => (home && c.town && c.town.toLowerCase().includes(home) ? 4 : 0) + (c.run ? 3 : 0) + (c.ty.some((t) => ["lights", "market", "parade", "show", "trains"].includes(t)) ? 2 : 0) + (/march[ée] de no[ëe]l|illuminations?|patinoire|parade|village de no[ëe]l|f[ée]erie/i.test(c.name) ? 2 : 0) - (/\b(?:atelier|lecture|biblioth|m[ée]diath|bricolage|heure du conte)/i.test(c.name) ? 3 : 0);
  const seen = new Set(), out = [];
  for (const c of cl.map((c, i) => [c, score(c), i]).sort((a, b) => b[1] - a[1] || a[2] - b[2]).map((x) => x[0])) {
    const t = frName(c.name), k = t.toLowerCase().replace(/[^a-z0-9à-ÿ]+/g, " ").trim().replace(/^(?:le|la|les|l|un|une) /, "").split(" ").slice(0, 3).join(" ");
    if (!t || t.length > 70 || seen.has(k)) continue; seen.add(k); out.push([c, t]); if (out.length === max) break;
  }
  return out;
}
function mdFrHook(html, city, today) {
  const V = mdEsc(city), aV = mdEsc(frA(city)), AV = frCap(aV), cs = mdCardList(html).filter((c) => !c.last || c.last >= today);
  const has = (c) => c.slug && html.includes(`href="/christmas-events/${c.slug}"`);
  const ln = (c, t) => (has(c) ? `<a href="/christmas-events/${c.slug}">${mdEsc(t)}</a>` : mdEsc(t));
  let h = 0; for (const ch of city) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  if (cs.length <= 3) {
    const p = mdFrPicks(html, today, 3).map(([c, t]) => `${ln(c, t)} (${mdWhenFr(c, today)})`); if (!p.length) return "";
    const one = [(e) => `${AV}, le rendez-vous de Noël à ne pas manquer cette année : ${e}.`, (e) => `Pour Noël ${aV}, à noter dans l’agenda : ${e}.`, (e) => `${AV}, la sortie de Noël de l’année : ${e}.`];
    const many = [(e) => `${AV}, au programme de Noël cette année : ${e}.`, (e) => `Au calendrier de Noël ${frDe(city)} : ${e}.`, (e) => `Pour Noël ${aV}, à noter : ${e}.`, (e) => `${AV}, les sorties de Noël de l’année : ${e}.`];
    const T = p.length === 1 ? one : many; return T[h % T.length](frAnd(p));
  }
  const tc = {}; for (const c of cs) for (const t of c.ty) tc[t] = (tc[t] || 0) + 1;
  const TYW = { market: "marchés de Noël", lights: "illuminations", show: "spectacles", parade: "parades", santa: "rendez-vous avec le père Noël", crafts: "ateliers", story: "contes", trains: "petits trains", skating: "patinoires", music: "concerts" };
  const mix = Object.keys(TYW).filter((t) => tc[t]).sort((a, b) => tc[b] - tc[a] || a.localeCompare(b)).slice(0, 3).map((t) => TYW[t]);
  const md = (d) => `${frN(mdDate(d).getUTCDate())} ${FR_MOL[mdDate(d).getUTCMonth()]}`;
  const firsts = cs.map((c) => c.first).filter(Boolean).sort(), lasts = cs.map((c) => c.last).filter(Boolean).sort();
  const opens = [
    firsts.length && lasts.length && lasts[lasts.length - 1] > firsts[0] ? (firsts[0] < today ? `${AV}, la saison de Noël bat son plein jusqu’au ${md(lasts[lasts.length - 1])}.` : `${AV}, la saison de Noël court du ${md(firsts[0])} au ${md(lasts[lasts.length - 1])} cette année.`) : "",
    [`${V} se met à l’heure de Noël.`, `${AV}, Noël se prépare des semaines à l’avance.`, `${AV}, Noël a une saveur bien à lui.`][(h >> 5) % 3],
    mix.length === 3 ? [`${AV}, décembre rime avec ${frAnd(mix)}.`, `${V} fête Noël avec des ${mix[0]}, des ${mix[1]} et des ${mix[2]}.`, `${frCap(mix[0])}, ${mix[1]} et ${mix[2]} : ${V} se met à l’heure de Noël.`][(h >> 3) % 3] : "",
  ].filter(Boolean);
  const open = opens[h % opens.length];
  const p = mdFrPicks(html, today, 4).map(([c, t]) => ln(c, t));
  return p.length >= 2 ? `${open} Parmi les incontournables : ${frAnd(p)}.` : open;
}
/* Dec 1 2026: a page whose events are mostly in neighbouring towns says so ("à Clamart et alentours") */
function mdFrAround(html, city) {
  if (/^Nord du Luxembourg$/.test(String(city || ""))) return "";   // a region page: its towns are its own
  const T = [...html.matchAll(/<section class="rtt-pe-ride[^"]*"[^>]*\bdata-xf-town="([^"]*)"/g)].map((m) => mdText(m[1]).toLowerCase());
  if (T.length < 3) return "";
  const c = /^paris (?:1er|\d{1,2}e)$/i.test(String(city || "")) ? "paris" : String(city || "").toLowerCase(), own = T.filter((t) => t === c || t.startsWith(c + " ") || t.includes(c)).length;
  return own / T.length < 0.5 ? " et alentours" : "";
}
function deAnd(xs) { return xs.length > 1 ? xs.slice(0, -1).join(", ") + " und " + xs[xs.length - 1] : xs[0] || ""; }
/* "und Umgebung" when fewer than half the events are in the town itself (like "et alentours" in French) */
function mdDeAround(html, city) { return mdFrAround(html, city) ? " und Umgebung" : ""; }
function nlAnd(xs) { return xs.length > 1 ? xs.slice(0, -1).join(", ") + " en " + xs[xs.length - 1] : xs[0] || ""; }
/* Flemish parents say "uitstap", not "uitje" (a de-word: "deze uitstap", "een mooie uitstap") */
function nlBe(html) {
  const fix = (t) => t.replace(/\bdit (kerst)?uitje\b/g, (m, k) => `deze ${k || ""}uitstap`).replace(/\bhet komende kerstuitje\b/g, "de komende kerstuitstap").replace(/\bgecheckt (kerst)?uitje\b/g, (m, k) => `gecheckte ${k || ""}uitstap`).replace(/\been mooi uitje\b/g, "een mooie uitstap")
    .replace(/\b(kerst)?uitjes\b/g, (m, k) => `${k || ""}uitstappen`).replace(/\b(kerst)?uitje\b/g, (m, k) => `${k || ""}uitstap`).replace(/\bUitjes\b/g, "Uitstappen").replace(/\bUitje\b/g, "Uitstap");
  return String(html).replace(/>([^<]+)</g, (m, t) => ">" + fix(t) + "<").replace(/(content=")([^"]*)(")/g, (m, a, t, b) => a + fix(t) + b).replace(/((?:title|data-cta-k)=")([^"]*)(")/g, (m, a, t, b) => a + fix(t) + b);
}
function mdNlAround(html, city) { return mdFrAround(html, city) ? " en omgeving" : ""; }
function itAnd(xs) { return xs.length > 1 ? xs.slice(0, -1).join(", ") + " e " + xs[xs.length - 1] : xs[0] || ""; }
function mdIntroIt(html, path) {
  const city = mdCity(html); if (!city || city === "this city") return null;
  const [n, f] = pageCountsOf(html); if (!n) return null;
  const today = refToday(), yr = (html.match(/<title>[^<]*\b(20\d\d)\b/) || [])[1] || today.slice(0, 4), V = mdEsc(city), aV = mdEsc(itA(city));
  const has = (slug) => html.includes(`href="/christmas-events/${slug}"`), link = (slug, t) => (has(slug) ? `<a href="/christmas-events/${slug}">${t}</a>` : t);
  let hh = 0; for (const ch of city) hh = (hh * 31 + ch.charCodeAt(0)) >>> 0;
  const hook = [`Il Natale ${aV} ha più cose belle da fare di quante ne stiano in un solo dicembre.`, `Tra mercatini, luci e spettacoli, ${aV} durante le feste c’è qualcosa per ogni famiglia.`, `Le feste ${aV} sono piene di appuntamenti che fanno brillare gli occhi dei bambini.`][hh % 3];
  const nE = n === 1 ? "1 evento di Natale verificato" : `${n} eventi di Natale verificati`;
  const free = f === n ? (n === 1 ? "gratuito" : "tutti gratuiti") : f ? `di cui ${f} ${f === 1 ? "gratuito" : "gratuiti"}` : "";
  const lede = `<p class="rtt-post__lede">${hook} Questa guida raccoglie tutto: ${nE} ${aV} per il ${yr}${free ? ", " + free : ""}, da fare con i bambini, in famiglia o in coppia. Controlliamo ogni data e ogni dettaglio sul sito dell’organizzatore, e ogni scheda rimanda direttamente lì.</p>`;
  const call = mdCardList(html), cl = call.filter((c) => (!c.last || c.last >= today));
  const chip = (t) => call.filter((c) => c.ty.includes(t)).length, any = (...ts) => call.filter((c) => ts.some((t) => c.ty.includes(t))).length, santa = chip("santa"), lights = any("lights", "parade"), show = chip("show"), market = any("market", "food"), kids = any("story", "crafts", "trains");
  const kidW = itAnd([chip("story") ? "letture" : "", chip("crafts") ? "laboratori" : "", chip("trains") ? "giri in trenino" : ""].filter(Boolean)) || "attività";
  const used = new Set();
  const ex = (ts, re, no) => { const c = cl.find((c) => c.slug && has(c.slug) && !used.has(c.slug) && !(no && no.test(c.name)) && ((re && re.test(c.name)) || c.ty.some((t) => ts.includes(t)))); if (!c) return ""; used.add(c.slug); return link(c.slug, mdEsc(mdText(c.name))); };
  const exK = ex(["santa", "story", "crafts", "trains"]), exF = ex(["lights", "parade", "show"]), exC = ex(["market", "lights"], /mercatin|luci|pattin|concerto|balletto|schiaccianoci/i, /bambin|laborator|lettur|babbo|befana|burattin|bebè/i);
  const say = (k, x) => (x ? " " + [[`Per cominciare: ${x}.`, `Un buon inizio: ${x}.`, `Da provare: ${x}.`], [`Da non perdere: ${x}.`, `Da segnare in agenda: ${x}.`, `Il nostro preferito: ${x}.`], [`La nostra idea: ${x}.`, `Un’altra idea: ${x}.`, `Idea per la serata: ${x}.`]][k][(hh + k) % 3] : "");
  const who = [
    santa || kids ? `<li><strong>Con i bambini:</strong> ${santa ? `${santa === 1 ? "1 incontro confermato" : santa + " incontri confermati"} con Babbo Natale${kids ? `, e poi ${kidW}` : ""}` : `${kidW} pensati per i più piccoli`}.${say(0, exK)}</li>` : "",
    lights || show ? `<li><strong>In famiglia:</strong> ${lights ? itAnd([chip("lights") ? (chip("lights") === 1 ? "1 luminaria" : `${chip("lights")} luminarie`) : "", chip("parade") ? (chip("parade") === 1 ? "1 parata" : `${chip("parade")} parate`) : ""].filter(Boolean)) : ""}${lights && show ? " e " : ""}${show ? `${show} ${show > 1 ? "spettacoli" : "spettacolo"} di Natale` : ""}.${f ? f === n ? " Tutto è gratis." : f === 1 ? " Uno degli eventi è gratis." : f / n >= 0.4 ? " Molti eventi sono gratis." : " Alcuni eventi sono gratis." : ""}${say(1, exF)}</li>` : "",
    lights || show || market ? `<li><strong>In coppia:</strong> ${itAnd([market ? "i mercatini di Natale" : "", chip("lights") ? "le luminarie" : chip("parade") ? "le parate" : "", show ? "gli spettacoli serali" : ""].filter(Boolean))} ${[market, chip("lights") || chip("parade"), show].filter(Boolean).length > 1 ? "sono belle uscite" : "sono una bella uscita"} in due.${say(2, exC)}</li>` : "",
  ].filter(Boolean).join("");
  const wk = path + "/this-weekend", hasFind = html.includes('id="find"'), hasPlan = html.includes('id="planner"'), hasMail = html.includes('id="weekly-emails"');
  const steps = [
    hasFind ? `<li class="rtt-how__f"><strong><a href="#find">Usate i filtri</a></strong> per vedere solo quello che fa per voi: Babbo Natale, gratis, letture o questo weekend, oppure scegliete una località vicina.</li>` : "",
    mdHasWk(path) ? `<li><strong><a href="${wk}">Guardate cosa c’è oggi e questo weekend</a></strong>, con orari, meteo e come vestirsi.</li>` : "",
    `<li><strong>Aprite un evento</strong> per foto, prezzi, orari e come arrivare, e aggiungetelo al calendario con un tocco.</li>`,
    hasPlan ? `<li><strong><a href="#planner">Vedete tutta la stagione a colpo d’occhio</a></strong> nel calendario di Natale, dalla prima luminaria all’ultimo spettacolo.</li>` : "",
    hasMail ? `<li><strong><a href="#weekly-emails">Ricevete un’email a settimana</a></strong> con le novità migliori, per tutta la stagione.</li>` : "",
  ].filter(Boolean).join("");
  const more = [`<a href="/christmas-events/natale-con-i-bambini-italia">Natale con i bambini in tutta Italia</a>`, `<a href="/treni-di-natale-italia">i treni di Natale in Italia</a>`, `<a href="/christmas-live-around-the-world">il Natale in diretta da tutto il mondo</a>`];
  const box = `<section class="rtt-how" aria-labelledby="rtt-how-h">${who ? `<ul class="rtt-how__who">${who}</ul>` : ""}<h2 class="rtt-how__h" id="rtt-how-h">Come usare questa guida</h2><ol class="rtt-how__steps">${steps}</ol>`
    + `<p class="rtt-how__more">Ancora più Natale: ${itAnd(more)}.</p></section>`;
  return lede + box;
}
function mdAudienceIt(html) {
  const city = mdCity(html); if (!city || city === "this city") return html;
  const [n, f] = pageCountsOf(html); if (!n) return html;
  const oldT = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || "", yr = (oldT.match(/\b(20\d\d)\b/) || [])[1] || refToday().slice(0, 4);
  const cs = mdCardList(html).filter((c) => !c.last || c.last >= refToday()), mk = cs.filter((c) => c.ty.includes("market")).length;
  const V = mdText(city), aV = itA(V), nS = n === 1 ? "1 evento" : `${n} eventi`;
  const cands = mk ? [`Natale con i bambini ${aV} ${yr}: ${nS} e mercatini`, `Natale con i bambini ${aV} ${yr}: ${nS}`, `Natale ${aV} ${yr}: ${nS}`] : [`Natale con i bambini ${aV} ${yr}: ${nS}${f ? `, ${f} ${f === 1 ? "gratis" : "gratis"}` : ""}`, `Natale con i bambini ${aV} ${yr}: ${nS}`, `Natale ${aV} ${yr}: ${nS}`];
  const T = cands.find((x) => x.length <= 65) || cands[cands.length - 1];
  const H = `Natale ${yr} ${aV}: cosa fare con i bambini, in famiglia e in coppia`;
  const ty = new Set(cs.flatMap((c) => c.ty));
  const what = [ty.has("market") ? "mercatini" : "", ty.has("lights") ? "luminarie" : "", ty.has("show") ? "spettacoli" : "", ty.has("santa") ? "Babbo Natale" : "", ty.has("parade") ? "parate" : "", ty.has("crafts") ? "laboratori" : ""].filter(Boolean);
  const lead = `Cosa fare a Natale ${aV}? ${n === 1 ? "1 evento verificato" : n + " eventi verificati"} per il ${yr}${f ? f === n ? (n === 1 ? ", gratuito" : ", tutti gratuiti") : `, di cui ${f} ${f === 1 ? "gratuito" : "gratuiti"}` : ""}`;
  let D = "";
  for (let k = Math.min(what.length, 4); k >= 0 && !D; k--) { const x = `${lead}${k ? ": " + what.slice(0, k).join(", ") : ""}. Con i bambini o in coppia.`; if (x.length <= 160) D = x; }
  if (!D) D = lead + ".";
  const e = mdEsc, oT = mdText(oldT);
  const H1 = /(<h1 class="entry-title[^"]*"[^>]*>)([\s\S]*?)(<\/h1>)/, oH = mdText(((html.match(H1) || [])[2] || "").replace(/<br\s*\/?>/g, " ")).replace(/\s+/g, " ").trim();
  const a = html.indexOf("</head>"); if (a < 0) return html;
  let head = html.slice(0, a), body = html.slice(a);
  head = head.replace(/<title>[^<]*<\/title>/, `<title>${e(T)}</title>`)
    .replace(/(<meta (?:property="og:title"|name="twitter:title"|itemprop="name") content=")[^"]*/g, (m, k) => k + e(T))
    .replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description"|itemprop="description") content=")[^"]*/g, (m, k) => k + e(D))
    .replace(/(<meta itemprop="headline" content=")[^"]*/, (m, k) => k + e(H))
    .replace(/(<html\b[^>]*\blang=")[^"]*"/, '$1it-IT"').replace(/(<meta property="og:locale" content=")[^"]*"/, '$1it_IT"');
  if (!/property="og:locale"/.test(head)) head += '<meta property="og:locale" content="it_IT">\n';
  const sw = (x, a, b) => (a && a.length > 8 ? x.split(JSON.stringify(a).slice(1, -1)).join(JSON.stringify(b).slice(1, -1)) : x);
  const fixLd = (x) => sw(sw(x, oT, T), oH, H).replace(/"inLanguage":"en(?:-[A-Z]{2})?"/g, '"inLanguage":"it-IT"');
  head = head.replace(/(<script type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g, (m, x, j, y) => x + fixLd(j) + y);
  body = body.replace(/(<script type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g, (m, x, j, y) => x + fixLd(j) + y);
  body = body.replace(H1, (m, x, t, y) => x + e(H) + y)
    .replace(/(<a [^>]*class="blog-item-category[^"]*"[^>]*>)Christmas Events for Kids(<\/a>)/g, "$1Natale con i bambini$2").replace(/(data-content-field="author">)Written by /, "$1Di ")
    .replace(/(<time class="dt-published[^"]*" datetime="(\d{4}-\d{2}-\d{2})"[^>]*>\s*<span>)[^<]*(<\/span>)/, (m, a, d, b) => a + mdShort(d) + " " + d.slice(0, 4) + b);
  return head + body;
}
function mdWhenIt(c, today) {
  const md = (d) => `${mdDate(d).getUTCDate()} ${IT_MOL[mdDate(d).getUTCMonth()]}`;
  if (c.run) return c.first > today ? `dal ${md(c.first)} al ${md(c.last)}` : `fino al ${md(c.last)}`;
  const up = (c.dates || []).filter((d) => d >= today), nx = up[0] || c.first;
  return "il " + md(nx) + (up.length > 1 ? " e altre date" : "");
}
function mdCouplesFaqIt(html, path, today) {
  const city = mdCity(html); if (!city || city === "this city") return null;
  const aV = itA(mdText(city)), cs = mdCardList(html).filter((c) => c.slug && c.last >= today);
  const ln = (c) => [`<a href="/christmas-events/${c.slug}">${mdEsc(deName(c.name))}</a>`, deName(c.name)];
  const adultOk = (c) => !c.fl.includes("little") && !/(?:bambin|laborator|lettur|bibliotec|biblioteca|burattin|babbo|befana|elf|chiesa|messa|caccia al tesoro|cartoni|frozen|paw patrol)/i.test(c.name) && !c.ty.includes("santa") && !c.ty.includes("story") && !c.ty.includes("crafts") && c.ty.some((t) => ["lights", "market", "show", "outing", "food"].includes(t));
  const ph = (c) => { const [h, t] = ln(c), w = mdWhenIt(c, today); return [`${h} (${w})`, `${t} (${w})`]; };
  const seen = new Set(), uniq = (c) => { const k = deName(c.name).toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; };
  const picks = cs.filter(adultOk).filter(uniq).sort((a, b) => (b.run - a.run) || (a.first < b.first ? -1 : 1)).slice(0, 4).map(ph);
  const free = cs.filter((c) => c.fl.includes("free") && adultOk(c) && c.ty.some((t) => ["lights", "market", "outing"].includes(t)));
  const fp = [...free.filter((c) => c.run), ...free.filter((c) => !c.run && c.first >= today).sort((a, b) => (a.first < b.first ? -1 : 1))].filter(uniq).slice(0, 4).map(ph);
  const qa = [], list = (xs, k) => itAnd(xs.map((x) => x[k]));
  if (picks.length >= 2) qa.push([`Cosa fare in coppia a Natale ${aV}?`, `Per un’uscita in due ${mdEsc(aV)} durante le feste: ${list(picks, 0)}. Ogni data è verificata sul sito dell’organizzatore, e ogni nome porta ai dettagli.`, `Per un’uscita in due ${aV} durante le feste: ${list(picks, 1)}. Ogni data è verificata sul sito dell’organizzatore.`]);
  if (fp.length >= 2) qa.push([`Quali eventi di Natale gratuiti ci sono ${aV} per una coppia?`, `${list(fp, 0)}: ${fp.length === 2 ? "entrambi gratuiti" : "tutti gratuiti"}, e ancora più belli quando fa buio.${html.includes('id="free-events"') ? ' <a href="#free-events">Vedi tutti gli eventi gratuiti</a>.' : ""}`, `${list(fp, 1)}: ${fp.length === 2 ? "entrambi gratuiti" : "tutti gratuiti"}, e ancora più belli quando fa buio.`]);
  return qa.length ? qa : null;
}
function mdIntroNl(html, path) {
  const city = mdCity(html); if (!city || city === "this city") return null;
  const [n, f] = pageCountsOf(html); if (!n) return null;
  const today = refToday(), yr = (html.match(/<title>[^<]*\b(20\d\d)\b/) || [])[1] || today.slice(0, 4), V = mdEsc(city), aV = "in " + V + mdNlAround(html, city);
  const has = (slug) => html.includes(`href="/christmas-events/${slug}"`), link = (slug, t) => (has(slug) ? `<a href="/christmas-events/${slug}">${t}</a>` : t);
  let hh = 0; for (const ch of city) hh = (hh * 31 + ch.charCodeAt(0)) >>> 0;
  const hook = [`December ${aV} heeft meer leuke uitjes dan één maand aankan.`, `Van Sinterklaas tot kerstmarkt en lichtjes: ${aV} is er deze december voor elk gezin iets te doen.`, `De feestmaand ${aV} zit vol uitjes waar kinderogen van gaan stralen.`][hh % 3];
  const nE = n === 1 ? "1 gecheckt kerstuitje" : `${n} gecheckte kerstuitjes`;
  const free = f === n ? (n === 1 ? "gratis" : "allemaal gratis") : f ? `waarvan ${f} gratis` : "";
  const lede = `<p class="rtt-post__lede">${hook} Deze gids zet alles op een rij: ${nE} ${aV} voor ${yr}${free ? ", " + free : ""}, met de kinderen, met het hele gezin of met z’n tweeën. We checken elke datum en elk detail op de website van de organisator, en elke kaart linkt daar direct naartoe.</p>`;
  const call = mdCardList(html), cl = call.filter((c) => (!c.last || c.last >= today));
  const chip = (t) => call.filter((c) => c.ty.includes(t)).length, any = (...ts) => call.filter((c) => ts.some((t) => c.ty.includes(t))).length, santa = chip("santa"), lights = any("lights", "parade"), show = chip("show"), market = any("market", "food"), kids = any("story", "crafts", "trains");
  const kidW = nlAnd([chip("story") ? "voorleesmomenten" : "", chip("crafts") ? "knutselmiddagen" : "", chip("trains") ? "treinritjes" : ""].filter(Boolean)) || "uitjes";
  const used = new Set();
  const ex = (ts, re, no) => { const c = cl.find((c) => c.slug && has(c.slug) && !used.has(c.slug) && !(no && no.test(c.name)) && ((re && re.test(c.name)) || c.ty.some((t) => ts.includes(t)))); if (!c) return ""; used.add(c.slug); return link(c.slug, mdEsc(mdText(c.name))); };
  const exK = ex(["santa", "story", "crafts", "trains"]), exF = ex(["lights", "parade", "show"]), exC = ex(["market", "lights"], /kerstmarkt|lichtjes|schaats|ijsbaan|concert|ballet|notenkraker/i, /kinder|knutsel|voorlees|sinterklaas|piet|kerstman|poppenkast|baby|peuter/i);
  const say = (k, x) => (x ? " " + [[`Een goed begin: ${x}.`, `Om mee te beginnen: ${x}.`, `Onze tip: ${x}.`], [`Niet missen: ${x}.`, `Zet in je agenda: ${x}.`, `Onze favoriet: ${x}.`], [`Ons idee: ${x}.`, `Nog een idee: ${x}.`, `Uitje voor twee: ${x}.`]][k][(hh + k) % 3] : "");
  const who = [
    santa || kids ? `<li><strong>Met de kinderen:</strong> ${santa ? `${santa === 1 ? "1 bevestigd bezoek" : santa + " bevestigde bezoeken"} van Sinterklaas of de Kerstman${kids ? `, en ook ${kidW}` : ""}` : `${kidW} voor de kleintjes`}.${say(0, exK)}</li>` : "",
    lights || show ? `<li><strong>Met het gezin:</strong> ${lights ? nlAnd([chip("lights") ? (chip("lights") === 1 ? "1 lichtjesroute" : `${chip("lights")} lichtjesroutes`) : "", chip("parade") ? (chip("parade") === 1 ? "1 optocht" : `${chip("parade")} optochten`) : ""].filter(Boolean)) : ""}${lights && show ? " en " : ""}${show ? `${show} ${show > 1 ? "kerstvoorstellingen" : "kerstvoorstelling"}` : ""}.${f ? f === n ? " Alles is gratis." : f === 1 ? " Eén van de uitjes is gratis." : f / n >= 0.4 ? " Veel uitjes zijn gratis." : " Een aantal uitjes is gratis." : ""}${say(1, exF)}</li>` : "",
    lights || show || market ? `<li><strong>Met z’n tweeën:</strong> ${nlAnd([market ? "de kerstmarkten" : "", chip("lights") ? "de lichtjes" : chip("parade") ? "de optochten" : "", show ? "de avondvoorstellingen" : ""].filter(Boolean))} ${[market, chip("lights") || chip("parade"), show].filter(Boolean).length > 1 ? "zijn mooie uitjes" : "is een mooi uitje"} voor twee.${say(2, exC)}</li>` : "",
  ].filter(Boolean).join("");
  const wk = path + "/this-weekend", hasFind = html.includes('id="find"'), hasPlan = html.includes('id="planner"'), hasMail = html.includes('id="weekly-emails"');
  const steps = [
    hasFind ? `<li class="rtt-how__f"><strong><a href="#find">Gebruik de filters</a></strong> om alleen te zien wat bij je past: Sinterklaas, gratis, voorlezen of dit weekend, of kies een plaats voor uitjes bij jou in de buurt.</li>` : "",
    mdHasWk(path) ? `<li><strong><a href="${wk}">Bekijk wat er vandaag en dit weekend te doen is</a></strong>, met tijden, het weer en wat je aantrekt.</li>` : "",
    `<li><strong>Open een uitje</strong> voor foto’s, prijzen, tijden en de route, en zet het met één tik in je agenda.</li>`,
    hasPlan ? `<li><strong><a href="#planner">Zie het hele seizoen in één oogopslag</a></strong> in de kerstkalender, van de eerste lichtjes tot de laatste voorstelling.</li>` : "",
    hasMail ? `<li><strong><a href="#weekly-emails">Krijg één e-mail per week</a></strong> met de beste nieuwe uitjes, het hele seizoen lang.</li>` : "",
  ].filter(Boolean).join("");
  const H = NL_HUB[nlCountry(path)];
  const more = [`<a href="${H[0]}">${H[1]} met kinderen</a>`, `<a href="/christmas-live-around-the-world">Kerst live over de hele wereld</a>`];
  const box = `<section class="rtt-how" aria-labelledby="rtt-how-h">${who ? `<ul class="rtt-how__who">${who}</ul>` : ""}<h2 class="rtt-how__h" id="rtt-how-h">Zo gebruik je deze gids</h2><ol class="rtt-how__steps">${steps}</ol>`
    + `<p class="rtt-how__more">Nog meer kerst: ${nlAnd(more)}.</p></section>`;
  return lede + box;
}
function mdAudienceNl(html) {
  const city = mdCity(html); if (!city || city === "this city") return html;
  const [n, f] = pageCountsOf(html); if (!n) return html;
  const oldT = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || "", yr = (oldT.match(/\b(20\d\d)\b/) || [])[1] || refToday().slice(0, 4);
  const cs = mdCardList(html).filter((c) => !c.last || c.last >= refToday()), mk = cs.filter((c) => c.ty.includes("market")).length;
  const loc = "nl-" + nlCountry(mdCanon(html)), BE = loc === "nl-BE", V = mdText(city), aV = "in " + V + mdNlAround(html, city), u = BE ? "uitstap" : "uitje", nS = n === 1 ? `1 ${u}` : `${n} ${u}${BE ? "pen" : "s"}`;
  const cands = [`Kerst met kinderen ${aV} ${yr}: ${nS}${f ? `, ${f} gratis` : ""}`, `Kerst met kinderen ${aV} ${yr}: ${nS}`, `Kerst ${aV} ${yr}: ${nS}`];
  const T = cands.find((x) => x.length <= 65) || cands[cands.length - 1];
  const H = `Kerst ${yr} ${aV}: uitjes met kinderen, voor het gezin en met z’n tweeën`;
  const ty = new Set(cs.flatMap((c) => c.ty));
  const what = [ty.has("santa") ? "Sinterklaas" : "", ty.has("market") ? "kerstmarkten" : "", ty.has("lights") ? "lichtjes" : "", ty.has("show") ? "voorstellingen" : "", ty.has("outing") ? "schaatsen" : "", ty.has("crafts") ? "knutselen" : ""].filter(Boolean);
  const lead = `Wat te doen met kerst ${aV}? ${n === 1 ? (BE ? "1 gecheckte uitstap" : "1 gecheckt uitje") : n + (BE ? " gecheckte uitstappen" : " gecheckte uitjes")} voor ${yr}${f ? f === n ? (n === 1 ? ", gratis" : ", allemaal gratis") : `, waarvan ${f} gratis` : ""}`;
  let D = "";
  for (let k = Math.min(what.length, 4); k >= 0 && !D; k--) { const x = `${lead}${k ? ": " + what.slice(0, k).join(", ") : ""}. Met de kinderen of met z’n tweeën.`; if (x.length <= 160) D = x; }
  if (!D) D = lead + ".";
  const e = mdEsc, oT = mdText(oldT);
  const H1 = /(<h1 class="entry-title[^"]*"[^>]*>)([\s\S]*?)(<\/h1>)/, oH = mdText(((html.match(H1) || [])[2] || "").replace(/<br\s*\/?>/g, " ")).replace(/\s+/g, " ").trim();
  const a = html.indexOf("</head>"); if (a < 0) return html;
  let head = html.slice(0, a), body = html.slice(a);
  head = head.replace(/<title>[^<]*<\/title>/, `<title>${e(T)}</title>`)
    .replace(/(<meta (?:property="og:title"|name="twitter:title"|itemprop="name") content=")[^"]*/g, (m, k) => k + e(T))
    .replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description"|itemprop="description") content=")[^"]*/g, (m, k) => k + e(D))
    .replace(/(<meta itemprop="headline" content=")[^"]*/, (m, k) => k + e(H))
    .replace(/(<html\b[^>]*\blang=")[^"]*"/, `$1${loc}"`).replace(/(<meta property="og:locale" content=")[^"]*"/, `$1${loc.replace("-", "_")}"`);
  if (!/property="og:locale"/.test(head)) head += `<meta property="og:locale" content="${loc.replace("-", "_")}">\n`;
  const sw = (x, a, b) => (a && a.length > 8 ? x.split(JSON.stringify(a).slice(1, -1)).join(JSON.stringify(b).slice(1, -1)) : x);
  // the page's structured data says Dutch, not English
  const fixLd = (x) => sw(sw(x, oT, T), oH, H).replace(/"inLanguage":"en(?:-[A-Z]{2})?"/g, `"inLanguage":"${loc}"`);
  head = head.replace(/(<script type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g, (m, x, j, y) => x + fixLd(j) + y);
  body = body.replace(/(<script type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g, (m, x, j, y) => x + fixLd(j) + y);
  body = body.replace(H1, (m, x, t, y) => x + e(H) + y)
    .replace(/(<a [^>]*class="blog-item-category[^"]*"[^>]*>)Christmas Events for Kids(<\/a>)/g, "$1Kerst met kinderen$2").replace(/(data-content-field="author">)Written by /, "$1Door ")
    .replace(/(<time class="dt-published[^"]*" datetime="(\d{4}-\d{2}-\d{2})"[^>]*>\s*<span>)[^<]*(<\/span>)/, (m, a, d, b) => a + mdShort(d) + " " + d.slice(0, 4) + b);
  return head + body;
}
function mdWhenNl(c, today) {
  const md = (d) => `${mdDate(d).getUTCDate()} ${NL_MOL[mdDate(d).getUTCMonth()]}`;
  if (c.run) return c.first > today ? `van ${md(c.first)} tot ${md(c.last)}` : `tot ${md(c.last)}`;
  const up = (c.dates || []).filter((d) => d >= today), nx = up[0] || c.first;
  return "op " + md(nx) + (up.length > 1 ? " en andere data" : "");
}
function mdCouplesFaqNl(html, path, today) {
  const city = mdCity(html); if (!city || city === "this city") return null;
  const aV = "in " + mdText(city), cs = mdCardList(html).filter((c) => c.slug && c.last >= today);
  const ln = (c) => [`<a href="/christmas-events/${c.slug}">${mdEsc(deName(c.name))}</a>`, deName(c.name)];
  const adultOk = (c) => !c.fl.includes("little") && !/(?:kinder|knutsel|voorlees|bieb|bibliotheek|peuter|baby|poppenkast|sinterklaas|\bsint\b|piet|kerstman|kerk|speurtocht|tekenfilm|frozen|paw patrol)/i.test(c.name) && !c.ty.includes("santa") && !c.ty.includes("story") && !c.ty.includes("crafts") && c.ty.some((t) => ["lights", "market", "show", "outing", "food"].includes(t));
  const ph = (c) => { const [h, t] = ln(c), w = mdWhenNl(c, today); return [`${h} (${w})`, `${t} (${w})`]; };
  const seen = new Set(), uniq = (c) => { const k = deName(c.name).toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; };
  const picks = cs.filter(adultOk).filter(uniq).sort((a, b) => (b.run - a.run) || (a.first < b.first ? -1 : 1)).slice(0, 4).map(ph);
  const free = cs.filter((c) => c.fl.includes("free") && adultOk(c) && c.ty.some((t) => ["lights", "market", "outing"].includes(t)));
  const fp = [...free.filter((c) => c.run), ...free.filter((c) => !c.run && c.first >= today).sort((a, b) => (a.first < b.first ? -1 : 1))].filter(uniq).slice(0, 4).map(ph);
  const qa = [], list = (xs, k) => nlAnd(xs.map((x) => x[k]));
  if (picks.length >= 2) qa.push([`Wat kun je met z’n tweeën doen met kerst ${aV}?`,
    `Voor een uitje met z’n tweeën ${mdEsc(aV)} in de feestdagen: ${list(picks, 0)}. Elke datum is gecheckt op de website van de organisator, en elke naam leidt naar de details.`,
    `Voor een uitje met z’n tweeën ${aV} in de feestdagen: ${list(picks, 1)}. Elke datum is gecheckt op de website van de organisator.`]);
  if (fp.length >= 2) qa.push([`Welke gratis kerstuitjes zijn er ${aV} voor twee?`,
    `${list(fp, 0)}: ${fp.length === 2 ? "allebei gratis" : "allemaal gratis"}, en op hun mooist als het donker wordt.${html.includes('id="free-events"') ? ' <a href="#free-events">Alle gratis uitjes bekijken</a>.' : ""}`,
    `${list(fp, 1)}: ${fp.length === 2 ? "allebei gratis" : "allemaal gratis"}, en op hun mooist als het donker wordt.`]);
  return qa.length ? qa : null;
}
function mdIntroDe(html, path) {
  const city = mdCity(html); if (!city || city === "this city") return null;
  const [n, f] = pageCountsOf(html); if (!n) return null;
  const today = refToday(), yr = (html.match(/<title>[^<]*\b(20\d\d)\b/) || [])[1] || today.slice(0, 4), V = mdEsc(city), aV = "in " + V + mdDeAround(html, city);
  const has = (slug) => html.includes(`href="/christmas-events/${slug}"`), link = (slug, t) => (has(slug) ? `<a href="/christmas-events/${slug}">${t}</a>` : t);
  let hh = 0; for (const ch of city) hh = (hh * 31 + ch.charCodeAt(0)) >>> 0;
  const hook = [`Weihnachten ${aV} hat mehr schöne Ausflüge, als ein einziger Dezember fassen kann.`, `Ob Weihnachtsmarkt, Lichterglanz oder Theater: Im Advent ist ${aV} für jede Familie etwas dabei.`, `Der Advent ${aV} steckt voller Ausflüge, die Kinderaugen leuchten lassen.`][hh % 3];
  const nE = n === 1 ? "1 geprüften Weihnachtsausflug" : `${n} geprüfte Weihnachtsausflüge`;
  const free = f === n ? (n === 1 ? "kostenlos" : "alle kostenlos") : f ? `davon ${f} kostenlos` : "";
  const lede = `<p class="rtt-post__lede">${hook} Dieser Führer sammelt alles: ${nE} ${aV} für ${yr}${free ? ", " + free : ""}, mit Kindern, als Familie oder zu zweit. Wir prüfen jeden Termin und jedes Detail auf der Seite des Veranstalters, und jede Karte verlinkt direkt dorthin.</p>`;
  const call = mdCardList(html), cl = call.filter((c) => (!c.last || c.last >= today));
  const chip = (t) => call.filter((c) => c.ty.includes(t)).length, any = (...ts) => call.filter((c) => ts.some((t) => c.ty.includes(t))).length, santa = chip("santa"), lights = any("lights", "parade"), show = chip("show"), market = any("market", "food"), kids = any("story", "crafts", "trains");
  const kidW = deAnd([chip("story") ? "Vorlesestunden" : "", chip("crafts") ? "Bastelaktionen" : "", chip("trains") ? "Bahnfahrten" : ""].filter(Boolean)) || "Ausflüge";
  const used = new Set();
  const ex = (ts, re, no) => { const c = cl.find((c) => c.slug && has(c.slug) && !used.has(c.slug) && !(no && no.test(c.name)) && ((re && re.test(c.name)) || c.ty.some((t) => ts.includes(t)))); if (!c) return ""; used.add(c.slug); return link(c.slug, mdEsc(mdText(c.name))); };
  const exK = ex(["santa", "story", "crafts", "trains"]), exF = ex(["lights", "parade", "show"]), exC = ex(["market", "lights"], /weihnachtsmarkt|christkindl|lichter|eislauf|eisbahn|konzert|ballett|nussknacker/i, /kinder|basteln|vorlese|nikolaus|weihnachtsmann|puppen|baby/i);
  const say = (k, x) => (x ? " " + [[`Ein guter Anfang: ${x}.`, `Zum Einstieg: ${x}.`, `Unser Tipp: ${x}.`], [`Nicht verpassen: ${x}.`, `Gleich vormerken: ${x}.`, `Unser Liebling: ${x}.`], [`Unsere Idee: ${x}.`, `Noch eine Idee: ${x}.`, `Ausflugsidee: ${x}.`]][k][(hh + k) % 3] : "");
  const who = [
    santa || kids ? `<li><strong>Mit Kindern:</strong> ${santa ? `${santa === 1 ? "1 bestätigter Termin" : santa + " bestätigte Termine"} ${deSanta("mit")}${kids ? `, dazu ${kidW}` : ""}` : `${kidW} für die Kleinen`}.${say(0, exK)}</li>` : "",
    lights || show ? `<li><strong>Als Familie:</strong> ${lights ? deAnd([chip("lights") ? (chip("lights") === 1 ? "1 Lichterspektakel" : `${chip("lights")} Lichterspektakel`) : "", chip("parade") ? (chip("parade") === 1 ? "1 Umzug" : `${chip("parade")} Umzüge`) : ""].filter(Boolean)) : ""}${lights && show ? " und " : ""}${show ? `${show} ${show > 1 ? "Weihnachtsaufführungen" : "Weihnachtsaufführung"}` : ""}.${f ? f === n ? " Alles ist kostenlos." : f === 1 ? " Einer der Ausflüge ist kostenlos." : f / n >= 0.4 ? " Viele Ausflüge sind kostenlos." : " Einige Ausflüge sind kostenlos." : ""}${say(1, exF)}</li>` : "",
    lights || show || market ? `<li><strong>Zu zweit:</strong> ${deAnd([market ? "die Weihnachtsmärkte" : "", chip("lights") ? "der Lichterglanz" : chip("parade") ? "die Umzüge" : "", show ? "die Abendvorstellungen" : ""].filter(Boolean))} ${[market, chip("lights") || chip("parade"), show].filter(Boolean).length > 1 ? "sind schöne Ausflüge" : "ist ein schöner Ausflug"} für zwei.${say(2, exC)}</li>` : "",
  ].filter(Boolean).join("");
  const wk = path + "/this-weekend", hasFind = html.includes('id="find"'), hasPlan = html.includes('id="planner"'), hasMail = html.includes('id="weekly-emails"');
  const steps = [
    hasFind ? `<li class="rtt-how__f"><strong><a href="#find">Nutzt die Filter</a></strong>, um nur zu sehen, was zu euch passt: ${deSanta("one")}, kostenlos, Vorlesen oder am Wochenende, oder wählt einen Ort für Ausflüge in eurer Nähe.</li>` : "",
    mdHasWk(path) ? `<li><strong><a href="${wk}">Seht, was heute und am Wochenende los ist</a></strong>, mit Uhrzeiten, Wetter und dem, was ihr anziehen solltet.</li>` : "",
    `<li><strong>Öffnet einen Ausflug</strong> für Fotos, Preise, Uhrzeiten und Anfahrt, und speichert ihn mit einem Tipp in eurem Kalender.</li>`,
    hasPlan ? `<li><strong><a href="#planner">Seht die ganze Saison auf einen Blick</a></strong> im Weihnachtskalender, vom ersten Lichterglanz bis zur letzten Vorstellung.</li>` : "",
    hasMail ? `<li><strong><a href="#weekly-emails">Bekommt eine E-Mail pro Woche</a></strong> mit den besten Neuheiten, die ganze Saison lang.</li>` : "",
  ].filter(Boolean).join("");
  const H = DE_HUB[deCountry(path)];
  const more = [`<a href="${H[0]}">${H[1]} mit Kindern</a>`, `<a href="${H[3]}">${H[4]}</a>`, `<a href="/christmas-live-around-the-world">Weihnachten live aus aller Welt</a>`];
  const box = `<section class="rtt-how" aria-labelledby="rtt-how-h">${who ? `<ul class="rtt-how__who">${who}</ul>` : ""}<h2 class="rtt-how__h" id="rtt-how-h">So nutzt ihr diesen Führer</h2><ol class="rtt-how__steps">${steps}</ol>`
    + `<p class="rtt-how__more">Noch mehr Weihnachten: ${deAnd(more)}.</p></section>`;
  return lede + box;
}
/* title, description and main heading in German search phrasing ("Weihnachten mit Kindern in Berlin 2026") */
function mdAudienceDe(html) {
  const city = mdCity(html); if (!city || city === "this city") return html;
  const [n, f] = pageCountsOf(html); if (!n) return html;
  const oldT = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || "", yr = (oldT.match(/\b(20\d\d)\b/) || [])[1] || refToday().slice(0, 4);
  const cs = mdCardList(html).filter((c) => !c.last || c.last >= refToday()), mk = cs.filter((c) => c.ty.includes("market")).length;
  const V = mdText(city), aV = "in " + V + mdDeAround(html, city), nS = n === 1 ? "1 Ausflug" : `${n} Ausflüge`;
  const cands = mk ? [`Weihnachten mit Kindern ${aV} ${yr}: ${nS} & Weihnachtsmärkte`, `Weihnachten mit Kindern ${aV} ${yr}: ${nS}`, `Weihnachten ${aV} ${yr}: ${nS}`]
    : [`Weihnachten mit Kindern ${aV} ${yr}: ${n === 1 ? "1 Ausflugstipp" : n + " Ausflugstipps"}`, `Weihnachten mit Kindern ${aV} ${yr}: ${nS}`, `Weihnachten ${aV} ${yr}: ${nS}`];
  const T = cands.find((x) => x.length <= 65) || cands[cands.length - 1];
  const H = `Weihnachten ${yr} ${aV}: Ausflüge mit Kindern, für Familien und Paare`;
  const ty = new Set(cs.flatMap((c) => c.ty));
  const what = [ty.has("market") ? "Weihnachtsmärkte" : "", ty.has("lights") ? "Lichterglanz" : "", ty.has("show") ? "Theater" : "", ty.has("santa") ? "Nikolaus" : "", ty.has("parade") ? "Umzüge" : "", ty.has("crafts") ? "Basteln" : ""].filter(Boolean);
  const lead = `Was tun an Weihnachten ${aV}? ${n === 1 ? "1 geprüfter Ausflug" : n + " geprüfte Ausflüge"} für ${yr}${f ? f === n ? (n === 1 ? ", kostenlos" : ", alle kostenlos") : `, davon ${f} kostenlos` : ""}`;
  let D = "";
  for (let k = Math.min(what.length, 4); k >= 0 && !D; k--) { const x = `${lead}${k ? ": " + what.slice(0, k).join(", ") : ""}. Mit Kindern oder zu zweit.`; if (x.length <= 160) D = x; }
  if (!D) D = lead + ".";
  const e = mdEsc, oT = mdText(oldT), loc = "de-" + deCountry(mdCanon(html));
  const H1 = /(<h1 class="entry-title[^"]*"[^>]*>)([\s\S]*?)(<\/h1>)/, oH = mdText(((html.match(H1) || [])[2] || "").replace(/<br\s*\/?>/g, " ")).replace(/\s+/g, " ").trim();
  const a = html.indexOf("</head>"); if (a < 0) return html;
  let head = html.slice(0, a), body = html.slice(a);
  head = head.replace(/<title>[^<]*<\/title>/, `<title>${e(T)}</title>`)
    .replace(/(<meta (?:property="og:title"|name="twitter:title"|itemprop="name") content=")[^"]*/g, (m, k) => k + e(T))
    .replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description"|itemprop="description") content=")[^"]*/g, (m, k) => k + e(D))
    .replace(/(<meta itemprop="headline" content=")[^"]*/, (m, k) => k + e(H))
    .replace(/(<html\b[^>]*\blang=")[^"]*"/, `$1${loc}"`).replace(/(<meta property="og:locale" content=")[^"]*"/, `$1${loc.replace("-", "_")}"`);
  if (!/property="og:locale"/.test(head)) head += `<meta property="og:locale" content="${loc.replace("-", "_")}">\n`;
  const sw = (x, a, b) => (a && a.length > 8 ? x.split(JSON.stringify(a).slice(1, -1)).join(JSON.stringify(b).slice(1, -1)) : x);
  const fixLd = (x) => sw(sw(x, oT, T), oH, H);
  head = head.replace(/(<script type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g, (m, x, j, y) => x + fixLd(j) + y);
  body = body.replace(/(<script type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g, (m, x, j, y) => x + fixLd(j) + y);
  body = body.replace(H1, (m, x, t, y) => x + e(H) + y)
    .replace(/(<a [^>]*class="blog-item-category[^"]*"[^>]*>)Christmas Events for Kids(<\/a>)/g, "$1Weihnachten mit Kindern$2").replace(/(data-content-field="author">)Written by /, "$1Von ")
    .replace(/(<time class="dt-published[^"]*" datetime="(\d{4}-\d{2}-\d{2})"[^>]*>\s*<span>)[^<]*(<\/span>)/, (m, a, d, b) => a + mdShort(d) + " " + d.slice(0, 4) + b);
  return head + body;
}
function mdIntroFr(html, path) {
  const city = mdCity(html); if (!city || city === "this city") return null;
  const [n, f] = pageCountsOf(html); if (!n) return null;
  const today = refToday(), yr = (html.match(/<title>[^<]*\b(20\d\d)\b/) || [])[1] || today.slice(0, 4), aV = mdEsc(frA(city)) + mdFrAround(html, city);
  const has = (slug) => html.includes(`href="/christmas-events/${slug}"`), link = (slug, t) => (has(slug) ? `<a href="/christmas-events/${slug}">${t}</a>` : t);
  const hook = mdFrHook(html, city, today) || `Noël ${aV} réserve plus de belles sorties qu’un seul mois de décembre ne peut en contenir.`;
  const nE = n === 1 ? "1 sortie de Noël vérifiée" : `${n} sorties de Noël vérifiées`;
  const free = f === n ? (n === 1 ? "et elle est gratuite" : "toutes gratuites") : f ? `dont ${f} gratuite${f > 1 ? "s" : ""}` : "";
  const lede = `<p class="rtt-post__lede">${hook} Ce guide rassemble tout : ${nE} ${aV} pour ${yr}${free ? ", " + free : ""}, à faire avec les enfants, en famille ou en amoureux. Nous vérifions chaque date et chaque détail sur le site de l’organisateur, et chaque fiche renvoie directement vers lui.</p>`;
  const call = mdCardList(html), cl = call.filter((c) => (!c.last || c.last >= today));
  const chip = (t) => call.filter((c) => c.ty.includes(t)).length, any = (...ts) => call.filter((c) => ts.some((t) => c.ty.includes(t))).length, santa = chip("santa"), lights = any("lights", "parade"), show = chip("show"), market = any("market", "food"), kids = any("story", "crafts", "trains");
  const kidW = frAnd([chip("story") ? "des contes" : "", chip("crafts") ? "des ateliers" : "", chip("trains") ? "des petits trains" : ""].filter(Boolean)) || "des sorties";
  const used = new Set([...hook.matchAll(/href="\/christmas-events\/([a-z0-9-]+)"/g)].map((m) => m[1]));
  const ex = (ts, re, no) => { const c = cl.find((c) => c.slug && has(c.slug) && !used.has(c.slug) && !(no && no.test(c.name)) && ((re && re.test(c.name)) || c.ty.some((t) => ts.includes(t)))); if (!c) return ""; used.add(c.slug); return link(c.slug, mdEsc(frName(c.name))); };
  const exK = ex(["santa", "story", "crafts", "trains"]), exF = ex(["lights", "parade", "show"]), exC = ex(["market", "lights"], /march[ée] de no|illumin|patin|concert|ballet|casse-noisette|f[ée]erie/i, /braderie|bourse|vide-grenier|jouet|enfant|jeune public|atelier|conte|lutin|p[èe]re no[ëe]l|marionnette|b[ée]b[ée]/i);
  let hh = 0; for (const ch of city) hh = (hh * 31 + ch.charCodeAt(0)) >>> 0;
  const say = (k, x) => (x ? " " + [[`Pour commencer : ${x}.`, `Un bon début : ${x}.`, `À tester : ${x}.`], [`À ne pas manquer : ${x}.`, `À noter dans l’agenda : ${x}.`, `Coup de cœur : ${x}.`], [`Notre idée : ${x}.`, `Autre idée : ${x}.`, `Idée de sortie : ${x}.`]][k][(hh + k) % 3] : "");
  const who = [
    santa || kids ? `<li><strong>Avec les enfants :</strong> ${santa ? `${santa === 1 ? "1 rendez-vous confirmé" : santa + " rendez-vous confirmés"} avec le père Noël${kids ? `, mais aussi ${kidW}` : ""}` : `${kidW} pensés pour les petits`}.${say(0, exK)}</li>` : "",
    lights || show ? `<li><strong>En famille :</strong> ${lights ? frAnd([chip("lights") ? (chip("lights") === 1 ? "1 illumination" : `${chip("lights")} illuminations`) : "", chip("parade") ? (chip("parade") === 1 ? "1 parade" : `${chip("parade")} parades`) : ""].filter(Boolean)) + (lights === 1 ? " confirmée" : " confirmées") : ""}${lights && show ? ", et " : ""}${show ? `${show} spectacle${show > 1 ? "s" : ""} de Noël` : ""}.${f ? f === n ? " Tout est gratuit." : f === 1 ? " L’une des sorties est gratuite." : f / n >= 0.4 ? " Beaucoup de sorties sont gratuites." : " Certaines sorties sont gratuites." : ""}${say(1, exF)}</li>` : "",
    lights || show || market ? `<li><strong>En amoureux :</strong> ${frAnd([market ? "les marchés de Noël" : "", chip("lights") ? "les illuminations" : chip("parade") ? "les parades" : "", show ? "les spectacles du soir" : ""].filter(Boolean))} ${[market, chip("lights") || chip("parade"), show].filter(Boolean).length > 1 ? "font de jolies sorties" : "font une jolie sortie"} à deux.${say(2, exC)}</li>` : "",
  ].filter(Boolean).join("");
  const wk = path + "/this-weekend", hasFind = html.includes('id="find"'), hasPlan = html.includes('id="planner"'), hasMail = html.includes('id="weekly-emails"');
  const steps = [
    hasFind ? `<li class="rtt-how__f"><strong><a href="#find">Utilisez les filtres</a></strong> pour ne garder que ce qui vous convient : père Noël, gratuit, contes ou ce week-end, ou choisissez une ville pour trouver les sorties de Noël près de chez vous.</li>` : "",
    mdHasWk(path) ? `<li><strong><a href="${wk}">Découvrez le programme du jour et du week-end</a></strong>, avec les horaires, la météo et la tenue à prévoir.</li>` : "",
    `<li><strong>Ouvrez une sortie</strong> pour voir les photos, les tarifs, les horaires et l’accès, puis ajoutez-la à votre agenda en un clic.</li>`,
    hasPlan ? `<li><strong><a href="#planner">Voyez toute la saison d’un coup d’œil</a></strong> sur le calendrier de Noël, de la première illumination au dernier spectacle.</li>` : "",
    hasMail ? `<li><strong><a href="#weekly-emails">Recevez un e-mail par semaine</a></strong> avec les meilleures nouveautés, toute la saison.</li>` : "",
  ].filter(Boolean).join("");
  const eve = `/messes-de-noel-france/${mdFrSlug(path)}-fr`, hasEve = !!(frC().eve && MD_SV && MD_SV.cities && MD_SV.cities[eve]);
  const more = [`<a href="${frC().hub}">${frC().all}</a>`, !frC().eve ? "" : hasEve ? `<a href="${eve}">les messes de Noël ${aV}</a>` : `<a href="/messes-de-noel-france/france">les messes de Noël en France</a>`, `<a href="/christmas-live-around-the-world">Noël en direct dans le monde entier</a>`];
  const box = `<section class="rtt-how" aria-labelledby="rtt-how-h">${who ? `<ul class="rtt-how__who">${who}</ul>` : ""}<h2 class="rtt-how__h" id="rtt-how-h">Comment utiliser ce guide</h2><ol class="rtt-how__steps">${steps}</ol>`
    + `<p class="rtt-how__more">Encore plus de Noël : ${frAnd(more)}.</p></section>`;
  return frTypo(lede + box);
}
/* title, description, main heading and section headings, in French */
function mdAudienceFr(html) {
  const city = mdCity(html); if (!city || city === "this city") return html;
  const [n, f] = pageCountsOf(html); if (!n) return html;
  const oldT = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || "", yr = (oldT.match(/\b(20\d\d)\b/) || [])[1] || refToday().slice(0, 4);
  const cs = mdCardList(html).filter((c) => !c.last || c.last >= refToday()), mk = cs.filter((c) => c.ty.includes("market")).length;
  const V = mdText(city), aV = frA(V) + mdFrAround(html, city), nS = n === 1 ? "1 sortie" : `${n} sorties`;
  const cands = mk ? [`Noël ${aV} ${yr} en famille : ${nS} et ${mk > 1 ? "marchés" : "marché"} de Noël`, `Noël ${aV} ${yr} : ${nS} et ${mk > 1 ? "marchés" : "marché"} de Noël`, `Noël ${aV} ${yr} en famille : ${nS}`, `Noël ${aV} ${yr} : ${nS}`]
    : [`Que faire à Noël ${aV} en ${yr} ? ${nS} en famille et en amoureux`, `Que faire à Noël ${aV} en ${yr} ? ${nS} en famille`, `Noël ${aV} ${yr} : ${nS} en famille`, `Noël ${aV} ${yr} : que faire en famille`];
  const T = frTypo(cands.find((x) => x.length <= 65) || cands[cands.length - 1]);
  const H = frTypo(`Noël ${yr} ${aV} : que faire avec les enfants, en famille ou en amoureux`);
  const ty = new Set(cs.flatMap((c) => c.ty));
  const what = [ty.has("market") ? "marchés de Noël" : "", ty.has("lights") ? "illuminations" : "", ty.has("show") ? "spectacles" : "", ty.has("santa") ? "père Noël" : "", ty.has("parade") ? "parades" : "", ty.has("crafts") ? "ateliers" : ""].filter(Boolean);
  const lead = `Que faire à Noël ${aV} ? ${n === 1 ? "1 sortie vérifiée" : n + " sorties vérifiées"} pour ${yr}${f ? f === n ? (n === 1 ? ", gratuite" : ", toutes gratuites") : `, dont ${f} gratuite${f > 1 ? "s" : ""}` : ""}`;
  let D = "";
  for (let k = Math.min(what.length, 4); k >= 0 && !D; k--) { const x = `${lead}${k ? " : " + what.slice(0, k).join(", ") : ""}. En famille ou à deux.`; if (x.length <= 160) D = x; }
  if (!D) D = lead + ".";
  D = frTypo(D);
  const e = mdEsc, oT = mdText(oldT);
  const H1 = /(<h1 class="entry-title[^"]*"[^>]*>)([\s\S]*?)(<\/h1>)/, oH = mdText(((html.match(H1) || [])[2] || "").replace(/<br\s*\/?>/g, " ")).replace(/\s+/g, " ").trim();
  const a = html.indexOf("</head>"); if (a < 0) return html;
  let head = html.slice(0, a), body = html.slice(a);
  head = head.replace(/<title>[^<]*<\/title>/, `<title>${e(T)}</title>`)
    .replace(/(<meta (?:property="og:title"|name="twitter:title"|itemprop="name") content=")[^"]*/g, (m, k) => k + e(T))
    .replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description"|itemprop="description") content=")[^"]*/g, (m, k) => k + e(D))
    .replace(/(<meta itemprop="headline" content=")[^"]*/, (m, k) => k + e(H))
    .replace(/(<html\b[^>]*\blang=")[^"]*"/, `$1${MD_LOC}"`).replace(/(<meta property="og:locale" content=")[^"]*"/, `$1${MD_LOC.replace("-", "_")}"`);
  if (!/property="og:locale"/.test(head)) head += `<meta property="og:locale" content="${MD_LOC.replace("-", "_")}">\n`;
  const sw = (x, a, b) => (a && a.length > 8 ? x.split(JSON.stringify(a).slice(1, -1)).join(JSON.stringify(b).slice(1, -1)) : x);
  const fixLd = (x) => sw(sw(x, oT, T), oH, H);
  head = head.replace(/(<script type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g, (m, x, j, y) => x + fixLd(j) + y);
  body = body.replace(/(<script type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g, (m, x, j, y) => x + fixLd(j) + y);
  body = body.replace(H1, (m, x, t, y) => x + e(H) + y)
    .replace(/(<h2[^>]*>)([^<]*?)Noël avec les enfants ((?:à|au|aux) [^<:]{2,40}?)\s*:\s*les questions des parents/, (m, x, pre, c) => `${x}${pre}Noël ${c} : <em>les questions des familles</em>`)
    .replace(/(<a [^>]*class="blog-item-category[^"]*"[^>]*>)Christmas Events for Kids(<\/a>)/g, "$1Noël avec les enfants$2").replace(/(data-content-field="author">)Written by /, "$1Par ")
    .replace(/(<time class="dt-published[^"]*" datetime="(\d{4}-\d{2}-\d{2})"[^>]*>\s*<span>)[^<]*(<\/span>)/, (m, a, d, b) => a + mdShort(d) + " " + d.slice(0, 4) + b).replace(/<span>\d+ min de lecture<\/span>/, "");
  return head + body;
}
/* the couples questions, in French ("idées de sorties en amoureux à Noël") */
function mdWhenDe(c, today) {
  const md = (d) => `${mdDate(d).getUTCDate()}. ${deMol()[mdDate(d).getUTCMonth()]}`;
  if (c.run) return c.first > today ? `vom ${md(c.first)} bis ${md(c.last)}` : `bis ${md(c.last)}`;
  const up = (c.dates || []).filter((d) => d >= today), nx = up[0] || c.first;
  return "am " + md(nx) + (up.length > 1 ? " und weiteren Terminen" : "");
}
function deName(n) { n = mdText(String(n || "")).replace(/\s*\([^)]*\)\s*$/, "").replace(/\s+[-–—]\s+.*$/, "").replace(/ /g, " ").trim(); const k = n.search(/:\s/); return k > 12 ? n.slice(0, k).trim() : n; }
/* the couples questions, in German ("Weihnachten zu zweit") */
function mdCouplesFaqDe(html, path, today) {
  const city = mdCity(html); if (!city || city === "this city") return null;
  const aV = "in " + mdText(city), cs = mdCardList(html).filter((c) => c.slug && c.last >= today);
  const ln = (c) => [`<a href="/christmas-events/${c.slug}">${mdEsc(deName(c.name))}</a>`, deName(c.name)];
  const adultOk = (c) => !c.fl.includes("little") && !/(?:kinder|basteln|bastel|vorlese|bibliothek|bücherei|kita|krabbel|baby|puppen|marionett|kasperl|nikolaus|weihnachtsmann|wichtel|gottesdienst|kirche|flohmarkt|lauf|rallye|schatzsuche|zeichentrick|eiskönigin|paw patrol)/i.test(c.name) && !c.ty.includes("santa") && !c.ty.includes("story") && !c.ty.includes("crafts") && c.ty.some((t) => ["lights", "market", "show", "outing", "food"].includes(t));
  const ph = (c) => { const [h, t] = ln(c), w = mdWhenDe(c, today); return [`${h} (${w})`, `${t} (${w})`]; };
  const seen = new Set(), uniq = (c) => { const k = deName(c.name).toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; };
  const picks = cs.filter(adultOk).filter(uniq).sort((a, b) => (b.run - a.run) || (a.first < b.first ? -1 : 1)).slice(0, 4).map(ph);
  const free = cs.filter((c) => c.fl.includes("free") && adultOk(c) && c.ty.some((t) => ["lights", "market", "outing"].includes(t)));
  const fp = [...free.filter((c) => c.run), ...free.filter((c) => !c.run && c.first >= today).sort((a, b) => (a.first < b.first ? -1 : 1))].filter(uniq).slice(0, 4).map(ph);
  const qa = [], list = (xs, k) => deAnd(xs.map((x) => x[k]));
  if (picks.length >= 2) qa.push([`Was können Paare an Weihnachten ${aV} unternehmen?`,
    `Für einen Ausflug zu zweit ${mdEsc(aV)} in der Weihnachtszeit: ${list(picks, 0)}. Jeder Termin ist auf der Seite des Veranstalters geprüft, und jeder Name führt zu den Details.`,
    `Für einen Ausflug zu zweit ${aV} in der Weihnachtszeit: ${list(picks, 1)}. Jeder Termin ist auf der Seite des Veranstalters geprüft.`]);
  if (fp.length >= 2) qa.push([`Welche kostenlosen Weihnachtsausflüge gibt es ${aV} zu zweit?`,
    `${list(fp, 0)}: ${fp.length === 2 ? "beide sind kostenlos" : "alle sind kostenlos"}, und am schönsten sind sie, wenn es dunkel wird.${html.includes('id="free-events"') ? ' <a href="#free-events">Alle kostenlosen Ausflüge ansehen</a>.' : ""}`,
    `${list(fp, 1)}: ${fp.length === 2 ? "beide sind kostenlos" : "alle sind kostenlos"}, und am schönsten sind sie, wenn es dunkel wird.`]);
  return qa.length ? qa : null;
}
function mdCouplesFaqFr(html, path, today) {
  const city = mdCity(html); if (!city || city === "this city") return null;
  const aV = frA(mdText(city)), cs = mdCardList(html).filter((c) => c.slug && c.last >= today);
  const ln = (c) => [`<a href="/christmas-events/${c.slug}">${mdEsc(frName(c.name))}</a>`, frName(c.name)];
  const adultOk = (c) => !c.fl.includes("little") && !/(?:atelier|lecture|conte|biblioth|m[ée]diath|bricolage|tout-petits|messe|[ée]glise|jeune public|enfant|b[ée]b[ée]|marionnette|lutin|p[èe]re no[ëe]l|braderie|bourse|vide-grenier|course|kart|go-kart|chasse au tr[ée]sor|dessin anim|mulan|reine des neiges|la pat)/i.test(c.name) && !c.ty.includes("santa") && !c.ty.includes("story") && !c.ty.includes("crafts") && c.ty.some((t) => ["lights", "market", "show", "outing", "food"].includes(t));
  const verb = () => "";
  const ph = (c, v) => { const [h, t] = ln(c), w = mdWhenFr(c, today); return [`${v}${h} (${w})`, `${v}${t} (${w})`]; };
  const seen = new Set(), uniq = (c) => { const k = frName(c.name).toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; };
  const picks = cs.filter(adultOk).filter(uniq).sort((a, b) => (b.run - a.run) || (a.first < b.first ? -1 : 1)).slice(0, 4).map((c) => ph(c, verb(c)));
  const free = cs.filter((c) => c.fl.includes("free") && adultOk(c) && c.ty.some((t) => ["lights", "market", "outing"].includes(t)));
  const fp = [...free.filter((c) => c.run), ...free.filter((c) => !c.run && c.first >= today).sort((a, b) => (a.first < b.first ? -1 : 1))].filter(uniq).slice(0, 4).map((c) => ph(c, ""));
  const qa = [], list = (xs, k) => frAnd(xs.map((x) => x[k]));
  if (picks.length >= 2) qa.push([`Que faire en amoureux à Noël ${aV} ?`,
    `Pour une sortie à deux ${mdEsc(aV)} pendant les fêtes : ${list(picks, 0)}. Chaque date est vérifiée sur le site de l’organisateur, et chaque nom mène aux détails.`,
    `Pour une sortie à deux ${aV} pendant les fêtes : ${list(picks, 1)}. Chaque date est vérifiée sur le site de l'organisateur.`]);
  if (fp.length >= 2) qa.push([`Quelles sorties de Noël gratuites faire à deux ${aV} ?`,
    `${frCap(list(fp, 0))} : ${fp.length === 2 ? "les deux sont gratuits" : "tous sont gratuits"}, et la plupart sont encore plus beaux à la nuit tombée.${html.includes('id="free-events"') ? ' <a href="#free-events">Voir toutes les sorties gratuites</a>.' : ""}`,
    `${frCap(list(fp, 1))} : ${fp.length === 2 ? "les deux sont gratuits" : "tous sont gratuits"}, et la plupart sont encore plus beaux à la nuit tombée.`]);
  return qa.length ? qa.map((q) => q.map(frTypo)) : null;
}
/* owner request (Nov 30 2026): couples questions in the city FAQ ("Christmas date ideas" searches). Answers come from
   the cards on the page, so every date is the page's own and past events drop out by themselves. MD_COUPLES lists
   hand-picked date ideas per city ({a} is the event's link); any city without a list gets picks from its cards. */
var MD_COUPLES = {
  "/christmas-events/new-york-ny": [
    ["the-rink-at-rockefeller-center-ice-skating-new-york-ny", "skate under the tree at {a}", "The Rink at Rockefeller Center"],
    ["bank-of-america-winter-village-at-bryant-park-new-york-ny", "browse the holiday shops with a hot chocolate at {a}", "Bryant Park’s Winter Village"],
    ["shine-bright-at-hudson-yards-and-vessel-holiday-lighting-ceremony-new-york-ny", "walk the lights at {a}", "Hudson Yards"],
    ["christmas-tree-and-neapolitan-baroque-creche-new-york-ny", "see the Met’s {a}", "Christmas tree and Baroque crèche"],
    ["george-balanchines-the-nutcracker-new-york-ny", "dress up for {a}", "George Balanchine’s The Nutcracker"],
    ["christmas-spectacular-starring-the-radio-city-rockettes-new-york-ny", "catch the {a}", "Radio City Rockettes"],
  ],
  "/christmas-events/los-angeles-ca": [
    ["nightly-snowfall-at-the-grove-los-angeles-ca", "stroll under the nightly snowfall at {a}", "The Grove"],
    ["pershing-square-holiday-ice-rink-los-angeles-ca", "skate downtown at {a}", "Pershing Square’s ice rink"],
    ["nighttales-at-the-natural-history-museum-los-angeles-ca", "wander the lantern-lit gardens at {a}", "NightTales"],
    ["enchanted-forest-of-light-la-canada-flintridge-ca", "walk the {a} at Descanso Gardens", "Enchanted Forest of Light"],
    ["swiss-winter-village-at-santa-monica-pier-ca", "warm up with fondue at the {a}", "Swiss Winter Village on Santa Monica Pier"],
  ],
  "/christmas-events/chicago-il": [
    ["christkindlmarket-chicago-il", "share mulled wine at the {a}", "Christkindlmarket"],
    ["mccormick-tribune-ice-rink-chicago-il", "skate beside the Bean at the {a}", "McCormick Tribune Ice Rink"],
    ["illumination-tree-lights-at-the-morton-arboretum-chicago-il", "walk {a}", "Illumination at The Morton Arboretum"],
    ["holiday-afternoon-tea-with-santa-at-the-peninsula-chicago-il", "book {a}", "holiday afternoon tea at The Peninsula"],
    ["a-christmas-carol-chicago-il", "see the Goodman’s {a}", "A Christmas Carol"],
  ],
  "/christmas-events/houston-tx": [
    ["galaxy-lights-at-space-center-houston-tx", "walk the {a}", "Galaxy Lights at Space Center Houston"],
    ["ice-rink-at-discovery-green-houston-tx", "skate under the skyline at {a}", "Discovery Green"],
    ["uptown-houston-holiday-lights-on-post-oak-boulevard-tx", "drive or stroll the {a}", "holiday lights on Post Oak Boulevard"],
    ["a-christmas-carol-at-alley-theatre-houston-tx", "see {a}", "A Christmas Carol at the Alley Theatre"],
    ["winter-wonderlawn-at-post-houston-tx", "go to {a}", "Winter Wonderlawn at POST Houston"],
  ],
  "/christmas-events/phoenix-az": [
    ["las-noches-de-las-luminarias-phoenix-az", "walk {a}", "Las Noches de las Luminarias"],
    ["jingle-at-jw-marriott-phoenix-desert-ridge-az", "go to {a}", "Jingle at Desert Ridge"],
    ["zoolights-phoenix-az", "stroll {a}", "ZooLights"],
    ["phoenix-ballet-the-nutcracker-az", "dress up for {a}", "Phoenix Ballet’s The Nutcracker"],
  ],
  "/christmas-events/philadelphia-pa": [
    ["christmas-village-in-philadelphia-pa", "sip glühwein at {a}", "Christmas Village"],
    ["rothman-orthopaedics-ice-rink-and-wintergarden-at-dilworth-park-philadelphia-pa", "skate by City Hall at {a}", "Dilworth Park"],
    ["independence-blue-cross-riverrink-winterfest-philadelphia-pa", "warm up by the fire pits at {a}", "RiverRink Winterfest"],
    ["luminature-philadelphia-pa", "walk {a} at the Philadelphia Zoo", "LumiNature"],
    ["cirque-du-soleil-twas-the-night-before-philadelphia-pa", "see {a}", "Cirque du Soleil’s ’Twas the Night Before"],
  ],
  "/christmas-events/san-antonio-tx": [
    ["holiday-lights-on-the-river-walk-san-antonio-tx", "walk {a}", "the River Walk under the lights"],
    ["ford-holiday-boat-caroling-on-the-san-antonio-river-walk-tx", "take a {a}", "caroling boat ride on the river"],
    ["illuminate-presented-by-h-e-b-san-antonio-tx", "see {a}", "Illuminate at the Botanical Garden"],
    ["ice-skating-at-holidays-at-the-rock-san-antonio-tx", "skate at {a}", "Holidays at The Rock"],
    ["pearl-holiday-night-markets-san-antonio-tx", "shop the {a}", "Pearl Holiday Night Markets"],
  ],
  "/christmas-events/san-diego-ca": [
    ["swiss-winter-village-at-liberty-station-san-diego-ca", "share fondue at the {a}", "Swiss Winter Village at Liberty Station"],
    ["rady-childrens-ice-rink-at-liberty-station-san-diego-ca", "skate under the palms at {a}", "Liberty Station’s ice rink"],
    ["san-diego-bay-parade-of-lights-ca", "watch the {a} from the waterfront", "Bay Parade of Lights"],
    ["christmas-in-old-town-at-fiesta-de-reyes-san-diego-ca", "stroll {a}", "Christmas in Old Town"],
    ["jungle-bells-at-the-san-diego-zoo-ca", "see {a}", "Jungle Bells at the San Diego Zoo"],
  ],
  "/christmas-events/dallas-tx": [
    ["holiday-at-the-arboretum-the-12-days-of-christmas-one-final-chorus-dallas-tx", "walk {a}", "the 12 Days of Christmas at the Arboretum"],
    ["christmas-at-the-anatole-at-hilton-anatole-dallas-tx", "go to {a}", "Christmas at the Anatole"],
    ["a-christmas-carol-at-the-wyly-theatre-dallas-tx", "see {a}", "A Christmas Carol at the Wyly"],
    ["dallas-zoo-lights-tx", "stroll {a}", "Dallas Zoo Lights"],
    ["cirque-musica-holiday-wonderland-at-the-winspear-opera-house-dallas-tx", "catch {a}", "Cirque Musica at the Winspear"],
  ],
  "/christmas-events/fort-worth-tx": [
    ["stockyards-rodeo-rink-fort-worth-tx", "skate at the {a}", "Stockyards Rodeo Rink"],
    ["christmas-in-the-garden-fort-worth-tx", "walk {a}", "Christmas in the Garden"],
    ["ice-featuring-harry-potter-and-lone-star-christmas-at-gaylord-texan-grapevine-tx", "bundle up for {a}", "ICE! at the Gaylord Texan"],
    ["holiday-in-the-park-at-six-flags-over-texas-fort-worth-tx", "ride the lights at {a}", "Holiday in the Park"],
  ],
  "/christmas-events/jacksonville-fl": [
    ["jax-artist-walk-on-ice-jacksonville-fl", "skate at {a}", "Artist Walk on Ice"],
    ["zoolights-jacksonville-fl", "stroll {a}", "ZOOLights"],
    ["24th-annual-gingerbread-extravaganza-jacksonville-fl", "see the {a}", "Gingerbread Extravaganza"],
    ["first-coast-nutcracker-jacksonville-fl", "dress up for {a}", "the First Coast Nutcracker"],
  ],
  "/christmas-events/austin-tx": [
    ["austin-trail-of-lights-tx", "walk the {a}", "Trail of Lights"],
    ["lake-austin-lights-holiday-boat-ride-at-hula-hut-tx", "take the {a}", "Lake Austin lights boat ride"],
    ["ice-rink-at-the-long-center-austin-tx", "skate with a skyline view at the {a}", "Long Center’s ice rink"],
    ["armadillo-christmas-bazaar-austin-tx", "shop live music and local art at the {a}", "Armadillo Christmas Bazaar"],
    ["luminations-austin-tx", "see {a} at the Wildflower Center", "Luminations"],
  ],
  "/christmas-events/san-jose-ca": [
    ["christmas-in-the-park-downtown-park-experience-san-jose-ca", "walk {a}", "Christmas in the Park"],
    ["snow-showers-at-santana-row-san-jose-ca", "catch the {a}", "snow showers at Santana Row"],
    ["willow-glen-christmas-lights-pedicab-tours-san-jose-ca", "take a {a}", "pedicab lights tour in Willow Glen"],
    ["the-original-san-jose-nutcracker-ca", "see {a}", "the Original San Jose Nutcracker"],
  ],
  "/christmas-events/charlotte-nc": [
    ["carolina-holiday-light-spectacular-charlotte-nc", "drive through the {a}", "Carolina Holiday Light Spectacular"],
    ["light-the-knights-festival-charlotte-nc", "go to the {a}", "Light the Knights Festival"],
    ["winterfest-charlotte-nc", "skate at {a}", "WinterFest"],
    ["uptown-holiday-market-charlotte-nc", "shop the {a}", "Uptown Holiday Market"],
  ],
  "/christmas-events/columbus-oh": [
    ["wanderlights-in-downtown-columbus-oh", "walk {a}", "Wanderlights downtown"],
    ["conservatory-aglow-columbus-oh", "see {a}", "Conservatory Aglow at Franklin Park"],
    ["christkindlmarkt-dublin-oh", "browse the {a}", "Christkindlmarkt in Dublin"],
    ["balletmets-the-nutcracker-columbus-oh", "dress up for {a}", "BalletMet’s The Nutcracker"],
  ],
  "/christmas-events/indianapolis-in": [
    ["winterlights-indianapolis-in", "walk {a} at Newfields", "Winterlights"],
    ["jingle-rails-the-great-western-adventure-indianapolis-in", "see {a}", "Jingle Rails at the Eiteljorg"],
    ["festival-of-trees-at-the-indiana-history-center-indianapolis-in", "browse the {a}", "Festival of Trees"],
    ["a-christmas-carol-at-beef-and-boards-dinner-theatre-indianapolis-in", "make it dinner and a show with {a}", "A Christmas Carol at Beef & Boards"],
  ],
  "/christmas-events/san-francisco-ca": [
    ["the-safeway-holiday-ice-rink-in-union-square-san-francisco-ca", "skate in {a}", "Union Square"],
    ["lightscape-at-san-francisco-botanical-garden-ca", "walk {a}", "Lightscape at the Botanical Garden"],
    ["glow-at-the-exploratorium-san-francisco-ca", "go to {a}", "Glow at the Exploratorium"],
    ["holidays-at-filoli-woodside-ca", "tour the decorated house at {a}", "Holidays at Filoli"],
  ],
  "/christmas-events/seattle-wa": [
    ["seattle-christmas-market-wa", "share glühwein at the {a}", "Seattle Christmas Market"],
    ["wildlanterns-seattle-wa", "walk {a} at Woodland Park Zoo", "WildLanterns"],
    ["pacific-northwest-ballets-the-nutcracker-seattle-wa", "dress up for {a}", "Pacific Northwest Ballet’s The Nutcracker"],
    ["holiday-teas-and-teddy-bear-suite-at-fairmont-olympic-seattle-wa", "book a {a}", "holiday tea at the Fairmont Olympic"],
    ["the-great-figgy-pudding-caroling-competition-at-pike-place-market-seattle-wa", "cheer on the {a}", "Figgy Pudding caroling contest"],
  ],
  "/christmas-events/denver-co": [
    ["denver-christkindlmarket-co", "sip glühwein at the {a}", "Denver Christkindlmarket"],
    ["blossoms-of-light-denver-co", "walk {a}", "Blossoms of Light"],
    ["elitch-holidays-denver-co", "go to {a}", "Elitch Holidays"],
    ["magical-winter-nights-at-the-denver-museum-of-nature-and-science-co", "see {a}", "Magical Winter Nights at the museum"],
    ["a-christmas-carol-denver-co", "see {a}", "A Christmas Carol"],
  ],
  "/christmas-events/nashville-tn": [
    ["holiday-lights-nashville-tn", "walk {a}", "Holiday LIGHTS at Cheekwood"],
    ["ice-featuring-home-alone-nashville-tn", "bundle up for {a}", "ICE! at Gaylord Opryland"],
    ["glow-wild-at-nashville-zoo-tn", "stroll {a}", "Glow Wild"],
    ["ken-ludwigs-twas-the-night-before-christmas-nashville-tn", "see {a}", "’Twas the Night Before Christmas"],
  ],
  "/christmas-events/oklahoma-city-ok": [
    ["devon-ice-rink-oklahoma-city-ok", "skate in the Myriad Gardens at the {a}", "Devon Ice Rink"],
    ["sparkle-holiday-walk-at-scissortail-park-oklahoma-city-ok", "walk the {a}", "SPARKLE holiday walk"],
    ["edmond-electrics-luminance-an-enchanted-stroll-ok", "take {a}", "Luminance, an enchanted stroll in Edmond"],
    ["lyrics-a-christmas-carol-oklahoma-city-ok", "see {a}", "Lyric’s A Christmas Carol"],
  ],
  "/christmas-events/el-paso-tx": [
    ["winterfest-lights-at-san-jacinto-plaza-el-paso-tx", "walk the {a} downtown", "WinterFest lights"],
    ["the-rink-at-winterfest-el-paso-tx", "skate together at {a}", "The Rink at WinterFest"],
    ["christmas-on-broadway-el-paso-tx", "see {a}", "Christmas on Broadway"],
    ["cirque-musica-holiday-wonderland-el-paso-tx", "catch {a}", "Cirque Musica Holiday Wonderland"],
  ],
  "/christmas-events/las-vegas-nv": [
    ["glittering-lights-at-las-vegas-motor-speedway-nv", "cruise through {a}", "Glittering Lights"],
    ["enchant-las-vegas-nv", "get lost in {a}", "Enchant’s light maze"],
    ["rock-rink-and-holiday-train-at-downtown-summerlin-las-vegas-nv", "skate at {a}", "the Rock Rink in Downtown Summerlin"],
    ["george-balanchines-the-nutcracker-las-vegas-nv", "dress up for {a}", "Balanchine’s Nutcracker"],
  ],
  "/christmas-events/boston-ma": [
    ["snowport-holiday-market-boston-ma", "browse the waterfront stalls at {a}", "Snowport"],
    ["winterlights-at-eleanor-cabot-bradley-estate-canton-ma", "walk {a}", "Winterlights at the Bradley Estate"],
    ["the-nutcracker-boston-ma", "dress up for {a}", "Boston Ballet’s Nutcracker"],
    ["boston-common-tree-lighting-ma", "watch {a}", "the Boston Common tree lighting"],
  ],
  "/christmas-events/detroit-mi": [
    ["winter-at-the-station-detroit-mi", "explore {a}", "Winter at the Station"],
    ["holiday-nights-in-greenfield-village-dearborn-mi", "stroll {a}", "Holiday Nights in Greenfield Village"],
    ["holly-trolley-in-downtown-detroit-mi", "ride {a}", "the Holly Trolley"],
    ["twas-the-night-before-by-cirque-du-soleil-detroit-mi", "see {a}", "Cirque du Soleil’s ’Twas the Night Before"],
  ],
  "/christmas-events/louisville-ky": [
    ["lights-under-louisville-ky", "drive the underground cavern at {a}", "Lights Under Louisville"],
    ["fete-de-noel-winter-holiday-festival-at-paristown-louisville-ky", "sip something warm at {a}", "Fête de Noël at Paristown"],
    ["gardens-aglimmer-louisville-ky", "walk {a}", "Gardens Aglimmer"],
    ["the-brown-forman-nutcracker-louisville-ky", "dress up for {a}", "the Brown-Forman Nutcracker"],
  ],
  "/christmas-events/portland-or": [
    ["christmas-ships-parade-portland-or", "watch the boats glide by in the {a}", "Christmas Ships Parade"],
    ["peacock-lane-portland-or", "stroll {a}", "Peacock Lane"],
    ["pittock-mansion-home-for-the-holidays-portland-or", "tour {a}", "Pittock Mansion for the holidays"],
    ["omsi-on-ice-holiday-skating-rink-portland-or", "skate at {a}", "OMSI on Ice"],
  ],
  "/christmas-events/memphis-tn": [
    ["graceland-christmas-tours-memphis-tn", "tour {a}", "Graceland at Christmas"],
    ["memphis-zoo-lantern-festival-tn", "walk the {a}", "Memphis Zoo Lantern Festival"],
    ["starry-nights-memphis-tn", "drive through {a}", "Starry Nights"],
    ["ballet-memphis-the-nutcracker-tn", "dress up for {a}", "Ballet Memphis’s Nutcracker"],
  ],
  "/christmas-events/baltimore-md": [
    ["charm-city-lights-at-druid-hill-park-baltimore-md", "walk {a}", "Charm City Lights"],
    ["fells-point-olde-tyme-christmas-baltimore-md", "wander {a}", "Olde Tyme Christmas in Fells Point"],
    ["the-polar-express-train-ride-baltimore-md", "ride {a}", "THE POLAR EXPRESS"],
  ],
  "/christmas-events/milwaukee-wi": [
    ["holiday-show-milwaukee-wi", "warm up inside the {a}", "Domes Holiday Show"],
    ["deck-the-streets-and-village-milwaukee-wi", "stroll {a}", "Deck the Streets and Village"],
    ["a-christmas-carol-at-milwaukee-rep-wi", "see {a}", "A Christmas Carol at the Rep"],
    ["milwaukee-ballet-the-nutcracker-wi", "dress up for {a}", "Milwaukee Ballet’s Nutcracker"],
  ],
  "/christmas-events/albuquerque-nm": [
    ["river-of-lights-albuquerque-nm", "walk the {a}", "River of Lights"],
    ["abq-ride-luminaria-tour-albuquerque-nm", "take the {a} on Christmas Eve", "luminaria tour"],
    ["old-town-plaza-tree-lighting-albuquerque-nm", "watch {a}", "the Old Town Plaza tree lighting"],
    ["twinkle-light-parade-albuquerque-nm", "catch {a}", "the Twinkle Light Parade"],
  ],
  "/christmas-events/fresno-ca": [
    ["christmas-tree-lane-fresno-ca", "walk {a}", "Christmas Tree Lane"],
    ["christmas-at-kearney-sounds-of-the-season-fresno-ca", "enjoy {a}", "Christmas at Kearney Mansion"],
    ["world-ballet-company-the-nutcracker-fresno-ca", "dress up for {a}", "The Nutcracker"],
  ],
  "/christmas-events/tucson-az": [
    ["lightsup-a-festival-of-illumination-at-tucson-botanical-gardens-az", "walk {a}", "LightsUp at Tucson Botanical Gardens"],
    ["winterhaven-festival-of-lights-tucson-az", "stroll the {a}", "Winterhaven Festival of Lights"],
    ["zoolights-holiday-magic-at-reid-park-zoo-tucson-az", "see {a}", "ZooLights at Reid Park Zoo"],
    ["ballet-tucsons-the-nutcracker-at-linda-ronstadt-music-hall-az", "dress up for {a}", "Ballet Tucson’s Nutcracker"],
  ],
  "/christmas-events/sacramento-ca": [
    ["downtown-sacramento-ice-rink-ca", "skate at the {a}", "Downtown Sacramento Ice Rink"],
    ["imaginarium-at-cal-expo-sacramento-ca", "walk {a}", "Imaginarium at Cal Expo"],
    ["sacramento-christmas-night-market-ca", "browse the {a}", "Christmas Night Market"],
    ["a-christmas-carol-sacramento-ca", "see {a}", "A Christmas Carol"],
  ],
  "/christmas-events/atlanta-ga": [
    ["garden-lights-holiday-nights-atlanta-ga", "walk {a}", "Garden Lights, Holiday Nights"],
    ["atlanta-ballets-the-nutcracker-ga", "dress up for {a}", "Atlanta Ballet’s Nutcracker"],
    ["stone-mountain-christmas-ga", "spend an evening at {a}", "Stone Mountain Christmas"],
  ],
  "/christmas-events/kansas-city-mo": [
    ["crown-center-ice-terrace-kansas-city-mo", "skate at the {a}", "Crown Center Ice Terrace"],
    ["a-christmas-carol-kansas-city-mo", "see {a}", "A Christmas Carol"],
    ["winter-magic-drive-through-light-show-kansas-city-mo", "cruise through {a}", "Winter Magic’s lights"],
    ["hallmark-christmas-experience-kansas-city-mo", "visit {a}", "the Hallmark Christmas Experience"],
  ],
  "/christmas-events/mesa-az": [
    ["mesa-temple-lights-az", "walk the {a}", "Mesa Temple Lights"],
    ["winter-wonderland-ice-rink-at-merry-main-street-mesa-az", "skate on {a}", "Merry Main Street"],
    ["vertuccio-farms-christmas-fest-mesa-az", "spend an evening at {a}", "Vertuccio Farms Christmas Fest"],
  ],
  "/christmas-events/raleigh-nc": [
    ["fieldstream-farm-christmas-light-show-raleigh-nc", "walk the {a}", "Fieldstream Farm light show"],
    ["carolina-ballet-the-nutcracker-raleigh-nc", "dress up for {a}", "Carolina Ballet’s Nutcracker"],
    ["holiday-pops-with-the-north-carolina-symphony-raleigh-nc", "hear {a}", "Holiday Pops with the NC Symphony"],
    ["st-nicholas-european-christmas-market-raleigh-nc", "browse the {a}", "St. Nicholas European Christmas Market"],
  ],
  "/christmas-events/colorado-springs-co": [
    ["electric-safari-colorado-springs-co", "walk {a}", "Electric Safari"],
    ["skate-in-the-park-at-acacia-park-colorado-springs-co", "skate in {a}", "Acacia Park"],
    ["christmas-at-flying-w-ranch-cowboy-christmas-jubilee-colorado-springs-co", "have supper at {a}", "the Flying W Ranch Cowboy Christmas"],
  ],
  "/christmas-events/miami-fl": [
    ["luminosa-holiday-lights-at-jungle-island-miami-fl", "walk {a}", "Luminosa at Jungle Island"],
    ["george-balanchines-the-nutcracker-miami-fl", "dress up for {a}", "Balanchine’s Nutcracker"],
    ["christmas-wonderland-miami-fl", "visit {a}", "Christmas Wonderland"],
  ],
  "/christmas-events/omaha-ne": [
    ["holiday-lights-festival-lighting-ceremony-and-displays-in-omaha-ne", "stroll the {a}", "Holiday Lights Festival"],
    ["season-of-lights-at-midtown-crossing-omaha-ne", "walk {a}", "Season of Lights at Midtown Crossing"],
    ["zoolightful-at-omahas-henry-doorly-zoo-and-aquarium-ne", "see {a}", "Zoolightful"],
    ["the-nutcracker-by-american-midwest-ballet-at-the-orpheum-theater-omaha-ne", "dress up for {a}", "The Nutcracker at the Orpheum"],
  ],
  "/christmas-events/virginia-beach-va": [
    ["bayport-credit-union-holiday-trail-of-lights-virginia-beach-va", "drive the {a} along the oceanfront", "Holiday Trail of Lights"],
    ["lynnhaven-inlet-christmas-boat-parade-virginia-beach-va", "watch the {a}", "Lynnhaven Inlet boat parade"],
    ["ballet-virginia-presents-the-nutcracker-virginia-beach-va", "see {a}", "Ballet Virginia’s Nutcracker"],
  ],
  "/christmas-events/long-beach-ca": [
    ["belmont-shore-christmas-parade-long-beach-ca", "watch the {a}", "Belmont Shore Christmas Parade"],
    ["the-nutcracker-long-beach-ballet-ca", "dress up for {a}", "Long Beach Ballet’s Nutcracker"],
    ["visit-long-beach-tree-lighting-long-beach-ca", "catch {a}", "the tree lighting"],
  ],
  "/christmas-events/oakland-ca": [
    ["glowfari-oakland-ca", "walk {a}", "Glowfari"],
    ["montclair-village-holiday-stroll-oakland-ca", "join {a}", "the Montclair Village Holiday Stroll"],
    ["graham-lustigs-the-nutcracker-oakland-ca", "dress up for {a}", "Graham Lustig’s Nutcracker"],
    ["piedmont-avenue-tree-lighting-celebration-oakland-ca", "catch {a}", "the Piedmont Avenue tree lighting"],
  ],
  "/christmas-events/minneapolis-mn": [
    ["minneapolis-christmas-light-tour-on-a-heated-holiday-trolley-mn", "take {a}", "a lights tour on a heated trolley"],
    ["a-christmas-carol-minneapolis-mn", "see {a}", "the Guthrie’s A Christmas Carol"],
    ["loyce-houltons-nutcracker-fantasy-at-the-state-theatre-minneapolis-mn", "dress up for {a}", "Nutcracker Fantasy"],
    ["gingerbread-wonderland-minneapolis-mn", "browse {a}", "Gingerbread Wonderland"],
  ],
  "/christmas-events/bakersfield-ca": [
    ["holidaylights-at-calm-zoo-bakersfield-ca", "walk {a}", "HolidayLights at CALM"],
    ["christmas-in-the-alley-bakersfield-ca", "spend an evening at {a}", "Christmas in the Alley"],
    ["the-nutcracker-bakersfield-ca", "see {a}", "The Nutcracker"],
  ],
  "/christmas-events/tampa-fl": [
    ["holiday-spectacular-at-the-tampa-riverwalk-fl", "stroll the {a}", "Holiday Spectacular on the Riverwalk"],
    ["winter-village-presented-by-the-tampa-bay-lightning-fl", "skate at {a}", "Winter Village"],
    ["victorian-christmas-stroll-at-henry-b-plant-museum-tampa-fl", "take the {a}", "Victorian Christmas Stroll"],
    ["holiday-lighted-boat-parade-tampa-fl", "watch the {a}", "Holiday Lighted Boat Parade"],
  ],
  "/christmas-events/aurora-co": [
    ["christmas-at-gaylord-rockies-aurora-co", "spend an evening at {a}", "Christmas at Gaylord Rockies"],
    ["ice-featuring-disney-tim-burtons-the-nightmare-before-christmas-aurora-co", "bundle up for {a}", "ICE!"],
    ["holiday-tree-lighting-aurora-co", "catch {a}", "the city tree lighting"],
  ],
  "/christmas-events/wichita-ks": [
    ["illuminations-at-botanica-wichita-ks", "walk {a}", "Illuminations at Botanica"],
    ["merry-and-bright-union-station-lighting-event-and-toy-drive-wichita-ks", "see {a}", "Union Station lit up"],
    ["music-theatre-wichitas-christmas-show-ks", "catch {a}", "Music Theatre Wichita’s Christmas Show"],
    ["ballet-wichitas-52nd-nutcracker-at-century-ii-ks", "dress up for {a}", "Ballet Wichita’s Nutcracker"],
  ],
  "/christmas-events/cleveland-oh": [
    ["a-christmas-carol-cleveland-oh", "see {a}", "A Christmas Carol at Playhouse Square"],
    ["tropical-holiday-presented-by-jpmorganchase-cleveland-oh", "warm up at {a}", "a Tropical Holiday at the Botanical Garden"],
    ["wild-winter-lights-presented-by-nopec-cleveland-oh", "walk {a}", "Wild Winter Lights"],
    ["tower-city-for-the-holidays-cleveland-oh", "stroll {a}", "Tower City for the holidays"],
  ],
  "/christmas-events/new-orleans-la": [
    ["celebration-in-the-oaks-new-orleans-la", "walk {a}", "Celebration in the Oaks"],
    ["caroling-in-jackson-square-new-orleans-la", "sing along at {a}", "caroling in Jackson Square"],
    ["lights-on-the-lake-new-orleans-la", "watch {a}", "Lights on the Lake"],
    ["the-nutcracker-new-orleans-la", "dress up for {a}", "The Nutcracker"],
  ],
  "/christmas-events/henderson-nv": [
    ["33rd-annual-holiday-cactus-garden-lights-at-ethel-m-chocolates-henderson-nv", "sample chocolate and walk the {a}", "Cactus Garden lights at Ethel M"],
    ["cowboy-christmas-at-firelight-barn-henderson-nv", "go to {a}", "Cowboy Christmas at Firelight Barn"],
    ["winterfest-henderson-nv", "spend an evening at {a}", "WinterFest"],
  ],
  "/christmas-events/honolulu-hi": [
    ["honolulu-city-lights-opening-night-and-public-workers-electric-light-parade-hi", "see {a}", "Honolulu City Lights"],
    ["waikiki-trolley-holiday-lights-tour-to-honolulu-city-lights-hi", "take {a}", "the trolley lights tour from Waikiki"],
    ["the-nutcracker-honolulu-hi", "dress up for {a}", "The Nutcracker"],
  ],
  "/christmas-events/anaheim-ca": [
    ["holidays-at-the-disneyland-resort-anaheim-ca", "spend a night at {a}", "the Disneyland Resort holidays"],
    ["anaheim-tree-lighting-ceremony-in-downtown-anaheim-ca", "catch {a}", "the downtown tree lighting"],
    ["fancy-nancy-splendiferous-christmas-at-chance-theater-anaheim-ca", "see {a}", "Fancy Nancy at Chance Theater"],
  ],
  "/christmas-events/orlando-fl": [
    ["dazzling-nights-at-harry-p-leu-gardens-orlando-fl", "walk {a}", "Dazzling Nights at Leu Gardens"],
    ["eola-wonderland-christmas-tree-show-orlando-fl", "stroll the {a} around the lake", "Eola Wonderland tree show"],
    ["holidays-at-universal-orlando-resort-fl", "spend a night at {a}", "Universal’s holidays"],
    ["seaworlds-christmas-celebration-orlando-fl", "see {a}", "SeaWorld’s Christmas Celebration"],
  ],
  "/christmas-events/lexington-ky": [
    ["southern-lights-holiday-festival-lexington-ky", "drive {a} at the Horse Park", "Southern Lights"],
    ["the-nutcracker-by-lexington-ballet-ky", "dress up for {a}", "Lexington Ballet’s Nutcracker"],
    ["downtown-lexington-holiday-parade-and-holiday-tree-and-menorah-lighting-ky", "catch {a}", "the downtown parade and lighting"],
  ],
  "/christmas-events/stockton-ca": [
    ["45th-annual-lighted-boat-parade-stockton-ca", "watch the {a}", "Lighted Boat Parade"],
    ["daily-snowfall-on-the-brickwalk-stockton-ca", "stroll under the {a}", "daily snowfall on the Brickwalk"],
    ["34th-annual-festival-of-trees-lodi-ca", "browse the {a}", "Festival of Trees in Lodi"],
  ],
  "/christmas-events/newark-nj": [
    ["the-nutcracker-the-state-ballet-theatre-of-ukraine-newark-nj", "dress up for {a}", "The Nutcracker"],
    ["cirque-dreams-holidaze-newark-nj", "catch {a}", "Cirque Dreams Holidaze"],
    ["kwanzaa-family-festival-and-marketplace-newark-nj", "browse the {a}", "Kwanzaa Family Festival and Marketplace"],
  ],
  "/christmas-events/riverside-ca": [
    ["mission-inn-hotel-and-spa-festival-of-lights-riverside-ca", "stroll the {a}", "Festival of Lights at the Mission Inn"],
    ["riversides-nutcracker-ca", "see {a}", "Riverside’s Nutcracker"],
    ["the-big-red-christmas-market-murrieta-ca", "browse {a}", "the Big Red Christmas Market"],
  ],
  "/christmas-events/irvine-ca": [
    ["hikari-festival-of-lights-at-tanaka-farms-irvine-ca", "walk {a}", "Hikari at Tanaka Farms"],
    ["ice-skating-at-irvine-spectrum-center-ca", "skate at {a}", "Irvine Spectrum"],
    ["palm-lights-musical-delights-irvine-ca", "see {a}", "Palm Lights, Musical Delights"],
    ["festival-ballet-theatre-the-nutcracker-at-irvine-barclay-theatre-ca", "dress up for {a}", "The Nutcracker at the Irvine Barclay"],
  ],
  "/christmas-events/arlington-tx": [
    ["texas-christkindl-market-arlington-tx", "share a mug of glühwein at the {a}", "Texas Christkindl Market"],
    ["a-magical-cirque-christmas-arlington-tx", "catch {a}", "A Magical Cirque Christmas"],
    ["arlington-holiday-lights-parade-tx", "watch the {a}", "Arlington Holiday Lights Parade"],
    ["tree-lighting-and-parade-in-downtown-grand-prairie-tx", "catch the {a}", "tree lighting and parade in Grand Prairie"],
  ],
  "/christmas-events/tulsa-ok": [
    ["botanic-garden-of-lights-tulsa-ok", "walk the {a}", "Botanic Garden of Lights"],
    ["movies-in-the-cove-holiday-films-tulsa-ok", "catch {a}", "a holiday film in the Cove"],
    ["winter-concert-tulsa-ok", "hear the {a}", "Winter Concert"],
  ],
  "/christmas-events/salt-lake-city-ut": [
    ["gallivan-center-ice-rink-salt-lake-city-ut", "skate downtown at the {a}", "Gallivan Center Ice Rink"],
    ["hogle-holidays-zoolights-salt-lake-city-ut", "walk {a}", "ZooLights at Hogle Zoo"],
    ["aquarium-lantern-festival-draper-ut", "wander the {a}", "Aquarium Lantern Festival"],
    ["art-haus-christmas-market-salt-lake-city-ut", "browse the {a}", "Art Haus Christmas Market"],
  ],
  "/christmas-events/fort-myers-fl": [
    ["51st-annual-holiday-nights-celebration-fort-myers-fl", "stroll {a}", "Holiday Nights at the Edison and Ford Winter Estates"],
    ["downtown-bonita-springs-holiday-stroll-fl", "take the {a}", "Bonita Springs Holiday Stroll"],
    ["fort-myers-festival-of-trees-downtown-fort-myers-fl", "browse the {a}", "Festival of Trees"],
    ["holiday-boat-a-long-cape-coral-fl", "watch the {a}", "Holiday Boat-a-Long"],
  ],
  "/christmas-events/richmond-va": [
    ["dominion-energy-gardenfest-of-lights-richmond-va", "walk {a}", "GardenFest of Lights"],
    ["holidays-at-the-jefferson-richmond-va", "see the tree at {a}", "The Jefferson"],
    ["winterworld-presented-by-servpro-richmond-va", "go to {a}", "WinterWorld"],
    ["light-up-the-tracks-ashland-va", "stroll {a}", "Light Up the Tracks in Ashland"],
  ],
  "/christmas-events/west-palm-beach-fl": [
    ["nightly-snowfall-and-wishing-tree-lightshow-west-palm-beach-fl", "catch the {a}", "nightly snowfall and Wishing Tree light show"],
    ["ballet-palm-beach-the-nutcracker-west-palm-beach-fl", "dress up for {a}", "Ballet Palm Beach’s Nutcracker"],
    ["disneys-the-muppet-christmas-carol-in-concert-live-to-film-west-palm-beach-fl", "see {a}", "The Muppet Christmas Carol in concert"],
    ["holiday-in-paradise-sandis-music-and-light-shows-west-palm-beach-fl", "watch {a}", "Sandi’s light shows"],
  ],
  "/christmas-events/st-petersburg-fl": [
    ["downtown-st-pete-lighted-christmas-boat-parade-st-petersburg-fl", "watch the {a}", "Downtown St. Pete Lighted Boat Parade"],
    ["holiday-lights-and-displays-st-petersburg-fl", "walk the {a}", "holiday lights and displays"],
    ["st-pete-beach-annual-boat-parade-and-tree-lighting-ceremony-fl", "catch the {a}", "St. Pete Beach boat parade and tree lighting"],
    ["merry-beach-market-and-holiday-festival-at-roc-park-madeira-beach-fl", "browse the {a}", "Merry Beach Market"],
  ],
  "/christmas-events/grand-rapids-mi": [
    ["grand-rapids-christkindl-markt-mi", "share a mug of glühwein at the {a}", "Christkindl Markt"],
    ["christmas-and-holiday-traditions-grand-rapids-mi", "see {a}", "Christmas and Holiday Traditions"],
    ["holiday-stroll-at-breton-village-grand-rapids-mi", "take the {a}", "Breton Village holiday stroll"],
  ],
  "/christmas-events/plano-tx": [
    ["lights-on-the-farmstead-plano-tx", "walk {a}", "Lights on the Farmstead"],
    ["holiday-lights-at-assembly-park-plano-tx", "stroll the {a}", "holiday lights at Assembly Park"],
    ["christmas-in-the-square-frisco-tx", "see {a}", "Christmas in the Square in Frisco"],
    ["deerfield-holiday-lights-plano-tx", "drive through {a}", "the Deerfield holiday lights"],
  ],
  "/christmas-events/winston-salem-nc": [
    ["joy-of-christmas-evening-tours-at-old-salem-winston-salem-nc", "take {a}", "an evening tour at Old Salem"],
    ["caroling-fridays-at-reynolda-winston-salem-nc", "sing along at {a}", "Caroling Fridays at Reynolda"],
    ["camel-train-a-pop-up-holiday-extravaganza-at-muse-winston-salem-nc", "explore {a}", "Camel Train at MUSE"],
  ],
  "/christmas-events/sarasota-fl": [
    ["lights-in-bloom-sarasota-fl", "walk {a}", "Lights in Bloom"],
    ["dazzling-light-shows-and-carriage-rides-at-utc-sarasota-fl", "take a carriage ride at {a}", "UTC"],
    ["the-rink-at-utc-sarasota-fl", "skate at {a}", "The Rink at UTC"],
    ["holiday-night-of-lights-on-st-armands-circle-sarasota-fl", "stroll the {a}", "Night of Lights on St. Armands Circle"],
  ],
  "/christmas-events/lancaster-pa": [
    ["night-before-christmas-train-at-strasburg-rail-road-ronks-pa", "ride the {a}", "Night Before Christmas Train"],
    ["yuletide-at-wheatland-lancaster-pa", "tour {a}", "Yuletide at Wheatland"],
    ["the-christmas-show-winter-wonderland-lancaster-pa", "see {a}", "the Christmas show"],
    ["stone-gables-estate-christmas-light-drive-thru-elizabethtown-pa", "drive the {a}", "Stone Gables Estate lights"],
  ],
  "/christmas-events/knoxville-tn": [
    ["dollywoods-smoky-mountain-christmas-pigeon-forge-tn", "spend a night at {a}", "Dollywood’s Smoky Mountain Christmas"],
    ["a-christmas-carol-knoxville-tn", "see {a}", "A Christmas Carol"],
    ["campbell-station-skate-farragut-tn", "skate at {a}", "Campbell Station"],
    ["light-the-park-farragut-tn", "walk {a}", "Light the Park"],
  ],
  "/christmas-events/baton-rouge-la": [
    ["louisiana-lights-baton-rouge-la", "walk {a}", "Louisiana Lights"],
    ["festival-of-lights-baton-rouge-la", "go to the {a}", "Festival of Lights"],
    ["baton-rouge-general-holiday-lights-la", "see the {a}", "Baton Rouge General holiday lights"],
  ],
  "/christmas-events/akron-oh": [
    ["wild-lights-akron-oh", "walk {a}", "Wild Lights"],
    ["lock-3-winterblast-akron-oh", "skate at {a}", "Lock 3 Winterblast"],
    ["deck-the-hall-holidays-through-the-decades-akron-oh", "tour {a}", "Deck the Hall at Stan Hywet"],
    ["a-christmas-carol-akron-oh", "see {a}", "A Christmas Carol"],
  ],
  "/christmas-events/tacoma-wa": [
    ["zoolights-at-point-defiance-zoo-and-aquarium-tacoma-wa", "walk {a}", "ZooLights at Point Defiance"],
    ["winter-glow-at-lakewold-gardens-lakewood-wa", "stroll {a}", "Winter Glow at Lakewold Gardens"],
    ["tacoma-city-ballet-the-nutcracker-wa", "dress up for {a}", "Tacoma City Ballet’s Nutcracker"],
    ["ice-lights-at-sprinker-recreation-center-tacoma-wa", "skate at {a}", "Ice Lights at Sprinker"],
  ],
  "/christmas-events/springfield-mo": [
    ["gardens-aglow-springfield-mo", "walk {a}", "Gardens Aglow"],
    ["free-carriage-rides-at-park-central-square-springfield-mo", "take one of the {a}", "free carriage rides on Park Central Square"],
    ["c-street-christmas-market-springfield-mo", "browse the {a}", "C-Street Christmas Market"],
    ["festival-of-lights-free-ice-skating-springfield-mo", "skate for free at the {a}", "Festival of Lights"],
  ],
  "/christmas-events/pittsburgh-pa": [
    ["the-upmc-rink-at-ppg-place-pittsburgh-pa", "skate at {a}", "The Rink at PPG Place"],
    ["phipps-holiday-magic-winter-flower-show-and-light-garden-pittsburgh-pa", "walk {a}", "Holiday Magic at Phipps"],
    ["peoples-gas-holiday-market-downtown-pittsburgh-pa", "browse the {a}", "Peoples Gas Holiday Market"],
    ["a-musical-christmas-carol-at-byham-theater-pittsburgh-pa", "see {a}", "A Musical Christmas Carol"],
  ],
  "/christmas-events/corpus-christi-tx": [
    ["artesian-park-winter-wonderland-corpus-christi-tx", "walk {a}", "Winter Wonderland in Artesian Park"],
    ["holly-days-at-the-gardens-corpus-christi-tx", "stroll {a}", "Holly-Days at the Gardens"],
    ["a-christmas-carol-corpus-christi-tx", "see {a}", "A Christmas Carol"],
  ],
  "/christmas-events/st-louis-mo": [
    ["garden-glow-st-louis-mo", "walk {a}", "Garden Glow"],
    ["winterfest-at-kiener-plaza-st-louis-mo", "skate at {a}", "Winterfest at Kiener Plaza"],
    ["the-nutcracker-st-louis-mo", "dress up for {a}", "The Nutcracker"],
    ["wild-lights-st-louis-mo", "see {a}", "Wild Lights"],
  ],
  "/christmas-events/savannah-ga": [
    ["savannah-christmas-market-ga", "browse the {a}", "Savannah Christmas Market"],
    ["december-nights-and-holiday-lights-savannah-ga", "walk {a}", "December Nights and Holiday Lights"],
    ["wild-lights-holiday-trail-at-oatland-island-savannah-ga", "walk the {a}", "Wild Lights trail at Oatland Island"],
    ["savannahs-waterfront-dance-and-musical-performances-ga", "catch {a}", "the waterfront holiday performances"],
  ],
  "/christmas-events/reno-nv": [
    ["electric-holiday-train-o-lights-virginia-city-nv", "ride the {a}", "Electric Holiday Train O’ Lights"],
    ["reno-phil-presents-spirit-of-the-season-hometown-holidays-nv", "hear {a}", "the Reno Phil’s Spirit of the Season"],
    ["deck-the-halls-at-reno-public-market-nv", "browse {a}", "Deck the Halls at Reno Public Market"],
  ],
  "/christmas-events/lansing-mi": [
    ["wonderland-of-lights-lansing-mi", "walk {a}", "Wonderland of Lights"],
    ["holiday-nights-of-lights-at-frances-park-lansing-mi", "drive through {a}", "Holiday Nights of Lights at Frances Park"],
    ["night-lights-christmas-parade-and-festivities-grand-ledge-mi", "catch {a}", "the Night Lights parade in Grand Ledge"],
  ],
  "/christmas-events/greensboro-nc": [
    ["winter-wonderlights-greensboro-nc", "walk {a}", "Winter Wonderlights"],
    ["cone-health-winterfest-ice-skating-greensboro-nc", "skate at {a}", "Winterfest"],
    ["greensboro-ballet-the-nutcracker-nc", "dress up for {a}", "Greensboro Ballet’s Nutcracker"],
    ["christmas-at-the-carolina-at-carolina-theatre-greensboro-nc", "catch {a}", "Christmas at the Carolina"],
  ],
  "/christmas-events/gainesville-fl": [
    ["light-up-micanopy-holiday-weekend-fl", "stroll {a}", "Light Up Micanopy"],
    ["holiday-lights-celebration-at-city-hall-plaza-gainesville-fl", "see the {a}", "holiday lights at City Hall Plaza"],
    ["light-up-tioga-at-tioga-town-center-newberry-fl", "go to {a}", "Light Up Tioga"],
  ],
  "/christmas-events/durham-nc": [
    ["festibull-of-lights-durham-nc", "walk the {a}", "FestiBull of Lights"],
    ["christmas-by-candlelight-at-duke-homestead-durham-nc", "see {a}", "Christmas by Candlelight at Duke Homestead"],
    ["twas-the-night-before-by-cirque-du-soleil-at-dpac-durham-nc", "catch {a}", "Cirque du Soleil’s ’Twas the Night Before"],
    ["holidays-in-the-park-durham-nc", "stroll {a}", "Holidays in the Park"],
  ],
  "/christmas-events/roanoke-va": [
    ["candy-cane-celebration-roanoke-va", "go to the {a}", "Candy Cane Celebration"],
    ["roanoke-county-tree-lighting-va", "watch the {a}", "Roanoke County tree lighting"],
    ["williamson-road-reels-a-muppets-christmas-roanoke-va", "catch {a}", "a Muppets Christmas movie night"],
  ],
  "/christmas-events/des-moines-ia": [
    ["christkindlmarket-des-moines-ia", "share a mug of glühwein at the {a}", "Christkindlmarket"],
    ["holiday-promenade-in-the-historic-east-village-des-moines-ia", "stroll the {a}", "Holiday Promenade in the East Village"],
    ["dome-for-the-holidays-des-moines-ia", "warm up at {a}", "Dome for the Holidays"],
    ["ballet-des-moines-the-nutcracker-ia", "dress up for {a}", "Ballet Des Moines’s Nutcracker"],
  ],
  "/christmas-events/birmingham-al": [
    ["glow-wild-a-holiday-lantern-festival-for-everyone-birmingham-al", "walk {a}", "Glow Wild"],
    ["red-mountain-theatre-holiday-spectacular-birmingham-al", "see {a}", "the Holiday Spectacular"],
    ["holiday-family-films-at-the-alabama-theatre-birmingham-al", "catch {a}", "a holiday film at the Alabama Theatre"],
    ["lights-of-noel-drive-thru-light-show-birmingham-al", "drive through the {a}", "Lights of Noel"],
  ],
  "/christmas-events/waukegan-il": [
    ["cpkc-holiday-train-in-gurnee-il", "see the {a}", "CPKC Holiday Train"],
    ["the-polar-express-holiday-movie-at-the-genesee-theatre-waukegan-il", "catch {a}", "The Polar Express at the Genesee Theatre"],
    ["holiday-open-house-at-the-waukegan-history-museum-il", "visit the {a}", "Waukegan History Museum’s holiday open house"],
  ],
  "/christmas-events/south-bend-in": [
    ["holiday-lights-on-the-diamond-south-bend-in", "walk {a}", "Holiday Lights on the Diamond"],
    ["christmas-at-copshaholm-south-bend-in", "tour {a}", "Christmas at Copshaholm"],
    ["miracle-on-34th-street-south-bend-in", "see {a}", "Miracle on 34th Street"],
    ["ironworks-ice-rink-season-opening-mishawaka-in", "skate at the {a}", "Ironworks Ice Rink"],
  ],
  "/christmas-events/shreveport-la": [
    ["christmas-in-roseland-at-the-american-rose-center-shreveport-la", "walk {a}", "Christmas in Roseland"],
    ["world-ballet-company-the-nutcracker-at-the-strand-theatre-shreveport-la", "dress up for {a}", "The Nutcracker at the Strand"],
    ["shreveport-christmas-festival-at-festival-plaza-la", "go to the {a}", "Christmas Festival at Festival Plaza"],
  ],
  "/christmas-events/little-rock-ar": [
    ["glowild-little-rock-ar", "walk {a}", "GloWild"],
    ["the-nutcracker-spectacular-little-rock-ar", "dress up for the {a}", "Nutcracker Spectacular"],
    ["christmas-spectacular-light-show-at-rock-creek-little-rock-ar", "see the {a}", "Rock Creek light show"],
  ],
  "/christmas-events/cincinnati-oh": [
    ["cincinnati-christkindlmarkt-oh", "share a mug of glühwein at the {a}", "Christkindlmarkt"],
    ["pnc-festival-of-lights-cincinnati-oh", "walk the {a}", "PNC Festival of Lights"],
    ["pyramid-hill-lights-hamilton-oh", "see {a}", "Pyramid Hill Lights"],
    ["lebanon-horse-drawn-carriage-parade-and-christmas-festival-oh", "watch the {a}", "Lebanon carriage parade"],
  ],
  "/christmas-events/springfield-il": [
    ["zoo-lights-at-the-henson-robinson-zoo-springfield-il", "walk {a}", "Zoo Lights"],
    ["candlelight-christmas-at-clayville-historic-site-pleasant-plains-il", "spend {a}", "a candlelight Christmas at Clayville"],
    ["caroling-at-the-carillon-springfield-il", "sing along at {a}", "caroling at the Carillon"],
    ["cookies-and-cocoa-crawl-at-the-railyard-on-route-66-springfield-il", "take the {a}", "Cookies & Cocoa Crawl on Route 66"],
  ],
  "/christmas-events/montgomery-al": [
    ["governors-mansion-holiday-candlelight-tours-montgomery-al", "take the {a}", "Governor’s Mansion candlelight tour"],
    ["a-christmas-carol-the-musical-montgomery-al", "see {a}", "A Christmas Carol: The Musical"],
    ["christmas-lights-festival-montgomery-al", "walk the {a}", "Christmas Lights Festival"],
    ["christmas-carriage-rides-prattville-al", "take one of the {a}", "carriage rides in Prattville"],
  ],
  "/christmas-events/hartford-ct": [
    ["winterfest-hartford-ct", "skate in Bushnell Park at {a}", "Winterfest"],
    ["a-christmas-carol-hartford-ct", "see {a}", "A Christmas Carol"],
    ["winterfair-hartfords-holiday-market-ct", "browse {a}", "Winterfair"],
    ["glow-gardens-hartford-ct", "walk {a}", "Glow Gardens"],
  ],
  "/christmas-events/athens-ga": [
    ["winter-wonderlights-athens-ga", "walk {a}", "Winter WonderLights"],
    ["athens-symphony-christmas-concerts-ga", "hear the {a}", "Athens Symphony Christmas concerts"],
    ["downtown-parade-of-lights-athens-ga", "catch the {a}", "Downtown Parade of Lights"],
  ],
  "/christmas-events/allentown-pa": [
    ["christkindlmarkt-bethlehem-pa", "share a mug of glühwein at {a}", "Christkindlmarkt Bethlehem"],
    ["historic-bethlehem-live-advent-calendar-pa", "open the {a}", "Live Advent Calendar in Bethlehem"],
    ["lights-in-the-parkway-allentown-pa", "drive {a}", "Lights in the Parkway"],
    ["jim-thorpes-olde-time-christmas-pa", "spend a day at {a}", "Jim Thorpe’s Olde Time Christmas"],
  ],
  "/christmas-events/syracuse-ny": [
    ["lights-on-the-lake-liverpool-ny", "drive {a}", "Lights on the Lake"],
    ["festival-of-trees-and-light-syracuse-ny", "see the {a}", "Festival of Trees and Light"],
    ["holiday-nights-syracuse-ny", "go to {a}", "Holiday Nights"],
  ],
  "/christmas-events/scottsdale-az": [
    ["omni-lights-up-the-holidays-at-omni-scottsdale-resort-and-spa-at-montelucia-az", "see {a}", "the Omni Montelucia light-up"],
    ["winter-at-the-waterfront-scottsdale-az", "stroll {a}", "Winter at the Waterfront"],
    ["merry-merchantile-market-scottsdale-az", "browse the {a}", "Merry Merchantile Market"],
    ["starlight-movie-night-elf-at-scottsdale-civic-center-az", "watch {a}", "Elf under the stars"],
  ],
  "/christmas-events/norfolk-va": [
    ["skate-the-riverwalk-at-towne-point-park-norfolk-va", "{a}", "skate the Riverwalk"],
    ["dominion-energy-garden-of-lights-norfolk-va", "drive the {a}", "Garden of Lights"],
    ["winter-twilight-at-the-hermitage-museum-and-gardens-norfolk-va", "stroll {a}", "Winter Twilight at the Hermitage"],
    ["holiday-yule-log-bonfire-and-holiday-marketplace-norfolk-va", "warm up at the {a}", "Yule Log bonfire"],
  ],
  "/christmas-events/mobile-al": [
    ["christmas-nights-in-lights-mobile-al", "walk {a}", "Christmas Nights in Lights"],
    ["mobile-ballet-presents-the-nutcracker-al", "dress up for {a}", "Mobile Ballet’s Nutcracker"],
    ["swing-into-the-holidays-mobile-al", "dance at {a}", "Swing into the Holidays"],
  ],
  "/christmas-events/dubuque-ia": [
    ["a-merry-millwork-market-dubuque-ia", "browse {a}", "A Merry Millwork Market"],
    ["a-christmas-carol-dubuque-ia", "see {a}", "A Christmas Carol"],
    ["the-nutcracker-symphony-of-lights-dubuque-ia", "see {a}", "The Nutcracker: Symphony of Lights"],
    ["frost-holiday-cirque-extravaganza-dubuque-ia", "catch {a}", "FROST: Holiday Cirque Extravaganza"],
  ],
  "/christmas-events/charleston-sc": [
    ["holiday-festival-of-lights-charleston-sc", "drive the {a}", "Holiday Festival of Lights"],
    ["light-the-lake-at-colonial-lake-charleston-sc", "watch them {a}", "Light the Lake"],
    ["charlestons-nutcracker-by-palmetto-city-ballet-at-the-sottile-theatre-sc", "dress up for {a}", "Charleston’s Nutcracker"],
    ["aquarium-aglow-at-the-south-carolina-aquarium-charleston-sc", "see {a}", "Aquarium Aglow"],
  ],
  "/christmas-events/port-saint-lucie-fl": [
    ["pslinlights-at-the-port-district-port-st-lucie-fl", "stroll {a}", "PSLinLights"],
    ["garden-of-lights-at-heathcote-botanical-gardens-fort-pierce-fl", "walk the {a}", "Garden of Lights at Heathcote"],
    ["st-lucie-county-christmas-boat-parade-fort-pierce-fl", "watch the {a}", "Christmas Boat Parade"],
  ],
  "/christmas-events/new-haven-ct": [
    ["winterfair-new-havens-holiday-market-ct", "browse {a}", "Winterfair"],
    ["mike-roses-one-man-a-christmas-carol-in-new-haven-ct", "see {a}", "Mike Rose’s one-man A Christmas Carol"],
    ["the-hip-hop-nutcracker-new-haven-ct", "catch {a}", "The Hip Hop Nutcracker"],
    ["strolling-connecticut-yuletide-carolers-new-haven-ct", "listen to the {a}", "strolling Yuletide carolers"],
  ],
  "/christmas-events/waco-tx": [
    ["christmas-at-the-silos-waco-tx", "shop {a}", "Christmas at the Silos"],
    ["waco-wonderland-tx", "go to {a}", "Waco Wonderland"],
    ["wild-lights-waco-tx", "walk {a}", "Wild Lights"],
    ["a-christmas-carol-the-musical-waco-tx", "see {a}", "A Christmas Carol: The Musical"],
  ],
  "/christmas-events/port-orange-fl": [
    ["magic-of-lights-daytona-daytona-beach-fl", "drive {a}", "Magic of Lights Daytona"],
    ["ormond-ballet-under-the-mistletoe-ormond-beach-fl", "see {a}", "Ormond Ballet’s Under the Mistletoe"],
    ["a-nashville-family-holiday-show-ormond-beach-fl", "catch {a}", "A Nashville Family Holiday Show"],
  ],
  "/christmas-events/madison-wi": [
    ["holiday-express-model-train-and-flower-show-at-olbrich-botanical-madison-wi", "see the {a}", "Holiday Express at Olbrich"],
    ["madison-ballets-the-nutcracker-at-overture-hall-wi", "dress up for {a}", "Madison Ballet’s Nutcracker"],
    ["cave-of-lights-at-cave-of-the-mounds-blue-mounds-wi", "explore the {a}", "Cave of Lights"],
    ["zoo-lights-madison-wi", "walk {a}", "Zoo Lights"],
  ],
  "/christmas-events/lincoln-ne": [
    ["holiday-carols-concert-at-the-state-capitol-lincoln-ne", "hear {a}", "the carols concert at the State Capitol"],
    ["nebraska-christmas-lights-show-lincoln-ne", "see the {a}", "Nebraska Christmas Lights Show"],
    ["the-swingles-together-for-the-holidays-lincoln-ne", "catch {a}", "The Swingles"],
    ["the-nutcracker-lincoln-midwest-ballet-company-ne", "dress up for {a}", "The Nutcracker"],
  ],
  "/christmas-events/eugene-or": [
    ["saturday-markets-holiday-market-eugene-or", "browse the {a}", "Holiday Market"],
    ["candlelight-tours-at-shelton-mcmurphey-johnson-house-eugene-or", "take {a}", "a candlelight tour"],
    ["eugene-ballet-the-nutcracker-or", "dress up for {a}", "Eugene Ballet’s Nutcracker"],
    ["choose-and-cut-christmas-trees-at-northern-lights-christmas-pleasant-hill-or", "{a}", "cut your own tree"],
  ],
  "/christmas-events/buffalo-ny": [
    ["poinsettias-after-dark-buffalo-ny", "walk {a}", "Poinsettias After Dark"],
    ["holiday-pops-buffalo-ny", "hear the {a}", "Holiday Pops"],
    ["the-nutcracker-with-neglia-ballet-buffalo-ny", "dress up for {a}", "Neglia Ballet’s Nutcracker"],
    ["jingle-falls-usa-niagara-falls-ny", "visit {a}", "Jingle Falls USA"],
  ],
  "/christmas-events/brooklyn-ny": [
    ["lightscape-at-brooklyn-botanic-garden-ny", "walk {a}", "Lightscape"],
    ["dyker-heights-christmas-lights-tour-brooklyn-ny", "tour the {a}", "Dyker Heights lights"],
    ["the-brooklyn-nutcracker-ny", "see {a}", "The Brooklyn Nutcracker"],
    ["dumbo-holiday-tree-lighting-brooklyn-ny", "catch the {a}", "Dumbo tree lighting"],
  ],
  "/christmas-events/tallahassee-fl": [
    ["holiday-light-display-at-dorothy-b-oven-park-tallahassee-fl", "stroll the {a}", "lights at Dorothy B. Oven Park"],
    ["christmas-cruise-at-wakulla-springs-fl", "take a {a}", "Christmas cruise at Wakulla Springs"],
    ["camellia-christmas-at-maclay-gardens-tallahassee-fl", "see {a}", "Camellia Christmas at Maclay Gardens"],
    ["holiday-stroll-at-cascades-park-tallahassee-fl", "join the {a}", "holiday stroll at Cascades Park"],
  ],
  "/christmas-events/santa-rosa-ca": [
    ["historic-railroad-square-horse-and-carriage-rides-santa-rosa-ca", "take a {a}", "carriage ride in Railroad Square"],
    ["northern-lights-winter-lights-art-walk-at-luther-burbank-center-santa-rosa-ca", "walk the {a}", "Northern Lights art walk"],
    ["merry-healdsburg-tree-lighting-celebration-ca", "catch the {a}", "Healdsburg tree lighting"],
    ["home-for-the-holidays-santa-rosa-symphony-ca", "hear {a}", "the Santa Rosa Symphony"],
  ],
  "/christmas-events/saint-paul-mn": [
    ["european-christmas-market-saint-paul-mn", "browse the {a}", "European Christmas Market"],
    ["holidays-on-the-hill-at-the-james-j-hill-house-saint-paul-mn", "tour {a}", "the James J. Hill House"],
    ["glow-holiday-festival-saint-paul-mn", "walk the {a}", "GLOW Holiday Festival"],
    ["holiday-flower-show-at-como-park-zoo-and-conservatory-saint-paul-mn", "warm up at the {a}", "Holiday Flower Show at Como"],
  ],
  "/christmas-events/naperville-il": [
    ["naper-lights-naperville-il", "walk {a}", "Naper Lights"],
    ["illumination-tree-lights-lisle-il", "walk {a}", "Illumination"],
    ["naperville-trolley-holiday-lights-tour-il", "take the {a}", "trolley lights tour"],
    ["marvelous-christmas-sundays-at-christmas-at-cantigny-wheaton-il", "spend a Sunday at {a}", "Christmas at Cantigny"],
  ],
  "/christmas-events/worcester-ma": [
    ["night-lights-fantastical-forest-boylston-ma", "walk {a}", "Night Lights"],
    ["a-christmas-carol-worcester-ma", "see {a}", "A Christmas Carol"],
    ["worcester-wonderland-festival-ma", "go to the {a}", "Worcester Wonderland Festival"],
  ],
  "/christmas-events/topeka-ks": [
    ["winter-wonderland-a-celebration-of-lights-benefitting-tarc-topeka-ks", "drive {a}", "Winter Wonderland"],
    ["zoo-lights-joy-to-the-world-topeka-ks", "walk {a}", "Zoo Lights"],
    ["ballet-midwest-presents-the-nutcracker-topeka-ks", "dress up for {a}", "Ballet Midwest’s Nutcracker"],
    ["lawrence-old-fashioned-christmas-parade-ks", "watch the {a}", "Lawrence Old Fashioned Christmas Parade"],
  ],
  "/christmas-events/fort-wayne-in": [
    ["1-night-light-display-at-the-botanical-conservatory-fort-wayne-in", "see the {a}", "$1 night light display at the Conservatory"],
    ["a-christmas-carol-a-fort-wayne-tradition-in", "see {a}", "A Christmas Carol"],
    ["holiday-promenade-at-the-pitch-fort-wayne-in", "stroll the {a}", "Holiday Promenade at the Pitch"],
    ["fort-wayne-ballet-the-nutcracker-in", "dress up for {a}", "Fort Wayne Ballet’s Nutcracker"],
  ],
  "/christmas-events/evansville-in": [
    ["ritzys-fantasy-of-lights-evansville-in", "drive {a}", "Ritzy’s Fantasy of Lights"],
    ["christmas-in-new-harmony-in", "spend a day at {a}", "Christmas in New Harmony"],
    ["peppermint-pops-evansville-in", "hear {a}", "Peppermint Pops"],
    ["ballet-indiana-presents-the-nutcracker-evansville-in", "dress up for {a}", "Ballet Indiana’s Nutcracker"],
  ],
  "/christmas-events/eau-claire-wi": [
    ["christmas-village-in-irvine-park-chippewa-falls-wi", "walk the {a}", "Christmas Village in Irvine Park"],
    ["schoolhouse-christmas-trolley-express-eau-claire-wi", "ride the {a}", "Christmas Trolley Express"],
    ["cook-rutledge-mansion-christmas-open-house-chippewa-falls-wi", "tour the {a}", "Cook-Rutledge Mansion at Christmas"],
  ],
  "/christmas-events/albany-ny": [
    ["empire-state-plaza-ice-rink-albany-ny", "skate at the {a}", "Empire State Plaza ice rink"],
    ["new-york-state-tree-lighting-and-fireworks-festival-albany-ny", "watch the {a}", "State Tree Lighting and fireworks"],
    ["70th-annual-holiday-greens-show-albany-ny", "browse the {a}", "Holiday Greens Show"],
  ],
  "/christmas-events/west-chester-pa": [
    ["christmas-tree-train-at-west-chester-railroad-pa", "ride the {a}", "Christmas Tree Train"],
    ["irving-berlins-white-christmas-west-chester-pa", "see {a}", "Irving Berlin’s White Christmas"],
    ["caroling-in-downtown-west-chester-pa", "stroll the {a}", "caroling downtown"],
  ],
  "/christmas-events/vancouver-wa": [
    ["christmas-ships-parade-vancouver-wa", "watch the {a}", "Christmas Ships Parade"],
    ["holiday-pops-vancouver-wa", "hear {a}", "Holiday Pops"],
    ["the-polar-express-at-kiggins-theatre-vancouver-wa", "catch {a}", "The Polar Express at the Kiggins Theatre"],
  ],
  "/christmas-events/spokane-wa": [
    ["wheatland-bank-horse-and-carriage-rides-spokane-wa", "take one of the {a}", "horse and carriage rides"],
    ["kendall-yards-night-market-winter-festival-spokane-wa", "browse the {a}", "Kendall Yards winter night market"],
    ["christmas-tree-elegance-spokane-wa", "see {a}", "Christmas Tree Elegance"],
    ["elf-in-concert-spokane-wa", "catch {a}", "Elf in Concert"],
  ],
  "/christmas-events/columbia-sc": [
    ["wild-lights-columbia-sc", "walk {a}", "Wild Lights"],
    ["fireflies-holiday-lights-columbia-sc", "see the {a}", "Fireflies Holiday Lights"],
    ["west-columbia-holiday-parade-of-lights-and-parade-day-sc", "watch the {a}", "Parade of Lights"],
  ],
  "/christmas-events/bowling-green-ky": [
    ["soky-ice-rink-bowling-green-ky", "skate at the {a}", "SoKY Ice Rink"],
    ["merry-and-bright-shopping-night-with-water-wheel-lighting-bowling-green-ky", "stroll the {a}", "Merry and Bright shopping night"],
    ["trees-of-christmas-bowling-green-ky", "see {a}", "Trees of Christmas"],
  ],
  "/christmas-events/sioux-falls-sd": [
    ["winter-wonderland-at-the-falls-sioux-falls-sd", "walk {a}", "Winter Wonderland at the Falls"],
    ["a-holiday-evening-at-the-pettigrew-home-and-museum-sioux-falls-sd", "spend {a}", "a holiday evening at the Pettigrew Home"],
    ["downtown-christmas-market-sioux-falls-sd", "browse the {a}", "Downtown Christmas Market"],
    ["elf-the-musical-sioux-falls-sd", "see {a}", "Elf: The Musical"],
  ],
  "/christmas-events/salem-or": [
    ["deepwood-holiday-open-house-salem-or", "tour the {a}", "Deepwood holiday open house"],
    ["holidays-in-hudson-hall-salem-or", "go to {a}", "Holidays in Hudson Hall"],
    ["star-trees-family-concert-salem-or", "hear the {a}", "Star Trees concert"],
  ],
  "/christmas-events/port-arthur-tx": [
    ["christmas-strolls-at-shangri-la-gardens-orange-tx", "take one of the {a}", "Christmas strolls at Shangri La Gardens"],
    ["mcfaddin-ward-house-holiday-open-house-weekend-beaumont-tx", "tour the {a}", "McFaddin-Ward House at Christmas"],
    ["the-nutcracker-by-beaumont-civic-ballet-tx", "dress up for {a}", "Beaumont Civic Ballet’s Nutcracker"],
  ],
  "/christmas-events/longmont-co": [
    ["scrooge-at-jesters-dinner-theatre-in-longmont-co", "have dinner and see {a}", "Scrooge at Jesters"],
    ["holiday-tours-at-historic-hoverhome-in-longmont-co", "take one of the {a}", "holiday tours of the Hoverhome"],
    ["the-nutcracker-with-the-longmont-symphony-and-boulder-ballet-co", "dress up for {a}", "The Nutcracker with the Longmont Symphony"],
    ["longmont-lights-holiday-parade-co", "watch the {a}", "Longmont Lights parade"],
  ],
  "/christmas-events/leavenworth-wa": [
    ["village-of-lights-christmastown-leavenworth-wa", "stroll the {a}", "Village of Lights"],
    ["vince-guaraldis-a-charlie-brown-christmas-jose-gonzales-trio-leavenworth-wa", "hear {a}", "A Charlie Brown Christmas live"],
    ["magical-strings-celtic-yuletide-leavenworth-wa", "catch {a}", "Magical Strings’ Celtic Yuletide"],
    ["live-holiday-music-at-the-gazebo-and-strolling-carolers-leavenworth-wa", "listen to {a}", "the carolers at the gazebo"],
  ],
  "/christmas-events/lakeland-fl": [
    ["snowfall-and-sparkle-at-lakeside-village-lakeland-fl", "stroll {a}", "Snowfall and Sparkle"],
    ["lakeland-symphony-orchestra-christmas-carols-at-florida-southern-college-fl", "hear {a}", "Christmas carols with the Lakeland Symphony"],
    ["first-friday-holiday-spectacular-at-munn-park-lakeland-fl", "go to the {a}", "First Friday Holiday Spectacular"],
  ],
  "/christmas-events/kissimmee-fl": [
    ["christmas-at-gaylord-palms-kissimmee-fl", "spend an evening at {a}", "Christmas at Gaylord Palms"],
    ["festival-of-lights-and-snow-at-kissimmee-lakefront-park-fl", "stroll the {a}", "Festival of Lights and Snow"],
    ["pomp-snow-and-cirqueumstance-kissimmee-fl", "see {a}", "POMP, SNOW & CIRQUEumstance"],
  ],
  "/christmas-events/chandler-az": [
    ["40th-anniversary-of-the-nutcracker-chandler-az", "dress up for {a}", "the 40th-anniversary Nutcracker"],
    ["tumbleweed-tree-lighting-ceremony-and-parade-of-lights-chandler-az", "watch the {a}", "Tumbleweed tree lighting and Parade of Lights"],
    ["spirit-of-christmas-presented-by-christian-dance-company-chandler-az", "see {a}", "Spirit of Christmas"],
  ],
  "/christmas-events/champaign-il": [
    ["holiday-glow-at-allerton-park-monticello-il", "walk {a}", "Holiday GLOW at Allerton Park"],
    ["night-lights-at-lake-of-the-woods-mahomet-il", "drive {a}", "Night Lights at Lake of the Woods"],
    ["riggs-christmas-market-urbana-il", "browse the {a}", "Riggs Christmas Market"],
    ["cu-ballets-the-nutcracker-champaign-il", "dress up for {a}", "CU Ballet’s Nutcracker"],
  ],
  "/christmas-events/cary-nc": [
    ["nc-chinese-lantern-festival-cary-nc", "walk the {a}", "NC Chinese Lantern Festival"],
    ["skate-the-square-at-fenton-cary-nc", "{a}", "Skate the Square at Fenton"],
    ["tea-with-santa-at-the-umstead-hotel-and-spa-cary-nc", "book {a}", "holiday tea at The Umstead"],
    ["holiday-movies-at-the-cary-theater-nc", "catch {a}", "a holiday movie at The Cary Theater"],
  ],
  "/christmas-events/anchorage-ak": [
    ["the-north-pole-express-christmas-lights-tour-anchorage-ak", "take the {a}", "North Pole Express lights tour"],
    ["zoo-lights-anchorage-ak", "walk {a}", "Zoo Lights"],
    ["the-nutcracker-anchorage-ak", "dress up for {a}", "The Nutcracker"],
    ["the-ugly-sweater-holiday-show-anchorage-ak", "catch {a}", "The Ugly Sweater Holiday Show"],
  ],
  "/christmas-events/rock-hill-sc": [
    ["christmasville-horse-and-carriage-rides-rock-hill-sc", "take one of the {a}", "ChristmasVille carriage rides"],
    ["christmas-candlelight-tours-at-historic-brattonsville-mcconnells-sc", "take {a}", "a candlelight tour at Historic Brattonsville"],
    ["christmasville-rock-hill-sc", "spend an evening at {a}", "ChristmasVille"],
  ],
  "/christmas-events/modesto-ca": [
    ["central-west-ballet-the-nutcracker-modesto-ca", "dress up for {a}", "Central West Ballet’s Nutcracker"],
    ["celebration-of-lights-holiday-parade-modesto-ca", "watch the {a}", "Celebration of Lights parade"],
    ["strut-performing-arts-presents-the-twelve-gifts-of-christmas-modesto-ca", "see {a}", "The Twelve Gifts of Christmas"],
  ],
  "/christmas-events/mcallen-tx": [
    ["south-pole-illuminated-festival-mcallen-tx", "walk the {a}", "South Pole Illuminated Festival"],
    ["imas-guild-christmas-tree-forest-mcallen-tx", "see the {a}", "Christmas Tree Forest"],
    ["a-celtic-christmas-by-a-taste-of-ireland-mcallen-tx", "catch {a}", "A Celtic Christmas"],
    ["the-nutcracker-by-rio-grande-valley-ballet-mcallen-tx", "dress up for {a}", "The Nutcracker"],
  ],
  "/christmas-events/kankakee-il": [
    ["bradley-lighted-christmas-parade-stars-stripes-and-christmas-lights-il", "watch {a}", "Bradley’s lighted parade"],
    ["lion-wreathing-and-city-of-kankakee-tree-lighting-il", "see the {a}", "Lion Wreathing and tree lighting"],
    ["dance-in-the-light-christmas-show-the-season-the-reason-kankakee-il", "see {a}", "the Dance in the Light Christmas Show"],
  ],
  "/christmas-events/jonesboro-ar": [
    ["christmas-at-the-park-jonesboro-ar", "drive {a}", "Christmas at the Park"],
    ["scrooge-the-musical-jonesboro-ar", "see {a}", "Scrooge the Musical"],
    ["judd-hill-farmers-market-christmas-market-jonesboro-ar", "browse the {a}", "Judd Hill Christmas Market"],
    ["downtown-joyfest-jonesboro-ar", "go to {a}", "Downtown JoyFest"],
  ],
  "/christmas-events/high-point-nc": [
    ["winter-glow-at-the-point-at-truist-point-stadium-high-point-nc", "walk {a}", "Winter Glow at Truist Point"],
    ["high-point-university-community-christmas-drive-nc", "drive through the {a}", "High Point University Christmas lights"],
    ["a-christmas-carol-the-musical-at-high-point-theatre-nc", "see {a}", "A Christmas Carol: The Musical"],
  ],
  "/christmas-events/harrisburg-pa": [
    ["hersheypark-christmas-candylane-pa", "spend an evening at {a}", "Christmas Candylane"],
    ["christmas-at-fort-hunter-mansion-harrisburg-pa", "tour {a}", "Fort Hunter Mansion at Christmas"],
    ["the-christmas-tree-showcase-at-hershey-gardens-pa", "see the {a}", "Christmas Tree Showcase"],
    ["george-balanchines-the-nutcracker-central-pennsylvania-youth-harrisburg-pa", "dress up for {a}", "Balanchine’s Nutcracker"],
  ],
  "/christmas-events/fort-lauderdale-fl": [
    ["winterfest-boat-parade-viewing-area-fort-lauderdale-fl", "watch the {a}", "Winterfest Boat Parade"],
    ["hoffmans-chocolates-winter-wonderland-at-flamingo-gardens-davie-fl", "walk {a}", "Hoffman’s Winter Wonderland"],
    ["holiday-magic-whimsical-wonderland-at-bonnet-house-fort-lauderdale-fl", "see {a}", "Holiday Magic at Bonnet House"],
    ["christmas-on-las-olas-fort-lauderdale-fl", "stroll {a}", "Christmas on Las Olas"],
  ],
  "/christmas-events/wilmington-de": [
    ["yuletide-at-winterthur-de", "tour {a}", "Yuletide at Winterthur"],
    ["noel-at-nemours-wilmington-de", "see {a}", "Noël at Nemours"],
    ["holiday-lights-express-wilmington-de", "ride the {a}", "Holiday Lights Express"],
    ["the-nutcracker-wilmington-de", "dress up for {a}", "The Nutcracker"],
  ],
  "/christmas-events/pensacola-fl": [
    ["ballet-pensacolas-the-nutcracker-fl", "dress up for {a}", "Ballet Pensacola’s Nutcracker"],
    ["navarre-christmas-in-the-park-and-merry-market-fl", "browse the {a}", "Navarre Christmas in the Park and Merry Market"],
    ["surfin-santa-beach-parade-pensacola-beach-fl", "catch the {a}", "Surfin’ Santa Beach Parade"],
  ],
  "/christmas-events/palm-beach-fl": [
    ["holiday-evening-tours-at-whitehall-palm-beach-fl", "take {a}", "a holiday evening tour at Whitehall"],
    ["sandis-nightly-music-and-light-shows-and-ferris-wheel-west-palm-beach-fl", "ride the Ferris wheel at {a}", "Sandi’s nightly light shows"],
    ["carols-on-the-lawn-with-the-palm-beach-atlantic-university-concert-choir-fl", "hear {a}", "carols on the lawn"],
    ["dr-seuss-how-the-grinch-stole-christmas-the-musical-west-palm-beach-fl", "see {a}", "the Grinch musical"],
  ],
  "/christmas-events/olympia-wa": [
    ["oly-on-ice-olympia-wa", "skate at {a}", "Oly on Ice"],
    ["the-nutcracker-by-ballet-northwest-olympia-wa", "dress up for {a}", "Ballet Northwest’s Nutcracker"],
    ["olympia-symphony-presents-the-snowman-wa", "see {a}", "The Snowman with the Olympia Symphony"],
  ],
  "/christmas-events/niles-il": [
    ["lightscape-at-chicago-botanic-garden-glencoe-il", "walk {a}", "Lightscape"],
    ["iceland-santas-hollyday-follies-ice-show-niles-il", "see {a}", "Santa’s Hollyday Follies ice show"],
    ["des-plaines-holiday-tree-lighting-il", "catch the {a}", "Des Plaines tree lighting"],
  ],
  "/christmas-events/littleton-co": [
    ["trail-of-lights-littleton-co", "walk the {a}", "Trail of Lights"],
    ["hudson-holidays-littleton-co", "see {a}", "Hudson Holidays"],
    ["original-dickens-carolers-and-santa-on-main-street-littleton-co", "stroll past the {a}", "Dickens carolers on Main Street"],
    ["littleton-symphony-orchestra-holiday-concert-co", "hear the {a}", "Littleton Symphony holiday concert"],
  ],
  "/christmas-events/huntsville-al": [
    ["galaxy-of-lights-huntsville-al", "walk the {a}", "Galaxy of Lights"],
    ["tinsel-trail-huntsville-al", "stroll the {a}", "Tinsel Trail"],
    ["the-nutcracker-huntsville-ballet-al", "dress up for {a}", "Huntsville Ballet’s Nutcracker"],
  ],
  "/christmas-events/green-bay-wi": [
    ["garden-of-lights-green-bay-wi", "walk the {a}", "Garden of Lights"],
    ["merry-and-bright-canopy-lights-suamico-wi", "stroll under the {a}", "Merry & Bright canopy lights"],
    ["holidays-on-the-rails-at-the-national-railroad-museum-green-bay-wi", "see {a}", "Holidays on the Rails"],
  ],
  "/christmas-events/davenport-ia": [
    ["fejervary-holiday-lights-davenport-ia", "walk the {a}", "Fejervary holiday lights"],
    ["new-years-eve-eve-davenport-ia", "celebrate {a}", "New Year’s Eve Eve"],
    ["skate-with-santa-davenport-ia", "{a}", "skate with Santa"],
  ],
  "/christmas-events/columbus-ga": [
    ["gingerbread-village-columbus-ga", "see the {a}", "Gingerbread Village"],
    ["holidays-with-the-wave-columbus-ga", "go to {a}", "Holidays with The WAVE"],
    ["a-cozy-holiday-mystery-columbus-ga", "solve {a}", "A Cozy Holiday Mystery"],
  ],
  "/christmas-events/bossier-city-la": [
    ["reindeer-trails-christmas-light-park-in-greenwood-la", "walk the {a}", "Reindeer Trails light park"],
    ["big-at-the-boardwalk-christmas-weekends-bossier-city-la", "spend an evening at {a}", "Christmas weekends at The Boardwalk"],
    ["christmas-on-caddo-fireworks-festival-in-oil-city-la", "watch the fireworks at {a}", "Christmas on Caddo"],
  ],
  "/christmas-events/augusta-ga": [
    ["holiday-market-at-the-marina-augusta-ga", "browse the {a}", "Holiday Market at the Marina"],
    ["home-alone-live-in-concert-augusta-ga", "see {a}", "Home Alone in concert"],
    ["cirque-musica-holiday-wonderland-augusta-ga", "catch {a}", "Cirque Musica Holiday Wonderland"],
  ],
  "/christmas-events/annapolis-md": [
    ["eastport-yacht-club-lights-parade-annapolis-md", "watch the {a}", "Eastport Yacht Club Lights Parade"],
    ["lights-on-the-bay-at-sandy-point-state-park-annapolis-md", "drive {a}", "Lights on the Bay"],
    ["1776-yuletide-in-revolutionary-annapolis-md", "step into {a}", "Yuletide in Revolutionary Annapolis"],
    ["north-pole-lights-walk-at-willow-oak-flower-and-herb-farm-severn-md", "stroll the {a}", "North Pole Lights Walk"],
  ],
};
var MD_KIDDY = /\b(?:kids?|children'?s?|family|families|young people|toddlers?|baby|story ?time|santa|cuentos|american girl|my first)\b/i;
function mdCardList(html) {
  const out = [];
  for (const m of html.matchAll(CARD_RE)) {
    const a = m[0], cal = (/\bdata-cal="([^"]*)"/.exec(a) || [])[1]; if (!cal) continue;
    let c; try { c = JSON.parse(cal.replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&amp;/g, "&")); } catch (e) { continue; }
    const end = sectionEnd(html, m.index), body = html.slice(m.index, end > 0 ? end : m.index + 30000);
    const slug = (/data-rtt-evp="([^"]+)"/.exec(body) || /href="\/christmas-events\/([a-z0-9-]+-[a-z]{2})"/.exec(body) || [])[1] || "";
    const ds = (c.d || []).map((x) => [x[0], x[3] || x[0]]), last = ds.reduce((z, x) => (x[1] > z ? x[1] : z), ""), first = ds.reduce((z, x) => (!z || x[0] < z ? x[0] : z), "");
    out.push({ town: mdText((/\bdata-xf-town="([^"]*)"/.exec(a) || [])[1] || ""), dates: ds.map((x) => x[0]).sort(), name: c.n || "", slug, ty: ((/\bdata-xf-ty="([^"]*)"/.exec(a) || [])[1] || "").split(" "), fl: ((/\bdata-xf-fl="([^"]*)"/.exec(a) || [])[1] || "").split(" "), first, last, run: ds.some((x) => x[1] > x[0]), id: (/\bid="(ev-[^"]+)"/.exec(a) || [])[1] || "", town: mdText((/\bdata-xf-town="([^"]*)"/.exec(a) || [])[1] || ""), u: c.u || "" });
  }
  return out;
}
function mdWhen(c, today) {
  const md = (d) => MD_MOL[mdDate(d).getUTCMonth()] + " " + mdDate(d).getUTCDate();
  if (c.run) return c.first > today ? `${md(c.first)} to ${md(c.last)}` : `through ${md(c.last)}`;
  // a series of single dates: the next one still to come, never a date that has passed
  const up = (c.dates || []).filter((d) => d >= today), nx = up[0] || c.first;
  return md(nx) + (up.length > 1 ? " and later dates" : "");
}
function mdCouplesFaq(html, path, today) {
  if (MD_FR) return mdCouplesFaqFr(html, path, today);
  if (MD_DE) return mdCouplesFaqDe(html, path, today);
  if (MD_NL) return mdCouplesFaqNl(html, path, today);
  if (MD_IT) return mdCouplesFaqIt(html, path, today);
  const city = mdCity(html); if (city === "this city") return null;
  const cs = mdCardList(html).filter((c) => c.slug && c.last >= today), by = new Map(cs.map((c) => [c.slug, c]));
  const link = (c, t) => [`<a href="/christmas-events/${c.slug}">${mdEsc(t || c.name)}</a>`, t || c.name];
  const phrase = (c, say, lab) => { const [h, t] = link(c, lab); return [say.replace("{a}", h) + ` (${mdWhen(c, today)})`, say.replace("{a}", t) + ` (${mdWhen(c, today)})`]; };
  const adultOk = (c) => !c.fl.includes("little") && !MD_KIDDY.test(c.name) && !/\b(?:church|chapel|parish|ministr(?:y|ies)|reindeer)\b/i.test(c.name) && c.ty.some((t) => ["lights", "market", "show", "outing", "food"].includes(t));
  let picks = (MD_COUPLES[path] || []).map(([slug, say, lab]) => by.get(slug) && phrase(by.get(slug), say, lab)).filter(Boolean).slice(0, 5);
  if (picks.length < 3) picks = cs.filter(adultOk).sort((a, b) => (b.run - a.run) || (a.first < b.first ? -1 : 1)).slice(0, 4).map((c) => phrase(c, c.ty.includes("show") ? "see {a}" : c.ty.includes("market") ? "browse {a}" : "visit {a}"));
  const free = cs.filter((c) => c.fl.includes("free") && adultOk(c) && c.ty.some((t) => ["lights", "market", "outing"].includes(t)));
  const freeRun = free.filter((c) => c.run), freeDay = free.filter((c) => !c.run && c.first >= today).sort((a, b) => (a.first < b.first ? -1 : 1));
  const seenN = new Set(), uniq = (c) => { const k = c.name.toLowerCase(); if (seenN.has(k)) return false; seenN.add(k); return true; };
  const fp = [...freeRun.filter(uniq).slice(0, 2), ...freeDay.filter(uniq).slice(0, 4 - Math.min(2, freeRun.length))].slice(0, 4).map((c) => phrase(c, "{a}"));
  const C = mdText(city), qa = [];
  const list = (xs, k) => mdAnd(xs.map((x) => x[k]));
  if (picks.length >= 2) qa.push([`What are the most romantic Christmas things to do in ${C}?`,
    `For a Christmas date in ${mdEsc(C)}, ${list(picks, 0)}. Every date is checked on the organizer’s website, and each name links to the details.`,
    `For a Christmas date in ${C}, ${list(picks, 1)}. Every date is checked on the organizer's website.`]);
  if (fp.length >= 2) qa.push([`What are some free Christmas date ideas in ${C}?`,
    `${list(fp, 0).replace(/^./, (x) => x.toUpperCase())} are ${fp.length === 2 ? "both" : "all"} free, and most look their best after dark.${html.includes('id="free-events"') ? ' <a href="#free-events">See every free event</a>.' : ""}`,
    `${list(fp, 1).replace(/^./, (x) => x.toUpperCase())} are ${fp.length === 2 ? "both" : "all"} free, and most look their best after dark.`]);
  return qa.length ? qa : null;
}
function mdAddCouplesFaq(html, path, today) {
  const qa = mdCouplesFaq(html, path, today); if (!qa) return html;
  const at = html.indexOf('<h2 id="faq"'), d = at < 0 ? -1 : html.indexOf('<div class="rtt-post__faq">', at); if (d < 0) return html;
  const k = d + '<div class="rtt-post__faq">'.length;
  let out = html.slice(0, k) + qa.map(([q, a]) => `<details class="rtt-faq-cp"><summary>${mdEsc(q)}</summary><p>${a}</p></details>`).join("") + html.slice(k);
  out = out.replace(/(<script type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g, (m, x, j, y) => {
    if (!/"FAQPage"/.test(j)) return m;
    try { const o = JSON.parse(j), g = o["@graph"] || [o], f = g.find((n) => n["@type"] === "FAQPage" && /#faq$/.test(n["@id"] || "")); if (!f) return m;
      f.mainEntity = [...qa.map(([q, , t]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: t } })), ...(f.mainEntity || [])];
      return x + JSON.stringify(o).replace(/</g, "\\u003c") + y; } catch (e) { return m; }
  });
  return out;
}
/* owner request (Nov 30 2026): the home page's journey rail on the city page (New York first): a bar under the
   header on phones, and on computers the same bar as a floating card over the guide's column (the side margins
   hold ads).
   A small train rides a track under the header as the page scrolls; dots are the page's sections, the red runs as far
   as you have read, and the bar names the next stop and jumps there when tapped. Nothing shows without JavaScript. */
var MD_RAIL = `<style id="rtt-rail-css">
.rhj{position:fixed;left:0;right:0;top:var(--rhj-top,44px);z-index:9;height:42px;background:rgba(255,253,248,.94);-webkit-backdrop-filter:blur(10px) saturate(1.1);backdrop-filter:blur(10px) saturate(1.1);box-shadow:0 14px 22px -20px rgba(43,38,34,.5);transform:translateY(-120%);visibility:hidden;transition:transform .32s cubic-bezier(.2,.8,.2,1),visibility 0s linear .32s;font-family:"Nunito",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#2b2622}
.rhj.is-on{transform:none;visibility:visible;transition:transform .32s cubic-bezier(.2,.8,.2,1),visibility 0s}
.rhj__next{display:flex;align-items:center;gap:9px;width:100%;height:40px;margin:0;padding:0 6vw;border:0;background:transparent;color:inherit;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent;font:inherit}
.rhj__k{flex:none;font-size:13px;font-weight:700;color:#6b625b}
.rhj__n{flex:1 1 auto;min-width:0;font-family:"Fraunces",Georgia,serif;font-weight:600;font-size:16.5px;line-height:1.2;letter-spacing:-.005em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rhj__c{display:none;flex:none;font-size:12.5px;font-weight:700;color:#6b625b}
.rhj__go{flex:none;padding:5px 14px;border-radius:999px;background:#ee7b6c;color:#2b2622;font-size:13px;font-weight:800;line-height:1.2;transition:background .2s,color .2s}
.rhj__go:empty{display:none}
.rhj__next:focus-visible{outline:3px solid #b8443a;outline-offset:-3px}
.rhj__track{position:absolute;left:0;right:0;bottom:0;height:2px;background:rgba(43,38,34,.12)}
.rhj__fill{position:absolute;left:0;right:0;top:0;height:2px;background:#c2463f;transform-origin:left;transform:scaleX(var(--rhj-p,0))}
.rhj__stop{position:absolute;top:-2px;width:6px;height:6px;margin-left:-3px;border-radius:50%;background:#fffdf8;box-shadow:0 0 0 1.5px rgba(43,38,34,.3)}
.rhj__stop.is-done{background:#c2463f;box-shadow:0 0 0 1.5px #c2463f}
.rhj__train{position:absolute;left:calc(var(--rhj-p,0) * (100% - 12px));top:-5px;width:12px;height:12px;border-radius:50%;background:#c2463f;box-shadow:0 0 0 2.5px #fffdf8,0 1px 5px 2px rgba(43,38,34,.28)}
.header--menu-open .rhj{display:none}
.rhj--f .rhj__next{padding-right:calc(6vw + 92px)}
.rhj__f{position:absolute;right:6vw;top:7px;display:inline-flex;align-items:center;gap:5px;height:28px;padding:0 12px;border-radius:999px;background:#2b2622;color:#fffdf8!important;font:800 13px/1 "Nunito",sans-serif;text-decoration:none!important;-webkit-tap-highlight-color:transparent}
.rhj--f .rhj__go{background:transparent;padding:5px 4px;color:#b8443a}
.rhj__f:focus-visible{outline:3px solid #b8443a;outline-offset:2px}
@keyframes rttXfHi{0%{box-shadow:0 0 0 0 rgba(194,70,63,.55)}100%{box-shadow:0 0 0 18px rgba(194,70,63,0)}}
.rtt-xf.rtt-xf--hi{animation:rttXfHi 1.1s ease-out 2;border-radius:16px}
@media (prefers-reduced-motion:reduce){.rtt-xf.rtt-xf--hi{animation:none}}
/* computers and tablets: the same bar as a floating card over the guide's column, with the section you are in,
   how far along you are, and every section as a stop you can click on the line */
@media (min-width:861px){
  .rhj{left:50%;right:auto;width:min(760px,calc(100vw - 48px));height:56px;margin-top:30px;border-radius:18px;border:1px solid rgba(43,38,34,.08);background:rgba(255,253,248,.95);box-shadow:0 26px 44px -30px rgba(43,38,34,.55),0 2px 6px -4px rgba(43,38,34,.18);transform:translate(-50%,-160%)}
  .rhj.is-on{transform:translate(-50%,0)}
  .rhj__next{height:46px;padding:0 18px 0 20px;gap:12px}
  .rhj__k{font-size:11px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#b8443a}
  .rhj__n{font-size:18px}
  .rhj__c{display:inline}
  .rhj__go{padding:8px 16px;font-size:13.5px;background:#2b2622;color:#fffdf8}
  .rhj__next:hover .rhj__go{background:#b8443a}
  .rhj__track{left:20px;right:20px;bottom:9px;height:3px;border-radius:3px}
  .rhj--f .rhj__next{padding-right:128px}
  .rhj__f{right:18px;top:9px;height:30px;padding:0 14px;font-size:13.5px;background:#b8443a}
  .rhj__f:hover{background:#2b2622}
  .rhj--f .rhj__go{padding:8px 16px;background:#2b2622;color:#fffdf8}
  .rhj__fill{height:3px;border-radius:3px;background:linear-gradient(90deg,#ee7b6c,#c2463f)}
  .rhj__stop{top:-4px;width:11px;height:11px;margin-left:-5.5px;cursor:pointer;transition:transform .2s}
  .rhj__stop:hover{transform:scale(1.35)}
  .rhj__stop::after{content:attr(data-n);position:absolute;left:50%;top:18px;transform:translateX(-50%);padding:5px 9px;border-radius:8px;background:#2b2622;color:#fffdf8;font:700 12px/1.2 "Nunito",sans-serif;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .15s}
  .rhj__stop:hover::after{opacity:1}
  .rhj__train{top:-6px;width:15px;height:15px;left:calc(var(--rhj-p,0) * (100% - 15px));box-shadow:0 0 0 3px #fffdf8,0 2px 8px 2px rgba(194,70,63,.35)}
}
/* the tour: a short tip about each section the first time you reach it (how this guide works, as you go) */
.rhj__tip{position:absolute;top:calc(100% + 12px);left:12px;right:12px;z-index:2;padding:13px 14px 12px;border-radius:16px;background:#2b2622;color:#fffdf8;box-shadow:0 22px 40px -22px rgba(43,38,34,.7);opacity:0;visibility:hidden;transform:translateY(-6px);transition:opacity .25s ease,transform .3s cubic-bezier(.2,.8,.2,1),visibility 0s linear .3s;font-family:"Nunito",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;text-align:left}
.rhj__tip.is-on{opacity:1;visibility:visible;transform:none;transition:opacity .25s ease,transform .3s cubic-bezier(.2,.8,.2,1),visibility 0s}
.rhj__tip::before{content:"";position:absolute;top:-6px;left:var(--tip-a,50%);width:12px;height:12px;margin-left:-6px;background:#2b2622;border-radius:2px;transform:rotate(45deg)}
.rhj__tk{display:flex;align-items:center;gap:8px;margin:0 0 4px;font-size:11px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#f2c14e}
.rhj__tk i{flex:1 1 auto;height:3px;border-radius:3px;background:rgba(255,253,248,.18);overflow:hidden;font-style:normal}
.rhj__tk i b{display:block;height:100%;width:var(--tip-p,0%);background:#f2c14e;border-radius:3px;transition:width .4s ease}
.rhj__th{margin:0 0 4px;font-family:"Fraunces",Georgia,serif;font-weight:600;font-size:17px;line-height:1.25;color:#fffdf8}
.rhj__tt{margin:0;font-size:14.5px;line-height:1.5;color:rgba(255,253,248,.86)}
.rhj__ta{display:flex;align-items:center;gap:8px;margin-top:10px}
.rhj__ta button{min-height:34px;padding:6px 14px;border:0;border-radius:999px;font:800 13px/1.2 "Nunito",sans-serif;cursor:pointer}
.rhj__ok{background:#ee7b6c;color:#2b2622}
.rhj__ok:hover{background:#f39486}
.rhj__off{margin-left:auto;background:transparent;color:rgba(255,253,248,.7);text-decoration:underline;text-underline-offset:3px}
.rhj__off:hover{color:#fffdf8}
.rhj__ta button:focus-visible{outline:3px solid #f2c14e;outline-offset:2px}
@media (min-width:861px){.rhj__tip{left:var(--tip-x,50%);right:auto;width:340px;margin-left:-170px}}
@media (prefers-reduced-motion:reduce){.rhj,.rhj.is-on,.rhj__tip,.rhj__tip.is-on{transition:none}}
</style><script id="rtt-rail-js">(function(){
 function init(){
  if(!window.matchMedia||document.querySelector('nav.rhj'))return;
  var still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var defs=[['#rtt-big','Top picks','The season\u2019s big ones, picked by Rally. Tap any name for photos, prices and directions.'],
    ['section.rtt-ag',"What's on today",'What you can do today and this weekend, with times. The full list is one tap away.'],
    ['#find','Filters','Use the filters: tap Santa, Free or This weekend, or pick a town, and the list shows only what fits you. The Filters button on this bar brings you back here anytime.'],
    ['.rtt-fp__h--free','Free events','Every event in this part is free. Tap \u201cAdd to calendar\u201d on a card to save the date.'],
    ['.rtt-fp__h--paid','Ticketed events','Prices are on each card. The big red button on a card opens that event\u2019s own page, with photos, times and directions.'],
    ['#planner','The season calendar','Every event as a bar across the season, so you can plan around your own dates.'],
    ['#weekly-emails','Weekly emails','One email a week with the best new events we find. Free, and you can unsubscribe anytime.'],
    ['#faq','Your questions','Quick answers to what people ask most: free events, Santa, dates and tickets.']];
  var stops=[];defs.forEach(function(x){var el=document.querySelector(x[0]);if(el){var d=el.closest('details');stops.push({el:d&&!d.open?d:el,name:x[1],tip:x[2]})}});
  stops.sort(function(a,b){return a.el.compareDocumentPosition(b.el)&4?-1:1});
  /* opened with #section in the address (#weekly-emails, #faq...): images and late boxes move the page after the
     browser's first jump, so land on it again once the page has loaded */
  if(location.hash.length>1){var tgt=null;try{tgt=document.getElementById(decodeURIComponent(location.hash.slice(1)))}catch(e){}
    if(tgt){var moved=false,land=function(){var off=below()+(innerWidth>860?112:64);if(!moved&&Math.abs(tgt.getBoundingClientRect().top-off)>60)window.scrollTo(0,tgt.getBoundingClientRect().top+window.pageYOffset-off)};
      ['wheel','touchstart','keydown','mousedown'].forEach(function(k){window.addEventListener(k,function(){moved=true},{passive:true,once:true})});
      land();window.addEventListener('load',function(){[200,900,2000,3500].forEach(function(t){setTimeout(land,t)})})}}
  /* the Create Your Christmas planner's sheet points at a heading it only builds when opened: name it meanwhile */
  function planName(){[].forEach.call(document.querySelectorAll('.rpl-sheet[aria-labelledby]'),function(sh){if(!document.getElementById(sh.getAttribute('aria-labelledby'))&&!sh.getAttribute('aria-label'))sh.setAttribute('aria-label','Your Christmas plan')})}
  planName();window.addEventListener('load',function(){planName();setTimeout(planName,3000)});
  if(stops.length<3)return;
  var rail=document.createElement('nav');rail.className='rhj';rail.setAttribute('aria-label','Sections of this guide');
  rail.innerHTML='<button class="rhj__next" type="button"><span class="rhj__k">Next stop</span><span class="rhj__n"></span><span class="rhj__c"></span><span class="rhj__go" aria-hidden="true">Go</span></button><div class="rhj__track" aria-hidden="true"><i class="rhj__fill"></i><i class="rhj__train"></i></div>'
    +'<div class="rhj__tip" role="status" aria-live="polite"><p class="rhj__tk"><span></span><i><b></b></i></p><p class="rhj__th"></p><p class="rhj__tt"></p><div class="rhj__ta"><button class="rhj__ok" type="button">Got it</button><button class="rhj__off" type="button">Hide tips</button></div></div>';
  /* owner request (Nov 30 2026): the filters are always one tap away from the bar */
  var fx=document.getElementById('find');
  if(fx){rail.classList.add('rhj--f');var fb=document.createElement('a');fb.className='rhj__f';fb.href='#find';fb.innerHTML='<svg aria-hidden="true" focusable="false" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 6h16M7 12h10M10 18h4"/></svg><span>Filters</span>';
    fb.addEventListener('click',function(e){e.preventDefault();try{seen.Filters=1;save()}catch(x){}try{if(typeof gtag==='function')gtag('event','city_rail_filters',{page_path:location.pathname})}catch(x){}
      window.scrollTo({top:fx.getBoundingClientRect().top+window.pageYOffset-below()-(innerWidth>860?100:52),behavior:still?'auto':'smooth'});
      fx.classList.remove('rtt-xf--hi');void fx.offsetWidth;fx.classList.add('rtt-xf--hi');setTimeout(function(){var c=fx.querySelector('.rtt-xf__chip');if(c)try{c.focus({preventScroll:true})}catch(x){}},still?0:600)});
    rail.insertBefore(fb,rail.querySelector('.rhj__track'))}
  document.body.appendChild(rail);rail.inert=true;
  var btn=rail.querySelector('.rhj__next'),kEl=rail.querySelector('.rhj__k'),nEl=rail.querySelector('.rhj__n'),cEl=rail.querySelector('.rhj__c'),goEl=rail.querySelector('.rhj__go'),track=rail.querySelector('.rhj__track'),train=rail.querySelector('.rhj__train');
  var dots=stops.map(function(s,i){var d=document.createElement('i');d.className='rhj__stop';d.setAttribute('data-n',s.name);d.addEventListener('click',function(){jump(i,'dot')});track.insertBefore(d,train);return d});
  var header=document.getElementById('header')||document.querySelector('header'),footer=document.getElementById('footer-sections');
  var next=-1,raf=0;
  /* the tour: the first time you reach a section, a tip under the bar says what it is and how to use it.
     Each tip shows once (remembered on this device), closes by itself, and "Hide tips" turns them off. */
  var tip=rail.querySelector('.rhj__tip'),tK=tip.querySelector('.rhj__tk span'),tP=tip.querySelector('.rhj__tk b'),tH=tip.querySelector('.rhj__th'),tT=tip.querySelector('.rhj__tt');
  var KEY='rtt-rail-tips-v1',seen={},off=false,tipFor=-2,tipTimer=0,hoverTip=false,pend=-3,pendT=0,shownAt=0;
  try{var sv=JSON.parse(localStorage.getItem(KEY)||'{}');seen=sv.seen||{};off=!!sv.off}catch(e){}
  if(window.innerWidth<=860)off=true;   /* phones (Nov 30 2026): the tips covered half the screen while reading; the rail itself stays */
  function save(){try{localStorage.setItem(KEY,JSON.stringify({seen:seen,off:off}))}catch(e){}}
  function ev(n,p){try{if(typeof gtag==='function')gtag('event',n,Object.assign({page_path:location.pathname},p||{}))}catch(e){}}
  /* a tip only counts as seen once it has been on screen for a moment, so racing past a section saves it for later */
  function hideTip(){clearTimeout(tipTimer);if(tipFor>-2&&Date.now()-shownAt<1500){delete seen[tipFor<0?'_intro':stops[tipFor].name];save()}tip.classList.remove('is-on');tipFor=-2}
  function placeTip(i){if(innerWidth<=860){var r=rail.getBoundingClientRect(),dx=i<0?24:dots[i].getBoundingClientRect().left+5-r.left-12;tip.style.setProperty('--tip-a',Math.max(18,Math.min(r.width-42,dx))+'px');return}
    var rr=rail.getBoundingClientRect(),x=i<0?rr.width/2:dots[i].getBoundingClientRect().left+5.5-rr.left,cx=Math.max(170,Math.min(rr.width-170,x));
    tip.style.setProperty('--tip-x',cx+'px');tip.style.setProperty('--tip-a',(170+x-cx)+'px')}
  function showTip(i){if(off)return;var k=i<0?'_intro':stops[i].name;if(seen[k])return;seen[k]=1;save();
    if(i<0){tK.textContent='How this guide works';tP.style.width='0%';tH.textContent='Your guide to this page';tT.textContent=innerWidth>860?'Each dot is a part of this guide. Click Go for the next part, or any dot to jump straight there. We\u2019ll share a tip as you reach each one.':'The line shows how far you are through the guide. Tap Go to jump to the next part. We\u2019ll share a tip as you reach each one.'}
    else{tK.textContent='Tip '+(i+1)+' of '+stops.length;tP.style.width=((i+1)/stops.length*100)+'%';tH.textContent=stops[i].name;tT.textContent=stops[i].tip}
    tipFor=i;shownAt=Date.now();placeTip(i);tip.classList.add('is-on');ev('city_rail_tip',{tip:i<0?'intro':stops[i].name});
    clearTimeout(tipTimer);(function wait(){tipTimer=setTimeout(function(){if(hoverTip)return wait();hideTip()},i<0?9000:7000)})()}
  tip.addEventListener('mouseenter',function(){hoverTip=true});tip.addEventListener('mouseleave',function(){hoverTip=false});
  tip.querySelector('.rhj__ok').addEventListener('click',function(){hideTip()});
  tip.querySelector('.rhj__off').addEventListener('click',function(){off=true;save();hideTip();ev('city_rail_tips_off')});
  function top(el){return el.getBoundingClientRect().top+window.pageYOffset}
  /* the bar sits under the header and under any promo bar pinned over it (the Cyber Monday bar, #rtt-cy) */
  function below(){var hb=header?Math.max(0,Math.round(header.getBoundingClientRect().bottom)):0;
    [].forEach.call(document.querySelectorAll('#rtt-cy'),function(b){var r=b.getBoundingClientRect();if(r.height>0&&r.top<=hb+2&&r.bottom>hb&&getComputedStyle(b).visibility!=='hidden'){var bt=r.bottom;
      /* its pull-down tab hangs below it: on phones the bar's text sits right under it, so clear the tab too */
      if(innerWidth<=860)[].forEach.call(b.querySelectorAll('*'),function(k){var q=k.getBoundingClientRect();if(q.height>0&&q.top<r.bottom&&q.bottom>bt&&q.bottom-r.bottom<40)bt=q.bottom});hb=Math.round(bt)}});return hb}
  var pos=null,stale=true,lastHb=-1,done=[];
  function measure(){stale=false;var tops=stops.map(function(s){return top(s.el)}),ft=footer?top(footer):1e9;
    var first=tops[0],span=Math.max(1,tops[tops.length-1]-first);pos={tops:tops,first:first,span:span,start:first-window.innerHeight*.6,foot:ft};
    /* stops are evenly spaced, so short sections never bunch up; the train moves between two stops in step with how far
       you are through that section */
    for(var i=0;i<dots.length;i++)dots[i].style.left=(i/(dots.length-1)*100)+'%'}
  function jump(i,src){var s=stops[i];if(!s)return;var hb=below();
    try{if(typeof gtag==='function')gtag('event','city_rail_go',{stop:s.name,placement:src,page_path:location.pathname})}catch(e){}
    window.scrollTo({top:top(s.el)-hb-(innerWidth>860?100:52),behavior:still?'auto':'smooth'})}
  function paint(){raf=0;
    var y=window.pageYOffset,vh=window.innerHeight,hb=below();
    if(stale||!pos)measure();
    if(hb!==lastHb){lastHb=hb;rail.style.setProperty('--rhj-top',hb+'px')}
    var line=y+hb+(innerWidth>860?130:80);   /* just under the bar (taller on computers) */
    var n=-1,h=-1;for(var i=0;i<stops.length;i++){var d=pos.tops[i]<=line;if(d)h=i;if(d!==done[i]){done[i]=d;dots[i].classList.toggle('is-done',d)}if(!d&&n<0)n=i}
    var fi=h<0?0:h+(h<stops.length-1?Math.max(0,Math.min(1,(line-pos.tops[h])/Math.max(1,pos.tops[h+1]-pos.tops[h]))):0);
    rail.style.setProperty('--rhj-p',(fi/(stops.length-1)).toFixed(4));
    cEl.textContent=(h+1)+' of '+stops.length;
    /* offer a section's tip once you have settled in it (not while racing past) */
    if(tipFor>-2&&h!==tipFor&&tip.classList.contains('is-on'))hideTip();
    if(h!==pend){pend=h;clearTimeout(pendT);if(!off&&(h>=0?!seen[stops[h].name]:!seen._intro))pendT=setTimeout(function(){if(pend===h&&rail.classList.contains('is-on')&&tipFor!==h)showTip(h)},700)}
    if(n!==next){next=n;if(n<0){kEl.textContent='Last stop';nEl.textContent=stops[stops.length-1].name;goEl.textContent='';btn.setAttribute('aria-label','You are at the last stop, '+stops[stops.length-1].name)}else{kEl.textContent='Next stop';nEl.textContent=stops[n].name;goEl.textContent='Go';btn.setAttribute('aria-label','Go to the next stop, '+stops[n].name)}}
    var on=y>pos.start&&(y+vh)<pos.foot+120;
    if(on!==rail.classList.contains('is-on')){if(!on)hideTip();rail.classList.toggle('is-on',on);rail.inert=!on;document.documentElement.style.scrollPaddingTop=on?(hb+(innerWidth>860?100:52))+'px':''}
  }
  function fresh(){stale=true;req()}
  function req(){if(!raf)raf=requestAnimationFrame(paint)}
  window.addEventListener('load',fresh);
  if(window.ResizeObserver)new ResizeObserver(function(){stale=true;req()}).observe(document.body);
  document.addEventListener('toggle',function(){stale=true;req()},true);
  btn.addEventListener('click',function(){if(next>=0)jump(next,'bar')});
  window.addEventListener('scroll',req,{passive:true});window.addEventListener('resize',fresh);
  paint();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();</script>`;
/* every city page (from #33, Nov 25 2026, rebuilt Nov 30): Squarespace stamps one site-wide location (New York,
   40.7207559, -74.0007613) in og:latitude/og:longitude on every page, and serves og:image over http. A city page
   gets its own place (the middle of its events' GeoCoordinates: a median, so one far-off event cannot pull it away),
   or loses the tags when it has none; New York keeps them, they are right for it. The today page's weather reads
   these coordinates, so other cities need them before they get a today page. */
var MD_SITE_GEO = ["40.7207559", "-74.0007613"];
function mdGeoHead(html, path) {
  if (!html) return html;
  let out = html;
  const lat = (out.match(/<meta property="og:latitude" content="([^"]*)"/) || [])[1];
  if (lat === MD_SITE_GEO[0] && !/\/christmas-events\/(?:new-york-ny|nyc)$/.test(path || "")) {
    const pts = [...out.matchAll(/"GeoCoordinates"\s*,\s*"latitude"\s*:\s*(-?\d+(?:\.\d+)?)\s*,\s*"longitude"\s*:\s*(-?\d+(?:\.\d+)?)/g)]
      .map((m) => [Number(m[1]), Number(m[2])]).filter(([a, b]) => Math.abs(a) <= 90 && Math.abs(b) <= 180 && !(Math.abs(a - 40.7207559) < 1e-6 && Math.abs(b + 74.0007613) < 1e-6));
    if (pts.length) {
      const med = (xs) => { const v = [...xs].sort((x, y) => x - y), k = v.length >> 1; return v.length % 2 ? v[k] : (v[k - 1] + v[k]) / 2; };
      const a = med(pts.map((p) => p[0])).toFixed(4), b = med(pts.map((p) => p[1])).toFixed(4);
      out = out.replace(/(<meta property="og:latitude" content=")[^"]*/, (m, k) => k + a).replace(/(<meta property="og:longitude" content=")[^"]*/, (m, k) => k + b);
    } else out = out.replace(/<meta property="og:(?:latitude|longitude)" content="[^"]*"\s*\/?>\n?/g, "");
  }
  return out.replace(/(<meta (?:property="og:image"|name="twitter:image"|itemprop="image"|itemprop="thumbnailUrl") content=")http:\/\/(static1\.squarespace\.com\/)/g, "$1https://$2")
    .replace(/(<link rel="image_src" href=")http:\/\/(static1\.squarespace\.com\/)/g, "$1https://$2");
}
/* owner request (Nov 30 2026): no confirmation email is sent, so city pages never say one was. The site-wide sign-up
   script's English wording ("The elves are on it!", "we sent a magic link", "check your inbox to confirm") becomes a
   plain thank-you; a new subscriber goes straight to the Ad-Free page (no "confirm" flag, no pause on the elves
   panel); and the page remembers its city's name so the Ad-Free page can offer "Back to <city>". */
function mdSignupCopy(html) {
  if (!html || !html.includes("window.__alInit")) return html;
  let out = mdSignupText(html);
  const name = mdText(mdCity(out));
  if (name && name !== "this city" && !out.includes('id="rtt-back-name"')) {
    const tag = `<script id="rtt-back-name">try{sessionStorage.setItem("rtt-back-name:"+location.pathname,${JSON.stringify(name).replace(/</g, "\\u003c")})}catch(e){}</script>`;
    const b = out.lastIndexOf("</body>"); out = b > 0 ? out.slice(0, b) + tag + out.slice(b) : out + tag;
  }
  return out;
}
function mdSignupText(html) {
  const sub = (s) => s.replace(/"/g, "\\u201d");
  let city = "";
  let out = html.replace(/"wait_k": "[^"]*", "wait_h": "[^"]*elves[^"]*", "wait_p": "([^"]*)", "wait_s": "[^"]*"/, (m, p) => {
    city = (p.match(/for new (.+?) Christmas events/) || [])[1] || "";
    return `"wait_k": "You\u2019re on the list", "wait_h": "Thanks for signing up!", "wait_p": "${sub(city ? `Every week we\u2019ll send you the best new ${city} Christmas events we find.` : "Every week we\u2019ll send you the best new Christmas events we find.")}", "wait_s": ""`;
  });
  out = out.replace(/"cf_k": "Check your inbox", "cf_h": "[^"]*", "cf_p": "[^"]*", "cf_s": "[^"]*"/, () => `"cf_k": "You\u2019re on the list", "cf_h": "Thanks for signing up!", "cf_p": "${sub(city ? `Every week we\u2019ll send {e} the best new ${city} Christmas events we find.` : "Every week we\u2019ll send {e} the best new Christmas events we find.")}", "cf_s": ""`)
    .replace(`"fg_fine": "Free. We'll send one quick email to confirm it's you. Unsubscribe anytime."`, `"fg_fine": "Free. Unsubscribe anytime."`)
    .replace(`"fg_ok": "Filters unlocked! Check your inbox to confirm your email."`, `"fg_ok": "Filters unlocked!"`)
    .replace(`"mp_ok_p": "Tap below for directions to {e}. Then check your inbox to confirm your email."`, `"mp_ok_p": "Tap below for directions to {e}."`)
    .replace("if(fresh)go(true,350)", "if(fresh)go(false,0)");
  return out;
}
/* the Ad-Free page (/ad-free): never says a confirmation email was sent, and anyone who came from a city guide gets a
   "Back to <city>" button at the top and "No thanks, take me back to <city>" under the offer */
var MD_AF_BACK = String.raw`<script id="rtt-af-backbtn">(function(d){try{
 var bk=null;try{bk=sessionStorage.getItem('rtt-af-back')}catch(e){}
 var ref='';try{var r=new URL(d.referrer);if(r.origin===location.origin)ref=r.pathname}catch(e){}
 var path=/^\/christmas-events\/[a-z0-9-]+(\/this-weekend)?\/?$/.test(ref)?ref.replace(/\/$/,''):(bk&&/^\/christmas-events\/[a-z0-9-]+/.test(bk)?bk:'');
 if(!path)return;
 var name=null;try{name=sessionStorage.getItem('rtt-back-name:'+path.split('#')[0].replace(/\/this-weekend$/,''))}catch(e){}
 if(!name){var sl=path.split('#')[0].replace(/\/this-weekend$/,'').split('/').pop().replace(/-[a-z]{2}$/,'');name=sl.split('-').map(function(w){return w.charAt(0).toUpperCase()+w.slice(1)}).join(' ')}
 name=String(name).replace(/[<>&"]/g,'');
 try{sessionStorage.setItem('rtt-af-back',path)}catch(e){}
 var st=d.createElement('style');st.textContent='.rtt-backbtn{display:inline-flex;align-items:center;gap:8px;margin:0 0 18px;padding:10px 18px 10px 14px;border-radius:999px;background:#fff;border:1.5px solid #e3d3bd;color:#2b2622!important;font:800 15px/1.2 Nunito,system-ui,sans-serif;text-decoration:none!important;box-shadow:0 10px 22px -16px rgba(43,38,34,.5);transition:border-color .2s,transform .2s}.rtt-backbtn:hover{border-color:#b8443a;transform:translateX(-2px)}.rtt-backbtn:focus-visible{outline:3px solid #b8443a;outline-offset:2px}.rtt-backbtn b{color:#b8443a;font-size:18px;line-height:1}';d.head.appendChild(st);
 var n=0,t=setInterval(function(){var box=d.querySelector('#rtt-sell .h-a');if(!box&&++n<40)return;clearInterval(t);if(!box||d.querySelector('.rtt-backbtn'))return;
  var a=d.createElement('a');a.className='rtt-backbtn';a.href=path;a.innerHTML='<b aria-hidden="true">\u2190</b><span></span>';a.querySelector('span').textContent='Back to '+name;
  a.addEventListener('click',function(){try{if(typeof gtag==='function')gtag('event','adfree_back_click',{back_to:path,transport_type:'beacon'})}catch(e){}});
  box.insertBefore(a,box.firstChild);
  var sk=d.querySelector('#rtt-sell .skip a');if(sk&&/back to my events/.test(sk.textContent)){sk.textContent='No thanks, take me back to '+name+' \u2192';sk.setAttribute('href',path)}
 },125);
}catch(e){}})(document);</script>`;
function mdAdFree(html) {
  if (!html) return html;
  let out = html.split("(/[?&]confirm=1\\b/.test(location.search)?'Almost done: we emailed you a link to confirm your alerts.':'You\u2019re subscribed to Rally\u2019s weekly Christmas alerts.')").join("'You\u2019re subscribed to Rally\u2019s weekly Christmas alerts.'");
  if (!out.includes('id="rtt-af-backbtn"')) { const b = out.lastIndexOf("</body>"); out = b > 0 ? out.slice(0, b) + MD_AF_BACK + out.slice(b) : out; }
  return out;
}
async function serveAdFree(request) {
  const r = await fetch(request);
  if (request.method !== "GET" || !(r.headers.get("content-type") || "").includes("text/html")) return r;
  const out = mdCyberOff(mdTopBar(mdAdFree(await r.text())));
  const h = new Headers(r.headers); h.delete("content-length"); h.set("cache-control", "private, no-store");
  return new Response(out, { status: r.status, statusText: r.statusText, headers: h });
}
/* owner request (Nov 30 2026): an event page opened from a city page or its today page gets a "Back to <city>" /
   "Back to what's on in <city>" button. The city and today pages note where the reader was when they tap an event
   (the card they tapped, so the way back lands on it); the event page reads that, or the referrer. */
function mdEvFromJs(kind, name) {
  return `<script id="rtt-ev-from">(function(){var K=${JSON.stringify(kind)},N=${JSON.stringify(name).replace(/</g, "\\u003c")};document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href]');if(!a)return;var u;try{u=new URL(a.getAttribute('href'),location.href)}catch(x){return}
if(u.origin!==location.origin||!/^\\/christmas-events\\/[a-z0-9-]+\\/?$|^\\/christmas-live-around-the-world\\/?$/.test(u.pathname)||u.pathname.replace(/\\/$/,'')===location.pathname.replace(/\\/$/,''))return;
var c=a.closest('section[id^="ev-"],li[id],article[id]'),from=location.pathname+(c&&c.id?'#'+c.id:'');try{sessionStorage.setItem('rtt-ev-from',JSON.stringify({to:u.pathname.replace(/\\/$/,''),from:from,kind:K,name:N,${MD_FR ? `fr:1,at:${JSON.stringify(frA(name)).replace(/</g, "\\u003c")},` : MD_DE ? `de:1,at:${JSON.stringify(frA(name)).replace(/</g, "\\u003c")},` : MD_IT ? `it:1,at:${JSON.stringify(frA(name)).replace(/</g, "\\u003c")},` : MD_NL ? `nl:1,at:${JSON.stringify(frA(name)).replace(/</g, "\\u003c")},` : ""}t:Date.now()}))}catch(x){}},true)})();</script>`;
}
function mdEvBackJs() { return MD_EV_BACK; }
/* owner request (Nov 30 2026): a reader who opens "Christmas live around the world" from a city page or a today page
   gets a "Back to <City>" button on the live page (under the header, and docked at the bottom on phones once they
   scroll), so they can go straight back to the guide they were reading. */
var MD_LIVE_BACK = String.raw`<script id="rtt-live-back">(function(d){try{
 var me=location.pathname.replace(/\/$/,''),info=null;try{info=JSON.parse(sessionStorage.getItem('rtt-ev-from')||'null')}catch(e){}
 if(info&&(info.to!==me||Date.now()-info.t>6*3600e3))info=null;
 var ref='';try{var r=new URL(d.referrer);if(r.origin===location.origin)ref=r.pathname.replace(/\/$/,'')}catch(e){}
 if(!info&&/^\/christmas-events\/[a-z0-9-]+(\/this-weekend)?$/.test(ref)){var nm='';try{nm=sessionStorage.getItem('rtt-back-name:'+ref.replace(/\/this-weekend$/,''))||''}catch(e){}
  if(nm)info={from:ref,kind:/\/this-weekend$/.test(ref)?'today':'city',name:nm}}
 if(!info||!/^\/christmas-events\/[a-z0-9-]+/.test(info.from)||!info.name)return;
 var name=String(info.name).replace(/[<>&"]/g,''),at=String(info.at||'').replace(/[<>&"]/g,''),today=info.kind==='today',txt=info.it?(today?'Torna a oggi '+at:'Torna agli eventi di Natale '+at):info.nl?(today?'Terug naar vandaag '+at:'Terug naar de kerstuitjes '+at):info.de?(today?'Zurück zu heute '+at:'Zurück zu den Weihnachtsausflügen '+at):info.fr?(today?'Retour au programme du jour '+at:'Retour aux sorties de Noël '+at):today?'Back to what’s on in '+name:'Back to '+name+' Christmas events';
 var st=d.createElement('style');st.textContent='.rtt-lvback{display:inline-flex;align-items:center;gap:8px;margin:0 auto 14px;padding:10px 18px 10px 14px;border-radius:999px;background:#0f1729;color:#fffdf8!important;font:800 15px/1.2 Nunito,system-ui,sans-serif;text-decoration:none!important;box-shadow:0 10px 24px -14px rgba(15,23,41,.8);transition:transform .2s,background .2s}.rtt-lvback:hover{transform:translateX(-2px);background:#18223a}.rtt-lvback:focus-visible{outline:3px solid #f2c14e;outline-offset:2px}.rtt-lvback b{color:#f2a08f;font-size:17px;line-height:1}.rtt-lvback-w{display:flex;justify-content:center;margin:0 0 6px}'
  +'.rtt-lvback--dock{display:none}@media all{.rtt-lvback.rtt-lvback--dock{display:inline-flex;position:fixed;left:50%;bottom:var(--evd-b,calc(14px + env(safe-area-inset-bottom)));z-index:2147481000;margin:0;max-width:calc(100vw - 28px);padding:12px 20px 12px 16px;box-shadow:0 16px 32px -12px rgba(15,23,41,.75),0 0 0 1px rgba(255,255,255,.1);transform:translate(-50%,160%);opacity:0;visibility:hidden;transition:transform .32s cubic-bezier(.2,.8,.2,1),opacity .2s,visibility 0s linear .32s}.rtt-lvback.rtt-lvback--dock.is-on{transform:translate(-50%,0);opacity:1;visibility:visible;transition:transform .32s cubic-bezier(.2,.8,.2,1),opacity .2s,visibility 0s}.rtt-lvback.rtt-lvback--dock:hover{transform:translate(-50%,0)}.rtt-lvback--dock span{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}}@media (prefers-reduced-motion:reduce){.rtt-lvback.rtt-lvback--dock{transition:none}}';d.head.appendChild(st);
 function mk(dock){var a=d.createElement('a');a.className='rtt-lvback'+(dock?' rtt-lvback--dock':'');a.href=info.from;a.innerHTML='<b aria-hidden="true">←</b><span></span>';a.querySelector('span').textContent=txt;
  a.addEventListener('click',function(e){try{if(typeof gtag==='function')gtag('event','live_back_click',{back_to:info.from,kind:info.kind,placement:dock?'dock':'top',transport_type:'beacon'})}catch(x){}
   if(ref&&ref===info.from.split('#')[0]&&history.length>1){e.preventDefault();history.back()}});return a}
 var a=mk(false),w=d.createElement('div');w.className='rtt-lvback-w';w.appendChild(a);
 var h1=d.querySelector('#rlg-top h1')||d.querySelector('h1');if(!h1)return;h1.parentNode.insertBefore(w,h1);
 var dk=mk(true);dk.inert=true;dk.setAttribute('aria-hidden','true');d.body.appendChild(dk);
 var raf=0,on=false;
 function above(){var vh=innerHeight,t=vh;[].forEach.call(d.querySelectorAll('.rpl-bar,ins.adsbygoogle[data-anchor-status="displayed"],[data-anchor-shown="true"]'),function(el){var r=el.getBoundingClientRect(),cs=getComputedStyle(el);if(r.height>0&&r.width>0&&cs.visibility!=='hidden'&&cs.display!=='none'&&r.top>vh*.5&&r.top<vh&&r.bottom>=vh-260)t=Math.min(t,r.top)});return t<vh?Math.round(vh-t+10)+'px':''}
 function paint(){raf=0;var want=a.getBoundingClientRect().bottom<0;
  if(want){var b=above();if(b)dk.style.setProperty('--evd-b',b);else dk.style.removeProperty('--evd-b')}
  if(want!==on){on=want;dk.classList.toggle('is-on',on);dk.inert=!on;if(on)dk.removeAttribute('aria-hidden');else dk.setAttribute('aria-hidden','true')}}
 function req(){if(!raf)raf=requestAnimationFrame(paint)}
 addEventListener('scroll',req,{passive:true});addEventListener('resize',req);setInterval(req,1500);req();
 try{if(typeof gtag==='function')gtag('event','live_back_shown',{kind:info.kind})}catch(x){}
}catch(e){}})(document);</script>`;
function mdLiveBackJs() { return MD_LIVE_BACK; }

var MD_EV_BACK = String.raw`<script id="rtt-ev-back">(function(d){try{
 var art=d.getElementById('rvx');if(!art)return;
 var me=location.pathname.replace(/\/$/,''),info=null;try{info=JSON.parse(sessionStorage.getItem('rtt-ev-from')||'null')}catch(e){}
 if(info&&(info.to!==me||Date.now()-info.t>6*3600e3))info=null;
 var ref='';try{var r=new URL(d.referrer);if(r.origin===location.origin)ref=r.pathname.replace(/\/$/,'')}catch(e){}
 if(!info&&/^\/christmas-events\/[a-z0-9-]+(\/this-weekend)?$/.test(ref)&&ref!==me){info={from:ref,kind:/\/this-weekend$/.test(ref)?'today':'city',name:art.getAttribute('data-city')||''}}
 /* landed here some other way (search, a shared link): the button opens the whole city guide instead */
 if(!info||!/^\/christmas-events\//.test(info.from)){var cl=art.querySelectorAll('.rvx-crumb a'),ca=cl.length?cl[cl.length-1]:null,cp=ca&&ca.getAttribute('href');
  if(!cp||!/^\/christmas-events\/[a-z0-9-]+$/.test(cp)||cp===me)return;info={from:cp,kind:'all',name:art.getAttribute('data-city')||ca.textContent}}
 var name=String(info.name||art.getAttribute('data-city')||'the guide').replace(/[<>&"]/g,''),today=info.kind==='today';
 if(!info.fr&&/^\/christmas-events\/noel-avec-les-enfants-/.test(info.from)){info.fr=1;info.at=info.at||(/^Le /.test(name)?'au '+name.slice(3):/^Les /.test(name)?'aux '+name.slice(4):'\u00e0 '+name)}
 var st=d.createElement('style');st.textContent='.rtt-evback{display:inline-flex;align-items:center;gap:8px;margin:0 0 14px;padding:9px 16px 9px 12px;border-radius:999px;background:#fffdf8;color:#2b2622!important;font:800 14.5px/1.2 Nunito,system-ui,sans-serif;text-decoration:none!important;box-shadow:0 8px 20px -12px rgba(0,0,0,.55);position:relative;z-index:2;transition:transform .2s,background .2s}.rtt-evback:hover{transform:translateX(-2px);background:#fff}.rtt-evback:focus-visible{outline:3px solid #f2c14e;outline-offset:2px}.rtt-evback b{color:#b8443a;font-size:17px;line-height:1}'
  /* owner request (Nov 30 2026): on phones and computers the same button docks at the bottom of the screen once you scroll past it,
     sitting just above the plan bar (or a bottom ad), so going back and forth is always one tap */
  +'.rtt-evback--dock{display:none}@media all{.rtt-evback.rtt-evback--dock{display:inline-flex;position:fixed;left:50%;bottom:var(--evd-b,calc(14px + env(safe-area-inset-bottom)));z-index:2147481000;margin:0;max-width:calc(100vw - 28px);padding:12px 20px 12px 16px;background:#0f1729;color:#fffdf8!important;font-size:15px;box-shadow:0 16px 32px -12px rgba(15,23,41,.75),0 0 0 1px rgba(255,255,255,.1);transform:translate(-50%,160%);opacity:0;visibility:hidden;transition:transform .32s cubic-bezier(.2,.8,.2,1),opacity .2s,visibility 0s linear .32s}.rtt-evback.rtt-evback--dock.is-on{transform:translate(-50%,0);opacity:1;visibility:visible;transition:transform .32s cubic-bezier(.2,.8,.2,1),opacity .2s,visibility 0s}.rtt-evback.rtt-evback--dock:hover{transform:translate(-50%,0);background:#18223a}.rtt-evback--dock b{color:#f2a08f}.rtt-evback--dock span{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}}@media (prefers-reduced-motion:reduce){.rtt-evback.rtt-evback--dock{transition:none}}';d.head.appendChild(st);
 var a=d.createElement('a');a.className='rtt-evback';a.href=info.from;a.innerHTML='<b aria-hidden="true">←</b><span></span>';
 var at=String(info.at||'');a.querySelector('span').textContent=info.it?(info.kind==='all'?'Tutti gli eventi '+at:today?'Torna a oggi '+at:'Torna agli eventi di Natale '+at):info.nl?(info.kind==='all'?'Alle uitjes '+at:today?'Terug naar vandaag '+at:'Terug naar de kerstuitjes '+at):info.de?(info.kind==='all'?'Alle Ausflüge '+at:today?'Zurück zu heute '+at:'Zurück zu den Weihnachtsausflügen '+at):info.fr?(info.kind==='all'?'Voir toutes les sorties '+at:today?'Retour au programme du jour '+at:'Retour aux sorties de Noël '+at):info.kind==='all'?'See all events in '+name:today?'Back to what\u2019s on in '+name:'Back to '+name+' Christmas events';
 if(info.kind==='all')a.querySelector('b').textContent='\u2192',a.appendChild(a.querySelector('b'));
 /* straight back when the reader came from that page: the browser puts them right where they were */
 a.addEventListener('click',function(e){try{if(typeof gtag==='function')gtag('event',info.kind==='all'?'event_see_all_click':'event_back_click',{back_to:info.from,kind:info.kind,transport_type:'beacon'})}catch(x){}
  if(ref&&ref===info.from.split('#')[0]&&history.length>1){e.preventDefault();history.back()}});
 var hero=art.querySelector('.rvx-hero')||art;hero.insertBefore(a,hero.firstChild&&hero.querySelector('nav')?hero.querySelector('nav'):hero.firstChild);
 var dk=a.cloneNode(true);dk.className='rtt-evback rtt-evback--dock';dk.inert=true;dk.setAttribute('aria-hidden','true');
 dk.addEventListener('click',function(e){try{if(typeof gtag==='function')gtag('event',info.kind==='all'?'event_see_all_click':'event_back_click',{back_to:info.from,kind:info.kind,placement:'dock',transport_type:'beacon'})}catch(x){}
  if(ref&&ref===info.from.split('#')[0]&&history.length>1){e.preventDefault();history.back()}});
 d.body.appendChild(dk);
 var raf=0,on=false;
 function above(){var vh=innerHeight,t=vh;[].forEach.call(d.querySelectorAll('.rpl-bar,ins.adsbygoogle[data-anchor-status="displayed"],[data-anchor-shown="true"]'),function(el){var r=el.getBoundingClientRect(),cs=getComputedStyle(el);if(r.height>0&&r.width>0&&cs.visibility!=='hidden'&&cs.display!=='none'&&r.top>vh*.5&&r.top<vh&&r.bottom>=vh-260&&(cs.position==='fixed'||el.closest('[style*="fixed"]')))t=Math.min(t,r.top)});return t<vh?Math.round(vh-t+10)+'px':''}
 function paint(){raf=0;var want=a.getBoundingClientRect().bottom<0;
  if(want){var b=above();if(b)dk.style.setProperty('--evd-b',b);else dk.style.removeProperty('--evd-b')}
  if(want!==on){on=want;dk.classList.toggle('is-on',on);dk.inert=!on;if(on)dk.removeAttribute('aria-hidden');else dk.setAttribute('aria-hidden','true');if(on)try{if(typeof gtag==='function'&&!dk._seen){dk._seen=1;gtag('event','event_back_dock_shown',{kind:info.kind})}}catch(x){}}}
 function req(){if(!raf)raf=requestAnimationFrame(paint)}
 addEventListener('scroll',req,{passive:true});addEventListener('resize',req);setInterval(req,1500);req();
}catch(e){}})(document);</script>`;
/* owner request (Nov 30 2026): links to an event on a city page (Top picks, "Where to see Santa", the free list, FAQ
   answers) open the event's own page instead of scrolling to its card: another page view, and the event page has
   the photos, prices and directions. A card without an event page keeps its in-page link. Every city page. */
function mdCardLinks(html) {
  if (!html || !html.includes('href="#ev-')) return html;
  const map = new Map();
  for (const m of html.matchAll(CARD_RE)) {
    const id = (/\sid="(ev-[^"]+)"/.exec(m[0]) || [])[1]; if (!id) continue;
    const end = sectionEnd(html, m.index), body = html.slice(m.index, end > 0 ? end : m.index + 40000);
    const slug = (/data-rtt-evp="([a-z0-9-]+)"/.exec(body) || [])[1];
    if (slug) map.set(id, "/christmas-events/" + slug);
  }
  // only real links in the page, never the text of scripts; a link to a card that is not on the page at all keeps
  // its words and loses the dead link
  const ids = new Set([...html.matchAll(/\sid="(ev-[^"]+)"/g)].map((m) => m[1]));
  return html.replace(/(<script\b[\s\S]*?<\/script>)|<a ([^>]*?)href="#(ev-[a-z0-9-]+)"([^>]*)>([\s\S]*?)<\/a>/g, (m, sc, pre, id, post, txt) =>
    sc ? sc : map.has(id) ? `<a ${pre}href="${map.get(id)}"${post}>${txt}</a>` : ids.has(id) ? m : txt);
}
/* owner (Nov 30 2026): every event on the site is confirmed, and every place an event is listed says so: the season
   calendar's rows, the "Where to see Santa" / free lists (a check on each name and "all confirmed" on the count) */
var MD_OK_CSS = `<style id="rtt-ok-css">.rtt-post .rtt-plan__name small .rtt-ok{color:#1f6b45;font-weight:800;white-space:nowrap}.rtt-post p.rb-c a::before{content:"✓" / "";margin-right:5px;color:#1f6b45;font-weight:900}.rtt-lx__n .rtt-ok{color:#1f6b45}</style>`;
function mdConfirmedMarks(html) {
  if (!html || html.includes('id="rtt-ok-css"')) return html;
  let out = html.replace(/(<span class="rtt-plan__name"><a [^>]*>[\s\S]*?<\/a><small>)([\s\S]*?)(<\/small>)/g, (m, a, t, b) => /Confirmed|Confirmé/.test(t) ? m : `${a}${t} &middot; <span class="rtt-ok"><span aria-hidden="true">✓ </span>${F("Confirmed", "Confirmé", "Bestätigt", "Bevestigd", "Confermato")}</span>${b}`)
    .replace(/(<span class="rtt-lx__n">)([^<]*\d[^<]*)(<\/span>)/g, (m, a, t, b) => `${a}${t} <span class="rtt-ok">· ${F("all confirmed", "toutes confirmées", "alle bestätigt", "allemaal bevestigd", "tutti confermati")}</span>${b}`);
  if (out === html) return html;
  return out.replace("</head>", MD_OK_CSS + "</head>");
}
/* every city page gets the journey rail (owner request, Nov 30 2026: all cities) */
var MD_RAIL_FR = null, MD_RAIL_DE = null, MD_RAIL_NL = null, MD_RAIL_IT = null;
function mdAddRail(html) {
  if (!html || html.includes('id="rtt-rail-js"') || !html.includes('class="rtt-pe-ride')) return html;
  const nm = mdText(mdCity(html)), add = (MD_FR ? (MD_RAIL_FR || (MD_RAIL_FR = frRail(MD_RAIL))) : MD_DE ? (MD_RAIL_DE || (MD_RAIL_DE = deRail(MD_RAIL))) : MD_NL ? (MD_RAIL_NL || (MD_RAIL_NL = nlRail(MD_RAIL))) : MD_IT ? (MD_RAIL_IT || (MD_RAIL_IT = itRail(MD_RAIL))) : MD_RAIL) + (nm && nm !== "this city" ? mdEvFromJs("city", nm) : "");
  const e = html.lastIndexOf("</body>");
  return e > 0 ? html.slice(0, e) + add + html.slice(e) : html + add;
}
/* QA (Nov 30 2026): outside links that moved. Each wrong address is swapped for the page that works, everywhere on
   the page (the source list and the structured data alike). */
var MD_URL_FIX = { "https://www.nytransitmuseum.org/holidaynostalgiarides": "https://www.nytransitmuseum.org/holiday-nostalgia-rides/" };
/* links to an event card (#ev-...) that is not on this page: they go to that event's own page when it is known
   (MD_ANCHOR_FIX), otherwise the words stay and the dead link goes */
var MD_ANCHOR_FIX = {
  "#ev-bronx-holiday-train-show": "/christmas-events/holiday-train-show-bronx-ny",
  "#ev-bronx-holiday-train-show-family-party": "/christmas-events/holiday-train-show-family-party-bronx-ny",
  "#ev-bronx-holiday-lights-at-the-bronx": "/christmas-events/holiday-lights-at-the-bronx-zoo-ny",
};
function mdFixUrls(html) {
  let out = html; for (const [a, b] of Object.entries(MD_URL_FIX)) out = out.split(a + '"').join(b + '"');
  const ids = new Set([...out.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  return out.replace(/<a href="(#ev-[a-z0-9-]+)"([^>]*)>([\s\S]*?)<\/a>/g, (m, h, attrs, t) => ids.has(h.slice(1)) ? m : MD_ANCHOR_FIX[h] ? `<a href="${MD_ANCHOR_FIX[h]}"${attrs}>${t}</a>` : t);
}
/* ---- owner request (Nov 30 2026): the card's "See photos, dates and full details" button becomes a personal,
   eye-catching call to action. The headline fits the kind of event (Santa, a show, lights, a parade, a train
   show...), the line under it names the event and says why now (on today, this weekend, ends soon, next date),
   and a badge flags today / this weekend / ending soon / free. It shimmers, pops once when it scrolls into view
   and its arrow nudges; all motion stops for readers who ask for less. NYC first. ---- */
var MD_CTA_HEAD = [
  [/\b(santa|claus|elf|elves)\b/i, "Plan your visit with Santa"],
  [/\b(menorah)\b/i, "Be there for the menorah lighting"],
  [/\b(trains?|express|railroad|railway|trolley|locomotive|subway|nostalgia rides?)\b/i, "All aboard: see the train ride"],
  [/\b(rockettes|nutcracker|spectacular|ballet|musical|concert|carol|sing\w*|choir|chorus|show|theat(?:er|re)|cirque|circus|opera|magic)\b/i, "See show times and seats"],
  [/\b(skat\w*|rink)\b/i, "Plan your skate, then cocoa"],
  [/\b(market|fair|village|bazaar|shops?)\b/i, "Tour the market before you go"],
  [/\b(parade)\b/i, "Find your spot for the parade"],
  [/\btree lighting\b/i, "Plan your tree lighting night"],
  [/\blighting\b/i, "Be there for the big lighting"],
  [/\b(lights?|glow|lantern|illuminat\w*|dazzle)\b/i, "See the lights before you go"],
  [/\b(story|stories|storytime|book|read)\b/i, "See the story time details"],
  [/\b(craft\w*|workshop|gingerbread|ornament|decorat\w*)\b/i, "See what the kids will make"],
  [/\b(tree)\b/i, "See the tree before you go"],
  [/\b(hanukkah|chanukah)\b/i, "Plan your Hanukkah day out"],
  [/\b(zoo|garden|botanic\w*|museum|aquarium)\b/i, "Plan a festive day out"],
];
/* a whole-word match that works with accents (\\b does not see é as a letter) */
function frRe(src) { return new RegExp("(?<![\\wÀ-ſ])(?:" + src + ")(?![\\wÀ-ſ])", "i"); }
function deRe(src) { return new RegExp("(?<![\\wÀ-ſ])(?:" + src + ")", "i"); }
var MD_CTA_HEAD_IT = [
  [deRe(String.raw`(?:babbo natale|elfi|santa claus)`), "Preparate la visita a Babbo Natale"],
  [deRe(String.raw`(?:befana|santa lucia)`), "Preparate la festa"],
  [deRe(String.raw`(?:trenin\w*|treno|treni|tram)`), "In carrozza: scoprite il percorso"],
  [deRe(String.raw`(?:spettacol\w*|concert\w*|circo|balletto|schiaccianoci|musical|magia|coro|teatro|opera|burattin\w*)`), "Orari e posti per lo spettacolo"],
  [deRe(String.raw`(?:pattinaggio|pattini|pista sul ghiaccio)`), "Organizzate la pattinata"],
  [deRe(String.raw`(?:mercatin\w*|mercato|villaggio|casette)`), "Fate un giro al mercatino prima di andare"],
  [deRe(String.raw`(?:parata|sfilata|corteo)`), "Trovate un buon posto per la parata"],
  [deRe(String.raw`(?:luci|luminari\w*|illuminazion\w*)`), "Scoprite le luci prima di andare"],
  [deRe(String.raw`(?:presep\w*)`), "Scoprite il presepe prima di andare"],
  [deRe(String.raw`(?:lettur\w*|storie|libr\w*)`), "Tutto sulla lettura"],
  [deRe(String.raw`(?:laborator\w*|lavoretti|biscotti)`), "Scoprite cosa creeranno i bambini"],
];
var MD_CTA_TAG_IT = { "Mercatino di Natale": "Fate un giro al mercatino prima di andare", "Spettacolo di Natale": "Orari e posti per lo spettacolo", "Incontro con Babbo Natale": "Preparate la visita a Babbo Natale", "Laboratorio di Natale": "Scoprite cosa creeranno i bambini", "Parata di Natale": "Trovate un buon posto per la parata", "Luci di Natale": "Scoprite le luci prima di andare", "Festa della Befana": "Preparate la festa" };
var MD_CTA_HEAD_NL = [
  [deRe(String.raw`(?:sinterklaas|\bsint\b|pieten?|intocht)`), "Het bezoek aan Sinterklaas plannen"],
  [deRe(String.raw`(?:kerstman|kerstelf)`), "Het bezoek aan de Kerstman plannen"],
  [deRe(String.raw`(?:\w*trein|\w*tram|stoomtrein|locomotief)`), "Instappen: de route bekijken"],
  [deRe(String.raw`(?:\w*voorstelling|concert|circus|ballet|notenkraker|musical|goochel|zingen|koor|theater|poppenkast|opera)`), "Tijden en plaatsen voor de voorstelling"],
  [deRe(String.raw`(?:schaats\w*|ijsbaan|ijspiste)`), "Het schaatsen plannen"],
  [deRe(String.raw`(?:\w*markt|kerstdorp|chalets)`), "De markt alvast verkennen"],
  [deRe(String.raw`(?:optocht|parade)`), "Een goed plekje voor de optocht vinden"],
  [deRe(String.raw`(?:licht\w*|verlicht\w*|lantaarn\w*)`), "De lichtjes alvast bekijken"],
  [deRe(String.raw`(?:voorlees\w*|verhalen|prentenboek)`), "Alles over het voorleesmoment"],
  [deRe(String.raw`(?:knutsel\w*|workshop|bakken|kerststukjes)`), "Zien wat de kinderen gaan maken"],
  [deRe(String.raw`(?:dierentuin|zoo|tuin|museum|aquarium|park|kasteel)`), "Een feestelijk uitje plannen"],
];
var MD_CTA_TAG_NL = { "Sinterklaas": "Het bezoek aan Sinterklaas plannen", "Kerstman": "Het bezoek aan de Kerstman plannen", "Bezoek van de Kerstman": "Het bezoek aan de Kerstman plannen", "Kerstvoorstelling": "Tijden en plaatsen voor de voorstelling", "Sinterklaasvoorstelling": "Tijden en plaatsen voor de voorstelling", "Kerstliedjes zingen": "Tijden en plaatsen voor de voorstelling", "Lichtroute": "De lichtjes alvast bekijken", "Lichtjes": "De lichtjes alvast bekijken", "Kerstmarkt": "De markt alvast verkennen", "Kerstvoorlezen": "Alles over het voorleesmoment", "Voorlezen": "Alles over het voorleesmoment", "Knutselen": "Zien wat de kinderen gaan maken", "Kerstknutselen": "Zien wat de kinderen gaan maken", "Kersttrein": "Instappen: de route bekijken", "Optocht": "Een goed plekje voor de optocht vinden", "Schaatsen": "Het schaatsen plannen", "Schaatsbaan": "Het schaatsen plannen" };
var MD_CTA_HEAD_DE = [
  [deRe(String.raw`(?:nikolaus|knecht ruprecht|krampus)`), "Den Besuch beim Nikolaus planen"],
  [deRe(String.raw`(?:weihnachtsmann|christkind|wichtel)`), "Den Besuch beim Weihnachtsmann planen"],
  [deRe(String.raw`(?:\w*zug\b|\w*züge\b|\w*bahn\b|lokomotive|dampf)`), "Einsteigen: die Strecke ansehen"],
  [deRe(String.raw`(?:\w*theater|konzert|zirkus|ballett|nussknacker|musical|zauber|singen|chor|oper|puppen|marionett|kasperl|märchen\w*)`), "Uhrzeiten und Plätze für die Vorstellung"],
  [deRe(String.raw`(?:eislauf|eisbahn|schlittschuh)`), "Den Eislauf planen"],
  [deRe(String.raw`(?:\w*markt|\w*märkte|budenzauber|hütten)`), "Den Markt vorab erkunden"],
  [deRe(String.raw`(?:umzug|parade)`), "Einen guten Platz für den Umzug finden"],
  [deRe(String.raw`(?:licht\w*|leucht\w*|lichter|laternen?|illumination)`), "Den Lichterglanz vorab ansehen"],
  [deRe(String.raw`(?:vorlese\w*|lesung|geschichten|bücher)`), "Alles zur Vorlesestunde"],
  [deRe(String.raw`(?:bastel\w*|werkstatt|backen|plätzchen|lebkuchen)`), "Sehen, was die Kinder basteln"],
  [deRe(String.raw`(?:zoo|tierpark|garten|museum|aquarium|park)`), "Einen schönen Festtagsausflug planen"],
];
var MD_CTA_TAG_DE = { "Nikolaus & Weihnachtsmann": "Den Besuch beim Weihnachtsmann planen", "Weihnachtstheater": "Uhrzeiten und Plätze für die Vorstellung", "Weihnachtssingen": "Uhrzeiten und Plätze für die Vorstellung", "Lichterpfad": "Den Lichterglanz vorab ansehen", "Weihnachtsmarkt mit Kinderprogramm": "Den Markt vorab erkunden", "Weihnachtliche Vorlesestunde": "Alles zur Vorlesestunde", "Weihnachtsbasteln": "Sehen, was die Kinder basteln", "Weihnachtszug": "Einsteigen: die Strecke ansehen", "Weihnachtsumzug": "Einen guten Platz für den Umzug finden" };
var MD_CTA_HEAD_FR = [
  [frRe(String.raw`(?:saint[- ]nicolas|st[- ]nicolas|p[èe]re fouettard)`), "Préparez la visite de saint Nicolas"],
  [frRe(String.raw`(?:p[èe]re no[ëe]l|m[èe]re no[ëe]l|lutins?)`), "Préparez la visite au père Noël"],
  [frRe(String.raw`(?:trains?|tramway|locomotive|petit train)`), "En voiture : découvrez le trajet"],
  [frRe(String.raw`(?:spectacles?|concerts?|cirques?|ballets?|casse-noisette|com[ée]die musicale|musical|magie|magicien|chants?|chorale|th[ée][âa]tre|op[ée]ra|marionnettes?)`), "Horaires et places du spectacle"],
  [frRe(String.raw`(?:patin\w*|patinoire)`), "Préparez votre séance de patin"],
  [frRe(String.raw`(?:march[ée]s?|foire|chalets?)`), "Faites le tour du marché avant d’y aller"],
  [frRe(String.raw`(?:parades?|d[ée]fil[ée]s?)`), "Trouvez votre place pour la parade"],
  [frRe(String.raw`illumination du sapin`), "Préparez la soirée d’illumination"],
  [frRe(String.raw`(?:illuminations?|lumi[èe]res?|lumineu\w*|f[ée]erie|lanternes?)`), "Découvrez les illuminations avant d’y aller"],
  [frRe(String.raw`(?:contes?|histoires?|lectures?|livres?)`), "Tout savoir sur l’heure du conte"],
  [frRe(String.raw`(?:ateliers?|bricolages?|cr[ée]ati\w*|d[ée]corations?|pain d[’']?[ée]pices?)`), "Découvrez ce que les enfants vont créer"],
  [frRe(String.raw`sapin`), "Préparez votre visite au grand sapin"],
  [frRe(String.raw`(?:zoo|jardin|mus[ée]e|aquarium|parc)`), "Préparez une belle sortie de fête"],
];
var MD_CTA_TAG_FR = { "Rencontre avec le Père Noël": "Préparez la visite au père Noël", "Contes avec le Père Noël": "Préparez la visite au père Noël", "Photo avec le Père Noël": "Préparez la visite au père Noël", "Spectacle de Noël": "Horaires et places du spectacle", "Chants de Noël": "Horaires et places du spectacle", "Illuminations": "Découvrez les illuminations avant d’y aller", "Illumination du sapin": "Préparez la soirée d’illumination", "Parade de Noël": "Trouvez votre place pour la parade", "Atelier créatif de Noël": "Découvrez ce que les enfants vont créer", "Atelier de Noël": "Découvrez ce que les enfants vont créer", "Lecture de contes de Noël": "Tout savoir sur l’heure du conte", "Marché de Noël": "Faites le tour du marché avant d’y aller", "Train de Noël": "En voiture : découvrez le trajet" };
var MD_CTA_TAG = { "Santa visit": "Plan your visit with Santa", "Holiday show": "See show times and seats", "Christmas lights": "See the lights before you go", "Holiday lights": "See the lights before you go", "Tree lighting": "Plan your tree lighting night", "Holiday parade": "Find your spot for the parade", "Christmas crafts": "See what the kids will make", "Holiday story time": "See the story time details" };
/* Nov 30 2026: every count a city page states comes from the cards it shows (pageCountsOf), the same count the
   worker saves to the database (rtt_page_counts). Two places were left behind: the share text ("There are 3
   Christmas events for kids in Addison" on a page with 8; "12 of them are free") and the tickets FAQ, whose
   first number ("For 12 of the 10 Christmas events...", "13 are ticketed or paid") is the events that are not
   free. */
function mdShareCounts(html) {
  const [N, F] = pageCountsOf(html); if (!N) return null;
  const T = N - F, evs = (n) => (n === 1 ? "1 Christmas event" : n + " Christmas events");
  let out = html;
  const si = html.indexOf("window.__shInit=1;"), se = si < 0 ? -1 : html.indexOf("</script>", si);
  if (se > 0) {
    const sh = html.slice(si, se).replace(/("c_(?:ev|pg)": "[^"]*?)There (?:are|is) \d+ Christmas events?( for kids)/g, (m, a, b) => a + (N === 1 ? "There is " : "There are ") + evs(N) + b)
      .replace(/("fr": ")[^"]*(")/, (m, a, b) => a + (!F ? "" : F === N ? (N === 1 ? ", and it's free" : ", and they're all free") : F === 1 ? ", and 1 of them is free" : `, and ${F} of them are free`) + b);
    out = html.slice(0, si) + sh + html.slice(se);
  }
  const cm = maskCards(out); let t = cm.out;
  t = t.replace(/For (?:\d+|most|some|all) of the \d+ (Christmas events? for kids in [^<>"]{1,80}?), yes: (?:\d+ (?:are|is) ticketed or paid|they sell tickets)/g, (m, x) => {
    if (!T) return `None of the ${evs(N)} ${x.replace(/^Christmas events? /, "")} sell${N === 1 ? "s" : ""} tickets, but some free events ask you to sign up`;
    return T === N ? `For all ${N === 1 ? "" : "of the "}${evs(N)} ${x.replace(/^Christmas events? /, "")}, yes: ${N === 1 ? "it sells tickets" : "they sell tickets"}` : `For ${T} of the ${evs(N)} ${x.replace(/^Christmas events? /, "")}, yes: they sell tickets`;
  });
  t = t.replace(/For \d+ of the \d+ (Christmas events? for kids in [^<>"]{1,80}?, a ticket, fee or sign-up applies)/g, (m, x) => `For ${T} of the ${evs(N)} ${x.replace(/^Christmas events? /, "")}`);
  // the free count, wherever a sentence states it with the total (city names may have a period: "St. Louis")
  const C = `([^<>"]{1,60}?)`;
  t = t.replace(new RegExp(`(?:All \\d+|\\d+ of the \\d+|None of the \\d+) (Christmas events? for kids in ${C} confirmed for (20\\d\\d)) (?:are|is) free`, "g"), (m, x, c, y) => {
    const tail = `for kids in ${c} confirmed for ${y}`;
    if (F === N) return N === 1 ? `The 1 Christmas event ${tail} is free` : `All ${N} Christmas events ${tail} are free`;
    if (!F) return `None of the ${evs(N)} ${tail} are free so far`;
    return `${F} of the ${evs(N)} ${tail} ${F === 1 ? "is" : "are"} free`;
  });
  t = t.replace(/(confirmed )\d+( Christmas events? for kids in [^<>"]{1,60}? for 20\d\d), \d+ of them free/g, (m, a, b) => a + evs(N) + b.replace(/^ Christmas events?/, "") + (F ? `, ${F} of them free` : ""));
  t = t.replace(/(confirmed )\d+ free (Christmas )?events?( for kids)/g, (m, a, c, b) => a + F + " free " + (c || "") + (F === 1 ? "event" : "events") + b);
  t = t.replace(/(<a href="#free-events"[^>]*>See all )\d+( free events?)/g, (m, a) => a + F + (F === 1 ? " free event" : " free events"));
  // "has confirmed 3 for 2026: the parade, ..." answers "the best events" with three of them; the total is the page's
  t = t.replace(/(has confirmed )\d+ (?:(Christmas events? )(for kids in [^<>"]{1,60}? ))?(for (?:the )?20\d\d(?: season)?)(: the |: |, all )?/g, (m, a, ev, kid, yr, nx) => a + (ev ? evs(N) + " " + kid : N + " ") + yr + (nx === ": the " ? ", including the " : nx === ": " ? ", including: " : nx === ", all " ? ", including these, all " : nx || ""));
  // Santa visits (the cards' Santa tag, the same as the Santa filter) and events running on Christmas Eve or later
  let S = 0, E = 0; const yr = ((html.match(/\(20(\d\d)\)/) || [])[1]) || "";
  for (const m of html.matchAll(CARD_RE)) { if (/\bdata-xf-ty="[^"]*\bsanta\b/.test(m[0])) S++; if (yr && lastDay(m[0]) >= `20${yr}-12-24`) E++; }
  if (S) t = t.replace(/\d+ (Christmas events? in [^<>"]{1,60}? this season) includes? a visit with Santa/g, (m, x) => `${evs(S)} ${x.replace(/^Christmas events? /, "")} ${S === 1 ? "includes" : "include"} a visit with Santa`);
  if (E) t = t.replace(/Yes, \d+ events? runs? on Christmas Eve or later/g, () => `Yes, ${E === 1 ? "1 event runs" : E + " events run"} on Christmas Eve or later`);
  t = cm.restore(t);
  return t === html ? null : t;
}
/* Nov 30 2026: 129 city pages still open with a leftover header from an older template, above the city guide:
   "CHRISTMAS EVENTS AND HISTORY", a second H1 "Christmas with kids in <city>" and a one-paragraph intro. It is not
   part of the city format, so it goes (the kicker, the heading and its paragraph); the rest of the page stays. */
function mdDropSoonHead(html) {
  return html.replace(/(<div class="rtt-soon">)\s*<p class="k">[^<]*<\/p>\s*<h[12][^>]*>Christmas with kids in <em>[^<]*<\/em><\/h[12]>\s*<p>(?:(?!<\/?p\b)[\s\S]){0,2000}<\/p>\s*/g, "$1")
    .replace(/<h[12][^>]*>Christmas with kids in <em>[^<]*<\/em><\/h[12]>\s*/g, "")
    // a story section whose text never arrived reads "undefined": the empty subsection goes (Celina, Rockwall)
    .replace(/<h3>[^<]{1,120}<\/h3>\s*<p>\s*undefined\s*<\/p>\s*/g, "").replace(/<p>\s*undefined\s*<\/p>/g, "");
}
/* Nov 30 2026: the guide's FAQ answers are written from this page's own events, so no two cities answer alike and
   every count is a number the page can show. Santa, lights, shows, Christmas Eve, story times, tickets, how we
   confirm and train rides; a question with nothing on the page to answer it is dropped (with its structured data). */
function mdShortWhen(c, today) {
  const md = (d) => MD_MO[mdDate(d).getUTCMonth()] + " " + mdDate(d).getUTCDate();
  if (c.run) return c.first > today ? `${md(c.first)} to ${md(c.last)}` : `through ${md(c.last)}`;
  const up = (c.dates || []).filter((d) => d >= today), nx = up[0] || c.first;
  return nx ? md(nx) + (up.length > 1 ? " and later dates" : "") : "";
}
function mdFaqLocal(html, today) {
  if (!html.includes('class="rtt-post__faq"')) return null;
  today = today || refToday();
  const city = mdCity(html); if (!city || city === "this city") return null;
  const C = mdEsc(mdText(city));
  const all = mdCardList(html), up = all.filter((c) => c.name && c.id && (!c.last || c.last >= today));
  if (!up.length) return null;
  const [N, F] = pageCountsOf(html), T = N - F;
  let h = 0; for (const ch of city) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const v = (k, xs) => xs[(h + k) % xs.length];
  const yr = ((html.match(/\((20\d\d)\)/) || [])[1]) || today.slice(0, 4);
  const has = (c, ...ts) => ts.some((t) => c.ty.includes(t));
  const best = (xs) => xs.map((c, i) => [c, mdPickScore(c), i]).sort((a, b) => b[1] - a[1] || a[2] - b[2]).map((x) => x[0]);
  const nm = (c) => mdEsc(mdHookName(c.name) || c.name);
  const town = (c) => (c.town && c.town.toLowerCase() !== mdText(city).toLowerCase().split(",")[0] && !c.name.toLowerCase().includes(c.town.toLowerCase()) ? ` in ${mdEsc(c.town)}` : "");
  const ref = (c, w = true) => `<a href="#${c.id}">${nm(c)}</a>${town(c)}${w && mdShortWhen(c, today) ? ` (${mdShortWhen(c, today)})` : ""}`;
  const used = new Set(), fresh = (xs) => { const u = xs.filter((c) => !used.has(c.id)); return (u.length >= Math.min(2, xs.length) ? u : xs); };
  const two = (xs) => { const p2 = fresh(xs).slice(0, 2); p2.forEach((c) => used.add(c.id)); return mdAnd(p2.map((c) => ref(c))); };
  const n = (k, one, many) => (k === 1 ? `1 ${one}` : `${k} ${many}`);
  const A = {}, Q2 = {};
  // Santa
  const S = all.filter((c) => has(c, "santa")), Su = best(up.filter((c) => has(c, "santa")));
  if (S.length && Su.length) {
    const meal = Su.find((c) => has(c, "breakfast", "meal", "brunch") || /breakfast|brunch|pancake|lunch|dinner|\btea\b|cookies (?:with|and)/i.test(c.name)), Sf = S.filter((c) => c.fl.includes("free")).length;
    const tip = meal ? v(1, [`${ref(meal, false)} comes with a meal, and those seats go first, so book it once you pick a date.`, `Book ${ref(meal, false)} early: visits with a meal sell out before the free ones.`])
      : Sf ? `${Sf === S.length ? (S.length === 1 ? "It is" : "All of them are") : Sf + " of them " + (Sf === 1 ? "is" : "are")} free.` : v(2, ["Bring your own camera; most visits allow photos.", "Most visits allow your own photos, so bring a phone."]);
    A.santa = () => `${n(S.length, `Christmas event in ${C} this season includes`, `Christmas events in ${C} this season include`)} a visit with Santa. ${v(3, ["Start with", "Good first picks:", "Try"])} ${two(Su)}. ${tip}`;
  }
  else if (!S.length) A.santa = `None of the ${n(N, "event", "events")} on this page lists a Santa visit so far. Hosts add Santa dates through December, so check back.`;
  // lights and tree lightings
  const L = best(up.filter((c) => has(c, "lights", "tree", "lighting", "tree-lighting")));
  if (L.length) A.lights = () => {
    const Lf = L.filter((c) => c.fl.includes("free")), nights = L.find((c) => c.run);
    return (L.length > 1 ? v(4, [`${C} has ${L.length} light displays and tree lightings on this page. Start with ${two(L)}.`, `Look for ${two(L)}: two of the ${L.length} light displays and tree lightings in and around ${C} this year.`])
      : `One light display or tree lighting is on this page for ${C}: ${ref(L[0])}.`)
      + " " + (Lf.length ? `${Lf.length === L.length ? (L.length === 1 ? "It is" : "All of them are") : Lf.length + " of them " + (Lf.length === 1 ? "is" : "are")} free${Lf.length < L.length && !L.slice(0, 2).includes(Lf[0]) ? `, including ${ref(Lf[0], false)}` : ""}.` : nights ? `${ref(nights, false)} runs on set evenings, so check its nights before you go.` : "Light walks often sell timed entry, so book a night ahead.");
  };
  // shows
  const Sh = best(up.filter((c) => has(c, "show", "nutcracker", "ballet", "theater", "concert", "musical", "play", "puppet", "performance")));
  if (Sh.length) A.shows = () => `Yes, ${Sh.length === 1 ? "one this season" : Sh.length + " this season"}: ${two(Sh)}${Sh.length > 2 ? ` lead the list` : Sh.length === 1 ? " is the one to see" : ""}. ${v(5, ["Shows sell out closer to Christmas, so grab seats early if you have a date in mind.", "Matinees suit younger kids best; run times are on each host’s page.", "Book early: the best seats for Christmas shows go in early December."])}`;
  // Christmas Eve or later
  const E = best(up.filter((c) => c.last >= `${yr}-12-24`)), md = (d) => MD_MO[mdDate(d).getUTCMonth()] + " " + mdDate(d).getUTCDate();
  if (E.length) A.eve = `Yes, ${E.length === 1 ? "1 event runs" : E.length + " events run"} on Christmas Eve or later. ${E.slice(0, 2).map((c, i) => `${i ? "" : ""}<a href="#${c.id}">${nm(c)}</a>${town(c)} runs through ${md(c.last)}`).join(" and ")}.`;
  else { const last = up.reduce((z, c) => (c.last > (z ? z.last : "") ? c : z), null); A.eve = last ? `Not on this page so far. The last event here, <a href="#${last.id}">${nm(last)}</a>, ends ${md(last.last)}; hosts add late-December dates through the season, so check back.` : null; }
  // story times
  const St = best(up.filter((c) => has(c, "story", "storytime", "stories", "library") || /story ?time|storytime/i.test(c.name)));
  A.story = !St.length ? null : () => `Yes: ${two(St)}${St.length > 2 ? `, plus ${St.length - 2} more on this page` : ""}. ${St.some((c) => c.fl.includes("free")) ? v(6, ["Library story times are usually free and walk-in; ones with a meal or a show are ticketed.", "Most are free and walk-in, so they are an easy stop on a weekday."]) : "These are ticketed, so sign up on the host’s page."}`;
  // tickets
  const tk = best(up.filter((c) => !c.fl.includes("free"))), fr = best(up.filter((c) => c.fl.includes("free")));
  const fill = tk.find((c) => has(c, "breakfast", "meal", "show", "nutcracker") || /breakfast|brunch|\btea\b|nutcracker|carol/i.test(c.name));
  A.tickets = !T ? `None of the ${n(N, "Christmas event", "Christmas events")} for kids in ${C} sell${N === 1 ? "s" : ""} tickets, but some free events ask you to sign up ahead.`
    : `For ${T === N ? `all ${N}` : `${T} of the ${N}`} Christmas events for kids in ${C}, yes: they sell tickets. ${fill ? `${ref(fill, false)} is the one to book first.` : tk.length ? `Book ${ref(tk[0], false)} ahead.` : ""}${F ? ` The ${n(F, "free one", "free ones")}${fr.length ? `, like ${ref(fr[0], false)},` : ""} ${F === 1 ? "is" : "are"} mostly walk-in, though some ask you to reserve.` : ""}`;
  // free events
  A.free = () => !F ? `None of the ${n(N, "Christmas event", "Christmas events")} for kids in ${C} on this page ${N === 1 ? "is" : "are"} free so far.${tk.length ? ` ${ref(fresh(tk)[0], false)} is a good one to budget for.` : ""}`
    : `${/^(?:Are|Is|Do) /.test(q0) ? "Yes. " : ""}${F === N ? (N === 1 ? "The 1 Christmas event" : `All ${N} Christmas events`) : `${F} of the ${N} Christmas events`} for kids in ${C} on this page ${F === 1 ? "is" : "are"} free${fr.length ? `, including ${two(fr)}` : ""}. Some free events still ask you to sign up, so check the host’s page before you go.`;
  // who runs them
  A.org = () => `The ${n(N, "event", "events")} on this page come from ${hosts.length ? `hosts such as ${mdAnd(hosts.map(mdEsc))}` : "their hosts"}. Each card names its host and links to the host’s own page for times, prices and changes.`;
  // what's on, and where
  const towns = {}; for (const c of all) { const t = c.town || mdText(city).split(",")[0]; towns[t] = (towns[t] || 0) + 1; }
  const tl = Object.entries(towns).sort((x, y) => y[1] - x[1]), home = mdText(city).split(",")[0].toLowerCase();
  const others = tl.filter(([t]) => t.toLowerCase() !== home);
  A.what = () => { const Lc = up.filter((c) => has(c, "lights", "tree", "lighting")).length; return `${C} has ${n(N, "Christmas event", "Christmas events")} on this page this season. ${two(best(up))} lead the list${S.length ? `; ${S.length} include${S.length === 1 ? "s" : ""} a visit with Santa` : ""}${Lc ? `${S.length ? " and" : ";"} ${Lc} ${Lc === 1 ? "is a light display or tree lighting" : "are light displays or tree lightings"}` : ""}.`; };
  const venue = (c) => { let l = ""; for (const m of html.matchAll(CARD_RE)) if ((m[1].match(/\bid="([^"]*)"/) || [])[1] === c.id) { try { l = (mdCal((m[1].match(/data-cal="([^"]*)"/) || [])[1] || "") || {}).l || ""; } catch (e) {} break; } return l.split(",")[0].trim(); };
  const venues = [...new Set(up.map(venue).filter((x) => x && x.length < 60 && !/^\d/.test(x)))].slice(0, 3);
  A.where = () => tl.length === 1 && venues.length >= 2 ? `All ${n(N, "event", "events")} on this page are in ${mdEsc(tl[0][0])}, at places like ${mdAnd(venues.map(mdEsc))}. Each card has the address and a map link.` : `They are spread across ${mdAnd(tl.slice(0, 4).map(([t, k]) => `${mdEsc(t)} (${k})`))}${tl.length > 4 ? ` and ${tl.length - 4} more ${tl.length - 4 === 1 ? "town" : "towns"}` : ""}. Each card has the address and a map link.`;
  A.towns = () => (others.length ? `Besides ${C}, this page has events in ${mdAnd(others.slice(0, 6).map(([t, k]) => `${mdEsc(t)} (${k})`))}${others.length > 6 ? ` and ${others.length - 6} more` : ""}, each a short drive for a family outing.` : null);
  // how we confirm: the hosts this page's events were checked on
  const hosts = []; for (const c of all) { let d = ""; try { d = new URL(c.u).hostname.replace(/^www\./, ""); } catch (e) {} if (d && !hosts.includes(d) && !/google\.|facebook\.|eventbrite\.|instagram\.|rallytakesthetrain\./.test(d)) hosts.push(d); if (hosts.length === 3) break; }
  // train rides
  const Tr = best(up.filter((c) => (has(c, "trains", "train") || /\b(?:train|railroad|railway)s?\b/i.test(c.name)) && !/watch party|movie|film/i.test(c.name)));
  const alt = best(up.filter((c) => has(c, "lights", "parade")))[0];
  let out = html;
  const ldQ = [];
  const ldSet = (q, txt) => ldQ.push([q, txt]);
  const ldApply = (q, txt) => {
    const nameJ = JSON.stringify(mdText(q)).slice(1, -1);
    out = out.replace(/(<script type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g, (m, a, j, b) => {
      if (!j.includes('"FAQPage"')) return m;
      let jj = j;
      for (const nm2 of new Set([nameJ, JSON.stringify(q).slice(1, -1)])) {
        const at = jj.indexOf(`"name":"${nm2}"`); if (at < 0) continue;
        const qs = jj.lastIndexOf('{"@type":"Question"', at); if (qs < 0) continue;
        const te = jj.indexOf('"text":"', at); if (te < 0) continue;
        let i = te + 8; while (i < jj.length && !(jj[i] === '"' && jj[i - 1] !== "\\")) i++;
        const qe = jj.indexOf("}}", i); if (qe < 0) continue;
        if (txt === null) { let a2 = qs, b2 = qe + 2; if (jj[b2] === ",") b2++; else if (jj[a2 - 1] === ",") a2--; jj = jj.slice(0, a2) + jj.slice(b2); }
        else jj = jj.slice(0, te + 8) + JSON.stringify(txt).slice(1, -1) + jj.slice(i);
        break;
      }
      return a + jj + b;
    });
  };
  const seen = {}; let q0 = "";
  out = out.replace(/<details><summary>([^<]{5,200})<\/summary>\s*<p>([\s\S]{0,3000}?)<\/p>\s*<\/details>/g, (m, q, old) => {
    let key = "";
    if (/^Where can kids (?:meet|see) Santa in .+\?$/.test(q)) key = "santa";
    else if (/^Where can kids see Christmas lights in .+\?$/.test(q)) key = "lights";
    else if (/^Are there Christmas shows for kids in .+\?$/.test(q)) key = "shows";
    else if (/^Is anything on for kids in .+ on Christmas Eve or after Christmas\?$/.test(q)) key = "eve";
    else if (/^Are there Christmas story times for kids in .+\?$/.test(q)) key = "story";
    else if (/^Do we need tickets or reservations\?$/.test(q)) key = "tickets";
    else if (/^How do you confirm these events\?$/.test(q)) key = "confirm";
    else if (/^(?:Are there free Christmas (?:events|activities)(?: for kids)? in .+|Which Christmas events in .+ are free|Is anything free at Christmas in .+|Are the Christmas events in .+ free)\?$/.test(q)) key = "free";
    else if (/^Who (?:organizes|runs|hosts) (?:these Christmas events|them|the Christmas (?:events|programs) (?:listed for|in) .+|Christmas events (?:for kids )?in .+|.+?(?:&#x27;|’|')s (?:Christmas|holiday) events(?: for kids)?)\?$/.test(q)) key = "org";
    else if (!/library|librar/i.test(q) && /^(?:What is free at Christmas in .+|Are (?:the )?.+? (?:Christmas|holiday) events free|Which .+ (?:Christmas|holiday) events are free|Are there low-cost Christmas activities for kids in .+)\?$/.test(q)) key = "free";
    else if (!/library|librar/i.test(q) && /^(?:Do (?:any )?.+? (?:Christmas |holiday )?(?:events|programs) need (?:registration|tickets|sign-up|tickets or sign-up)|Do the .+ (?:events|programs) cost anything or need sign-up)\?$/.test(q)) key = "tickets";
    else if (/^(?:Is there a place to meet Santa|Can kids (?:meet|see) Santa) in .+\?$/.test(q) && q.includes(mdText(city).split(",")[0])) key = "santa";
    else if (/^What happens at Christmas(?: for kids)? in .+\?$/.test(q)) key = "what";
    else if (/^Where do .+ Christmas events(?: for kids)? take place\?$/.test(q)) key = "where";
    else if (/^Which nearby towns are on this page\?$/.test(q)) key = "towns";
    else if (/^Are there Christmas train rides for kids (?:in|near) .+\?$/.test(q)) key = "train";
    if (!key) return m;
    const seenK = (seen[key] = (seen[key] || 0) + 1);
    let a = seenK > 1 ? null : A[key];   // a second question asking the same thing would repeat the first: it goes
    q0 = q; if (typeof a === "function") a = a();
    if (key === "confirm") {
      const when = (old.match(/We last checked every listing on [^.]+\./) || [""])[0];
      a = `We list an event only after we find this season’s date on the host’s own website or an official city or tourism calendar.${hosts.length ? ` For ${C}, that means pages like ${mdAnd(hosts.map(mdEsc))}.` : ""}${when ? " " + when : ""} Hosts change details, so always confirm on the host’s page before you go.`;
    }
    if (key === "train") {
      const guide = (old.match(/<a href="\/blog\/christmas-train-ride[^"]*">[^<]*<\/a>/) || [""])[0];
      const cityQ = q.includes(mdText(city).split(",")[0]) || q.includes(C.split(",")[0]), st = (q.match(/ (?:in|near) (.+)\?$/) || [])[1] || "";
      if (!cityQ) { a = `Yes. Santa trains and holiday train rides across ${st} are in ${guide ? `Rally Takes the Train’s ${guide}` : "Rally Takes the Train’s train rides guides"}.${Tr.length ? ` On this page, ${two(Tr)} ${Tr.length > 1 ? "are" : "is"} the closest.` : alt ? ` In ${C}, ${ref(alt)} makes a good outing instead.` : ""}`; }
      else a = Tr.length ? `Yes: ${two(Tr)} ${Tr.length > 1 ? "are" : "is"} on this page.${guide ? ` For more Santa trains and holiday train rides, see Rally Takes the Train’s ${guide}.` : ""}`
        : `Not in ${C} itself this year.${guide ? ` Santa trains and holiday train rides nearby are in Rally Takes the Train’s ${guide}.` : ""}${alt ? ` Closer to home, ${ref(alt)} makes a good outing instead.` : ""}`;
    }
    if (a === undefined) return m;
    if (a === null || !a) { ldSet(q, null); return ""; }
    a = a.replace(/\s+/g, " ").trim();
    ldSet(q, mdText(a.replace(/<[^>]+>/g, "")));
    return `<details><summary>${q}</summary><p>${a}</p></details>`;
  });
  for (const [q, t] of ldQ) ldApply(q, t);
  out = out.replace(/(All )\d+( events on this page list dates)/g, (m, x, y) => x + N + y);
  return out === html ? null : out;
}
/* Nov 30 2026: mobile speed. 75% of readers are on phones, where these long city pages scrolled at about 13 frames a
   second (Pixel 7 profile, CPU slowed 4x): about 460 animations ran at once, one of them animating height (so every
   frame needed a new layout of an 11,000-element page), others animating shadows and backgrounds (a repaint every
   frame), and a scroll handler read the page height on every scroll event. This layer, added to every
   /christmas-events/ page on its way out:
   - skips rendering of event cards and long sections that are off screen (content-visibility), so their animations
     and layout cost nothing until they come near the screen;
   - redraws the pulses and the sound-wave bars with transform and opacity only, which the GPU handles without a
     repaint, and stops the background shimmers after two passes;
   - drops the frosted-glass blur behind the fixed section bar on phones;
   - on phones, makes the Cyber Week bar one line and lets it slide away while reading down (back on the way up);
   - reads the page height for the sign-up prompt's scroll depth at most once a second;
   - honours "reduce motion". */
var MD_PERF_CSS = `<style id="rtt-perf">
section.rtt-pe-ride{content-visibility:auto;contain-intrinsic-size:auto 1000px}
.rtt-soon>section.h,.rtt-post__faq,.rtt-more-links,#rtt-big{content-visibility:auto;contain-intrinsic-size:auto 1400px}
/* the floating filters button sat on a bottom anchor ad and its collapse tab: it now rides above the ad, like the plan bar */
.rtt-xf__pill{bottom:calc(88px + var(--rtt-anch,0px) + var(--rtt-anch-gap,0px) + env(safe-area-inset-bottom))!important}
@keyframes rttWave{0%,100%{transform:scaleY(.22)}50%{transform:scaleY(1)}}
.rtt-au__wave i{height:18px!important;transform-origin:50% 50%}
@keyframes rttCtaB{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
@keyframes rttctal{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}
@keyframes rhBfPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}
@keyframes rttld{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.35;transform:scale(.8)}}
@keyframes rttmdl{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.45;transform:scale(.8)}}
@keyframes xn-live{0%,100%{opacity:1}50%{opacity:.4}}
@keyframes rlpD{0%,100%{opacity:1}50%{opacity:.4}}
.rtt-xd--tip>summary,.rh-bar--bf,.rh-bar--bf .rh-bf-hl{animation-iteration-count:2!important}
@media (max-width:860px){
.rhj{-webkit-backdrop-filter:none!important;backdrop-filter:none!important;background:#fffdf8!important}
#rtt-cy .sn{animation:none!important}
#rtt-cy .ph,#rtt-cy .k,#rtt-cy .s,#rtt-cy ul{display:none!important}
#rtt-cy a.in{padding:8px 12px!important;gap:10px!important}
#rtt-cy .tx{min-width:0;flex:1 1 auto}
#rtt-cy .t{display:block;font-size:15px!important;line-height:1.3!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#rtt-cy .b{flex:none;padding:8px 12px!important;font-size:13px!important;white-space:nowrap}
#rtt-cy.rtt-away{transform:translateY(-100%)!important}
#rtt-cy.rtt-away .tab{opacity:0!important;pointer-events:none!important}
.rtt-xf__pill{min-height:42px!important;padding:7px 16px!important;font-size:13.5px!important;line-height:1.2!important;max-width:calc(100vw - 24px)!important;text-wrap:balance}
html:not(.rtt-up) .rtt-evback.rtt-evback--dock.is-on,html:not(.rtt-up) .rtt-lvback.rtt-lvback--dock.is-on{transform:translate(-50%,160%)!important;opacity:0!important;visibility:hidden!important}
.rtt-md__dl,a.rtt-map,.rvx-hero li a{display:inline-block;padding:10px 0;margin:-10px 0}
.rtt-ag__mlink{min-height:40px;box-sizing:border-box}
.rvx-snow{min-height:36px}
.rvx-hero>.rtt-evback:not(.rtt-evback--dock){margin-top:44px}
.rtt-pt__ship{font-size:10px!important}
html.rtt-noswipe .rpl-bar__swipe{display:none!important}
html.rtt-swipe-go .rpl-bar.is-swipe.is-on::after{content:"\\1F446";position:absolute;left:50%;bottom:10px;z-index:3;font-size:30px;line-height:1;pointer-events:none;opacity:0;filter:drop-shadow(0 3px 5px rgba(0,0,0,.45));animation:rttSwipe 1.9s ease-in-out 1.2s 3 both}
@keyframes rttSwipe{0%{opacity:0;transform:translateX(-70px) rotate(-12deg)}18%{opacity:1;transform:translateX(-70px) rotate(-12deg)}70%{opacity:1;transform:translateX(60px) rotate(10deg)}100%{opacity:0;transform:translateX(60px) rotate(10deg)}}
.rpl-bar .rpl-bar__t{font-size:14px!important}
.rpl-bar .rpl-bar__go{padding-left:12px!important;padding-right:12px!important;font-size:14px!important}
.gdpr-cookie-banner.bar{padding:12px 14px calc(12px + env(safe-area-inset-bottom))!important}
.gdpr-cookie-banner .sqs-cookie-banner-v2-text,.gdpr-cookie-banner .sqs-cookie-banner-v2-text *{font-size:13px!important;line-height:1.45!important;margin:0 0 10px!important}
.gdpr-cookie-banner .sqs-cookie-banner-v2-cta-container{display:flex!important;flex-wrap:nowrap!important;gap:8px!important;margin:0!important}
.gdpr-cookie-banner .sqs-cookie-banner-v2-cta-container button{flex:1 1 0!important;min-width:0!important;width:auto!important;min-height:44px!important;padding:6px!important;font-size:13px!important;line-height:1.2!important;margin:0!important;white-space:normal!important}
.gdpr-cookie-banner .sqs-cookie-banner-v2-cta-container button *{font-size:13px!important;line-height:1.2!important;white-space:normal!important;overflow:visible!important;text-overflow:clip!important}
}
.rtt-pz,.rtt-pz *,.rtt-pz *::before,.rtt-pz *::after{animation-play-state:paused!important}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
</style>`;
var MD_PERF_JS = `<script id="rtt-perf-js">(function(){var d=document,w=window;
function last(){var s=d.getElementById("rtt-perf");if(s&&d.body&&s!==d.body.lastElementChild)d.body.appendChild(s)}
w.addEventListener("load",function(){last();setTimeout(last,4000)});
if("IntersectionObserver" in w){var pz=function(el,off){el.classList.toggle("rtt-pz",off);if(!el.getAnimations)return;var a=el.getAnimations({subtree:true});for(var j=0;j<a.length;j++){try{if(off){if(a[j].playState==="running")a[j].pause()}else if(a[j].playState==="paused")a[j].play()}catch(e){}}};
var io=new IntersectionObserver(function(es){for(var i=0;i<es.length;i++)pz(es[i].target,!es[i].isIntersecting)},{rootMargin:"300px 0px"});
var watch=function(){var q=d.querySelectorAll("section.rtt-pe-ride,.rtt-ag,.rtt-post>*,.rtt-soon>*,.blog-item-top-wrapper,.rtt-lc,.rlp");for(var i=0;i<q.length;i++){if(!q[i].__rttPz){q[i].__rttPz=1;io.observe(q[i])}}};
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",watch);else watch();w.addEventListener("load",function(){watch();setTimeout(watch,3000)})}
/* while the page is moving, the decorative loops (pulses, shimmers, bobbing icons) hold still and pick up again 250ms after the
   finger stops: each of them otherwise costs a style pass every frame of the scroll. Transitions are left alone, so bars still slide. */
if(d.getAnimations&&w.CSSAnimation){var held=[],mv=0,rest=function(){mv=0;for(var i=0;i<held.length;i++){var a=held[i],t=a.effect&&a.effect.target;try{if(a.playState==="paused"&&!(t&&t.closest&&t.closest(".rtt-pz")))a.play()}catch(e){}}held=[]};
w.addEventListener("scroll",function(){if(!mv){mv=1;var a=d.getAnimations();for(var i=0;i<a.length;i++){if(a[i] instanceof CSSAnimation&&a[i].playState==="running"){try{a[i].pause();held.push(a[i])}catch(e){}}}}else clearTimeout(mv);mv=setTimeout(rest,250)},{passive:true})}
if(!w.matchMedia||!w.matchMedia("(max-width:860px)").matches)return;
/* phones: the Cyber Week bar shows only at the top of the page (further down it covered the logo, menu and cart);
   html.rtt-up marks "scrolling up", which is when the "See all events in <city>" dock may show (it covered the text otherwise) */
/* the plan bar's "Swipe left / Swipe right" hint row (event pages) made the bar 88px tall for the whole visit: it now shows for
   8 seconds on the first event page of a visit, then the bar is its normal height. Swiping itself is unchanged. */
var H=d.documentElement,seen=0,n=0;try{seen=sessionStorage.getItem("rtt-swh")==="1"}catch(e){}
if(seen)H.classList.add("rtt-noswipe");
/* ...and a finger slides across the bar three times to show the swipe, once the bar is really on screen (not behind the cookie banner) */
var iv=setInterval(function(){var b=d.querySelector(".rpl-bar.is-swipe.is-on"),c=b&&getComputedStyle(b);if(++n>240)clearInterval(iv);if(!c||c.visibility==="hidden"||c.display==="none"||+c.opacity<.5||d.querySelector(".gdpr-cookie-banner"))return;clearInterval(iv);H.classList.add("rtt-swipe-go");if(!seen)setTimeout(function(){H.classList.add("rtt-noswipe");try{sessionStorage.setItem("rtt-swh","1")}catch(e){}},8000)},500);
var y0=w.pageYOffset,away=null,tk=0;
w.addEventListener("scroll",function(){if(tk)return;tk=w.requestAnimationFrame(function(){tk=0;var y=w.pageYOffset,dy=y-y0,a=y>240,cy=d.getElementById("rtt-cy");if(cy&&a!==away){away=a;cy.classList.toggle("rtt-away",a)}if(dy<12&&dy>-12)return;y0=y;d.documentElement.classList.toggle("rtt-up",dy<0)})},{passive:true});
})();</script>`;
// the two script rewrites of mdPerf, on their own so the tests can apply them to a single script
function mdPerfFix(code) {
  let out = code.replace(/function scrollPct\(\)\s*\{\s*var h = document\.documentElement\.scrollHeight - innerHeight;/, 'var __rttSH = 0, __rttST = 0; function scrollPct() { var __n = Date.now(); if (__n - __rttST > 1000) { __rttSH = document.documentElement.scrollHeight; __rttST = __n; } var h = __rttSH - innerHeight;');
  // the cookie banner's language check read the whole page's text (innerText, a full layout) after every DOM change,
  // which on a scrolling city page is most frames; the page language does not change, so it is read once
  out = out.replace("function run(){\n  var L=lang(); if(!L) return;", "var __rttL;function run(){\n  var L=__rttL!==undefined?__rttL:(__rttL=lang()); if(!L) return;");
  // the sign-up pop-up read its "Your city" from the address, so on an event page it offered the whole event name
  // ("Kids Gingerbread House Making At Avanti Denver"); it now takes the city from the event's "See all events in <city>" link
  out = out.replace("var s = slug.replace(/-duplicate.*$/, ''), citySlug, region = '';", "var __eb = document.querySelector('#rvx a.rtt-evback[href^=\"/christmas-events/\"]'), __es = __eb ? (__eb.getAttribute('href').split(/[?#]/)[0].split('/').pop() || '') : ''; if (__es) { var __m = null; try { __m = window.__keGeo.P[__es]; } catch (e) {} if (__m && __m[2] === 'c') return { slug: slug, city: __m[0], region: __m[3] || '', section: __m[1] || '' }; } var s = (__es || slug).replace(/-duplicate.*$/, ''), citySlug, region = '';");
  return out;
}
// Ad-free notes next to Google's overlay ads (side rails and the top/bottom anchor bar), from the site's footer code,
// block "RTT auto ad note v6": switched off on every page (Nov 30 2026, owner request), to see whether the side rails
// settle without anything of ours beside them. The in-page notes next to ordinary ads stay. To bring the overlay notes
// back, delete this function's call in discover().
var MD_AAN_OFF = [
  ["var vh=w.innerHeight,vw=w.innerWidth,live={},first='',blocked=shut||off()||vig()||!!d.querySelector('#rxp.on,#rtt-af-ask');",
   "var vh=w.innerHeight,vw=w.innerWidth,live={},first='',blocked=true;"]
];
function mdAdNoteFix(html) {
  if (!html || !html.includes("rtt-aan-fx--rail") || html.includes("first='',blocked=true;")) return html;
  for (const [a] of MD_AAN_OFF) if (html.split(a).length !== 2) return html;
  let out = html;
  for (const [a, b] of MD_AAN_OFF) out = out.replace(a, () => b);
  return out;
}
// Top of every page (Nov 30 2026, owner request): the "Free Christmas Live App" strip takes the place of the Cyber Week
// banners (the #rtt-cy bar from cyber.js and the header's Cyber Week announcement). It sits at the very top on phones and
// computers and stays there, with the site header right under it, so the journey rail on city pages keeps its own line under
// the header and nothing covers it. The header's own Live App button is dropped on computers (the strip says the same).
// Pages where the strip's script does not run (the Live page itself) are left as they are.
var MD_TOP_CSS = `<style id="rtt-top">
#rtt-cy,.rh-bar--bf{display:none!important}
html.rtl-has-ms .rtl-ms{display:flex!important;top:var(--rtt-anch-top,0px)!important}
html.rtl-has-ms header#header{top:calc(var(--rtt-anch-top,0px) + 42px)!important}
html.rtl-has-ms .rtl-hb{display:none!important}
html.rtl-has-ms body{padding-top:40px}
html.rtl-has-ms:has(.header--menu-open) .rtl-ms{display:none!important}
@media print{.rtl-ms{display:none!important}}
</style>`;
// The Cyber Week bar at the top of the screen comes from another Worker's script (rally-cyber, cyber.js), loaded by a tag in
// the site's footer code. Owner request (Nov 30 2026): off. The tag is taken out of every page, so the script never loads.
function mdCyberOff(html) {
  return html && html.includes("/cyber.js") ? html.replace(/<script\b[^>]*\bsrc="https:\/\/rally-cyber\.[^"]*\/cyber\.js"[^>]*><\/script>/g, "") : html;
}
function mdTopBar(html) {
  if (!html || html.includes('id="rtt-top"') || !html.includes("rtl-ms")) return html;
  const h = html.indexOf("</head>");
  return h > 0 ? html.slice(0, h) + MD_TOP_CSS + html.slice(h) : html;
}
function mdPerf(html) {
  if (!html || html.includes('id="rtt-perf"')) return html;
  let out = mdPerfFix(html);
  const b = out.lastIndexOf("</body>");
  return b > 0 ? out.slice(0, b) + MD_PERF_CSS + MD_PERF_JS + out.slice(b) : out + MD_PERF_CSS + MD_PERF_JS;
}
var MD_MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function mdCtaShort(name) {
  // the event's own short name ("Macy's Santaland", "The Rink"); never a clipped one, and never a bare "Christmas"
  const n = name.split(MD_FR || MD_DE || MD_NL || MD_IT ? /\s+[-–—|]\s+|\s*:\s+|\s+\(/ : /\s+(?:at|in|@)\s+|\s+[-–—|]\s+|:\s+|\s+\(/)[0].trim();
  if (MD_DE && /^(?:(?:der|die|das|ein|eine|großer|große|kleiner|kleine)\s+)*(?:weihnachtsmarkt|adventsmarkt|markt|theater|konzert|basteln|vorlesen|lesung|lichterfest|umzug|singen|aufführung|kinderprogramm)$/i.test(n)) return "";
  if (MD_FR && /^(?:(?:le|la|les|un|une|grand|grande|petit|petite)\s+)*(?:march[ée]|spectacle|parade|atelier|concert|village|f[ée]erie|f[êe]te|conte|lecture|chants?|illuminations?|animations?|sapin|veill[ée]e|goûter|cin[ée]ma|bal|boom)s?(?:\s+(?:de|du|des)\s+no[ëe]l)?$/i.test(n)) return "";
  return n.length >= 4 && n.length <= 34 && n.includes(" ") && !/^(?:the\s+)?(?:christmas|holidays?|chanukah|hanukkah)$/i.test(n) ? n : "";
}
function mdCtaWhen(cal, today) {
  if (!today || !cal || !Array.isArray(cal.d)) return null;
  const dt = (s) => new Date(s + "T12:00:00Z"), add = (s, k) => { const d = dt(s); d.setUTCDate(d.getUTCDate() + k); return d.toISOString().slice(0, 10); };
  const lab = (s) => { const d = dt(s); if (MD_IT) return d.getUTCDate() + " " + IT_MO[d.getUTCMonth()]; if (MD_NL) return d.getUTCDate() + " " + NL_MO[d.getUTCMonth()]; if (MD_DE) return d.getUTCDate() + ". " + deMo()[d.getUTCMonth()]; return MD_FR ? frN(d.getUTCDate()) + " " + FR_MO[d.getUTCMonth()] : MD_MON[d.getUTCMonth()] + " " + d.getUTCDate(); };
  const rows = cal.d.filter((r) => /^\d{4}-\d{2}-\d{2}$/.test(r[0] || ""));
  const runs = rows.filter((r) => r[3] && r[3] > r[0]), days = rows.filter((r) => !(r[3] && r[3] > r[0])).map((r) => r[0]).sort();
  const run = runs.find((r) => r[0] <= today && today <= r[3]);
  const wd = dt(today).getUTCDay(), sat = add(today, (6 - wd + 7) % 7), sun = add(sat, 1), wkStart = wd === 0 ? today : sat, wkEnd = wd === 0 ? today : sun;
  if (run) { const left = Math.round((dt(run[3]) - dt(today)) / 864e5); if (left <= 10) return { k: "soon", b: F("Ends soon", "Bientôt fini", "Endet bald", "Bijna voorbij", "Finisce presto"), t: F("Ends ", "Jusqu’au ", "Bis ", "Tot ", "Fino al ") + lab(run[3]) }; return { k: "today", b: F("On today", "Aujourd’hui", "Heute", "Vandaag", "Oggi"), t: F("On today, through ", "Aujourd’hui, et jusqu’au ", "Heute, und bis ", "Vandaag, en tot ", "Oggi, e fino al ") + lab(run[3]) }; }
  if (days.includes(today)) return { k: "today", b: F("Today", "Aujourd’hui", "Heute", "Vandaag", "Oggi"), t: F("On today", "C’est aujourd’hui", "Heute", "Vandaag", "Oggi") };
  const next = days.find((d) => d > today) || (runs.map((r) => r[0]).filter((d) => d > today).sort()[0]);
  if (!next) return null;
  if (next === add(today, 1)) return { k: "soon", b: F("Tomorrow", "Demain", "Morgen", "Morgen", "Domani"), t: F("Tomorrow, ", "Demain, ", "Morgen, ", "Morgen, ", "Domani, ") + lab(next) };
  if (next >= wkStart && next <= wkEnd) return { k: "wk", b: F("This weekend", "Ce week-end", "An diesem Wochenende", "Dit weekend", "Questo weekend"), t: F("This weekend, ", "Ce week-end, ", "An diesem Wochenende, ", "Dit weekend, ", "Questo weekend, ") + lab(next) };
  const inDays = Math.round((dt(next) - dt(today)) / 864e5);
  const after = days.filter((d) => d > today).length;
  if (inDays <= 7) return { k: "wk", b: F("This week", "Cette semaine", "Diese Woche", "Deze week", "Questa settimana"), t: F("Next up ", "Prochaine date : ", "Nächster Termin: ", "Eerstvolgende: ", "Prossima data: ") + lab(next) };
  return { k: "", b: "", t: (after > 1 ? after + F(" dates, next ", " dates, prochaine le ", " Termine, nächster am ", " data, eerstvolgende op ", " date, la prossima il ") : "") + lab(next) };
}
var MD_CTA_CSS = `<style id="rtt-cta-css">
.rtt-post.rtt-post a.rtt-pe-ride__book.rtt-cta{position:relative;overflow:hidden;isolation:isolate;display:flex!important;align-items:center;justify-content:flex-start!important;gap:12px;width:100%;min-height:64px;padding:12px 12px 12px 18px;border-radius:18px;text-align:left!important;color:#fff!important;text-decoration:none!important;background:radial-gradient(1.4px 1.4px at 12% 26%,rgba(255,255,255,.85) 50%,transparent 52%),radial-gradient(1px 1px at 31% 78%,rgba(255,255,255,.7) 50%,transparent 52%),radial-gradient(1.5px 1.5px at 58% 20%,rgba(255,255,255,.8) 50%,transparent 52%),radial-gradient(1px 1px at 77% 74%,rgba(255,255,255,.65) 50%,transparent 52%),radial-gradient(120% 160% at 100% 0%,#f08a6f 0%,rgba(240,138,111,0) 55%),linear-gradient(115deg,#9e2a2b 0%,#c2463f 45%,#e0604f 100%);box-shadow:0 18px 34px -18px rgba(158,42,43,.95),inset 0 1px 0 rgba(255,255,255,.22),inset 0 0 0 1px rgba(255,255,255,.08);transition:transform .2s ease,box-shadow .2s ease}
.rtt-cta::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(105deg,transparent 30%,rgba(255,255,255,.28) 48%,rgba(255,255,255,.08) 54%,transparent 68%);transform:translateX(-130%);animation:rttCtaSh 4.8s ease-in-out infinite;animation-delay:var(--cta-d,0s)}
.rtt-post.rtt-post a.rtt-cta:hover{transform:translateY(-2px);box-shadow:0 24px 40px -18px rgba(158,42,43,1),inset 0 1px 0 rgba(255,255,255,.3)}
.rtt-post.rtt-post a.rtt-cta:focus-visible{outline:3px solid #2b2622;outline-offset:3px}
.rtt-cta__t{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:3px}
.rtt-post.rtt-post .rtt-cta__h{font:600 18px/1.2 "Fraunces",Georgia,serif!important;letter-spacing:-.005em;color:#fff}
.rtt-post.rtt-post .rtt-cta__s{font:700 13px/1.35 "Nunito",-apple-system,"Segoe UI",sans-serif!important;color:rgba(255,255,255,.88)}
.rtt-cta__s b{color:#ffe2a8;font-weight:900}
.rtt-cta__b{flex:none;align-self:flex-start;margin-top:2px;padding:4px 9px;border-radius:999px;background:#fff4d6;color:#8e1f28;font:900 10.5px/1.2 "Nunito",sans-serif;letter-spacing:.1em;text-transform:uppercase;white-space:nowrap;box-shadow:0 4px 10px -6px rgba(0,0,0,.5)}
.rtt-cta__b--today,.rtt-cta__b--soon{background:#fff;color:#c4271d;animation:rttCtaB 2.2s ease-out infinite}
.rtt-cta__b--free{background:#e7f3ec;color:#1f6b45}
.rtt-cta__a{flex:none;display:grid;place-items:center;width:42px;height:42px;border-radius:50%;background:#fff;color:#b8443a;box-shadow:0 8px 18px -8px rgba(0,0,0,.55);transition:transform .2s ease}
.rtt-cta__a svg{animation:rttCtaA 1.8s ease-in-out infinite}
.rtt-post.rtt-post a.rtt-cta:hover .rtt-cta__a{transform:scale(1.08)}
.rtt-cta.is-pop{animation:rttCtaP .6s cubic-bezier(.2,.8,.2,1)}
@keyframes rttCtaSh{0%,55%{transform:translateX(-130%)}85%,100%{transform:translateX(130%)}}
@keyframes rttCtaA{0%,100%{transform:translateX(0)}50%{transform:translateX(4px)}}
@keyframes rttCtaB{0%{box-shadow:0 0 0 0 rgba(255,255,255,.75)}70%,100%{box-shadow:0 0 0 9px rgba(255,255,255,0)}}
@keyframes rttCtaP{0%{transform:scale(.96)}55%{transform:scale(1.025)}100%{transform:scale(1)}}
@media (max-width:420px){.rtt-post.rtt-post a.rtt-pe-ride__book.rtt-cta{padding:12px 10px 12px 14px;gap:10px}.rtt-post.rtt-post .rtt-cta__h{font-size:16.5px!important}.rtt-cta__a{width:38px;height:38px}}
@media (prefers-reduced-motion:reduce){.rtt-cta::after,.rtt-cta__a svg,.rtt-cta__b--today,.rtt-cta__b--soon,.rtt-cta.is-pop{animation:none!important}.rtt-post.rtt-post a.rtt-cta:hover{transform:none}}
</style>`;
var MD_CTA_JS = `<script id="rtt-cta-js">(function(){try{var cs=document.querySelectorAll('a.rtt-cta');if(!cs.length)return;
 if('IntersectionObserver' in window&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-pop');io.unobserve(e.target)}})},{threshold:.9});[].forEach.call(cs,function(c){io.observe(c)})}
 document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a.rtt-cta');if(!a)return;try{if(typeof gtag==='function')gtag('event','city_event_cta_click',{event_id:a.getAttribute('data-rtt-evp')||'',cta_kind:a.getAttribute('data-cta-k')||'',cta_when:a.getAttribute('data-cta-w')||'',page_path:location.pathname,transport_type:'beacon'})}catch(x){}},true)}catch(e){}})();</script>`;
function mdCardCta(html, today) {
  if (!html || html.includes('id="rtt-cta-css"')) return html;
  let out = "", last = 0, n = 0;
  for (const m of html.matchAll(CARD_RE)) {
    if (m.index < last) continue;
    const end = sectionEnd(html, m.index); if (end < 0) continue;
    let card = html.slice(m.index, end);
    const attr = (m[1].match(/data-cal="([^"]*)"/) || [])[1], cal = attr ? mdCal(attr) : null;
    const name = mdText(((card.match(/<a class="rtt-evp-h"[^>]*>([\s\S]*?)<\/a>/) || [])[1] || (cal && cal.n) || "").replace(/<[^>]+>/g, "")).trim();
    const tag = mdText((card.match(/<p class="rtt-pe-ride__op"><span class="rtt-pe-tag[^"]*">([^<]+)<\/span>/) || [])[1] || "").trim();
    const free = /\bfree\b/.test((m[1].match(/data-xf-fl="([^"]*)"/) || [])[1] || "");
    const pastAt = html.indexOf('id="town-past-events"'), isPast = pastAt > 0 && m.index > pastAt;
    const hit = (MD_FR ? MD_CTA_HEAD_FR : MD_DE ? MD_CTA_HEAD_DE : MD_NL ? MD_CTA_HEAD_NL : MD_IT ? MD_CTA_HEAD_IT : MD_CTA_HEAD).find((x) => x[0].test(name));
    const head = isPast ? F("See the photos and details", "Voir les photos et les détails", "Fotos und Details ansehen", "Foto’s en details bekijken", "Foto e dettagli") : hit ? hit[1] : (MD_FR ? MD_CTA_TAG_FR : MD_DE ? MD_CTA_TAG_DE : MD_NL ? MD_CTA_TAG_NL : MD_IT ? MD_CTA_TAG_IT : MD_CTA_TAG)[tag] || F("See photos, times and directions", "Photos, horaires et accès", "Fotos, Zeiten und Anfahrt", "Foto’s, tijden en route", "Foto, orari e come arrivare");
    const w = isPast ? null : mdCtaWhen(cal, today), sh = mdCtaShort(name);
    const facts = [sh ? mdEsc(sh) : "", w && w.t ? (w.k ? `<b>${mdEsc(w.t)}</b>` : mdEsc(w.t)) : "", free ? F("Free", "Gratuit", "Kostenlos", "Gratis", "Gratis") : F("Photos, prices and directions", "Photos, tarifs et accès", "Fotos, Preise und Anfahrt", "Foto’s, prijzen en route", "Foto, prezzi e come arrivare")].filter(Boolean).join(" · ");
    const badge = w && w.b ? `<span class="rtt-cta__b rtt-cta__b--${w.k || "next"}">${mdEsc(w.b)}</span>` : free && !isPast ? `<span class="rtt-cta__b rtt-cta__b--free">${F("Free", "Gratuit", "Kostenlos", "Gratis", "Gratis")}</span>` : "";
    const inner = `${badge}<span class="rtt-cta__t"><span class="rtt-cta__h">${mdEsc(head)}</span><span class="rtt-cta__s">${facts}</span></span><span class="rtt-cta__a" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span>`;
    const card2 = card.replace(/<a class="rtt-pe-ride__book"([^>]*)>[\s\S]*?<\/a>/, (all, at) => { n++; return `<a class="rtt-pe-ride__book rtt-cta"${at} data-cta-k="${mdEsc(head)}" data-cta-w="${w ? w.k || "next" : ""}" style="--cta-d:${((n * 0.7) % 4.8).toFixed(1)}s">${inner}</a>`; });
    out += html.slice(last, m.index) + card2; last = end;
  }
  out += html.slice(last);
  if (!n) return html;
  return out.replace("</head>", MD_CTA_CSS + "</head>").replace(/<\/body>(?![\s\S]*<\/body>)/, MD_CTA_JS + "</body>");
}
/* owner request (Nov 30 2026): every date on a card links to that event's own page when it has one: the date tile
   at the top of the card, the date stubs ("Next 6 Dec", "Sun 13 Dec"...), and the dates in the "Special dates" and
   "See all dates and times" lists. Another page view instead of a dead number. */
var MD_DL_CSS = `<style id="rtt-dl-css">
.rtt-post .rtt-md a.rtt-md__go{display:flex;flex-direction:column;align-items:center;justify-content:center;width:100%;height:100%;border-radius:inherit;color:inherit!important;text-decoration:none!important}
.rtt-post .rtt-md .rtt-md__go>span{font:700 11px/1.1 "Nunito",sans-serif!important;letter-spacing:.02em}.rtt-post .rtt-md .rtt-md__go>b{margin:3px 0 2px;font:600 21px/1 "Fraunces",Georgia,serif!important;color:#2b2622}
.rtt-md__s.is-past .rtt-md__go b{text-decoration:line-through}
.rtt-md__s:has(a.rtt-md__go){transition:transform .15s ease,box-shadow .15s ease}.rtt-md__s:has(a.rtt-md__go):hover{transform:translateY(-2px);box-shadow:inset 0 0 0 1.5px #e6907f,0 8px 16px -10px rgba(168,55,45,.6)}
.rtt-post .rtt-md a.rtt-md__go:focus-visible,.rtt-post a.rtt-md__dl:focus-visible{outline:3px solid #b8443a;outline-offset:2px}
.rtt-post a.rtt-md__dl{color:inherit!important;text-decoration:underline!important;text-decoration-color:rgba(184,68,58,.45)!important;text-underline-offset:3px}.rtt-post a.rtt-md__dl:hover{color:#b8443a!important}
a.rtt-xt-go{display:block;color:inherit!important;text-decoration:none!important;border-radius:14px}a.rtt-xt-go:hover .rtt-xt{box-shadow:inset 0 0 0 1.5px #e6907f}
</style>`;
function mdDateLinks(html) {
  if (!html || html.includes('id="rtt-dl-css"')) return html;
  let out = "", last = 0, n = 0;
  for (const m of html.matchAll(CARD_RE)) {
    if (m.index < last) continue;
    const end = sectionEnd(html, m.index); if (end < 0) continue;
    let card = html.slice(m.index, end);
    const slug = (/data-rtt-evp="([a-z0-9-]+)"/.exec(card) || [])[1];
    if (slug) {
      const href = "/christmas-events/" + slug, nm = mdEsc(mdText(((card.match(/<a class="rtt-evp-h"[^>]*>([\s\S]*?)<\/a>/) || [])[1] || "").replace(/<[^>]+>/g, "")).trim() || F("this event", "cette sortie", "diesen Ausflug", "dit uitje", "questo evento"));
      const c0 = card;
      card = card.replace(/(<li class="rtt-md__s" data-d="(\d{4}-\d{2}-\d{2})">)([\s\S]*?)(<\/li>)/g, (all, a, d, inner, b) => `${a}<a class="rtt-md__go" href="${href}" aria-label="${mdEsc(mdDay(d))}${F(": see ", " : voir ", ": siehe ", ": zie ", ": vedi ")}${nm}">${inner}</a>${b}`)
        .replace(/<span class="rtt-md__rd">([^<]+)<\/span>/g, (all, t) => `<span class="rtt-md__rd"><a class="rtt-md__dl" href="${href}">${t}</a></span>`)
        .replace(/(<div class="rtt-xt"[^>]*>[\s\S]*?<\/div>)/, (all) => `<a class="rtt-xt-go" href="${href}" tabindex="-1" aria-hidden="true">${all}</a>`);
      if (card !== c0) n++;
    }
    out += html.slice(last, m.index) + card; last = end;
  }
  out += html.slice(last);
  return n ? out.replace("</head>", MD_DL_CSS + "</head>") : html;
}
/* owner request (Nov 30 2026): a switched-on city page really changes every day (what's on today, the counts, the
   dates still to come), so it says so: "Updated <today>" at the top, and today's date as the page's dateModified in
   its meta tags and structured data (the hour the page was built, city time). datePublished stays as it was, and the
   "last checked" dates on the events stay the real dates each one was checked. */
var MD_MOL_F = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
/* Dec 1 2026 (owner request): the France pages went out in the new format on Nov 30 2026, and say so: their
   datePublished (meta tags and the page's own structured data, never the book's) is that day, the same moment set as
   the post's publish date in Squarespace. Their today pages were published then too. */
var MD_PUB_FR = "2026-11-30T19:00:00Z";
var MD_PUB = new Set(["/christmas-events/christmas-in-bordeaux-with-kids","/christmas-events/christmas-in-colmar-with-kids","/christmas-events/christmas-in-lille-with-kids","/christmas-events/christmas-in-lyon-with-kids","/christmas-events/christmas-in-marseille-with-kids","/christmas-events/christmas-in-nancy-with-kids","/christmas-events/christmas-in-nantes-with-kids","/christmas-events/christmas-in-nice-with-kids","/christmas-events/christmas-in-paris-with-kids","/christmas-events/christmas-in-reims-with-kids","/christmas-events/christmas-in-strasbourg-with-kids","/christmas-events/christmas-in-toulouse-with-kids","/christmas-events/noel-avec-les-enfants-aix-en-provence","/christmas-events/noel-avec-les-enfants-ajaccio","/christmas-events/noel-avec-les-enfants-albi","/christmas-events/noel-avec-les-enfants-amiens","/christmas-events/noel-avec-les-enfants-angers","/christmas-events/noel-avec-les-enfants-annecy","/christmas-events/noel-avec-les-enfants-antibes","/christmas-events/noel-avec-les-enfants-arles","/christmas-events/noel-avec-les-enfants-arras","/christmas-events/noel-avec-les-enfants-asnieres-sur-seine","/christmas-events/noel-avec-les-enfants-aubervilliers","/christmas-events/noel-avec-les-enfants-avignon","/christmas-events/noel-avec-les-enfants-belfort","/christmas-events/noel-avec-les-enfants-besancon","/christmas-events/noel-avec-les-enfants-beziers","/christmas-events/noel-avec-les-enfants-bordeaux","/christmas-events/noel-avec-les-enfants-bourges","/christmas-events/noel-avec-les-enfants-brest","/christmas-events/noel-avec-les-enfants-brive-la-gaillarde","/christmas-events/noel-avec-les-enfants-caen","/christmas-events/noel-avec-les-enfants-calais","/christmas-events/noel-avec-les-enfants-cannes","/christmas-events/noel-avec-les-enfants-chalons-en-champagne","/christmas-events/noel-avec-les-enfants-chambery","/christmas-events/noel-avec-les-enfants-cherbourg-en-cotentin","/christmas-events/noel-avec-les-enfants-clamart","/christmas-events/noel-avec-les-enfants-clermont-ferrand","/christmas-events/noel-avec-les-enfants-colmar","/christmas-events/noel-avec-les-enfants-dijon","/christmas-events/noel-avec-les-enfants-dunkerque","/christmas-events/noel-avec-les-enfants-eguisheim","/christmas-events/noel-avec-les-enfants-frejus","/christmas-events/noel-avec-les-enfants-grenoble","/christmas-events/noel-avec-les-enfants-haguenau","/christmas-events/noel-avec-les-enfants-hyeres","/christmas-events/noel-avec-les-enfants-ivry-sur-seine","/christmas-events/noel-avec-les-enfants-kaysersberg","/christmas-events/noel-avec-les-enfants-la-roche-sur-yon","/christmas-events/noel-avec-les-enfants-la-rochelle","/christmas-events/noel-avec-les-enfants-la-seyne-sur-mer","/christmas-events/noel-avec-les-enfants-laval","/christmas-events/noel-avec-les-enfants-le-havre","/christmas-events/noel-avec-les-enfants-le-mans","/christmas-events/noel-avec-les-enfants-lens","/christmas-events/noel-avec-les-enfants-lille","/christmas-events/noel-avec-les-enfants-limoges","/christmas-events/noel-avec-les-enfants-lorient","/christmas-events/noel-avec-les-enfants-lyon","/christmas-events/noel-avec-les-enfants-marseille","/christmas-events/noel-avec-les-enfants-merignac","/christmas-events/noel-avec-les-enfants-metz","/christmas-events/noel-avec-les-enfants-montauban","/christmas-events/noel-avec-les-enfants-montpellier","/christmas-events/noel-avec-les-enfants-mulhouse","/christmas-events/noel-avec-les-enfants-nancy","/christmas-events/noel-avec-les-enfants-nantes","/christmas-events/noel-avec-les-enfants-narbonne","/christmas-events/noel-avec-les-enfants-nice","/christmas-events/noel-avec-les-enfants-nimes","/christmas-events/noel-avec-les-enfants-obernai","/christmas-events/noel-avec-les-enfants-orleans","/christmas-events/noel-avec-les-enfants-pantin","/christmas-events/noel-avec-les-enfants-paris","/christmas-events/noel-avec-les-enfants-pau","/christmas-events/noel-avec-les-enfants-perpignan","/christmas-events/noel-avec-les-enfants-poitiers","/christmas-events/noel-avec-les-enfants-quimper","/christmas-events/noel-avec-les-enfants-reims","/christmas-events/noel-avec-les-enfants-rennes","/christmas-events/noel-avec-les-enfants-riquewihr","/christmas-events/noel-avec-les-enfants-rouen","/christmas-events/noel-avec-les-enfants-saint-etienne","/christmas-events/noel-avec-les-enfants-saint-maur-des-fosses","/christmas-events/noel-avec-les-enfants-saint-quentin","/christmas-events/noel-avec-les-enfants-selestat","/christmas-events/noel-avec-les-enfants-strasbourg","/christmas-events/noel-avec-les-enfants-toulon","/christmas-events/noel-avec-les-enfants-toulouse","/christmas-events/noel-avec-les-enfants-tours","/christmas-events/noel-avec-les-enfants-valence","/christmas-events/noel-avec-les-enfants-versailles","/christmas-events/noel-avec-les-enfants-villeneuve-d-ascq"]);
function mdPubDate(html, path) {
  if (!MD_PUB.has(path)) return html;
  const canon = (mdCanon(html) || "").replace(/\/$/, ""), own = (u) => { u = String(u || "").replace(/#.*$/, "").replace(/\/$/, ""); return u && (u === canon || u.endsWith(path)); };
  let out = html.replace(/(<meta itemprop="datePublished" content=")[^"]*(")/g, (m, a, b) => a + MD_PUB_FR + b).replace(/(<meta property="article:published_time" content=")[^"]*(")/g, (m, a, b) => a + MD_PUB_FR + b);
  out = out.replace(/(<script type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g, (m, a, j, b) => {
    if (!j.includes('"datePublished"')) return m;
    try { const o = JSON.parse(j); let n = 0; const walk = (x) => { if (Array.isArray(x)) return x.forEach(walk); if (!x || typeof x !== "object") return; if (x.datePublished && !x.isbn && x["@type"] !== "Book" && (own(x.url) || own(x["@id"]))) { x.datePublished = MD_PUB_FR; n++; } for (const k of Object.keys(x)) if (k !== "datePublished") walk(x[k]); }; walk(o);
      return n ? a + JSON.stringify(o).replace(/</g, "\\u003c") + b : m; } catch (e) { return m; }
  });
  return out;
}
function mdFreshDates(html, day, stamp) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day || "")) return html;
  const d = new Date(day + "T12:00:00Z"), long = `${MD_MOL_F[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
  const canon = mdCanon(html);
  let out = html.replace(/(<p class="rtt-post__meta"><span>Updated )<time datetime="[^"]*">[^<]*<\/time>/, (m, a) => `${a}<time datetime="${stamp}">${long}</time>`);
  out = out.replace(/(<meta itemprop="dateModified" content=")[^"]*(")/, (m, a, b) => a + stamp + b);
  // the page's own Article / WebPage data (the one whose url is this page); events and other blocks keep their dates
  out = out.replace(/(<script type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g, (m, a, j, b) => {
    if (!j.includes('"dateModified"')) return m;
    return a + j.replace(/("url":"([^"]*)"[^{}]{0,600}?"dateModified":")[^"]*(")|("dateModified":")[^"]*("[^{}]{0,600}?"url":"([^"]*)")/g, (all, p1, u1, p2, q1, q2, u2) => {
      const u = (u1 || u2 || "").replace(/\/$/, ""); if (canon && u !== canon.replace(/\/$/, "")) return all;
      return p1 ? p1 + stamp + p2 : q1 + stamp + q2;
    }) + b; });
  if (!/property="article:modified_time"/.test(out)) out = out.replace("</head>", `<meta property="article:modified_time" content="${stamp}">\n</head>`);
  else out = out.replace(/(<meta property="article:modified_time" content=")[^"]*(")/, (m, a, b) => a + stamp + b);
  return out;
}
/* wave 3 (Nov 30 2026): two cleanups some older city pages need before the New York format goes on.
   1. A leftover "Already confirmed in <city>" box from the page's coming-soon days repeats one event (with the
      card's own id) under the full list; once the page has cards it goes.
   2. Two cards can share an id when the same event was added twice from different sources; the second one gets
      "-2" so every id on the page is unique and links land on the right card. */
function mdTidyCards(html) {
  let out = html;
  if (/<section class="rtt-pe-ride\b/.test(out)) out = out.replace(/<div class="rtt-soon">(?:\s*<style>[^<]*<\/style>)?\s*<section class="h"><h2>Already confirmed in [\s\S]*?<\/section>\s*<\/div>/g, "");
  const seen = new Set();
  out = out.replace(/<section class="rtt-pe-ride\b[^"]*" id="(ev-[a-z0-9-]+)"/g, (m, id) => {
    if (!seen.has(id)) { seen.add(id); return m; }
    let k = 2; while (seen.has(`${id}-${k}`)) k++;
    const nid = `${id}-${k}`; seen.add(nid);
    return m.replace(`id="${id}"`, `id="${nid}" data-rtt-id2="${id}"`);
  });
  // the renamed card's heading id and aria-labelledby follow it
  out = out.replace(/(<section class="rtt-pe-ride\b[^"]*" id="(ev-[a-z0-9-]+)" data-rtt-id2="(ev-[a-z0-9-]+)"[^>]*>)([\s\S]*?<\/h3>)/g, (m, open, nid, old, rest) =>
    open.replace(`aria-labelledby="${old}-h"`, `aria-labelledby="${nid}-h"`).replace(` data-rtt-id2="${old}"`, "") + rest.replace(`id="${old}-h"`, `id="${nid}-h"`));
  // 4. Pages on the newer guide template (wave 4) carry a second H1, "Christmas with kids in <city>", over their story
  //    of Christmas section, and their FAQ heading has no id: the leftover header goes (mdDropSoonHead) and the
  //    FAQ gets the id and wrapper the city format adds its questions to.
  out = mdDropSoonHead(out);
  if (!out.includes('id="faq"')) out = out.replace(/<section class="h"><h2>(Questions about Christmas in [^<]*)<\/h2>([\s\S]*?)<\/section>/, (m, q, body) => `<section class="h"><h2 id="faq">${q}</h2><div class="rtt-post__faq">${body}</div></section>`);
  // 3. "Jump to the free events" needs a target: when the page has no free-events heading, it lands on the first
  //    free card
  if (out.includes('href="#free-events"') && !out.includes('id="free-events"')) {
    const m = /<section class="rtt-pe-ride\b[^>]*data-xf-fl="[^"]*\bfree\b/.exec(out);
    if (m) out = out.slice(0, m.index) + '<span id="free-events"></span>' + out.slice(m.index);
  }
  return out;
}
function addMultiDates(html, today) {
  if (!html || html.includes('id="rtt-md-js"')) return null;
  html = mdTagWeekdays(mdTidyCards(html));
  if (MD_FR) html = mdNicolas(html);
  if (MD_DE) html = mdDeTypes(html);
  if (MD_NL) html = mdNlTypes(html);
  let out = "", last = 0, n = 0;
  for (const m of html.matchAll(CARD_RE)) {
    if (m.index < last) continue;
    const end = sectionEnd(html, m.index);
    if (end < 0) continue;
    let card = html.slice(m.index, end);
    const attr = (m[1].match(/data-cal="([^"]*)"/) || [])[1];
    if (attr && !card.includes("data-rtt-md")) {
      const sec = mdSection(mdCal(attr));
      const ul = card.indexOf('<ul class="rtt-xc"'), ue = ul < 0 ? -1 : card.indexOf("</ul>", ul);
      const pastAt = html.indexOf('id="town-past-events"'), isPast = pastAt > 0 && m.index > pastAt;
      if (ue > 0) { card = card.slice(0, ue + 5) + "\n  " + (sec || "") + mdLive(isPast) + card.slice(ue + 5); if (sec) n++; }
      /* a long run whose When line only lists a few of its dates ("Wed October 28, Sat November 28 (10 am) and Tue December 1") says the whole run instead */
      const cal = mdCal(attr), rr = cal && (cal.d || []).filter((r) => r[3] && r[3] > r[0]).sort((a, b) => (b[3] > a[3] ? 1 : -1))[0];
      if (rr) card = card.replace(/(<span class="rtt-xc__v">)([^<]*)(<\/span>)/, (all, a, txt, b) => (MD_FR ? /(?:^|\s)(?:au|jusqu|à)(?:\s|’|')|\u2013|\u2014|\s-\s/i : MD_NL ? /\b(tot|t\/m|van)\b|\u2013|\u2014|\s-\s/i : MD_IT ? /\b(al|fino|dal)\b|\u2013|\u2014|\s-\s/i : MD_DE ? /\b(bis|vom)\b|\u2013|\u2014|\s-\s/i : /\b(to|through|thru|until)\b|\u2013|\u2014|\s-\s/i).test(txt) ? all : a + (MD_IT ? `Dal ${mdLong(rr[0])} al ${mdLong(rr[3])}${(cal.d || []).length > 1 ? " (date speciali più in basso)" : ""}` : MD_NL ? `Van ${mdLong(rr[0])} tot en met ${mdLong(rr[3])}${(cal.d || []).length > 1 ? " (bijzondere data hieronder)" : ""}` : MD_DE ? `Vom ${mdLong(rr[0])} bis ${mdLong(rr[3])}${(cal.d || []).length > 1 ? " (besondere Termine weiter unten)" : ""}` : MD_FR ? `Du ${mdLong(rr[0])} au ${mdLong(rr[3])}${(cal.d || []).length > 1 ? " (dates particulières plus bas)" : ""}` : mdLong(rr[0]) + " to " + mdLong(rr[3]) + ((cal.d || []).length > 1 ? " (special dates below)" : "")) + b);
    }
    out += html.slice(last, m.index) + card;
    last = end;
  }
  out += html.slice(last);
  const L = mdLocalNow(out), ids = new Map(), nmL = L ? L.mins : 12 * 60, dayL = L ? L.day : today;
  const stamp = `${dayL}T${String(Math.floor(nmL / 60)).padStart(2, "0")}:${String(nmL % 60).padStart(2, "0")}${L ? L.off : ""}`;
  try { out = mdLd(out, ids, L ? stamp : null); } catch (e) { console.log("md ld", e && e.message); }
  try { out = mdPubDate(out, (mdCanon(out) || "").replace(/^https?:\/\/[^/]+/, "")); } catch (e) { console.log("pub date", e && e.message); }
  try { out = mdFreshDates(out, dayL, L ? `${dayL}T${String(Math.floor(nmL / 60)).padStart(2, "0")}:00${L.off}` : `${dayL}T00:00:00Z`); } catch (e) { console.log("fresh dates", e && e.message); }
  const canon = mdCanon(out), mdPath = canon ? canon.replace(/^https?:\/\/[^/]+/, "") + ".md" : "";
  if (mdPath) out = out.replace("</head>", `<link rel="alternate" type="text/markdown" href="${mdPath}" title="${F("Today’s list as plain text", "La liste du jour en texte brut", "Die Liste von heute als reiner Text", "De lijst van vandaag als platte tekst", "La lista di oggi in testo semplice")}">\n</head>`);
  if (today && !out.includes("data-md-agenda")) { try { const ag = mdAgenda(out, dayL, L ? L.mins : null, { off: L ? L.off : "", tz: L ? L.tz : undefined, url: canon, ids }), at = mdAfterTopPicks(out); if (ag && at > 0) out = out.slice(0, at) + ag + out.slice(at); } catch (e) { console.log("md agenda", e && e.message); } }
  try { out = mdCollapseLinks(out); } catch (e) { console.log("collapse links", e && e.message); }
  try { out = mdCardCta(out, dayL); } catch (e) { console.log("card cta", e && e.message); }
  try { out = mdDateLinks(out); } catch (e) { console.log("date links", e && e.message); }
  out = out.replace(/<aside class="rtt-meet"[\s\S]*?<\/aside>/g, "");
  // owner request (Nov 30 2026): no email sign-up section ("Rally's Christmas research" with its list of benefits);
  // without it the page script has nothing to turn into the "You're on the nice list!" panel either
  out = mdDropElement(out, /<section class="rtt-ul rtt-ul--open\b[^"]*"[^>]*>/, "section");
  out = mdFixUrls(out);
  try { out = mdEmailButtons(out, mdCity(out)); } catch (e) { console.log("email buttons", e && e.message); }
  try { const p = (mdCanon(out) || "").replace(/^https?:\/\/[^/]+/, ""), ni = p && mdIntro(out, p); if (ni) out = out.replace(/<p class="rtt-post__lede">[\s\S]*?<\/p>/, () => ni); } catch (e) { console.log("intro", e && e.message); }
  if (MD_FR) { try { out = mdFrTrust(out, dayL); } catch (e) { console.log("fr trust", e && e.message); } MD_FR_HTML = out; }
  if (MD_DE) { try { out = mdDeTrust(out, dayL); } catch (e) { console.log("de trust", e && e.message); } MD_FR_HTML = out; }
  if (MD_IT) { try { out = mdItTrust(out, dayL); } catch (e) { console.log("it trust", e && e.message); } MD_FR_HTML = out; }
  if (MD_NL) { try { out = mdNlTrust(out, dayL); } catch (e) { console.log("nl trust", e && e.message); } MD_FR_HTML = out; }
  { const tl = out.match(/<div class="rtt-post__tldr">[\s\S]*?<\/ul>\s*<\/div>/);   // one box: what Rally found + confirmed
    if (tl) { out = out.replace(/<aside class="rtt-vf"[\s\S]*?<\/aside>/, "").replace(tl[0], () => mdFoundBox(tl[0], mdCity(out))); }
    else out = out.replace(/<aside class="rtt-vf"[\s\S]*?<\/aside>/, () => mdConfirmBox(mdCity(out))); }   // owner request (Nov 30 2026): no "Meet Rally" book box on these city pages
  try { const p = (mdCanon(out) || "").replace(/^https?:\/\/[^/]+/, ""); if (p) out = mdAddCouplesFaq(out, p, today || refToday()); } catch (e) { console.log("couples faq", e && e.message); }
  try { out = mdAudience(out); } catch (e) { console.log("audience", e && e.message); }
  out = out.replace("</head>", MD_CSS + "</head>");
  const b = out.lastIndexOf("</body>");
  const JS = MD_FR ? MD_JS_FR : MD_DE ? MD_JS_DE : MD_NL ? MD_JS_NL : MD_IT ? MD_JS_IT : MD_JS;
  out = b > 0 ? out.slice(0, b) + JS + out.slice(b) : out + JS;
  return out;
}
/* ---- Nov 29 2026 (owner request): no email gates on the Christmas events filters or map links, and an address
   tap on a city or state page goes to the event's own page (one more page view) instead of straight to the map.
   1. The filter gate and the map gate in each page's sign-up script are switched off here, at the source: the
      "Filter gate (Nov 4, 2026)" lock is never drawn and its click catcher returns at once (exact strings only;
      a page whose script differs is left as it is).
   2. GO_JS (one small script, end of body): on English pages, tapping a card's address copies the address and
      opens that card's event page in the same tab. The event page then shows a short note at the top: the
      address (copied), "Here are all of the details on the event.", an Open in Maps button and a Share button.
      Other languages keep the plain map link until the note is translated and reviewed by a native speaker.
      Cards without an event page link keep the plain map link. Nothing is stored beyond one sessionStorage
      hand-off (rtt-go-v1) that the event page reads once and deletes. GA4 events: christmas_map_to_event,
      christmas_go_banner, christmas_go_maps, christmas_go_share. ---- */
var GATE_LOCK = "if(XF&&!fgOpen())";
var GATE_HIT = "function fgHit(x){if(fgOpen())return;";
var GO_CSS = `<style id="rtt-go-css">.rtt-go{box-sizing:border-box;position:relative;max-width:760px;margin:0 auto 22px;padding:18px 20px 18px;border:1px solid #ecdcc0;border-left:4px solid #e0a92e;border-radius:16px;background:#fffdf8;color:#2b2622;text-align:left;font-family:"Nunito",system-ui,-apple-system,"Segoe UI",sans-serif;box-shadow:0 6px 22px rgba(43,38,34,.08);scroll-margin-top:96px;animation:rtt-go-in .35s ease-out}
@keyframes rtt-go-in{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.rtt-go{animation:none}}
.rtt-go span{display:block}
.rtt-go__k{display:flex!important;align-items:center;gap:6px;font-size:12.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#3f7a52;padding-right:30px}
.rtt-go__k.no{color:#7d5f10}
.rtt-go__a{display:flex!important;align-items:flex-start;gap:7px;margin-top:8px;font-size:16px;font-weight:700;line-height:1.35;word-break:break-word}
.rtt-go__a svg{flex:0 0 auto;margin-top:2px;color:#b8443a}
.rtt-go__h{margin-top:12px;font-family:"Fraunces",Georgia,serif;font-size:21px;line-height:1.25;font-weight:600}
.rtt-go__p{margin-top:4px;font-size:15.5px;line-height:1.45;color:#5a4f46}
.rtt-go__b{display:flex!important;flex-wrap:wrap;gap:10px;margin-top:14px}
.rtt-go__b a,.rtt-go__b button{box-sizing:border-box;flex:1 1 180px;display:flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:10px 16px;border-radius:999px;font:800 15px/1.2 "Nunito",system-ui,sans-serif;text-decoration:none!important;cursor:pointer;margin:0}
.rtt-go__m{background:#b8443a;border:1.5px solid #b8443a;color:#fff!important}
.rtt-go__m:hover{background:#a3382f;border-color:#a3382f}
.rtt-go__s{background:#fff;border:1.5px solid #d9cbb3;color:#2b2622}
.rtt-go__s:hover{border-color:#b8443a}
.rtt-go__x{position:absolute;top:8px;right:8px;width:34px;height:34px;border:0;border-radius:50%;background:transparent;color:#7a6e64;font:400 24px/1 system-ui,sans-serif;cursor:pointer;padding:0}
.rtt-go__x:hover{background:#f3ead9}
.rtt-go:focus{outline:none}.rtt-go a:focus-visible,.rtt-go button:focus-visible{outline:3px solid #2f6f8f;outline-offset:2px}
@media (max-width:640px){.rtt-go{margin:0 0 18px;padding:16px 15px}.rtt-go__h{font-size:19px}}</style>`;
var GO_JS_BODY = `(function(){if(window.__rttGo)return;window.__rttGo=1;
var K="rtt-go-v1",me=document.currentScript,PL=(me&&me.getAttribute("data-l"))||"";
function lang(){var l=PL||document.documentElement.getAttribute("lang")||"en";return l.toLowerCase();}
function ga(n,p){try{if(typeof window.gtag==="function")window.gtag("event",n,p||{});}catch(e){}}
var PIN='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/></svg>';
var OK='<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
var T={k:"Address copied",k0:"The address",h:"Here are all of the details on the event.",p:"Share it with a friend and have a magical time!",m:"Open in Maps",s:"Share with a friend",sd:"Link copied!",x:"Close",nt:" (opens in a new tab)"};
function txt(a){var c=a.cloneNode(true);[].forEach.call(c.querySelectorAll(".rtt-map__sr,.sr,.rtt-sr"),function(x){x.remove();});return (c.textContent||"").replace(/\\s+/g," ").trim();}
function copy(t){return new Promise(function(res){var d=false;function f(v){if(!d){d=true;res(v);}}
 if(navigator.clipboard&&navigator.clipboard.writeText&&window.isSecureContext){navigator.clipboard.writeText(t).then(function(){f(true);},function(){f(old(t));});setTimeout(function(){f(false);},700);}else f(old(t));});}
function old(t){try{var a=document.createElement("textarea");a.value=t;a.setAttribute("readonly","");a.style.cssText="position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;font-size:16px;pointer-events:none";document.body.appendChild(a);a.select();a.setSelectionRange(0,t.length);var ok=document.execCommand("copy");a.remove();return !!ok;}catch(e){return false;}}
/* city and state pages: address tap -> event page */
window.addEventListener("click",function(e){
 var a=e.target&&e.target.closest&&e.target.closest("a[data-map]");if(!a)return;
 if(lang().slice(0,2)!=="en")return;
 if(e.defaultPrevented||e.button>0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
 var card=a.closest("section.rtt-pe-ride"),ev=card&&card.querySelector("a[data-rtt-evp][href]");if(!ev)return;
 var u;try{u=new URL(ev.getAttribute("href"),location.href);}catch(x){return;}
 if(u.origin!==location.origin||u.pathname.replace(/\\/$/,"")===location.pathname.replace(/\\/$/,""))return;
 e.preventDefault();e.stopImmediatePropagation();
 var ad=txt(a),go=false;function nav(ok){if(go)return;go=true;
  try{sessionStorage.setItem(K,JSON.stringify({p:u.pathname.replace(/\\/$/,""),a:ad,m:a.href,c:!!ok,t:Date.now()}));}catch(x){}
  ga("christmas_map_to_event",{event_id:ev.getAttribute("data-rtt-evp")||"",copied:ok?1:0,from_page:location.pathname});
  location.assign(u.pathname+u.search);}
 copy(ad).then(nav);setTimeout(function(){nav(false);},1500);
},true);
/* event page: the note at the top */
function arrive(){var s=null;try{s=JSON.parse(sessionStorage.getItem(K)||"null");}catch(x){}if(!s||!s.p)return;
 if(s.p!==location.pathname.replace(/\\/$/,"")||!(Date.now()-s.t<6e5))return;
 var R=document.querySelector("section.rvx-list");if(!R||document.querySelector(".rtt-go"))return;
 try{sessionStorage.removeItem(K);}catch(x){}
 var m=String(s.m||"");if(!/^https:\\/\\/(www\\.)?google\\.[a-z.]+\\/maps\\//.test(m))m="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(s.a||"");
 var b=document.createElement("div");b.className="rtt-go";b.setAttribute("role","region");b.setAttribute("aria-label",T.h);b.setAttribute("tabindex","-1");
 b.innerHTML='<button type="button" class="rtt-go__x"></button><span class="rtt-go__k"></span><span class="rtt-go__a"></span><span class="rtt-go__h"></span><span class="rtt-go__p"></span><span class="rtt-go__b"><a class="rtt-go__m" target="_blank" rel="noopener" data-ke-skip></a><button type="button" class="rtt-go__s"></button></span>';
 var q=function(x){return b.querySelector(x);};
 var k=q(".rtt-go__k");if(s.c){k.innerHTML=OK;k.appendChild(document.createTextNode(T.k));}else{k.classList.add("no");k.textContent=T.k0;}
 var ae=q(".rtt-go__a");ae.innerHTML=PIN;var as=document.createElement("span");as.textContent=s.a||"";ae.appendChild(as);if(!s.a)ae.style.display="none";
 q(".rtt-go__h").textContent=T.h;q(".rtt-go__p").textContent=T.p;
 var mp=q(".rtt-go__m");mp.href=m;mp.innerHTML=PIN;mp.appendChild(document.createTextNode(T.m));mp.setAttribute("aria-label",T.m+T.nt);
 var sh=q(".rtt-go__s");sh.textContent=T.s;var x=q(".rtt-go__x");x.textContent="\\u00d7";x.setAttribute("aria-label",T.x);
 var id=location.pathname.split("/").pop();
 mp.addEventListener("click",function(){ga("christmas_go_maps",{event_id:id});});
 x.addEventListener("click",function(){b.remove();});
 sh.addEventListener("click",function(){var c=document.querySelector('link[rel="canonical"]'),url=(c&&c.href)||location.href.split("#")[0],n=document.getElementById("rvx-name"),nm=(n&&n.textContent.trim())||document.title;
  ga("christmas_go_share",{event_id:id,method:navigator.share?"native":"copy"});
  if(navigator.share){navigator.share({title:nm,text:nm,url:url}).catch(function(){});return;}
  copy(url).then(function(ok){if(ok){sh.textContent=T.sd;setTimeout(function(){sh.textContent=T.s;},2500);}});});
 R.parentNode.insertBefore(b,R);ga("christmas_go_banner",{event_id:id,copied:s.c?1:0});
 function off(){var o=0;[].forEach.call(document.querySelectorAll("header,#header,.header,.Header,[data-rtt-sticky]"),function(h){try{var r=h.getBoundingClientRect(),p=getComputedStyle(h).position;if((p==="fixed"||p==="sticky")&&r.top<=1&&r.bottom>o&&r.bottom<window.innerHeight/2)o=r.bottom;}catch(x){}});return Math.max(o,72)+16;}
 function show(){try{window.scrollTo(0,Math.max(0,b.getBoundingClientRect().top+window.pageYOffset-off()));}catch(x){}}
 show();try{b.focus({preventScroll:true});}catch(x){}
 var moved=false;["wheel","touchmove","keydown"].forEach(function(n){window.addEventListener(n,function(){moved=true;},{passive:true,once:true});});
 window.addEventListener("load",function(){setTimeout(function(){if(!moved)show();},150);});}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",arrive);else arrive();
})();`;
function goLayer(html, lang) {
  if (!html || html.includes('id="rtt-go-js"')) return null;
  let out = html;
  if (out.includes(GATE_LOCK)) out = out.split(GATE_LOCK).join("if(false)");
  if (out.includes(GATE_HIT)) out = out.split(GATE_HIT).join("function fgHit(x){return;");
  const hasCards = out.includes("data-map") || out.includes('class="rvx-list"');
  if (hasCards) {
    const l = String(lang || "").replace(/[^A-Za-z-]/g, "");
    const tag = `${GO_CSS}<script id="rtt-go-js" data-cfasync="false" data-l="${l}">${GO_JS_BODY}</script>`;
    const b = out.lastIndexOf("</body>");
    out = b > 0 ? out.slice(0, b) + tag + out.slice(b) : out + tag;
  }
  return out === html ? null : out;
}
__name(goLayer, "goLayer");
/* Nov 30 2026 link audit. MD_SV: the Christmas Eve services index (which city services pages exist), set by
   healed() before a city page is healed. mdStateLinks: some pages link their state as /christmas-events/<two
   letters> (404); those go to the state page when it exists. */
/* Nov 30 2026: the card share buttons. Each city page's share script carries its events as D.ev (date, town,
   free) inside one inline script. On some pages that object is broken where events were added or removed: an
   extra "}" ends it early (a syntax error, so the whole script stops and no share button opens) or an entry
   sits inside the one before it. mdShareData rebuilds D.ev from its entries, adds any card that has a share
   button but no entry (its first date, town and free flag from the card), and leaves the page alone if the
   result would not parse. */
var MD_MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function mdShareData(html) {
  const i = html.indexOf("window.__shInit=1;"); if (i < 0) return null;
  const a = html.indexOf(',D={"ev":', i); if (a < 0) return null;
  const z = html.indexOf("};var touch=", a); if (z < 0 || z - a > 200000) return null;
  const txt = html.slice(a + 3, z + 1), img = txt.indexOf(', "img": '); if (img < 0) return null;
  let flat = false;
  try { const d = JSON.parse(txt); flat = !!(d && d.ev && Object.values(d.ev).every((v) => v && typeof v === "object" && !Object.values(v).some((x) => x && typeof x === "object"))); } catch (e) {}
  const ent = new Map(), re = /"([a-z0-9-]+)": (\{"w": "(?:[^"\\]|\\.)*", "c": "(?:[^"\\]|\\.)*", "f": \d)[},]/g;
  const evPart = txt.slice(0, img); let m;
  while ((m = re.exec(evPart))) { if (!ent.has(m[1])) ent.set(m[1], m[2] + "}"); re.lastIndex = m.index + m[0].length - 1; }
  let added = 0;
  const unq = (v) => v.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
  for (const b of html.matchAll(/data-sh-ev="([a-z0-9-]+)"/g)) {
    const k = b[1]; if (ent.has(k)) continue;
    const at = html.indexOf(`id="ev-${k}"`); if (at < 0) continue;
    const tag = html.slice(at, html.indexOf(">", at));
    const town = unq((tag.match(/data-xf-town="([^"]*)"/) || [])[1] || ""), fl = (tag.match(/data-xf-fl="([^"]*)"/) || [])[1] || "";
    let w = "";
    try { const cal = JSON.parse(unq((tag.match(/data-cal="([^"]*)"/) || [])[1] || "")); const ds = (cal.d || []).map((d) => d[0]).filter(Boolean).sort(); if (ds.length) { const [, mo, dd] = ds[0].split("-"); w = (ds.length > 1 ? "starts " : "is on ") + MD_MON[+mo - 1] + " " + +dd; } } catch (e) {}
    ent.set(k, JSON.stringify({ w, c: town, f: /\bfree\b/.test(fl) ? 1 : 0 }).replace(/":/g, '": ').replace(/,"/g, ', "')); added++;
  }
  if (flat && !added) return null;
  const fixed = '{"ev": {' + [...ent].map(([k, v]) => `"${k}": ${v}`).join(", ") + "}" + txt.slice(img);
  try { JSON.parse(fixed); } catch (e) { return null; }
  return html.slice(0, a + 3) + fixed + html.slice(z + 1);
}
var MD_SV = null;
function mdSetServices(sv) { MD_SV = sv || null; }
function mdStateLinks(html, live) {
  const states = (live && live.states) || {};
  return html.replace(/(href="|"(?:url|@id|item)"\s*:\s*"https:\/\/www\.rallytakesthetrain\.com)\/christmas-events\/([a-z]{2})(["#?])/g, (m, pre, code, end) => {
    const name = MD_US[code]; if (!name) return m;
    const p = "/christmas-events/" + name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    return states[p] ? `${pre}${p}${end}` : m;
  });
}
function runHealer(kind, html, live, path, today, cardDb) {
  const out = mdWithLang(kind === "city" && MD_PAGES.has(path) && mdLangOf(html, path), () => runHealer0(kind, html, live, path, today, cardDb));
  if (kind === "city" && !MD_PAGES.has(path) && /^\/christmas-events\/natale-con-i-bambini-/.test(path)) return mdItSoon(out || html) || out;
  return kind === "city" && !MD_PAGES.has(path) && /^\/christmas-events\/noel-avec-les-enfants-/.test(path) ? mdFrSoon(out || html, today || refToday()) || out : out;
}
/* Dec 1 2026: the French city pages still waiting for their first events (the "rtt-soon" posts) read as French
   pages and stop promising "fin novembre": html lang, byline, category, date, Previous / Next, the waiting box */
function mdFrSoon(html, today) {
  if (!html || !html.includes('class="rtt-soon"')) return null;
  const city = mdText((html.match(/<h2 class="t">Noël avec les enfants (?:à|au|aux) <em>([^<]+)<\/em>/) || [])[1] || "");
  const md = (d) => `${frN(mdDate(d).getUTCDate())} ${FR_MOL[mdDate(d).getUTCMonth()]} ${d.slice(0, 4)}`;
  const some = /Déjà confirmées/.test(html);
  const box = (city ? `Sorties de Noël 2026 ${mdEsc(frA(city))}` : "Sorties de Noël 2026") + (some ? " : les premières sont confirmées, les autres arrivent" : " : nous vérifions encore les dates");
  let out = html.replace(/(<html\b[^>]*\blang=")[^"]*"/, '$1fr-FR"')
    .replace(/(<meta property="og:locale" content=")[^"]*"/, "$1fr_FR\"")
    .replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description"|itemprop="description") content=")Les sorties de Noël[^"]*?arrivent fin novembre\.\s*/g, (m, k) => k + (city ? `Que faire à Noël ${mdEsc(frA(city))} avec les enfants ? ` : ""))
    .replace(/(<a [^>]*class="blog-item-category[^"]*"[^>]*>)Christmas Events for Kids(<\/a>)/g, "$1Noël avec les enfants$2")
    .replace(/(data-content-field="author">)Written by /, "$1Par ")
    .replace(/(<time class="dt-published[^"]*" datetime="(\d{4}-\d{2}-\d{2})"[^>]*>)([\s\S]*?)(<\/time>)/, (m, a, d, x, b) => a + md(d) + b)
    .replace(/<div class="blog-meta-item blog-meta-item--tags"/, '<div hidden class="blog-meta-item blog-meta-item--tags"')
    .replace(/<p class="k">Rally prépare la saison<\/p>/, '<p class="k">Noël avec les enfants</p>')
    .replace(/(<h2[^>]*>)Les sorties de Noël \d{4} arrivent fin novembre(<\/h2>)/g, `$1${box}$2`)
    .replace(/<a href="(\/christmas-events\/[^"]+)" class="item-pagination-link item-pagination-link--(?:prev|next)">[\s\S]*?<\/a>/g, (m, h) => (/^\/christmas-events\/noel-/.test(h) ? m.replace(/>Previous</g, ">Précédent<").replace(/>Next</g, ">Suivant<") : ""));
  return mdFrStale(out);
}
function runHealer0(kind, html, live, path, today, cardDb) {
  if (kind === "svhub" || kind === "svguide") return runServicesHealer(kind, html, live, path);
  const mod = live.mod && live.mod[path];
  let out = null;
  if (kind === "hub") out = healHub(html, live, { day: today, mod });
  else if (kind === "guide") out = healGuide(html, today, live, path); else if (kind === "list") out = healList(html, live); else if (kind === "home") out = healHome(html, live);
  else if (kind === "city") { out = healCity(html, today, live.pages, path, cardDb); const t0 = out || html; let t1 = t0; try { t1 = healTemplates(t0); } catch (e) { console.log("templates", e && e.message); } if (t1 !== t0) out = t1; if (MD_PAGES.has(path)) { try { const t2 = addMultiDates(out || html, today); if (t2) out = t2; } catch (e) { console.log("multi dates", e && e.message); } } try { const t6 = mdCardLinks(out || html); if (t6 !== (out || html)) out = t6; } catch (e) { console.log("card links", e && e.message); } try { const t7 = mdConfirmedMarks(out || html); if (t7 !== (out || html)) out = t7; } catch (e) { console.log("confirmed marks", e && e.message); } try { const t3 = mdAddRail(out || html); if (t3 !== (out || html)) out = t3; } catch (e) { console.log("rail", e && e.message); } try { const t5 = mdSignupCopy(out || html); if (t5 !== (out || html)) out = t5; } catch (e) { console.log("signup copy", e && e.message); } try { const t4 = mdGeoHead(out || html, path); if (t4 !== (out || html)) out = t4; } catch (e) { console.log("geo head", e && e.message); } try { const t8 = mdStateLinks(out || html, live); if (t8 !== (out || html)) out = t8; } catch (e) { console.log("dead links", e && e.message); } try { const t9 = mdShareData(out || html); if (t9) out = t9; } catch (e) { console.log("share data", e && e.message); } try { const t12 = mdFaqLocal(out || html, today); if (t12) out = t12; } catch (e) { console.log("faq local", e && e.message); } try { const t10 = mdShareCounts(out || html); if (t10) out = t10; } catch (e) { console.log("share counts", e && e.message); } try { const t11 = mdDropSoonHead(out || html); if (t11 !== (out || html)) out = t11; } catch (e) { console.log("soon head", e && e.message); } }
  else return null;
  const base = out || html;
  const dated = freshen(base, mod);
  return dated !== base ? dated : out;
}
__name(runHealer, "runHealer");
var BUILD = "dev";
async function healed(request, path, kind, live, ctx, env) {
  const today = refToday();
  const key = `https://rtt-heal.internal${path}?d=${today}&v=${encodeURIComponent(live.generated || "")}&b=${BUILD}`;
  try {
    const hit = await caches.default.match(key);
    if (hit) return { html: await hit.text(), status: "hit" };
  } catch (e) {
  }
  const origin = await originFetch(request);
  if (origin.status !== 200 || !(origin.headers.get("content-type") || "").includes("text/html")) return { resp: origin };
  let html = await origin.text();
  let out = null, cardDb = null;
  if (kind === "city") {
    try { cardDb = await lookupCards(env, html); } catch (e) { cardDb = null; console.log("card lookup", e && e.message); }
    if (cardDb && cardDb.renames && cardDb.renames.size) html = renameSlugs(html, cardDb.renames);
  }
  if (kind === "city") { try { MD_SV = await getServices(ctx); } catch (e) { MD_SV = null; } }
  try {
    out = runHealer(kind, html, live, path, today, cardDb);
  } catch (e) {
    out = null;
  }
  const body = noVignette(out || html);
  if (kind === "city" && cardDb) ctx.waitUntil(savePageCounts(env, path, body, cardDb).catch((e) => console.log("page counts", e && e.message)));
  const ttl = kind === "city" && env && env.EVENTS_DB && !cardDb ? 120 : 3600;   // database check failed: retry soon
  ctx.waitUntil(caches.default.put(key, new Response(body, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": `public, max-age=${ttl}` } })).catch(() => {
  }));
  return { html: body, status: out ? "healed" : "clean", headers: origin.headers };
}
__name(healed, "healed");
// Google's full-screen "vignette" ad grabs clicks on internal links; when it is slow or blocked the
// click seems to do nothing. Language switch links (Lire en français / Read in English) opt out.
function noVignette(html) {
  // page markup only: never touch scripts, styles or comments (their text must stay byte for byte)
  return String(html).split(/(<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<!--[\s\S]*?-->)/i).map((part, i) => i % 2 ? part
    : part.replace(/<a\b(?=[^>]*\shreflang=)(?![^>]*data-google-interstitial)/g, '<a data-google-interstitial="false"')).join("");
}
__name(noVignette, "noVignette");
var REL_PROP = /(\.rel\s*=\s*)(['"])alternate\2/g;
var REL_ATTR = /(setAttribute\(\s*(['"])rel\2\s*,\s*)(['"])alternate\3/g;
function disableScriptHreflang(code) {
  if (!code.includes("hreflang")) return code;
  return code.replace(REL_PROP, "$1$2x-rtt-hreflang-off$2").replace(REL_ATTR, "$1$3x-rtt-hreflang-off$3");
}
__name(disableScriptHreflang, "disableScriptHreflang");
function scriptCleaner() {
  let buf = null;
  return {
    element(el) {
      const type = (el.getAttribute("type") || "").toLowerCase();
      buf = el.getAttribute("src") || type.includes("json") ? null : "";
    },
    text(t) {
      if (buf === null) return;
      buf += t.text;
      if (t.lastInTextNode) {
        const out = disableScriptHreflang(buf);
        buf = null;
        t.replace(out, { html: true });
      } else {
        t.remove();
      }
    }
  };
}
__name(scriptCleaner, "scriptCleaner");
function tag(origin, entry) {
  const out = new HTMLRewriter().on("html", {
    element(el) {
      el.setAttribute("lang", entry.lang);
    }
  }).on("head script", scriptCleaner()).on("head link[hreflang]", {
    element(el) {
      el.remove();
    }
  }).on("head", {
    element(el) {
      el.append(entry.links, { html: true });
    }
  }).transform(origin);
  const r = new Response(out.body, out);
  r.headers.delete("content-length");
  r.headers.set("cache-control", "no-cache");
  r.headers.set("x-rtt-hreflang", "tagged");
  return r;
}
__name(tag, "tag");
var LLMS = {
  "/llms.txt": [
    "https://raw.githubusercontent.com/stridematt/sitemaps/main/llms.txt",
    "https://sitemaps.rallytakesthetrain.com/llms.txt"
  ],
  "/llms-full.txt": [
    "https://raw.githubusercontent.com/stridematt/sitemaps/main/llms-full.txt",
    "https://sitemaps.rallytakesthetrain.com/llms-full.txt"
  ]
};
var LLMS_HEADERS = { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=300" };
function looksLikeLlms(text) {
  return typeof text === "string" && text.startsWith("# Rally Takes the Train") && text.length > 1e4;
}
__name(looksLikeLlms, "looksLikeLlms");
async function serveLlms(path, request, ctx, env) {
  const savedKey = "https://rtt-hreflang.internal" + path;
  let text = null;
  let from = "github";
  for (const src of LLMS[path]) {
    try {
      const r = await fetch(src, { cf: { cacheTtl: 300, cacheEverything: true } });
      if (!r.ok) continue;
      const t = await r.text();
      if (!looksLikeLlms(t)) continue;
      text = t;
      if (r.headers.get("cf-cache-status") !== "HIT") {
        const saved = new Response(t, { headers: { ...LLMS_HEADERS, "cache-control": "public, max-age=2592000" } });
        ctx.waitUntil(caches.default.put(savedKey, saved).catch(() => {
        }));
      }
      break;
    } catch (e) {
    }
  }
  if (!text) {
    try {
      const r = await caches.default.match(savedKey);
      if (r) {
        text = await r.text();
        from = "saved";
      }
    } catch (e) {
    }
  }
  if (!text) return originFetch(request); try { text = healLlms(text, await getLive(ctx, env), await getServices(ctx)); } catch (e) { console.log("llms counts", e && e.message); }
  return new Response(request.method === "HEAD" ? null : text, { headers: { ...LLMS_HEADERS, "x-rtt-llms": from } });
}
__name(serveLlms, "serveLlms");
var SITEMAP_FIX = [
  "https://raw.githubusercontent.com/stridematt/sitemaps/main/tools/sitemap/fix.json",
  "https://sitemaps.rallytakesthetrain.com/tools/sitemap/fix.json"
];
var MAX_SITEMAP_URLS = 5e4;
var SITE_ORIGIN = "https://www.rallytakesthetrain.com";
var NEW_PAGES_SITEMAP = "/sitemap-new-pages.xml";
var SITEMAP_FILE = /^\/sitemap\d*\.xml$/;
var NL = "\n";
function isSitemapPath(p) {
  return SITEMAP_FILE.test(p) || p === NEW_PAGES_SITEMAP || p === MD_WK_SITEMAP;
}
__name(isSitemapPath, "isSitemapPath");
function sitemapEntries(add) {
  return add.map(([p, d]) => "  <url>" + NL + "    <loc>" + SITE_ORIGIN + escapeXml(p) + "</loc>" + NL + "    <changefreq>weekly</changefreq>" + NL + "    <priority>0.75</priority>" + NL + (/^\d{4}-\d\d-\d\d$/.test(d || "") ? "    <lastmod>" + d + "</lastmod>" + NL : "") + "  </url>" + NL).join("");
}
__name(sitemapEntries, "sitemapEntries");
function cleanAdds(fix) {
  const seen = /* @__PURE__ */ new Set();
  return (fix && fix.add || []).filter(([p]) => p && p.startsWith("/") && !seen.has(p) && seen.add(p));
}
__name(cleanAdds, "cleanAdds");
function applySitemapFix(xml, fix) {
  if (!fix || !xml.includes("</urlset>")) return null;
  const drop = new Set(fix.remove || []);
  const seen = /* @__PURE__ */ new Set();
  let removed = 0;
  let out = xml.replace(/[ \t]*<url>\s*<loc>https:\/\/www\.rallytakesthetrain\.com([^<]*)<\/loc>[\s\S]*?<\/url>\s*/g, (block, p) => {
    if (drop.has(p)) {
      removed++;
      return "";
    }
    seen.add(p);
    return block;
  });
  const add = cleanAdds(fix).filter(([p]) => !seen.has(p));
  if (seen.size + add.length > MAX_SITEMAP_URLS) return null;
  out = out.replace(/<\/urlset>\s*$/, sitemapEntries(add) + "</urlset>" + NL);
  return { xml: out, added: add.length, removed };
}
__name(applySitemapFix, "applySitemapFix");
function fixSitemapIndex(xml, fix) {
  if (!xml.includes("</sitemapindex>")) return null;
  let files = 0;
  let out = xml.replace(/<loc>\s*([^<\s]+)\s*<\/loc>/g, (m, loc) => {
    files++;
    let u;
    try {
      u = new URL(loc.replace(/&amp;/g, "&"), SITE_ORIGIN + "/");
    } catch (e) {
      return m;
    }
    if (u.hostname === "rallytakesthetrain.com" || u.hostname === "www.rallytakesthetrain.com") u = new URL(u.pathname + u.search, SITE_ORIGIN);
    return "<loc>" + escapeXml(u.href) + "</loc>";
  });
  if (!files) return null;
  const add = cleanAdds(fix);
  if (add.length && !out.includes(SITE_ORIGIN + NEW_PAGES_SITEMAP + "<")) {
    const last = add.map(([, d]) => d).filter((d) => /^\d{4}-\d\d-\d\d$/.test(d || "")).sort().pop();
    out = out.replace(/<\/sitemapindex>\s*$/, "  <sitemap>" + NL + "    <loc>" + SITE_ORIGIN + NEW_PAGES_SITEMAP + "</loc>" + NL + (last ? "    <lastmod>" + last + "</lastmod>" + NL : "") + "  </sitemap>" + NL + "</sitemapindex>" + NL);
  }
  return { xml: out, files, added: add.length };
}
__name(fixSitemapIndex, "fixSitemapIndex");
function newPagesSitemap(fix) {
  const add = cleanAdds(fix).slice(0, MAX_SITEMAP_URLS);
  return {
    xml: '<?xml version="1.0" encoding="UTF-8"?>' + NL + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + NL + sitemapEntries(add) + "</urlset>" + NL,
    added: add.length
  };
}
__name(newPagesSitemap, "newPagesSitemap");
async function loadSitemapFix(ctx) {
  const saved = "https://rtt-hreflang.internal/sitemap-fix.json";
  for (const src of SITEMAP_FIX) {
    try {
      const r = await fetch(src, { cf: { cacheTtl: 300, cacheEverything: true } });
      if (!r.ok) continue;
      const t = await r.text();
      const j = JSON.parse(t);
      if (!Array.isArray(j.add) || !Array.isArray(j.remove)) continue;
      ctx.waitUntil(caches.default.put(saved, new Response(t, { headers: { "cache-control": "public, max-age=2592000" } })).catch(() => {
      }));
      return j;
    } catch (e) {
    }
  }
  try {
    const r = await caches.default.match(saved);
    if (r) return JSON.parse(await r.text());
  } catch (e) {
  }
  return null;
}
__name(loadSitemapFix, "loadSitemapFix");
async function serveSitemap(path, request, ctx) {
  if (request.headers.has("x-rtt-raw")) return fetch(request);
  const head = request.method === "HEAD";
  const headers = { "content-type": "application/xml; charset=utf-8", "cache-control": "no-cache" };
  const fix = await loadSitemapFix(ctx);
  if (path === MD_WK_SITEMAP) return new Response(head ? null : mdTodaySitemap(refToday(Date.now() + 12 * 3600 * 1e3 - 5 * 3600 * 1e3)), { headers: { ...headers, "x-rtt-sitemap": `today pages ${MD_PAGES.size}` } });
  if (path === NEW_PAGES_SITEMAP) {
    const r = newPagesSitemap(fix);
    return new Response(head ? null : r.xml, { headers: { ...headers, "x-rtt-sitemap": `new pages ${r.added}` } });
  }
  const origin = await fetch(new Request(request.url, { method: "GET", headers: request.headers }), { cf: { cacheTtl: 600, cacheEverything: true } });
  if (origin.status !== 200 || !(origin.headers.get("content-type") || "").includes("xml")) return origin;
  const tagv = origin.headers.get("etag") || origin.headers.get("last-modified") || origin.headers.get("content-length") || "";
  const key = `https://rtt-hreflang.internal${path}?f=${encodeURIComponent(fix && fix.generated || "")}&o=${encodeURIComponent(tagv)}&b=${BUILD}`;
  try {
    const hit = await caches.default.match(key);
    if (hit) return new Response(head ? null : hit.body, { headers: { ...headers, "x-rtt-sitemap": hit.headers.get("x-rtt-sitemap") || "fixed" } });
  } catch (e) {
  }
  const text = await origin.text();
  let xml = text, note = "as is";
  const idx = fixSitemapIndex(text, fix);
  if (idx) {
    xml = idx.xml;
    note = `index ${idx.files} files` + (idx.added ? ` +new-pages ${idx.added}` : "");
  } else if (fix) {
    const res = applySitemapFix(text, path === "/sitemap.xml" ? fix : { remove: fix.remove, add: [] });
    if (res) {
      xml = res.xml;
      note = `fixed +${res.added} -${res.removed}`;
    }
  }
  try { xml = mdSitemap(xml, refToday(Date.now() + 12 * 3600 * 1e3 - 5 * 3600 * 1e3)); } catch (e) { console.log("md sitemap", e && e.message); }
  ctx.waitUntil(caches.default.put(key, new Response(xml, { headers: { "cache-control": "public, max-age=600", "x-rtt-sitemap": note } })).catch(() => {
  }));
  return new Response(head ? null : xml, { headers: { ...headers, "x-rtt-sitemap": note } });
}
__name(serveSitemap, "serveSitemap");
var MD_BYPASS = /^\/(api|s|static|universal|assets|config|commerce|checkout|cart|account|login|logout|search|__[a-z0-9_-]+)(\/|$)/i;
async function handle(request, ctx, env) {
  const method = request.method;
  if (method !== "GET" && method !== "HEAD") return fetch(request);
  const path = normPath(new URL(request.url).pathname);
  if (path === STATUS_PATH) return schedulerStatus(env || {});
  if (path === "/ad-free") return serveAdFree(request);
  if (LLMS[path]) return serveLlms(path, request, ctx, env);
  if (isSitemapPath(path)) return serveSitemap(path, request, ctx);
  if (path.endsWith(".md") && MD_PAGES.has(path.slice(0, -3))) return serveMd(path.slice(0, -3), request, ctx, env);
  if (path.endsWith(MD_WK) && mdHasWk(path.slice(0, -MD_WK.length))) return serveWeekend(path.slice(0, -MD_WK.length), path, request, ctx, env);
  const index = await getIndex(ctx);
  if (!index) return originFetch(request);
  if (path === SITEMAP_PATH) {
    if (!index.sitemap) index.sitemap = buildSitemap(index.data);
    return new Response(method === "HEAD" ? null : index.sitemap, {
      headers: {
        "content-type": "application/xml; charset=utf-8",
        "cache-control": "public, max-age=3600",
        "x-rtt-hreflang": "sitemap"
      }
    });
  }
  const entry = method === "GET" ? index.byPath.get(path) : null;
  if (method === "GET" && cachePlan(request)) {
    let live, kind;
    if (isServicesPath(path)) {
      live = await getServices(ctx);
      kind = servicesHealerFor(path, live);
    } else {
      live = await getLive(ctx, env);
      kind = healerFor(path, live);
    }
    if (kind) {
      const h = await healed(request, path, kind, live, ctx, env);
      if (h.resp) return forBrowser(h.resp);
      const resp = new Response(h.html, { status: 200, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache", "x-rtt-counts": h.status } });
      if (kind === "hub" && live.countSource) resp.headers.set("x-rtt-count-source", live.countSource);
      return entry ? tag(resp, entry) : resp;
    }
  }
  if (method === "GET" && !cachePlan(request)) {
    // Signed-in visitors and shoppers with a cart (Squarespace cookies) skip the shared cache, but they
    // must still get the healed counts. Heal their own origin copy and never cache it.
    const live = isServicesPath(path) ? await getServices(ctx) : await getLive(ctx, env);
    const kind = isServicesPath(path) ? servicesHealerFor(path, live) : healerFor(path, live);
    if (kind) {
      const origin = await fetch(request);
      if (origin.status === 200 && (origin.headers.get("content-type") || "").includes("text/html")) {
        let html = await origin.text();
        let out = null;
        let cardDb = null;
        if (kind === "city") { try { cardDb = await lookupCards(env, html); } catch (e) { cardDb = null; } }
        if (cardDb && cardDb.renames && cardDb.renames.size) html = renameSlugs(html, cardDb.renames);
        try { out = runHealer(kind, html, live, path, refToday(), cardDb); } catch (e) { out = null; }
        const headers = new Headers(origin.headers);
        headers.delete("content-length");
        headers.set("cache-control", "private, no-store");
        headers.set("x-rtt-counts", out ? "healed-private" : "clean-private");
        if (kind === "hub" && live.countSource) headers.set("x-rtt-count-source", live.countSource);
        const resp = new Response(out || html, { status: 200, headers });
        const r = entry ? tag(resp, entry) : forBrowser(resp);
        r.headers.set("cache-control", "private, no-store");
        return r;
      }
      return forBrowser(origin);
    }
  }
  if (!entry) {
    const resp = await originFetch(request);
    return (resp.headers.get("content-type") || "").includes("text/html") ? forBrowser(resp) : resp;
  }
  const origin = await originFetch(request);
  if (origin.status !== 200 || !(origin.headers.get("content-type") || "").includes("text/html")) return forBrowser(origin);
  return tag(origin, entry);
}
__name(handle, "handle");
var index_default = {
  // Cloudflare cron (every 10 minutes): start the GitHub jobs on time (src/scheduler.js)
  async scheduled(controller, env, ctx) {
    ctx.waitUntil(runScheduler(env, controller.scheduledTime || Date.now()));
  },
  async fetch(request, env, ctx) {
    try {
      const vm = env && env.CF_VERSION_METADATA;
      if (vm && vm.id && BUILD === "dev") BUILD = String(vm.id).slice(0, 10);
            const du = new URL(request.url);
      if ((du.pathname === "/__rtt/drafts" || du.pathname === "/christmas-events/__rtt-drafts") && env && env.EVENTS_DB) {
        const ao = request.headers.get("origin") || "";
        const ch = { "content-type": "application/json", "cache-control": "no-store", "access-control-allow-origin": /^https:\/\/[a-z0-9-]+\.squarespace\.com$/.test(ao) ? ao : "https://rally-takes-the-train-site.squarespace.com", "vary": "origin" };
        if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: ch });
        const lim = Math.min(50, Math.max(1, parseInt(du.searchParams.get("limit") || "10", 10) || 10));
        const lang = du.searchParams.get("lang") || "";
        const r = await env.EVENTS_DB.prepare("SELECT slug, page, card_id, lang, data FROM rtt_drafts WHERE status='ready' AND (?1='' OR lang=?1) ORDER BY at LIMIT ?2").bind(lang, lim).all();
        return new Response(JSON.stringify(r.results || []), { headers: ch });
      }
      // Site-wide route (www.rallytakesthetrain.com/*, Nov 30 2026): only pages are worked on. Squarespace's own
      // machinery (its API, uploaded files, scripts, the editor, cart, checkout and member area) and any file
      // that is not a page go straight to the origin, untouched; .md, .xml and .txt keep their own handling below.
      if (request.method !== "GET" && request.method !== "HEAD" || MD_BYPASS.test(du.pathname) || (/\.[a-z0-9]{1,5}$/i.test(du.pathname) && !/\.(md|xml|txt|html?)$/i.test(du.pathname) && du.pathname !== STATUS_PATH)) return fetch(request);
return await discover(request, await goLive(request, await slimLive(request, await handle(request, ctx, env)), ctx));
      // every HTML page this Worker serves: large image and video previews allowed, large sharing card
      async function discover(req, res) {
        try {
          if (req.method !== "GET" || !(res.headers.get("content-type") || "").includes("text/html")) return res;
          // error pages (404 and the like): the same top bar, and no Cyber Week script, as every other page
          if (res.status !== 200) {
            if (res.status < 400) return res;
            const eh = await res.text();
            let eo = eh;
            try { eo = mdCyberOff(mdTopBar(eh)); } catch (e) { eo = eh; }
            const er = new Response(eo, res);
            er.headers.delete("content-length");
            return er;
          }
          const html = await res.text();
          let out = mdRobots(html);
          try { out = mdAdNoteFix(out); } catch (e) {}
          try { out = mdTopBar(out); } catch (e) {}
          try { out = mdCyberOff(out); } catch (e) {}
          if (/^\/christmas-events\//.test(new URL(req.url).pathname)) { try { out = mdPerf(out); } catch (e) {} }
          // event pages (article#rvx): a way back to the city or today page the reader came from
          if (/^\/christmas-events\/[a-z0-9-]+\/?$/.test(new URL(req.url).pathname) && out.includes('id="rvx"') && !out.includes('id="rtt-ev-back"')) { const b = out.lastIndexOf("</body>"); if (b > 0) out = out.slice(0, b) + MD_EV_BACK + out.slice(b); }
          // the live page: a way back to the city or today page the reader came from
          if (new URL(req.url).pathname.replace(/\/+$/, "") === "/christmas-live-around-the-world" && !out.includes('id="rtt-live-back"')) { const b = out.lastIndexOf("</body>"); if (b > 0) out = out.slice(0, b) + MD_LIVE_BACK + out.slice(b); }
          const r = new Response(out, res);
          r.headers.delete("content-length");
          return r;
        } catch (e) { return res; }
      }
      // Christmas events pages (city, state, country and event pages): no email gates, and address taps lead to
      // the event page (goLayer). Never breaks a page: on any error the page goes out unchanged.
      async function goLive(req, res, c) {
        try {
          if (req.method !== "GET" || res.status !== 200 || !(res.headers.get("content-type") || "").includes("text/html")) return res;
          const p = normPath(new URL(req.url).pathname);
          if (!p.startsWith("/christmas-events/")) return res;
          const html = await res.text();
          let out = null;
          try { const ix = await getIndex(c); const en = ix && ix.byPath.get(p); out = goLayer(html, en ? en.lang : ""); } catch (e) { out = null; }
          const r = new Response(out || html, res);
          r.headers.delete("content-length");
          r.headers.set("x-rtt-go", out ? "on" : "off");
          return r;
        } catch (e) { return res; }
      }
      // Christmas Live page only: Squarespace pads two header attributes with ~450 KB of indentation each.
      // Strip that indentation (the layout data is unchanged) so the HTML stays well under Bing's size warning.
      async function slimLive(req, res) {
        try {
          if (new URL(req.url).pathname.replace(/\/+$/, "") !== "/christmas-live-around-the-world") return res;
          if (req.method !== "GET" || res.status !== 200 || !(res.headers.get("content-type") || "").includes("text/html")) return res;
          const html = await res.text();
          const out = html.replace(/(data-current-styles=")([^"]*)"/g, (m, a, v) => a + v.replace(/\n[ \t]*/g, "") + '"');
          const r = new Response(out, res);
          r.headers.delete("content-length");
          r.headers.set("x-rtt-slim", String(html.length - out.length));
          return r;
        } catch (e) { return res; }
      }
      // previous entry point (no longer reached):
return await handle(request, ctx, env);
    } catch (e) {
      return fetch(request);
    }
  }
};
export {
  applySitemapFix,
  buildIndex,
  buildSitemap,
  cachePlan,
  index_default as default,
  disableScriptHreflang,
  fixSitemapIndex,
  healerFor,
  isSitemapPath,
  looksLikeLlms,
  newPagesSitemap,
  runHealer,
  withDbTotals
};
// Also exported for the tests and the Squarespace sync tool (src/heal.js and src/services.js re-export these).
// Only functions may be exported here: the Workers runtime refuses to start a Worker whose main module exports
// anything else (a string or an array).
export { noVignette, pageCountsOf, mdLangOf, deCountry, dateLabel, refToday, healHub, freshen, rewriteCounts, claimedCounts, healCity, healGuide, healHome, healLlms, healList,
  isServicesPath, mdPlaceId, servicesHealerFor, sepFor, slugPath, healServicesHub, healServicesGuide, runServicesHealer, addMultiDates, mdSection, goLayer, mdAgenda, mdLocalNow, mdMarkdown, mdSitemap, mdTodaySitemap, mdTidyCards, mdAutoHook, mdHookName, mdStateLinks, mdSetServices, mdHasWk, mdShareData, mdShareCounts, mdDropSoonHead, mdPerf, mdPerfFix, mdAdNoteFix, mdTopBar, mdCyberOff, mdSmallHook, mdFaqLocal, mdWithLang, mdIsFr, mdSumTextFr, frA, frDe, frTime, mdWearFr, mdWkHreflang, mdFrScripts, mdPubDate, mdFrTrust, mdWeekdays, mdFrSoon, mdFrStale, frName, mdWhenFr, mdLong, mdShort, mdDay, mdCtaWhen, mdCtaShort, mdSumText, mdWeekendPage, mdWkSchema, mdMoreLinks, mdWxDay, mdWear, mdOutdoor, mdWxText, mdWearText, mdShopKeys, mdCollapseLinks, mdConfirmBox, mdAfterTopPicks, mdFoundBox, mdDropElement, mdEmailButtons, mdRobots, mdWkImg, MD_WK_IMG, mdIntro, mdAudience, mdCity, mdCouplesFaq, mdAddCouplesFaq, mdAddRail, mdSignupCopy, mdSignupText, mdAdFree, mdConfirmedCount, mdConfirmedMarks, mdCardLinks, mdLiveBackJs, mdCardCta, mdDateLinks, mdFreshDates, mdEvFromJs, mdEvBackJs, mdGeoHead };
