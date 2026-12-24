// City guide pages built from the database (Dec 7 2026), in the church-page design system.
// /christmas-eve-services/<city> and its tradition pages (/christmas-eve-services/<city>-catholic ...) replace the hand-built
// Squarespace body: every confirmed service by time with filters, live streams, every church by borough, the churches that
// have not posted yet, traditions, FAQ, and a full schema graph (CollectionPage, ItemList, Event per service, FAQPage).
import { CHURCH_CSS, fm, esc, miles, ORIGIN, shortName, MV_SLOT } from "./church-page.js";

export const GUIDE_TRADITIONS = { catholic: "Catholic", episcopal: "Episcopal", baptist: "Baptist", lutheran: "Lutheran", methodist: "Methodist", presbyterian: "Presbyterian", orthodox: "Orthodox" };
const BOROUGH = (loc) => /^(brooklyn)$/i.test(loc || "") ? "Brooklyn" : /^(bronx|the bronx)$/i.test(loc || "") ? "Bronx" : /^(queens|flushing|cambria heights|jamaica|astoria|forest hills|long island city|bayside)$/i.test(loc || "") ? "Queens" : /^(staten island)$/i.test(loc || "") ? "Staten Island" : "Manhattan";
const mins = (t) => { const [h, m] = String(t).split(":").map(Number); return h * 60 + m; };
const fmT = (t) => (t === "24:00" ? "Midnight" : fm(t));
const fmS = (t) => (t === "24:00" ? "midnight" : fm(t));   // inside a sentence
const list = (a) => a.length <= 1 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1];
const clip = (t, n) => { t = String(t || "").replace(/\s+/g, " ").trim(); return t.length <= n ? t : t.slice(0, n).replace(/\s+\S*$/, "") + "…"; };
const adUnit = () => MV_SLOT;   // Mediavine slot (docs/mediavine.md)
// Long lists carry slots between whole groups or rows of cards, about a phone screen apart. `n` counts what has passed since the last slot.
const cardLists = (groups, card) => { let n = 0; return groups.map(([head, a], g) => {
  let h = g && n >= 5 ? (n = 0, MV_SLOT) : ""; h += head;
  for (let i = 0; i < a.length;) { let k = Math.min(6, a.length - i); if (a.length - i - k < 2) k = a.length - i; if (i) { h += MV_SLOT; n = 0; } h += '<ul class="cg-cards">' + a.slice(i, i + k).map(card).join("") + "</ul>"; n += k; i += k; }
  return h; }).join(""); };

export const GUIDE_CSS = `.cg .cg-more,.cg .cg-go{margin:34px 0 0;padding:0 var(--gut,22px)}.cg .cg-go{margin-top:22px}.cg .cg-more h2{font-size:26px;margin:0 0 14px}.cg .cg-bl{margin:-4px 0 10px;font-size:15px}.cg .cg-bl a{color:var(--red);font-weight:700}.cg .cg-glance[hidden],.cg .cg-soon[hidden],.cg .cg-next[hidden]{display:none}.cg .cg-next{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:18px 18px 16px;margin:20px 0 4px;box-shadow:0 2px 0 #e8dccb;scroll-margin-top:90px}.cg .cg-next h2{font-size:clamp(21px,4.4vw,26px);margin:0 0 4px}.cg .cg-next-sub{color:var(--mut);font-size:15px;margin:0 0 12px}.cg .cg-glance{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}.cg .cg-glance li{margin:0}.cg .cg-glance a{display:block;min-height:44px;padding:10px 14px;border-radius:14px;background:var(--paper);border:1px solid var(--line);color:var(--ink);text-decoration:none}.cg .cg-glance a:hover,.cg .cg-glance a:focus-visible{border-color:var(--red)}.cg .cg-glance b{display:block;font-size:16px}.cg .cg-glance span{display:block;font-size:13.5px;color:var(--mut)}.cg .cg-soon ol{list-style:none;margin:0;padding:0}.cg .cg-soon li{display:grid;grid-template-columns:auto minmax(0,1fr);gap:2px 14px;padding:12px 0;border-top:1px dashed var(--line);margin:0}.cg .cg-soon li:first-child{border-top:0}.cg .cg-soon .t{font:700 19px/1.2 Fraunces,Georgia,serif;color:var(--red);white-space:nowrap}.cg .cg-soon .w{display:block;font:800 12.5px/1.3 Nunito,sans-serif;color:var(--green);margin-top:3px}.cg .cg-soon .n{font-weight:700}.cg .cg-soon .n a{color:var(--ink)}.cg .cg-soon .d{display:block;color:var(--mut);font-size:14.5px}.cg .cg-soon .all{display:inline-flex;align-items:center;min-height:44px;margin-top:6px;font-weight:800;color:var(--red)}.cg .cg-part{scroll-margin-top:90px}.cg .cp-hero{grid-template-columns:1fr}.cg .cp-answer{max-width:62ch}.cg .cg-slots,.cg .cg-day{list-style:none;margin:0;padding:0}.cg .cg-slot{display:grid;grid-template-columns:112px minmax(0,1fr);gap:0 18px;padding:16px 0;border-bottom:1px solid var(--line);margin:0}.cg .cg-slot[hidden]{display:none}.cg .cg-day li{margin:0;padding:0 0 14px}.cg .cg-day li+li{padding-top:14px;border-top:1px dashed var(--line)}.cg .cg-day li:last-child{padding-bottom:0}.cg .cg-n{display:block;font:700 13px/1.3 Nunito,system-ui,sans-serif;color:var(--mut);margin-top:4px;white-space:normal}
.cg .cg-day li[hidden]{display:none}.cg .cg-t{font:700 19px/1.2 Fraunces,Georgia,serif;color:var(--red);white-space:nowrap;padding-top:1px}.cg .cg-t time{display:block}
.cg .cg-w b{display:block;font-size:17px}.cg .cg-w b a{color:var(--ink);text-decoration:underline;text-decoration-color:var(--line);text-underline-offset:3px}.cg .cg-w>span{display:block;color:var(--mut);font-size:15px;margin-top:2px}
.cg .cg-w .cp-tags{margin-top:6px}.cg .cg-part{font:800 13px/1 Nunito,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--mut);margin:22px 0 4px}
.cg .cg-none{display:none;color:var(--mut);padding:14px 0}.cg .cg-none.on{display:block}
.cg .cg-cards{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}
.cg .cg-card{background:#fff;border:1px solid var(--line);border-radius:16px;padding:14px 16px}.cg .cg-card h3{font-size:19px;margin:0 0 4px}.cg .cg-card h3 a{color:var(--ink)}
.cg .cg-card p{margin:4px 0 0;font-size:15px;color:var(--mut)}.cg .cg-card .cg-ct{color:var(--ink);font-weight:700}.cg .cg-pend .cg-ct{margin:0}.cg .cg-pend h3{font-size:17px}.cg .cg-pend p{font-size:14.5px}
.cg .cg-bor{font-size:22px;margin:26px 0 10px}.cg .cg-tr{display:flex;flex-wrap:wrap;gap:8px;list-style:none;margin:0;padding:0}
.cg .cg-tr a{display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid var(--line);background:#fff;color:var(--ink);font-weight:700;text-decoration:none}
.cg .cg-tr span{color:var(--mut);font-weight:400;margin-left:6px}
@media (max-width:600px){.cg .cg-slot{grid-template-columns:1fr;gap:10px 0;padding:14px 0}.cg .cg-t{display:flex;align-items:baseline;gap:10px;font-size:20px}.cg .cg-n{margin:0}.cg.cp .cp-cta>a:first-child{display:flex}}
.cg .cp-fine a{text-decoration:underline;text-underline-offset:2px}`;

