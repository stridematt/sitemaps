// City guide pages built from the database (Dec 7 2026), in the church-page design system.
// /christmas-eve-services/<city> and its tradition pages (/christmas-eve-services/<city>-catholic ...) replace the hand-built
// Squarespace body: every confirmed service by time with filters, live streams, every church by borough, the churches that
// have not posted yet, traditions, FAQ, and a full schema graph (CollectionPage, ItemList, Event per service, FAQPage).
import { CHURCH_CSS, fm, esc, miles, ORIGIN, shortName } from "./church-page.js";

export const GUIDE_TRADITIONS = { catholic: "Catholic", episcopal: "Episcopal", baptist: "Baptist", lutheran: "Lutheran", methodist: "Methodist", presbyterian: "Presbyterian", orthodox: "Orthodox" };
const BOROUGH = (loc) => /^(brooklyn)$/i.test(loc || "") ? "Brooklyn" : /^(bronx|the bronx)$/i.test(loc || "") ? "Bronx" : /^(queens|flushing|cambria heights|jamaica|astoria|forest hills|long island city|bayside)$/i.test(loc || "") ? "Queens" : /^(staten island)$/i.test(loc || "") ? "Staten Island" : "Manhattan";
const mins = (t) => { const [h, m] = String(t).split(":").map(Number); return h * 60 + m; };
const list = (a) => a.length <= 1 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1];
const clip = (t, n) => { t = String(t || "").replace(/\s+/g, " ").trim(); return t.length <= n ? t : t.slice(0, n).replace(/\s+\S*$/, "") + "…"; };
const AD = { c: "ca-pub-9969492367151468", s: "8923300643", k: "-hh+z+68-1u-8p" };
const adUnit = (first, n) => '<aside class="cp-ad" aria-label="Advertisement ' + n + '"><small>Advertisement</small>' + (first ? '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + AD.c + '" crossorigin="anonymous"></' + 'script>' : "") + '<ins class="adsbygoogle" style="display:block" data-ad-format="fluid" data-ad-layout-key="' + AD.k + '" data-ad-client="' + AD.c + '" data-ad-slot="' + AD.s + '"></ins><script>(adsbygoogle = window.adsbygoogle || []).push({});</' + "script></aside>";

export const GUIDE_CSS = `.cg .cp-hero{grid-template-columns:1fr}.cg .cp-answer{max-width:62ch}.cg .cg-slots,.cg .cg-day{list-style:none;margin:0;padding:0}.cg .cg-slot{display:grid;grid-template-columns:112px minmax(0,1fr);gap:0 18px;padding:16px 0;border-bottom:1px solid var(--line);margin:0}.cg .cg-slot[hidden]{display:none}.cg .cg-day li{margin:0;padding:0 0 14px}.cg .cg-day li+li{padding-top:14px;border-top:1px dashed var(--line)}.cg .cg-day li:last-child{padding-bottom:0}.cg .cg-n{display:block;font:700 13px/1.3 Nunito,system-ui,sans-serif;color:var(--mut);margin-top:4px;white-space:normal}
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
function apply(f){var n=0;rows.forEach(function(r){var ok=f==='all'||(' '+r.dataset.f+' ').indexOf(' '+f+' ')>-1;r.hidden=!ok;if(ok)n++});[].forEach.call(root.querySelectorAll('.cg-slot'),function(sl){sl.hidden=!sl.querySelector('.cg-day>li:not([hidden])')});parts.forEach(function(p){var ul=p.nextElementSibling;p.hidden=!ul.querySelector('.cg-slot:not([hidden])')});if(none)none.classList.toggle('on',!n);chips.forEach(function(c){c.setAttribute('aria-pressed',c.dataset.filter===f?'true':'false')});var st=root.querySelector('#cg-count');if(st)st.textContent=n+(n===1?' service':' services')+' shown'}
chips.forEach(function(c){c.addEventListener('click',function(){apply(c.dataset.filter)})});})();`;

// input: { city, variant, cityProf, churches, services, watch, checked, assets }
export function renderGuide(input) {
  const { city, variant, cityProf: cp = {}, assets } = input;
  const cityName = cp.crumb_name || city.name;
  const place = city.region === "NY" && /^New York/.test(city.name) ? "NYC" : city.name;
  const path = variant ? variant.path : city.guide_path, url = ORIGIN + path, cityUrl = ORIGIN + city.guide_path;
  const off = input.off || "-05:00", tz = input.tzLabel || "Eastern";
  const checkedLabel = new Date((input.checked || "2026-12-01") + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
  const tradOf = (c) => (c.prof && c.prof.tradition) || GUIDE_TRADITIONS[c.denomination] || (c.denomination ? c.denomination[0].toUpperCase() + c.denomination.slice(1) : "Christian");
  const live = input.churches.filter((c) => c.status === "live");
  const inVariant = (c) => !variant || new RegExp(variant.label, "i").test(tradOf(c));
  const churches = live.filter(inVariant);
  const ids = new Set(churches.map((c) => c.church_id));
  const svcAll = input.services.filter((s) => ids.has(s.church_id));
  const eve = svcAll.filter((s) => s.service_date === "2026-12-24").sort((a, b) => mins(a.start_time) - mins(b.start_time) || a.church_id.localeCompare(b.church_id));
  // Christmas Day: services in the database, else the Dec 25 services each church lists on its own site (profile "also")
  const to24 = (t) => { const m = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(String(t).trim()); if (!m) return null; let h = +m[1] % 12; if (/pm/i.test(m[3])) h += 12; return String(h).padStart(2, "0") + ":" + m[2]; };
  const dayDb = svcAll.filter((s) => s.service_date === "2026-12-25");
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
    return [s.family ? "family" : "", s.candlelight ? "candle" : "", m >= 22 * 60 ? "late" : "", /\bmass\b/i.test(s.title || "") || /catholic/i.test(tradOf(c)) ? "mass" : "", streamed(s) ? "live" : "", lang ? "lang" : "", "b-" + BOROUGH(c.locality).toLowerCase().replace(/\s+/g, "-")].filter(Boolean);
  };
  const first = eve[0], last = eve[eve.length - 1];
  const N = confirmed.length, S = eve.length;
  const noun = isMassPage ? "Masses" : "services", noun1 = isMassPage ? "Mass" : "service";
  const scope = (variant ? variant.label + " " : "") + (N === 1 ? "church" : "churches");

  // ---------- head ----------
  const titleText = variant
    ? (isMassPage ? variant.label + " Christmas Eve Mass Times " + place + " 2026" : variant.label + " Christmas Eve Services " + place + " 2026") + (N ? ": " + N + (N === 1 ? " Church" : " Churches") : "")
    : "Christmas Eve Services & Mass Times " + place + " 2026" + (N ? ": " + N + (N === 1 ? " Church" : " Churches") : "");
  const title = titleText.length <= 60 ? titleText : titleText.replace(/: \d+ Church(es)?$/, "");
  const trad = [eve.some((s) => /midnight/i.test(s.title || "") || mins(s.start_time) >= 23 * 60) ? "midnight " + (isMassPage || variant == null ? "Mass" : noun1) : "", eve.some((s) => s.candlelight) ? "candlelight" : "", eve.some((s) => s.family) ? "family " + noun : ""].filter(Boolean);
  const ft = (t) => fm(t).replace(":00 ", " ");
  let description = N + " " + (variant ? variant.label + " " : "") + place + (N === 1 ? " church has" : " churches have") + " posted 2026 Christmas Eve times: " + S + " " + noun + (first ? ", " + ft(first.start_time) + " to " + ft(last.start_time) : "") + ".";
  for (const x of [trad.length ? list(trad).replace(/^./, (c) => c.toUpperCase()) + "." : "", "Checked " + checkedLabel.replace(/, \d{4}$/, "") + "."]) if (x && (description + " " + x).length <= 155) description += " " + x;
  const h1 = variant ? (isMassPage ? variant.label + " Christmas Eve Mass Times in " + cityName + " (2026)" : variant.label + " Christmas Eve Services in " + cityName + " (2026)") : "Christmas Eve Services in " + cityName + " (2026)";

  // ---------- schedule ----------
  // the borough most services are in (Manhattan for NYC) goes untagged: only the others say where they are
  const bCount = {}; for (const s of eve) { const b = BOROUGH((byId.get(s.church_id) || {}).locality); bCount[b] = (bCount[b] || 0) + 1; }
  const mainB = Object.keys(bCount).sort((x, y) => bCount[y] - bCount[x])[0];
  const tagHtml = (s) => { const c = byId.get(s.church_id) || {}; return [s.family ? '<span class="cp-tag t-fam">Families</span>' : "", s.candlelight ? '<span class="cp-tag t-can">Candlelight</span>' : "", streamed(s) ? '<span class="cp-tag t-live">Streamed</span>' : "", s.language && s.language !== "en" ? '<span class="cp-tag t-lang">' + esc({ es: "Spanish", da: "Danish", de: "German", el: "Greek", ko: "Korean", zh: "Chinese", fr: "French", it: "Italian", pl: "Polish" }[s.language] || s.language) + "</span>" : "", (BOROUGH(c.locality) !== mainB ? '<span class="cp-tag">' + esc(BOROUGH(c.locality)) + "</span>" : "")].join(""); };
  const tm = (s) => '<time datetime="' + s.service_date + "T" + s.start_time + ":00" + off + '">' + fm(s.start_time) + "</time>";
  const row = (s) => { const c = byId.get(s.church_id); return '<li data-f="' + flags(s).join(" ") + '"><div class="cg-w"><b>' + link(c, nmOf(c)) + "</b><span>" + esc(s.title || "Christmas Eve " + noun1) + (s.venue_note ? " · " + esc(clip(s.venue_note, 90)) : "") + '</span><div class="cp-tags">' + tagHtml(s) + "</div></div></li>"; };
  // services at the same time share one time heading (4:00 PM has nine churches in NYC): shorter on a phone, easier to scan
  const slots = (arr) => { const by = []; for (const s of arr) { const g = by.find((x) => x[0] === s.start_time); if (g) g[1].push(s); else by.push([s.start_time, [s]]); } return '<ol class="cg-slots">' + by.map(([, a]) => '<li class="cg-slot"><div class="cg-t">' + tm(a[0]) + (a.length > 1 ? '<span class="cg-n">' + a.length + " " + (isMassPage ? "Masses" : "churches") + "</span>" : "") + '</div><ul class="cg-day">' + a.map(row).join("") + "</ul></li>").join("") + "</ol>"; };
  const parts = [["Morning and midday", 0, 13 * 60], ["Afternoon", 13 * 60, 17 * 60], ["Evening", 17 * 60, 22 * 60], ["Late night", 22 * 60, 24 * 60]];
  const schedule = parts.map(([lab, a, b]) => { const r = eve.filter((s) => mins(s.start_time) >= a && mins(s.start_time) < b); return r.length ? '<h3 class="cg-part">' + lab + "</h3>" + slots(r) : ""; }).join("");
  const has = (f) => eve.some((s) => flags(s).includes(f));
  const boroughs = [...new Set(eve.map((s) => BOROUGH((byId.get(s.church_id) || {}).locality)))];
  const chipDefs = [["all", "All " + S], has("family") ? ["family", "Families"] : null, has("candle") ? ["candle", "Candlelight"] : null, has("late") ? ["late", "10 PM or later"] : null, !isMassPage && has("mass") ? ["mass", "Mass"] : null, has("live") ? ["live", "Streamed"] : null, has("lang") ? ["lang", "Not in English"] : null, ...(boroughs.length > 1 ? boroughs.map((b) => ["b-" + b.toLowerCase().replace(/\s+/g, "-"), b]) : [])].filter(Boolean);
  const chips = '<div class="cp-chips cg-chips" role="group" aria-label="Filter the services">' + chipDefs.map((c, i) => '<button type="button" class="cp-chip" data-filter="' + c[0] + '" aria-pressed="' + (i ? "false" : "true") + '">' + esc(c[1]) + "</button>").join("") + '</div><p class="cg-count" id="cg-count" role="status" aria-live="polite">' + S + " " + (S === 1 ? noun1 : noun) + " shown</p>";

  // ---------- churches by borough ----------
  const timesOf = (c) => eve.filter((s) => s.church_id === c.church_id).map((s) => fm(s.start_time));
  const card = (c) => { const t = timesOf(c), p = c.prof || {}; return '<li class="cg-card' + (t.length ? "" : " cg-pend") + '"><h3>' + link(c, dn(c.name)) + "</h3><p>" + esc(tradOf(c)) + (p.area || c.area ? " · " + esc(p.area || c.area) : "") + '</p><p class="cg-ct">' + (t.length ? esc(t.join(" · ")) : '<span class="cp-vh">2026 times not posted yet</span>') + "</p>" + (c.street ? "<p>" + esc(c.street) + "</p>" : "") + (!c.page_path && c.website ? '<p><a href="' + esc(c.website) + '" target="_blank" rel="noopener nofollow">Church website</a></p>' : "") + "</li>"; };
  const bOrder = ["Manhattan", "Brooklyn", "Queens", "Bronx", "Staten Island"];
  const byB = (arr) => bOrder.map((b) => [b, arr.filter((c) => BOROUGH(c.locality) === b).sort((x, y) => (x.short_name || x.name).localeCompare(y.short_name || y.name))]).filter((x) => x[1].length);
  const dir = byB(confirmed).map(([b, a]) => '<h3 class="cg-bor">' + esc(b) + " <span class=\"cp-tease\">(" + a.length + ")</span></h3><ul class=\"cg-cards\">" + a.map(card).join("") + "</ul>").join("");
  const pend = notYet.length ? '<ul class="cg-cards">' + notYet.sort((x, y) => x.name.localeCompare(y.name)).map(card).join("") + "</ul>" : "";

  // ---------- traditions ----------
  const tCount = {}; for (const c of confirmed) { const t = tradOf(c); tCount[t] = (tCount[t] || 0) + 1; }
  const tPages = (input.variantPaths || {});
  const trads = Object.entries(tCount).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([t, n]) => { const key = Object.keys(GUIDE_TRADITIONS).find((k) => GUIDE_TRADITIONS[k] === t); const href = key && tPages[key]; return "<li>" + (href && href !== path ? '<a href="' + esc(href) + '">' + esc(t) + "<span>" + n + "</span></a>" : '<a href="#cg-s">' + esc(t) + "<span>" + n + "</span></a>") + "</li>"; }).join("");

  // ---------- FAQ ----------
  const fam = eve.filter((s) => s.family), cand = eve.filter((s) => s.candlelight), lateS = eve.filter((s) => mins(s.start_time) >= 23 * 60 || /midnight/i.test(s.title || "")), str = eve.filter(streamed), langS = eve.filter((s) => s.language && s.language !== "en");
  const named = (arr, n) => list([...new Set(arr.map((s) => nmOf(byId.get(s.church_id)) + " at " + fm(s.start_time)))].slice(0, n || 5));
  const faq = [
    ["What time are " + (isMassPage ? variant.label + " Christmas Eve Masses" : "Christmas Eve services") + " in " + cityName + " in 2026?", first ? N + " " + scope + (N === 1 ? " has" : " have") + " posted " + S + " " + noun + " for Thursday, December 24, 2026, from " + fm(first.start_time) + " to " + fm(last.start_time) + " " + tz + ". The full list by time is on this page." : "No church on this page has posted its 2026 times yet."],
    lateS.length ? ["Is there a midnight " + (isMassPage || !variant ? "Mass" : noun1) + " in " + cityName + "?", "The latest are " + named(lateS) + ". Most \"midnight\" services begin between 10:30 and 11 PM."] : null,
    fam.length ? ["Which Christmas Eve " + noun + " are best for young children?", fam.length + " are marked for families, mostly in the afternoon: " + named(fam, 6) + "."] : null,
    cand.length ? ["Where is there a candlelight " + noun1 + "?", named(cand, 6) + "."] : null,
    str.length ? ["Can I watch a Christmas Eve " + noun1 + " online?", str.length + " " + (str.length === 1 ? noun1 + " is" : noun + " are") + " streamed: " + named(str, 6) + ". The watch section above plays them on the night."] : null,
    langS.length ? ["Are there Christmas Eve " + noun + " in other languages?", named(langS) + "."] : null,
    notYet.length ? ["Why do some churches have no times?", notYet.length + " " + (notYet.length === 1 ? "church has" : "churches have") + " not posted 2026 times yet. They are listed with their websites, and their times go on this page as soon as they are posted on the church's own site."] : null,
    ["Where do these times come from?", "Every time is from the church's own website or calendar, checked " + checkedLabel + ". Rally lists churches for free and endorses none."],
  ].filter(Boolean);

  // ---------- schema ----------
  const svcId = (s) => cityUrl + "#svc-" + s.church_id + "-" + s.service_date.slice(5) + "-" + s.start_time.replace(":", "");
  const addrOf = (c) => ({ "@type": "PostalAddress", streetAddress: c.street, addressLocality: c.locality, addressRegion: c.region, postalCode: c.postal_code, addressCountry: "US" });
  const placeOf = (c) => ({ "@type": "Church", name: c.name, address: addrOf(c), ...(c.lat != null ? { geo: { "@type": "GeoCoordinates", latitude: c.lat, longitude: c.lng } } : {}) });
  const img = input.image || "https://res.cloudinary.com/hxoymedx/image/fetch/f_auto,q_auto,c_limit,w_1200/https%3A%2F%2Fimages.squarespace-cdn.com%2Fcontent%2Fv1%2F6219161966192064132104f7%2Fb740cd99-6841-44bd-b93f-b850393c1e6a%2FRally%2BTakes%2Bthe%2BTrain_TitlePage.png";
  const events = eve.concat(dayDb).map((s) => { const c = byId.get(s.church_id); const n = { "@type": "Event", "@id": svcId(s), name: (s.service_date === "2026-12-25" ? "Christmas Day " : "Christmas Eve ") + (s.title || noun1) + ", " + c.name, startDate: s.service_date + "T" + s.start_time + ":00" + off };
    if (s.end_time) n.endDate = s.service_date + "T" + s.end_time + ":00" + off;
    Object.assign(n, { eventStatus: "https://schema.org/EventScheduled", eventAttendanceMode: streamed(s) ? "https://schema.org/MixedEventAttendanceMode" : "https://schema.org/OfflineEventAttendanceMode", location: placeOf(c), image: [img], description: (s.title || noun1) + " at " + c.name + ", " + [c.street, c.locality].filter(Boolean).join(", ") + ". Time from the church's own site, checked " + checkedLabel + ".", organizer: { "@type": "Church", name: c.name, ...(c.website ? { url: c.website } : {}) }, performer: { "@type": "PerformingGroup", name: c.name }, url: c.page_path ? ORIGIN + c.page_path : url, isPartOf: { "@id": url + "#page" } });
    return n; });
  const crumbs = [["Home", ORIGIN + "/"], ["Christmas Eve services", ORIGIN + "/christmas-eve-services-near-me"], ["United States", ORIGIN + "/christmas-eve-services/united-states"], ["New York", ORIGIN + "/christmas-eve-services/new-york"], [cityName, cityUrl]].concat(variant ? [[variant.label, url]] : []);
  const graph = [
    { "@type": "CollectionPage", "@id": url + "#page", url, name: title, description, inLanguage: "en", dateModified: input.checked, primaryImageOfPage: { "@type": "ImageObject", url: img }, breadcrumb: { "@id": url + "#crumbs" }, mainEntity: { "@id": url + "#list" }, isPartOf: { "@type": "WebSite", name: "Rally Takes the Train", url: ORIGIN } },
    { "@type": "BreadcrumbList", "@id": url + "#crumbs", itemListElement: crumbs.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x[0], item: x[1] })) },
    { "@type": "ItemList", "@id": url + "#list", name: h1, numberOfItems: churches.length, itemListOrder: "https://schema.org/ItemListOrderAscending", itemListElement: confirmed.concat(notYet).map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, url: c.page_path ? ORIGIN + c.page_path : c.website || url })) },
    ...events,
    { "@type": "FAQPage", "@id": url + "#faq", mainEntity: faq.map((q) => ({ "@type": "Question", name: q[0], acceptedAnswer: { "@type": "Answer", text: q[1] } })) },
  ];
  const ld = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");

  // ---------- page ----------
  const sec = (id, t, inner, lead, tease, open) => '<details class="cp-sec"' + (open ? " open" : "") + '><summary><div class="cp-sh"><h2 id="' + id + '">' + esc(t) + "</h2>" + (tease ? '<p class="cp-tease">' + esc(tease) + "</p>" : "") + "</div></summary>" + (lead ? '<p class="cp-lead">' + lead + "</p>" : "") + inner + "</details>";
  const ev = (cp.events || []).slice(0, 4).map((e) => '<li><a href="' + esc(e.url) + '"><span class="cp-pill">' + esc(e.tag || "Event") + "</span><b>" + esc(e.title) + "</b><span>" + esc(e.when || "") + "</span></a></li>").join("");
  const tr = (cp.trains || []).slice(0, 2).map((t) => '<li><a href="' + esc(t.url) + '"><span class="cp-pill t">Train</span><b>' + esc(t.title) + "</b></a></li>").join("");
  const hubs = (cp.hubs || []).map((h) => '<a class="cp-link" href="' + esc(h.url) + '">' + esc(h.label) + "</a>").join("");
  const otherVariants = Object.entries(tPages).filter(([, p]) => p !== path).map(([k, p]) => '<a class="cp-link" href="' + esc(p) + '">' + esc(GUIDE_TRADITIONS[k]) + " services in " + esc(place) + "</a>").join("") + (variant ? '<a class="cp-link" href="' + esc(city.guide_path) + '">Every church in ' + esc(place) + "</a>" : "");
  const block = '<script type="application/ld+json">' + ld + "</script>" +
    (assets && assets.css ? '<link rel="stylesheet" href="' + assets.css + '">' : "<style>" + CHURCH_CSS + "</style>") + "<style>" + GUIDE_CSS + "</style>" +
    '<div class="cp cg" id="c3v2"><header class="cp-hero"><div><nav class="cp-crumbs" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li><a href="/christmas-eve-services-near-me">Christmas Eve</a></li>' + (variant ? '<li><a href="' + esc(city.guide_path) + '">' + esc(cityName) + "</a></li>" : "") + '<li><span aria-current="page">' + esc(variant ? variant.label : cityName) + "</span></li></ol></nav>" +
    '<p class="cp-eye" style="margin-top:14px">Thu, Dec 24, 2026 · ' + N + " " + esc(scope) + " confirmed</p>" +
    '<p class="cp-h1 cp-vh" aria-hidden="true">' + esc(h1) + "</p>" +
    '<p class="cp-answer"><b>' + N + " " + esc(scope) + "</b> in " + esc(cityName) + (N === 1 ? " has" : " have") + " confirmed 2026 Christmas Eve times: <b>" + S + " " + noun + "</b>" + (first ? " from " + fm(first.start_time) + " to " + fm(last.start_time) + " " + esc(tz) : "") + "." + (notYet.length ? " " + notYet.length + " more have not posted yet and are listed below." : "") + "</p>" +
    '<p class="cp-verify">Every time is from the church\'s own site · checked ' + esc(checkedLabel) + "</p>" +
    '<div class="cp-cta"><a class="cp-link p" href="#cg-t">See every ' + noun1 + " by time</a>" + (input.watch ? '<a class="cp-link" href="#c2w">Watch live on Christmas Eve</a>' : "") + '<a class="cp-link" href="#cg-c">Churches by neighborhood</a></div></div></header>' +
    '<nav class="cp-jump" aria-label="On this page"><a href="#cg-t">Times</a>' + (input.watch ? '<a href="#c2w">Watch</a>' : "") + (day.length ? '<a href="#cg-d">Christmas Day</a>' : "") + '<a href="#cg-c">Churches</a>' + (notYet.length ? '<a href="#cg-n">Not posted yet</a>' : "") + '<a href="#cg-f">FAQ</a></nav>' +
    '<div class="cp-main">' +
    sec("cg-t", "Every Christmas Eve " + noun1 + " in " + place + ", by time", chips + schedule + '<p class="cg-none">No ' + noun + " match that filter.</p>", "Thursday, December 24, 2026, in " + esc(tz) + " time. Tap a filter to narrow the list.", "", true) +
    adUnit(true, 1) +
    (input.watch ? input.watch.html : "") +
    (day.length ? sec("cg-d", "Christmas Day " + noun + " in " + place, slots(day), "", "Friday, December 25: " + day.length + " listed") : "") +
    sec("cg-c", (variant ? variant.label + " churches" : "Churches") + " in " + place + " by neighborhood", dir, "Tap a church for its page: every service, how to get there, and what to expect.", confirmed.length + " with confirmed times") +
    adUnit(false, 2) +
    (pend ? sec("cg-n", "Not posted yet", pend, "These churches usually hold Christmas Eve services but have not published 2026 times. Their own sites are the place to check.", notYet.length + " churches") : "") +
    (trads && !variant ? sec("cg-s", "By tradition", '<ul class="cg-tr">' + trads + "</ul>", "", Object.keys(tCount).length + " traditions") : "") +
    ((ev || tr) ? sec("cg-e", "Christmas in " + place + " beyond church", '<div class="cp-two cp-more">' + (ev ? '<div><ul class="cp-near cp-evl">' + ev + "</ul></div>" : "") + (tr ? '<div><ul class="cp-near cp-evl">' + tr + "</ul></div>" : "") + '</div><p class="cp-links" style="margin-top:14px">' + hubs + "</p>", "", "") : "") +
    sec("cg-f", "Questions about Christmas Eve in " + place, faq.map((q) => "<details><summary>" + esc(q[0]) + "</summary><p>" + esc(q[1]) + "</p></details>").join(""), "", clip(faq[1] ? faq[1][0] : faq[0][0], 80)) +
    adUnit(false, 3) +
    (otherVariants ? '<p class="cp-links" style="margin:22px 0 0">' + otherVariants + "</p>" : "") +
    '</div><p class="cp-fine">Rally lists every church for free and endorses none. Spotted a change? <a href="/update-christmas-eve-service?city=' + esc(city.city_id) + '">Tell us</a>.</p></div>' +
    "<script>" + GUIDE_JS + "</" + "script>";
  return { block, head: { title, description, canonical: url, jsonld: ld, image: img }, h1, count: { churches: churches.length, confirmed: N, services: S } };
}