export const GUIDE_JS = `(function(){var root=document.querySelector('.cg');if(!root)return;var chips=[].slice.call(root.querySelectorAll('.cg-chips .cp-chip')),rows=[].slice.call(root.querySelectorAll('.cg-day>li')),none=root.querySelector('.cg-none'),parts=[].slice.call(root.querySelectorAll('.cg-part'));
function apply(f){var n=0;rows.forEach(function(r){var ok=f==='all'||(' '+r.dataset.f+' ').indexOf(' '+f+' ')>-1;r.hidden=!ok;if(ok)n++});[].forEach.call(root.querySelectorAll('.cg-slot'),function(sl){sl.hidden=!sl.querySelector('.cg-day>li:not([hidden])')});parts.forEach(function(p){var e=p.nextElementSibling,on=false;while(e&&!e.matches('.cg-part')){if(e.querySelector('.cg-slot:not([hidden])'))on=true;e=e.nextElementSibling}p.hidden=!on});
var k=0;[].forEach.call(parts.length?parts[0].parentElement.children:[],function(e){if(e.matches('.mv-ad-slot')){var on=f==='all'||k>4;e.style.display=on?'':'none';if(on)k=0}else if(e.matches('.cg-slots'))k+=e.querySelectorAll('.cg-day>li:not([hidden])').length});if(none)none.classList.toggle('on',!n);chips.forEach(function(c){c.setAttribute('aria-pressed',c.dataset.filter===f?'true':'false')});var st=root.querySelector('#cg-count');if(st)st.textContent=n+(n===1?' service':' services')+' shown'}
chips.forEach(function(c){c.addEventListener('click',function(){apply(c.dataset.filter)})});var nx=root.querySelector('#cg-next');if(nx){var box=nx.querySelector('.cg-soon'),gl=nx.querySelector('.cg-glance'),h=nx.querySelector('h2'),sub=nx.querySelector('.cg-next-sub'),h0=h.textContent,s0=sub.textContent,from=Date.parse(nx.dataset.from),to=Date.parse(nx.dataset.to);
var q=/[?&]rtt-now=([0-9T:-]+)/.exec(location.search),fake=q?Date.parse(q[1]+nx.dataset.from.slice(19)):0,t0=Date.now();
var items=[];var sch=root.querySelector('#cg-t');sch=sch&&sch.closest?sch.closest('details'):null;[].forEach.call(sch?sch.querySelectorAll('.cg-slot'):[],function(sl){var tm=sl.querySelector('time');if(!tm)return;var at=Date.parse(tm.getAttribute('datetime'));[].forEach.call(sl.querySelectorAll('.cg-day>li'),function(li){var b=li.querySelector('.cg-w b'),d=li.querySelector('.cg-w>span');items.push({at:at,t:tm.textContent,n:b?b.innerHTML:'',d:d?d.textContent:''})})});
function rel(m){if(m<=0)return m>-1?'Starting now':'Started '+(-m)+' min ago';if(m<60)return 'In '+m+' min';var hh=Math.floor(m/60),mm=m%60;return 'In '+hh+' hr'+(mm?' '+mm+' min':'')}
function tick(){var now=fake?fake+(Date.now()-t0):Date.now();if(now<from||now>to||!items.length){box.hidden=true;gl.hidden=false;h.textContent=h0;sub.textContent=s0;if(now>to)nx.hidden=true;return}
var soon=items.filter(function(x){return x.at>=now-20*60000&&x.at<=now+3*3600000});var more=!soon.length;if(more)soon=items.filter(function(x){return x.at>now}).slice(0,3);soon=soon.slice(0,8);
if(!soon.length){nx.hidden=true;return}
h.textContent=more?'Next on Christmas Eve':'Starting soon';sub.textContent=more?'Nothing starts in the next three hours. These are the next ones.':'Services in the next three hours, '+(nx.dataset.tz||'Eastern')+' time. This list updates every minute.';gl.hidden=true;box.hidden=false;
box.innerHTML='<ol>'+soon.map(function(x){return '<li><span class="t">'+x.t+'</span><span><span class="n">'+x.n+'</span><span class="d">'+x.d.replace(/</g,'&lt;')+'</span><span class="w">'+rel(Math.round((x.at-now)/60000))+'</span></span></li>'}).join('')+'</ol><a class="all" href="#cg-t">See every service</a>'}
tick();setInterval(tick,60000)}})();`;

// input: { city, variant, cityProf, churches, services, watch, checked, assets }
export function renderGuide(input) {
  const { city, variant, cityProf: cp = {}, assets } = input;
  // a guide read from its own page (eve-from-page.js) instead of the database: same design, places are towns, not boroughs
  const pg = input.page || null;
  const placeOfC = (loc) => pg ? (loc || city.name) : BOROUGH(loc);
  const cityName = cp.crumb_name || city.name;
  const place = city.region === "NY" && /^New York/.test(city.name) ? "NYC" : city.name;
  const path = variant ? variant.path : city.guide_path, url = ORIGIN + path, cityUrl = ORIGIN + city.guide_path;
  const off = input.off || "-05:00", tz = input.tzLabel || "Eastern";
  const checkedLabel = new Date((input.checked || "2026-12-01") + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
  const tradOf = (c) => pg ? (c.prof.tradition || "") : (c.prof && c.prof.tradition) || GUIDE_TRADITIONS[c.denomination] || (c.denomination ? c.denomination[0].toUpperCase() + c.denomination.slice(1) : "Christian");
  const live = input.churches.filter((c) => c.status === "live");
  const inVariant = (c) => !variant || new RegExp(variant.label, "i").test(tradOf(c));
  const churches = live.filter(inVariant);
  const ids = new Set(churches.map((c) => c.church_id));
  const svcAll = input.services.filter((s) => ids.has(s.church_id));
  // a Mass that starts at midnight (Dec 25, 12:00 AM) belongs to Christmas Eve night: listed last on the 24th as "Midnight" (start_time "24:00");
  // its real date and time stay in at_date / at_time for the schema and the <time> element
  const isNight = (s) => s.service_date === "2026-12-25" && mins(s.start_time) < 60;
  const eve = svcAll.filter((s) => s.service_date === "2026-12-24").concat(svcAll.filter(isNight).map((s) => Object.assign({}, s, { service_date: "2026-12-24", start_time: s.start_time === "00:00" ? "24:00" : s.start_time, at_date: s.service_date, at_time: s.start_time }))).sort((a, b) => mins(a.start_time) - mins(b.start_time) || a.church_id.localeCompare(b.church_id));
  // Christmas Day: services in the database, else the Dec 25 services each church lists on its own site (profile "also")
  const to24 = (t) => { const m = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(String(t).trim()); if (!m) return null; let h = +m[1] % 12; if (/pm/i.test(m[3])) h += 12; return String(h).padStart(2, "0") + ":" + m[2]; };
  const dayDb = svcAll.filter((s) => s.service_date === "2026-12-25" && !isNight(s));
  const dayAlso = [];
  for (const c of input.churches) { if (!ids.has(c.church_id) || dayDb.some((s) => s.church_id === c.church_id)) continue;
    for (const a of ((c.prof || {}).also || [])) { const m = /^Fri, Dec 25 · (\d{1,2}:\d{2} [AP]M)/.exec(a.when || ""); const t = m && to24(m[1]); if (t && /christmas|nativity|mass|eucharist|service|worship|liturgy/i.test(a.what || "")) dayAlso.push({ church_id: c.church_id, service_date: "2026-12-25", start_time: t, title: a.what, venue_note: a.note || "", fromAlso: true }); } }
  const day = dayDb.concat(dayAlso).sort((a, b) => mins(a.start_time) - mins(b.start_time) || a.church_id.localeCompare(b.church_id));
  const byId = new Map(churches.map((c) => [c.church_id, c]));
  const confirmed = churches.filter((c) => eve.some((s) => s.church_id === c.church_id));
  const notYet = churches.filter((c) => !eve.some((s) => s.church_id === c.church_id));
  const isMassPage = variant && /catholic|orthodox/i.test(variant.label);
  const dn = (n) => String(n || '').replace(/ - /g, ' & ');
  const nmOf = (c) => c.short_name && !/^[A-Z]{3,}$/.test(c.short_name) ? c.short_name : c.name.length > 38 ? shortName(c.name) : dn(c.name);
  const link = (c, label) => c.page_path ? '<a href="' + esc(c.page_path) + '">' + esc(label || c.name) + "</a>" : esc(label || c.name);
  const streamed = (s) => { const p = (byId.get(s.church_id) || {}).prof || {}; return !!(p.stream && (p.stream.services || []).indexOf(s.start_time) > -1) || !!s.online; };
  const isMass = (s) => /\bmass\b|eucharist|liturgy/i.test(s.title || "") || /catholic|orthodox/i.test(tradOf(byId.get(s.church_id) || {}));
  const flags = (s) => {
    const c = byId.get(s.church_id) || {}, m = mins(s.start_time), lang = s.language && s.language !== "en" ? s.language : "";
    return [s.family ? "family" : "", s.candlelight ? "candle" : "", m >= 22 * 60 ? "late" : "", /\bmass\b/i.test(s.title || "") || /catholic/i.test(tradOf(c)) ? "mass" : "", streamed(s) ? "live" : "", lang ? "lang" : "", "b-" + placeOfC(c.locality).toLowerCase().replace(/\s+/g, "-")].filter(Boolean);
  };
  const first = eve[0], last = eve[eve.length - 1];
  const N = confirmed.length, S = eve.length;
  const noun = isMassPage ? "Masses" : "services", noun1 = isMassPage ? "Mass" : "service";
  const scope = (variant ? variant.label + " " : "") + (N === 1 ? "church" : "churches");

  // ---------- head ----------
  const titleText = variant
    ? (isMassPage ? variant.label + " Christmas Eve Mass Times " + place + " 2026" : variant.label + " Christmas Eve Services " + place + " 2026") + (N >= 5 ? ": " + N + " Churches" : "")
    : "Christmas Eve Services & Mass Times " + place + " 2026" + (N >= 5 ? ": " + N + " Churches" : "");
  // a page read from its own body names the state: people search "christmas eve services aurora il", and many city names repeat
  const placeSt = pg ? place + (city.region === "DC" ? "" : ", " + city.region) : place;
  const pgLead = variant ? variant.label + (isMassPage ? " Christmas Eve Mass Times " : " Christmas Eve Services ") : "";
  const pgTitles = pg ? (variant ? [pgLead + placeSt + " 2026"] : ["Christmas Eve Services & Mass Times " + placeSt + " 2026", "Christmas Eve Services " + placeSt + " 2026"]) : [];
  const title = pg ? pgTitles.flatMap((t) => N >= 5 ? [t + ": " + N + " Churches", t] : [t]).find((t) => t.length <= 60) || pgTitles[pgTitles.length - 1] : titleText.length <= 60 ? titleText : titleText.replace(/: \d+ Church(es)?$/, "");
  const trad = [eve.some((s) => /midnight/i.test(s.title || "") || mins(s.start_time) >= 23 * 60) ? "midnight " + (isMassPage || variant == null ? "Mass" : noun1) : "", eve.some((s) => s.candlelight) ? "candlelight" : "", eve.some((s) => s.family) ? "family " + noun : ""].filter(Boolean);
  const ft = (t) => fmS(t).replace(":00 ", " ");
  let description = N + " " + (variant ? variant.label + " " : "") + place + (N === 1 ? " church has" : " churches have") + " posted 2026 Christmas Eve times: " + S + " " + noun + (first ? ", " + ft(first.start_time) + " to " + ft(last.start_time) : "") + ".";
  for (const x of [trad.length ? list(trad).replace(/^./, (c) => c.toUpperCase()) + "." : "", "Checked " + checkedLabel.replace(/, \d{4}$/, "") + "."]) if (x && (description + " " + x).length <= 155) description += " " + x;
  const listed = churches.length + (variant ? " " + variant.label : "") + (churches.length === 1 ? " church" : " churches");
  if (pg && !N) description = listed + " in " + place + " with addresses, websites and directions for Christmas Eve 2026. No 2026 times found as of " + checkedLabel.replace(/, \d{4}$/, "") + ".";
  const h1 = pg ? (variant ? variant.label + (isMassPage ? " Christmas Eve Mass Times in " : " Christmas Eve Services in ") : "Christmas Eve Services in ") + placeSt + " (2026)" : variant ? (isMassPage ? variant.label + " Christmas Eve Mass Times in " + cityName + " (2026)" : variant.label + " Christmas Eve Services in " + cityName + " (2026)") : "Christmas Eve Services in " + cityName + " (2026)";

  // ---------- schedule ----------
  // the borough most services are in (Manhattan for NYC) goes untagged: only the others say where they are
  const bCount = {}; for (const s of eve) { const b = placeOfC((byId.get(s.church_id) || {}).locality); bCount[b] = (bCount[b] || 0) + 1; }
  const mainB = Object.keys(bCount).sort((x, y) => bCount[y] - bCount[x])[0];
  const tagHtml = (s) => { const c = byId.get(s.church_id) || {}; return [s.family ? '<span class="cp-tag t-fam">Families</span>' : "", s.candlelight ? '<span class="cp-tag t-can">Candlelight</span>' : "", streamed(s) ? '<span class="cp-tag t-live">Streamed</span>' : "", s.language && s.language !== "en" ? '<span class="cp-tag t-lang">' + esc({ es: "Spanish", da: "Danish", de: "German", el: "Greek", ko: "Korean", zh: "Chinese", fr: "French", it: "Italian", pl: "Polish" }[s.language] || s.language) + "</span>" : "", (placeOfC(c.locality) !== mainB ? '<span class="cp-tag">' + esc(placeOfC(c.locality)) + "</span>" : "")].join(""); };
  const tm = (s) => '<time datetime="' + (s.at_date || s.service_date) + "T" + (s.at_time || s.start_time) + ":00" + off + '">' + fmT(s.start_time) + "</time>";
  const row = (s) => { const c = byId.get(s.church_id); return '<li data-f="' + flags(s).join(" ") + '"><div class="cg-w"><b>' + link(c, nmOf(c)) + "</b><span>" + esc(s.title || "Christmas Eve " + noun1) + (s.venue_note ? " · " + esc(clip(s.venue_note, 90)) : "") + '</span><div class="cp-tags">' + tagHtml(s) + "</div></div></li>"; };
  // services at the same time share one time heading (4:00 PM has nine churches in NYC): shorter on a phone, easier to scan
  const slots = (arr) => { const by = []; for (const s of arr) { const g = by.find((x) => x[0] === s.start_time); if (g) g[1].push(s); else by.push([s.start_time, [s]]); } let n = 0, left = arr.length; return '<ol class="cg-slots">' + by.map(([, a]) => { const cut = n >= 7 && left >= 3; if (cut) n = 0; n += a.length; left -= a.length; return (cut ? "</ol>" + MV_SLOT + '<ol class="cg-slots">' : "") + '<li class="cg-slot"><div class="cg-t">' + tm(a[0]) + (a.length > 1 ? '<span class="cg-n">' + a.length + " " + (isMassPage ? "Masses" : "churches") + "</span>" : "") + '</div><ul class="cg-day">' + a.map(row).join("") + "</ul></li>"; }).join("") + "</ol>"; };
  const parts = [["Morning and midday", 0, 13 * 60], ["Afternoon", 13 * 60, 17 * 60], ["Evening", 17 * 60, 22 * 60], ["Late night", 22 * 60, 25 * 60]];
  const partOf = parts.map(([lab, a, b], i) => [lab, i, eve.filter((s) => mins(s.start_time) >= a && mins(s.start_time) < b)]);
  // "at a glance": one tap to each part of the day; on Christmas Eve itself the script turns it into "starting soon" (the next three hours)
  const glance = S ? '<section class="cg-next" id="cg-next" aria-labelledby="cg-next-h"' + (pg ? ' data-tz="' + esc(tz) + '"' : "") + ' data-from="2026-12-24T06:00:00' + off + '" data-to="2026-12-25T01:30:00' + off + '"><h2 id="cg-next-h">Christmas Eve at a glance</h2><p class="cg-next-sub">' + S + " " + noun + ", " + fmS(first.start_time) + " to " + fmS(last.start_time) + ". Tap a time of day to jump to it.</p>" +
    '<ul class="cg-glance">' + partOf.filter((x) => x[2].length).map(([lab, i, r]) => '<li><a href="#cg-p' + i + '"><b>' + lab + "</b><span>" + r.length + " " + (r.length === 1 ? noun1 : noun) + " · from " + fmS(r[0].start_time) + "</span></a></li>").join("") + "</ul>" +
    '<div class="cg-soon" aria-live="polite" hidden></div></section>' : "";
  const schedule = partOf.map(([lab, i, r]) => { return r.length ? '<h3 class="cg-part" id="cg-p' + i + '">' + lab + "</h3>" + slots(r) : ""; }).filter(Boolean).join(MV_SLOT);
  const has = (f) => eve.some((s) => flags(s).includes(f));
  const boroughs = pg ? Object.keys(bCount).sort((x, y) => bCount[y] - bCount[x]).slice(0, 5) : [...new Set(eve.map((s) => placeOfC((byId.get(s.church_id) || {}).locality)))];
  const chipDefs = [["all", "All " + S], has("family") ? ["family", "Families"] : null, has("candle") ? ["candle", "Candlelight"] : null, has("late") ? ["late", "10 PM or later"] : null, !isMassPage && has("mass") ? ["mass", "Mass"] : null, has("live") ? ["live", "Streamed"] : null, has("lang") ? ["lang", "Not in English"] : null, ...(boroughs.length > 1 ? boroughs.map((b) => ["b-" + b.toLowerCase().replace(/\s+/g, "-"), b]) : [])].filter(Boolean);
  const chips = '<div class="cp-chips cg-chips" role="group" aria-label="Filter the services">' + chipDefs.map((c, i) => '<button type="button" class="cp-chip" data-filter="' + c[0] + '" aria-pressed="' + (i ? "false" : "true") + '">' + esc(c[1]) + "</button>").join("") + '</div><p class="cg-count" id="cg-count" role="status" aria-live="polite">' + S + " " + (S === 1 ? noun1 : noun) + " shown</p>";

  // ---------- churches by borough ----------
  const timesOf = (c) => eve.filter((s) => s.church_id === c.church_id).map((s) => fmT(s.start_time));
  const card = (c) => { const t = timesOf(c), p = c.prof || {}; return '<li class="cg-card' + (t.length ? "" : " cg-pend") + '"><h3>' + link(c, dn(c.name)) + "</h3>" + (pg ? (tradOf(c) || c.area ? "<p>" + esc([tradOf(c), c.area].filter(Boolean).join(" · ")) + "</p>" : "") + "<p" : "<p>" + esc(tradOf(c)) + (p.area || c.area ? " · " + esc(p.area || c.area) : "") + "</p><p") + '<p class="cg-ct">' + (t.length ? esc(t.join(" · ")) : '<span class="cp-vh">2026 times not posted yet</span>') + "</p>" + (pg && !t.length && c.last ? "<p>Last year: " + esc(c.last) + "</p>" : "") + (c.street ? "<p>" + (pg ? '<a href="https://www.google.com/maps/search/?api=1&amp;query=' + encodeURIComponent(c.name + ", " + (c.directions || c.street)) + '" target="_blank" rel="noopener">' + esc(c.street) + '<span class="cp-vh">, directions</span></a>' : esc(c.street)) + "</p>" : "") + (!c.page_path && c.website ? '<p><a href="' + esc(c.website) + '" target="_blank" rel="noopener nofollow">Church website</a></p>' : "") + "</li>"; };
  const bOrder = pg ? [...new Set(churches.map((c) => placeOfC(c.locality)))].sort((x, y) => (y === city.name) - (x === city.name) || (bCount[y] || 0) - (bCount[x] || 0) || x.localeCompare(y)) : ["Manhattan", "Brooklyn", "Queens", "Bronx", "Staten Island"];
  const byB = (arr) => bOrder.map((b) => [b, arr.filter((c) => placeOfC(c.locality) === b).sort((x, y) => (x.short_name || x.name).localeCompare(y.short_name || y.name))]).filter((x) => x[1].length);
  const bg = (b) => (cp.boroughs || {})[b];   // the borough's own guide, one level down
  const dir = cardLists(byB(confirmed).map(([b, a], i, all) => [(pg && all.length < 2 ? "" : '<h3 class="cg-bor">' + esc(b) + " <span class=\"cp-tease\">(" + a.length + ")</span></h3>") + (bg(b) ? '<p class="cg-bl"><a href="' + esc(bg(b).path) + '">Every church in ' + esc(bg(b).name === "The Bronx" ? "the Bronx" : bg(b).name) + ", with its own guide</a></p>" : ""), a]), card);
  const pend = notYet.length ? cardLists([["", notYet.sort((x, y) => x.name.localeCompare(y.name))]], card) : "";

  // ---------- traditions ----------
  const tCount = {}; for (const c of confirmed) { const t = tradOf(c); if (t) tCount[t] = (tCount[t] || 0) + 1; }
  const tPages = (input.variantPaths || {});
  const trads = Object.entries(tCount).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([t, n]) => { const key = Object.keys(GUIDE_TRADITIONS).find((k) => GUIDE_TRADITIONS[k] === t); const href = key && tPages[key]; return "<li>" + (href && href !== path ? '<a href="' + esc(href) + '">' + esc(t) + "<span>" + n + "</span></a>" : '<a href="#cg-s">' + esc(t) + "<span>" + n + "</span></a>") + "</li>"; }).join("");

  // ---------- FAQ ----------
  const fam = eve.filter((s) => s.family), cand = eve.filter((s) => s.candlelight), lateS = eve.filter((s) => mins(s.start_time) >= 23 * 60 || /midnight/i.test(s.title || "")), str = eve.filter(streamed), langS = eve.filter((s) => s.language && s.language !== "en");
  const named = (arr, n) => list([...new Set(arr.map((s) => nmOf(byId.get(s.church_id)) + " at " + fmS(s.start_time)))].slice(0, n || 5));
  const faq = [
    ["What time are " + (isMassPage ? variant.label + " Christmas Eve Masses" : "Christmas Eve services") + " in " + cityName + " in 2026?", first ? N + " " + scope + (N === 1 ? " has" : " have") + " posted " + S + " " + noun + " for Thursday, December 24, 2026, from " + fmT(first.start_time) + " to " + fmT(last.start_time) + " " + tz + ". The full list by time is on this page." : (pg ? "We found no 2026 time on the churches' own sites when we last checked, " + checkedLabel + ". Each church is listed with its address and website." : "No church on this page has posted its 2026 times yet.")],
    lateS.length ? ["Is there a midnight " + (isMassPage || !variant ? "Mass" : noun1) + " in " + cityName + "?", "The latest are " + named(lateS) + ". Most \"midnight\" services begin between 10:30 and 11 PM."] : null,
    fam.length ? ["Which Christmas Eve " + noun + " are best for young children?", fam.length + " are marked for families, mostly in the afternoon: " + named(fam, 6) + "."] : null,
    cand.length ? ["Where is there a candlelight " + noun1 + "?", named(cand, 6) + "."] : null,
    str.length ? ["Can I watch a Christmas Eve " + noun1 + " online?", str.length + " " + (str.length === 1 ? noun1 + " is" : noun + " are") + " streamed: " + named(str, 6) + (pg ? ". The church's own website has the link." : ". The watch section above plays them on the night.")] : null,
    langS.length ? ["Are there Christmas Eve " + noun + " in other languages?", named(langS) + "."] : null,
    notYet.length ? ["Why do some churches have no times?", notYet.length + " " + (notYet.length === 1 ? "church has" : "churches have") + " not posted 2026 times yet. They are listed with their websites, and their times go on this page as soon as they are posted on the church's own site."] : null,
    ["Where do these times come from?", "Every time is from the church's own website or calendar, " + (pg ? "last checked " : "checked ") + checkedLabel + "." + (pg ? " Plans can change, so look at the church's own page before you go." : "") + " Rally lists churches for free and endorses none."],
  ].filter(Boolean);

  // ---------- schema ----------
  const svcId = (s) => cityUrl + "#svc-" + s.church_id + "-" + (s.at_date || s.service_date).slice(5) + "-" + (s.at_time || s.start_time).replace(":", "");
  const addrOf = (c) => ({ "@type": "PostalAddress", streetAddress: c.street, addressLocality: c.locality, addressRegion: c.region, postalCode: c.postal_code, addressCountry: "US" });
  const placeOf = (c) => ({ "@type": "Church", name: c.name, address: addrOf(c), ...(c.lat != null ? { geo: { "@type": "GeoCoordinates", latitude: c.lat, longitude: c.lng } } : {}) });
  const img = input.image || "https://www.rallytakesthetrain.com/img/book/image/fetch/f_auto,q_auto,c_limit,w_1200/https%3A%2F%2Fimages.squarespace-cdn.com%2Fcontent%2Fv1%2F6219161966192064132104f7%2Fb740cd99-6841-44bd-b93f-b850393c1e6a%2FRally%2BTakes%2Bthe%2BTrain_TitlePage.png";
  const events = eve.concat(dayDb).map((s) => { const c = byId.get(s.church_id); const n = { "@type": "Event", "@id": svcId(s), name: (s.service_date === "2026-12-25" ? "Christmas Day " : "Christmas Eve ") + (s.title || noun1) + ", " + c.name, startDate: (s.at_date || s.service_date) + "T" + (s.at_time || s.start_time) + ":00" + off };
    if (s.end_time) n.endDate = (s.at_date || s.service_date) + "T" + s.end_time + ":00" + off;
    Object.assign(n, { eventStatus: "https://schema.org/EventScheduled", eventAttendanceMode: streamed(s) ? "https://schema.org/MixedEventAttendanceMode" : "https://schema.org/OfflineEventAttendanceMode", location: placeOf(c), image: [img], description: (s.title || noun1) + " at " + c.name + ", " + [c.street, c.locality].filter(Boolean).join(", ") + ". Time from the church's own site, checked " + checkedLabel + ".", organizer: { "@type": "Church", name: c.name, ...(c.website ? { url: c.website } : {}) }, performer: { "@type": "PerformingGroup", name: c.name }, url: c.page_path ? ORIGIN + c.page_path : url, isPartOf: { "@id": url + "#page" } });
    return n; });
  // the trail above this guide; a borough guide (Brooklyn, the Bronx) sits under the New York City guide. The visible breadcrumb is the same list.
  const crumbs = pg ? pg.crumbs : [["Home", ORIGIN + "/"], ["Christmas Eve services", ORIGIN + "/christmas-eve-services-near-me"], ["United States", ORIGIN + "/christmas-eve-services/united-states"], ["New York", ORIGIN + "/christmas-eve-services/new-york"]].concat(cp.parent ? [[cp.parent.name, ORIGIN + cp.parent.path]] : [], [[cp.crumb_title || cityName, cityUrl]], variant ? [[variant.label, url]] : []);
  const graph = [
    { "@type": "CollectionPage", "@id": url + "#page", url, name: title, description, inLanguage: "en", dateModified: input.checked, primaryImageOfPage: { "@type": "ImageObject", url: img }, breadcrumb: { "@id": url + "#crumbs" }, mainEntity: { "@id": url + "#list" }, isPartOf: { "@type": "WebSite", name: "Rally Takes the Train", url: ORIGIN } },
    { "@type": "BreadcrumbList", "@id": url + "#crumbs", itemListElement: crumbs.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x[0], item: x[1] })) },
    { "@type": "ItemList", "@id": url + "#list", name: h1, numberOfItems: churches.length, itemListOrder: "https://schema.org/ItemListOrderAscending", itemListElement: confirmed.concat(notYet).map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, url: c.page_path ? ORIGIN + c.page_path : c.website || url })) },
    ...events,
    { "@type": "FAQPage", "@id": url + "#faq", mainEntity: faq.map((q) => ({ "@type": "Question", name: q[0], acceptedAnswer: { "@type": "Answer", text: q[1] } })) },
  ];
  const ld = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");

  // ---------- page ----------
  const sec = (id, t, inner, lead, tease) => '<details class="cp-sec" open><summary><div class="cp-sh"><h2 id="' + id + '">' + esc(t) + "</h2>" + (tease ? '<p class="cp-tease">' + esc(tease) + "</p>" : "") + "</div></summary>" + (lead ? '<p class="cp-lead">' + lead + "</p>" : "") + inner + "</details>";
  const ev = (cp.events || []).slice(0, 4).map((e) => '<li><a href="' + esc(e.url) + '"><span class="cp-pill">' + esc(e.tag || "Event") + "</span><b>" + esc(e.title) + "</b><span>" + esc(e.when || "") + "</span></a></li>").join("");
  const tr = (cp.trains || []).slice(0, 2).map((t) => '<li><a href="' + esc(t.url) + '"><span class="cp-pill t">Train</span><b>' + esc(t.title) + "</b></a></li>").join("");
  const hubs = (cp.hubs || []).map((h) => '<a class="cp-link" href="' + esc(h.url) + '">' + esc(h.label) + "</a>").join("");
  const otherVariants = Object.entries(tPages).filter(([, p]) => p !== path).map(([k, p]) => '<a class="cp-link" href="' + esc(p) + '">' + esc(GUIDE_TRADITIONS[k]) + " services in " + esc(place) + "</a>").join("") + (variant ? '<a class="cp-link" href="' + esc(city.guide_path) + '">Every church in ' + esc(place) + "</a>" : "");
  let block = '<script type="application/ld+json">' + ld + "</script>" +
    (assets && assets.css ? '<link rel="stylesheet" href="' + assets.css + '">' : "<style>" + CHURCH_CSS + "</style>") + "<style>" + GUIDE_CSS + "</style>" +
    '<div class="cp cg mv-dual-edge" id="c3v2"><header class="cp-hero"><div><nav class="cp-crumbs" aria-label="Breadcrumb"><ol>' + crumbs.map((x, i) => i === crumbs.length - 1 ? '<li><span aria-current="page">' + esc(x[0]) + "</span></li>" : '<li><a href="' + esc(x[1].replace(ORIGIN, "")) + '">' + esc(x[0] === "Christmas Eve services" ? "Christmas Eve" : x[0]) + "</a></li>").join("") + "</ol></nav>" +
    '<p class="cp-eye" style="margin-top:14px">Thu, Dec 24, 2026 · ' + (pg && !N ? esc(listed) + " listed" : N + " " + esc(scope) + " confirmed") + "</p>" +
    '<p class="cp-h1 cp-vh" aria-hidden="true">' + esc(h1) + "</p>" +
    (pg && !N ? '<p class="cp-answer"><b>' + esc(listed) + "</b> in " + esc(cityName) + ", with addresses and websites. We found no 2026 Christmas Eve times on their own sites when we last checked, so call or look before you go.</p>" : '<p class="cp-answer"><b>' + N + " " + esc(scope) + "</b> in " + esc(cityName) + (N === 1 ? " has" : " have") + " confirmed 2026 Christmas Eve times: <b>" + S + " " + noun + "</b>" + (first ? " from " + fmS(first.start_time) + " to " + fmS(last.start_time) + " " + esc(tz) : "") + "." + (notYet.length ? " " + notYet.length + (pg && notYet.length === 1 ? " more has not posted yet and is listed below." : " more have not posted yet and are listed below.") : "") + "</p>") +
    '<p class="cp-verify">' + (pg && !N ? "Church websites checked " : "Every time is from the church's own site · checked ") + esc(checkedLabel) + "</p>" +
    '<div class="cp-cta">' + (pg && !N ? '<a class="cp-link p" href="#cg-n">See the churches</a>' : '<a class="cp-link p" href="#cg-t">See every ' + noun1 + " by time</a>") + (input.watch ? '<a class="cp-link" href="#c2w">Watch live on Christmas Eve</a>' : "") + (pg ? (N ? '<a class="cp-link" href="#cg-c">Churches and directions</a>' : "") + (pg.near.length ? '<a class="cp-link" href="#cg-m">Nearby cities</a>' : "") : '<a class="cp-link" href="#cg-c">Churches by neighborhood</a>') + '</div></div></header>' +
    '<nav class="cp-jump" aria-label="On this page">' + (pg && !N ? "" : '<a href="#cg-t">Times</a>') + (input.watch ? '<a href="#c2w">Watch</a>' : "") + (day.length ? '<a href="#cg-d">Christmas Day</a>' : "") + (pg && !N ? "" : '<a href="#cg-c">Churches</a>') + (notYet.length ? '<a href="#cg-n">' + (pg && !N ? "Churches" : "Not posted yet") + '</a>' : "") + (pg && pg.near.length ? '<a href="#cg-m">Nearby</a>' : "") + '<a href="#cg-f">FAQ</a></nav>' +
    '<div class="cp-main">' + glance + MV_SLOT +
    (pg && !N ? "" : sec("cg-t", "Every Christmas Eve " + noun1 + " in " + place + ", by time", chips + schedule + '<p class="cg-none">No ' + noun + " match that filter.</p>", "Thursday, December 24, 2026, in " + esc(tz) + " time. Tap a filter to narrow the list.", "", true)) +
    (pg && !N ? "" : adUnit()) +
    (input.watch ? input.watch.html : "") +
    (day.length ? sec("cg-d", "Christmas Day " + noun + " in " + place, slots(day), "", "Friday, December 25: " + day.length + " listed") : "") +
    (pg && !N ? "" : sec("cg-c", (variant ? variant.label + " churches" : "Churches") + " in " + place + (pg ? (byB(confirmed).length > 1 ? " and nearby towns" : "") : " by neighborhood"), dir, pg ? "Tap an address for directions, or a linked church for its own page." : "Tap a church for its page: every service, how to get there, and what to expect.", confirmed.length + " with confirmed times")) +
    (pg && !N ? "" : adUnit()) +
    (pend ? sec("cg-n", pg && !N ? (variant ? variant.label + " churches in " : "Churches in ") + place : "Not posted yet", pend, pg ? "We found no 2026 times on these churches' own sites. Check with them before you go." : "These churches usually hold Christmas Eve services but have not published 2026 times. Their own sites are the place to check.", notYet.length + (notYet.length === 1 ? " church" : " churches"), !!(pg && !N)) + MV_SLOT : "") +
    (trads && !variant ? sec("cg-s", "By tradition", '<ul class="cg-tr">' + trads + "</ul>", "", Object.keys(tCount).length + " traditions") + MV_SLOT : "") +
    ((ev || tr) ? sec("cg-e", "Christmas in " + place + " beyond church", '<div class="cp-two cp-more">' + (ev ? '<div><ul class="cp-near cp-evl">' + ev + "</ul></div>" : "") + (tr ? '<div><ul class="cp-near cp-evl">' + tr + "</ul></div>" : "") + '</div><p class="cp-links" style="margin-top:14px">' + hubs + "</p>", "", "") : "") +
    sec("cg-f", "Questions about Christmas Eve in " + place, faq.map((q) => "<details open><summary>" + esc(q[0]) + "</summary><p>" + esc(q[1]) + "</p></details>").join(""), "", clip(faq[1] ? faq[1][0] : faq[0][0], 80)) +
    adUnit() +
    (pg && pg.near.length ? '<section class="cg-more" aria-labelledby="cg-m"><h2 id="cg-m">More Christmas Eve services near ' + esc(place) + '</h2><ul class="cg-tr">' + pg.near.map((x) => '<li><a href="' + esc(x.path) + '">' + esc(x.name) + (x.note ? "<span>" + esc(x.note) + "</span>" : "") + "</a></li>").join("") + "</ul></section>" + MV_SLOT : "") +
    (pg ? '<p class="cp-links cg-go"><a class="cp-link p" href="/christmas-eve-services-near-me">Find a service near you</a><a class="cp-link" href="' + esc(pg.state.path) + '">All of ' + esc(pg.state.name) + "</a>" + (pg.events ? '<a class="cp-link" href="' + esc(pg.events) + '">Christmas events for kids in ' + esc(place) + "</a>" : "") + "</p>" : "") +
    (otherVariants ? '<p class="cp-links" style="margin:22px 0 0">' + otherVariants + "</p>" : "") +
    '</div><p class="cp-fine">Rally lists every church for free and endorses none. Spotted a change? <a href="/update-christmas-eve-service?city=' + esc(city.city_id) + '">Tell us</a>.' + (pg ? ' Is this your church? <a href="/add-christmas-eve-service?city=' + esc(city.city_id) + '">Add your times</a>.' : "") + "</p></div>" +
    "<script>" + GUIDE_JS + "</" + "script>";
  // a short guide still offers five slots with the two eve-ads.js puts under the banner: after the closing links, then before them (never two in a row)
  const nSlots = () => block.split(MV_SLOT).length - 1;
  if (nSlots() < 3 && !block.includes(MV_SLOT + '</div><p class="cp-fine">')) block = block.replace('</div><p class="cp-fine">', () => MV_SLOT + '</div><p class="cp-fine">');
  if (nSlots() < 3) block = block.replace('<nav class="cp-jump"', () => MV_SLOT + '<nav class="cp-jump"');
  return { block, head: { title, description, canonical: url, jsonld: ld, image: img }, h1, count: { churches: churches.length, confirmed: N, services: S } };
}

// ---------- the New York state page (/christmas-eve-services/new-york) ----------
// input: { prof (city:state-ny), churches (NYC, Brooklyn and Bronx rows), services (verified Dec 24, plus Dec 25 before 1 AM), checked, off, assets }
export function renderState(input) {
  const p = input.prof || {}, off = input.off || "-05:00", path = p.guide_path || "/christmas-eve-services/new-york", url = ORIGIN + path;
  const byId = new Map((input.churches || []).map((c) => [c.church_id, c]));
  const night = (s) => s.service_date === "2026-12-25";
  const svc = (input.services || []).filter((s) => byId.has(s.church_id)).map((s) => night(s) ? Object.assign({}, s, { start_time: "24:00", at_date: s.service_date, at_time: s.start_time }) : s).sort((a, b) => mins(a.start_time) - mins(b.start_time));
  const boro = (c) => c.city_id === "brooklyn-ny" ? "Brooklyn" : c.city_id === "bronx-ny" ? "Bronx" : BOROUGH(c.locality);
  const nm = (c) => (c.short_name && !/^[A-Z]{3,}$/.test(c.short_name) ? c.short_name : String(c.name).replace(/ - /g, " & "));
  const lk = (c) => c.page_path ? '<a href="' + esc(c.page_path) + '">' + esc(nm(c)) + "</a>" : esc(nm(c));
  const confirmed = [...new Set(svc.map((s) => s.church_id))];
  const N = confirmed.length, S = svc.length;
  const first = svc[0], last = svc[svc.length - 1];
  const checkedLabel = new Date((input.checked || "2026-12-01") + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
  const guides = { Manhattan: "/christmas-eve-services/new-york-ny", Queens: "/christmas-eve-services/new-york-ny", "Staten Island": "/christmas-eve-services/new-york-ny", Brooklyn: "/christmas-eve-services/brooklyn-ny", Bronx: "/christmas-eve-services/bronx-ny" };
  const bOrder = ["Manhattan", "Brooklyn", "Bronx", "Queens", "Staten Island"];
  const per = bOrder.map((b) => { const ids = confirmed.filter((id) => boro(byId.get(id)) === b); const ss = svc.filter((s) => ids.includes(s.church_id)); return [b, ids, ss]; }).filter((x) => x[1].length);
  const boroCards = per.map(([b, ids, ss]) => '<li class="cg-card"><h3><a href="' + esc(guides[b]) + '">' + esc(b === "Bronx" ? "The Bronx" : b) + "</a></h3><p>" + ids.length + (ids.length === 1 ? " church" : " churches") + " with confirmed times · " + ss.length + (ss.length === 1 ? " service" : " services") + '</p><p class="cg-ct">' + esc(fmS(ss[0].start_time) + (ss.length > 1 ? " to " + fmS(ss[ss.length - 1].start_time) : "")) + "</p><p>" + esc(ids.slice(0, 4).map((id) => nm(byId.get(id))).join(", ") + (ids.length > 4 ? " and " + (ids.length - 4) + " more" : "")) + "</p></li>").join("");
  // midnight Mass: the services that start at 11 PM or later, or are called midnight
  const mid = svc.filter((s) => mins(s.start_time) >= 23 * 60 || /midnight/i.test(s.title || ""));
  const midList = mid.map((s) => { const c = byId.get(s.church_id); return '<li><div class="cg-w"><b>' + lk(c) + "</b><span>" + esc(fmT(s.start_time)) + " · " + esc(s.title || "Christmas Eve service") + " · " + esc(boro(c) === "Bronx" ? "The Bronx" : boro(c)) + "</span></div></li>"; }).join("");
  const cities = (p.cities || []).filter((c) => !/^(New York City|Brooklyn|Bronx)$/.test(c.name));
  const cityList = cities.map((c) => '<li><a href="' + esc(c.path) + '"><b>' + esc(c.name) + "</b><span>" + c.listed + (c.listed === 1 ? " church listed" : " churches listed") + "</span></a></li>").join("");
  const listedAll = (p.cities || []).reduce((a, c) => a + (c.listed || 0), 0);
  const h1 = "Christmas Eve Services in New York (2026)";
  const title = "Christmas Eve Services & Midnight Mass New York 2026";
  let description = N + " New York City churches have posted 2026 Christmas Eve times" + (first ? ", " + fmS(first.start_time).replace(":00 ", " ") + " to " + fmS(last.start_time).replace(":00 ", " ") : "") + ". Midnight Mass, every borough and " + cities.length + " more New York cities.";
  if (description.length > 155) description = description.slice(0, 152).replace(/\s+\S*$/, "") + ".";
  const faq = [
    ["Where is midnight Mass in New York City on Christmas Eve 2026?", mid.length ? "These churches have posted a Mass or service at 11 PM or later: " + list([...new Set(mid.map((s) => nm(byId.get(s.church_id)) + " (" + fmS(s.start_time) + ")"))].slice(0, 8)) + ". St. Patrick's Cathedral's midnight Mass needs a ticket, and the cathedral says none remain; its 5:30 PM Family Mass needs no ticket." : "No church has posted a late service yet."],
    ["How many churches in New York City have posted Christmas Eve times?", N + " churches across " + per.map((x) => x[0] === "Bronx" ? "the Bronx" : x[0]).join(", ").replace(/, ([^,]*)$/, " and $1") + " have posted " + S + " services for Thursday, December 24, 2026. Every time was read on the church's own site, most recently on " + checkedLabel + "."],
    ["What about the rest of New York State?", "Rally lists " + listedAll + " churches in " + (p.cities || []).length + " New York cities. Each city has its own guide with the times each church has posted so far."],
    ["Do I need a ticket for Christmas Eve Mass in New York?", "Most churches need no ticket. St. Patrick's Cathedral is the exception for its midnight Mass. Popular services fill early, so plan to arrive 30 to 45 minutes ahead."],
  ];
  const ld = JSON.stringify({ "@context": "https://schema.org", "@graph": [
    { "@type": "CollectionPage", "@id": url + "#page", url, name: title, description, inLanguage: "en-US", isPartOf: { "@id": ORIGIN + "/#website" }, breadcrumb: { "@id": url + "#crumbs" }, mainEntity: { "@id": url + "#list" }, dateModified: input.checked || undefined },
    { "@type": "BreadcrumbList", "@id": url + "#crumbs", itemListElement: [["Home", ORIGIN + "/"], ["Christmas Eve services", ORIGIN + "/christmas-eve-services-near-me"], ["United States", ORIGIN + "/christmas-eve-services/united-states"], ["New York", url]].map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: u })) },
    { "@type": "ItemList", "@id": url + "#list", name: "Christmas Eve service guides in New York", numberOfItems: (p.cities || []).length, itemListElement: (p.cities || []).map((c, i) => ({ "@type": "ListItem", position: i + 1, name: "Christmas Eve services in " + c.name, url: ORIGIN + c.path })) },
    { "@type": "FAQPage", "@id": url + "#faq", mainEntity: faq.map((q) => ({ "@type": "Question", name: q[0], acceptedAnswer: { "@type": "Answer", text: q[1] } })) },
  ] }).replace(/</g, "\\u003c");
  const sec = (id, t, inner, lead, tease) => '<details class="cp-sec" open><summary><div class="cp-sh"><h2 id="' + id + '">' + esc(t) + "</h2>" + (tease ? '<p class="cp-tease">' + esc(tease) + "</p>" : "") + "</div></summary>" + (lead ? '<p class="cp-lead">' + lead + "</p>" : "") + inner + "</details>";
  const assets = input.assets;
  const block = '<script type="application/ld+json">' + ld + "</script>" +
    (assets && assets.css ? '<link rel="stylesheet" href="' + assets.css + '">' : "<style>" + CHURCH_CSS + "</style>") + "<style>" + GUIDE_CSS + ".cg .cg-tr b{display:block}.cg .cg-cities a{flex-direction:column;align-items:flex-start;justify-content:center;padding:8px 16px}.cg .cg-cities span{margin:0;font-size:13.5px}</style>" +
    '<div class="cp cg mv-dual-edge" id="c3v2"><header class="cp-hero"><div><nav class="cp-crumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li><a href="/christmas-eve-services-near-me">Christmas Eve</a></li><li><a href="/christmas-eve-services/united-states">United States</a></li><li><span aria-current="page">New York</span></li></ol></nav>' +
    '<p class="cp-eye" style="margin-top:14px">Thu, Dec 24, 2026 · ' + N + " New York City churches confirmed</p>" +
    '<p class="cp-h1 cp-vh" aria-hidden="true">' + esc(h1) + "</p>" +
    '<p class="cp-answer"><b>' + N + " churches</b> in New York City have confirmed 2026 Christmas Eve times: <b>" + S + " services</b>" + (first ? " from " + fmS(first.start_time) + " to " + fmS(last.start_time) + " Eastern" : "") + ". Rally also lists <b>" + listedAll + " churches</b> in " + (p.cities || []).length + " New York cities, with times as each church posts them.</p>" +
    '<p class="cp-verify">Every time is from the church\'s own site · checked ' + esc(checkedLabel) + "</p>" +
    '<div class="cp-cta"><a class="cp-link p" href="/christmas-eve-services/new-york-ny">New York City guide</a>' + (mid.length ? '<a class="cp-link" href="#st-m">Midnight Mass in NYC</a>' : "") + '<a class="cp-link" href="#st-c">Every New York city</a></div></div></header>' +
    '<nav class="cp-jump" aria-label="On this page"><a href="#st-b">Boroughs</a>' + (mid.length ? '<a href="#st-m">Midnight Mass</a>' : "") + '<a href="#st-c">Cities</a><a href="#st-f">FAQ</a></nav>' +
    '<div class="cp-main">' + MV_SLOT +
    sec("st-b", "New York City by borough", '<ul class="cg-cards">' + boroCards + "</ul>", "Each borough's guide lists every service by time, with filters for families, candlelight and late night.", N + " churches confirmed") +
    adUnit() +
    (mid.length ? sec("st-m", "Midnight Mass and late services in New York City", '<ul class="cg-day">' + midList + "</ul>", "Services that start at 11 PM or later on Christmas Eve, or are called midnight Mass.", mid.length + " late services") + MV_SLOT : "") +
    sec("st-c", "Christmas Eve services in every New York city", '<ul class="cg-tr cg-cities">' + cityList + "</ul>", esc(p.cities_note || "") + ".", cities.length + " more cities") +
    adUnit() +
    sec("st-f", "Questions about Christmas Eve in New York", faq.map((q) => "<details open><summary>" + esc(q[0]) + "</summary><p>" + esc(q[1]) + "</p></details>").join(""), "", "") + MV_SLOT +
    '</div><p class="cp-fine">Rally lists every church for free and endorses none. Spotted a change? <a href="/update-christmas-eve-service">Tell us</a>.</p></div>';
  return { block, head: { title, description, canonical: url, jsonld: ld, image: null }, h1, count: { churches: N, services: S } };
}
