/* Dec 3 2026 (Matt: "how can we use this page and schema to tell Google, AI engines, etc. the level of depth of this
   event network, to make it rank for people searching for Christmas events?"). One set of live numbers (the events
   database through getLive, the train list, the Christmas Eve counts, this weekend from the events database), shown
   and stated the same way everywhere:
   1. hubNumbersHtml: a "by the numbers" line in the hub's header, each number linking its section or hub.
   2. hubWeekendHtml: "Happening this weekend", real events (pages Google may index) in the biggest cities.
   3. hubNetworkLd: a Dataset node for the directory (each count a PropertyValue), the weekend ItemList (the same events
      as the visible list) and the CollectionPage pointing at both.
   4. networkLine: one line on the Christmas train and Christmas Eve hubs with the same numbers, linking back.
   5. llmsNetwork: the same numbers as a short section of llms.txt / llms-full.txt. */
const RTT = "https://www.rallytakesthetrain.com";
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONL = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const f = (n) => Number(n || 0).toLocaleString("en-US");
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const dt = (d) => { const t = new Date(d + "T12:00:00Z"); return isNaN(t) ? d : `${WD[t.getUTCDay()]}, ${MON[t.getUTCMonth()]} ${t.getUTCDate()}`; };
const long = (d) => { const t = new Date(d + "T12:00:00Z"); return isNaN(t) ? d : `${MONL[t.getUTCMonth()]} ${t.getUTCDate()}, ${t.getUTCFullYear()}`; };

// N: { day, wk: [sat, sun], events, cities, countries, free, weekend, trains, trainStates, churches, eveCities, guides, list: [...] }
export function netOk(N) { return !!(N && N.events > 1000 && N.cities > 100 && N.countries > 5); }

export function hubNumbersHtml(N) {
  if (!netOk(N)) return "";
  const it = [
    [N.events, "Christmas events", "#find"], [N.cities, "cities", "#other-countries"], [N.countries, "countries", "#other-countries"],
    [N.free, "free events", "/christmas-events-for-kids?f=1#find"], [N.weekend, "on this weekend", "/christmas-events-for-kids?w=wk#find"], [N.trains, "Christmas train rides", "/christmas-train-rides"],
    [N.churches, "churches with Christmas Eve times", "/christmas-eve-services-near-me"], [N.guides, "in-depth city guides", "#city-guides"]
  ].filter((x) => x[0] > 0);
  return `<div class="xn-num" id="by-the-numbers"><h2 class="rtt-sr">Rally's Christmas network by the numbers</h2><ul class="xn-num__l" role="list">`
    + it.map(([n, l, u]) => `<li><a href="${u}"><b>${f(n)}</b> ${esc(l)}</a></li>`).join("")
    + `</ul><p class="xn-num__u">Updated <time datetime="${N.day}">${long(N.day)}</time> from our events database, several times a day.</p></div>`;
}
export const HUB_NUM_CSS = `<style id="xn-num-css">.xn-num{margin:14px 0 6px}.xn-num__l{list-style:none!important;margin:0!important;padding:0!important;display:flex;flex-wrap:wrap;gap:6px 16px}.xn-num__l li{margin:0!important;padding:0!important}.xn-num__l li::before{display:none!important}.xn-num__l a{color:rgba(255,255,255,.86)!important;text-decoration:none!important;font:600 15px/1.5 "Nunito",sans-serif;white-space:nowrap}.xn-num__l a:hover{color:#fff!important;text-decoration:underline!important}.xn-num__l b{color:#f3d27a;font-weight:800}.xn-num__u{margin:6px 0 0!important;color:rgba(255,255,255,.6)!important;font:600 13px/1.4 "Nunito",sans-serif!important}
.xn-wk{margin:0 0 22px!important}.xn-wk__l{list-style:none!important;margin:8px 0 10px!important;padding:0!important;columns:3 260px;column-gap:24px}.xn-wk__l li{break-inside:avoid;margin:0 0 10px!important;padding:0!important}.xn-wk__l li::before{display:none!important}.xn-wk__l a{color:#b8443a!important;font:800 16px/1.35 "Nunito",sans-serif;text-decoration:underline;text-underline-offset:2px}.xn-wk__l span{display:block;color:#5f5650;font:600 14px/1.4 "Nunito",sans-serif}.xn-wk__go{border:1px solid rgba(43,38,34,.2);background:#fff;border-radius:999px;padding:10px 16px;font:800 15px/1 "Nunito",sans-serif;color:#2b2622;cursor:pointer}</style>`;

export function hubWeekendHtml(N) {
  if (!netOk(N) || !N.list || N.list.length < 4) return "";
  const days = N.wk.length > 1 ? `${dt(N.wk[0]).split(", ")[1]} and ${dt(N.wk[1]).split(" ").pop()}` : dt(N.wk[0]);
  return `<section class="rtt-hx__sec xn-wk" id="this-weekend" aria-labelledby="xn-wk-h"><p class="rtt-hx__eb">This weekend</p><h2 class="rtt-hx__h" id="xn-wk-h">Christmas events this weekend, ${esc(days)}</h2>`
    + `<p class="rtt-hx__p">${f(N.weekend)} Christmas events are on this weekend. A few in the biggest cities we cover:</p><ul class="xn-wk__l" role="list">`
    + N.list.map((e) => `<li><a href="/christmas-events/${esc(e.slug)}">${esc(e.name)}</a><span>${esc(e.city)}${e.st ? ", " + esc(e.st) : ""} · ${esc(e.s === e.e ? dt(e.s) : dt(e.s < N.wk[0] ? N.wk[0] : e.s) + " to " + dt(e.e).split(", ")[1])}${e.free ? " · Free" : ""}</span></li>`).join("")
    + `</ul><p class="rtt-hx__p"><button type="button" class="xn-wk__go" data-xn-wk-go>Show this weekend near me</button></p></section>`;
}
// the button sets the search's When to This weekend and goes to it (the search script owns the rest)
export const HUB_WK_JS = `<script data-cfasync="false" id="xn-wk-js">document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("[data-xn-wk-go]");if(!b)return;var w=document.querySelector('[data-xn-w="wk"]'),f=document.getElementById("find");if(w&&w.getAttribute("aria-pressed")!=="true")w.click();if(f)f.scrollIntoView({behavior:"smooth",block:"start"});try{if(window.gtag)window.gtag("event","hub_weekend_go",{});}catch(x){}});</script>`;

export function hubNetworkLd(html, N) {
  if (!netOk(N)) return html;
  return String(html).replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (all, o, js, c) => {
    if (!js.includes('"CollectionPage"') || !js.includes("/christmas-events-for-kids#page")) return all;
    let J; try { J = JSON.parse(js); } catch (e) { return all; }
    const g = Array.isArray(J["@graph"]) ? J["@graph"] : null; if (!g) return all;
    const pg = g.find((x) => x && x["@type"] === "CollectionPage" && String(x["@id"] || "").endsWith("/christmas-events-for-kids#page")); if (!pg) return all;
    const id = RTT + "/christmas-events-for-kids#directory", wid = RTT + "/christmas-events-for-kids#this-weekend";
    const pv = (name, value, unitText) => ({ "@type": "PropertyValue", name, value, ...(unitText ? { unitText } : {}) });
    const ds = { "@type": "Dataset", "@id": id, name: "Rally Takes the Train Christmas events directory, 2026",
      description: `${f(N.events)} Christmas events for kids, families and couples in ${f(N.cities)} cities across ${f(N.countries)} countries, ${f(N.free)} of them free, with ${f(N.trains)} Christmas train rides and Christmas Eve service listings at ${f(N.churches)} churches. Each event has its dates, times, price and a link to the host's own page, checked against that page.`,
      url: RTT + "/christmas-events-for-kids", isAccessibleForFree: true, inLanguage: "en", dateModified: N.day,
      temporalCoverage: "2026-11-01/2027-01-06", keywords: ["Christmas events", "Christmas events near me", "Christmas events for kids", "Santa visits", "Christmas lights", "Christmas parades", "Christmas markets", "Christmas train rides", "Christmas Eve services"],
      creator: [{ "@id": RTT + "/#kelsey" }, { "@id": RTT + "/#matt" }], publisher: { "@id": RTT + "/#org" },
      distribution: [{ "@type": "DataDownload", encodingFormat: "text/markdown", contentUrl: RTT + "/christmas-events-for-kids.md" }, { "@type": "DataDownload", encodingFormat: "text/plain", contentUrl: RTT + "/llms.txt" }],
      variableMeasured: [pv("Christmas events", N.events), pv("Cities with events", N.cities), pv("Countries with events", N.countries), pv("Free events", N.free),
        pv(`Events this weekend (${N.wk.join(" to ")})`, N.weekend), pv("Christmas train rides", N.trains), pv("Churches with Christmas Eve listings", N.churches), pv("Fact-checked city guides", N.guides)].filter((x) => x.value > 0) };
    for (let i = g.length - 1; i >= 0; i--) if (g[i] && (g[i]["@id"] === id || g[i]["@id"] === wid)) g.splice(i, 1);
    g.push(ds);
    // the publisher, stated with what it covers (merges with the site's own #org node by @id)
    if (!g.some((x) => x && x["@id"] === RTT + "/#org")) g.push({ "@type": "Organization", "@id": RTT + "/#org", name: "Rally Takes the Train", url: RTT + "/",
      knowsAbout: ["Christmas events for kids", "Christmas events near me", "Santa visits", "Christmas light displays", "Christmas parades", "Christmas markets", "Christmas train rides", "Christmas Eve church services", "Train travel with kids"] });
    if (!g.some((x) => x && x["@id"] === RTT + "/#matt")) g.push({ "@type": "Person", "@id": RTT + "/#matt", name: "Matthew Cecil", alternateName: "Matt Cecil", url: RTT + "/our-story" });
    if (N.list && N.list.length >= 4) g.push({ "@type": "ItemList", "@id": wid, name: `Christmas events this weekend (${N.wk.join(" to ")})`, numberOfItems: N.list.length,
      itemListElement: N.list.map((e, i) => ({ "@type": "ListItem", position: i + 1, url: RTT + "/christmas-events/" + e.slug, name: e.name })) });
    pg.isBasedOn = { "@id": id };
    const sl = Array.isArray(pg.significantLink) ? pg.significantLink : pg.significantLink ? [pg.significantLink] : [];
    if (!sl.includes(RTT + "/christmas-live-around-the-world")) pg.significantLink = sl.concat(RTT + "/christmas-live-around-the-world");
    const hp = Array.isArray(pg.hasPart) ? pg.hasPart : pg.hasPart ? [pg.hasPart] : [];
    if (N.list && N.list.length >= 4 && !hp.some((x) => x && x["@id"] === wid)) hp.push({ "@id": wid });
    if (hp.length) pg.hasPart = hp;
    pg.dateModified = pg.dateModified && pg.dateModified > N.day ? pg.dateModified : N.day;
    return o + JSON.stringify(J).replace(/<\//g, "<\\/") + c;
  });
}

export function networkLine(N) {
  if (!netOk(N)) return "";
  return `<aside class="rtt-net" aria-label="Rally's Christmas network" style="box-sizing:border-box;max-width:1080px;margin:28px auto;padding:16px 20px;border-radius:16px;background:#fbf8f2;border:1px solid rgba(43,38,34,.08);color:#2b2622;font:600 15px/1.6 'Nunito',sans-serif;text-align:center">Part of Rally&rsquo;s Christmas network: <a href="/christmas-events-for-kids" style="color:#b8443a">${f(N.events)} Christmas events</a> in ${f(N.cities)} cities across ${f(N.countries)} countries, <a href="/christmas-train-rides" style="color:#b8443a">${f(N.trains)} Christmas train rides</a> and <a href="/christmas-eve-services-near-me" style="color:#b8443a">Christmas Eve times at ${f(N.churches)} churches</a>. Updated ${esc(long(N.day))}.</aside>`;
}

function netBlock(N) {
  return `## Christmas network by the numbers (updated ${long(N.day)})\n\n`
    + `- ${f(N.events)} Christmas events for kids, families and couples in ${f(N.cities)} cities across ${f(N.countries)} countries, ${f(N.free)} of them free: ${RTT}/christmas-events-for-kids\n`
    + (N.weekend ? `- ${f(N.weekend)} Christmas events this weekend (${N.wk.join(" to ")})\n` : "")
    + `- ${f(N.guides)} fact-checked flagship city guides (dates, prices and host links checked on each host's own page)\n`
    + (N.trains ? `- ${f(N.trains)} Christmas train rides${N.trainStates ? ` in ${N.trainStates} states` : ""}: ${RTT}/christmas-train-rides\n` : "")
    + (N.churches ? `- Christmas Eve service listings at ${f(N.churches)} churches${N.eveCities ? ` in ${f(N.eveCities)} cities` : ""}: ${RTT}/christmas-eve-services-near-me\n` : "")
    + `- Christmas Live: short videos of tree lightings, markets, parades and Santa filmed this week in cities around the world, on a live globe: ${RTT}/christmas-live-around-the-world\n`
    + `- How it is organized: country guides, state guides, city guides, then one page per event; Christmas trains by state and ride; Christmas Eve services by country, city, denomination and church.\n`
    + `- How events are checked: ${RTT}/how-we-verify-christmas-events\n`
    + `- Plain-text copy of the events hub with this weekend's events: ${RTT}/christmas-events-for-kids.md\n\n`;
}
export function llmsNetwork(t, N) {
  if (!netOk(N) || !t || t.includes("## Christmas network by the numbers")) return t;
  const block = netBlock(N);
  const at = t.indexOf("\nA full index of every page is below.");
  if (at > 0) return t.slice(0, at + 1) + block + t.slice(at + 1);
  const k = t.indexOf("\n## ");
  return k > 0 ? t.slice(0, k + 1) + block + t.slice(k + 1) : t + "\n" + block;
}

// pure: weekend rows from the events database to a short list, one per city, biggest cities first, indexable pages only
export function netWeekendPick(rows, isIndexable, max = 12) {
  const seen = new Set(), cities = new Set(), out = [];
  for (const r of rows || []) {
    if (!r || !r.slug || seen.has(r.slug)) continue; seen.add(r.slug);
    const ck = (r.city || "") + "|" + (r.st || "");
    if (cities.has(ck) || (isIndexable && !isIndexable(r.slug))) continue;
    cities.add(ck); out.push({ slug: r.slug, name: r.name, city: r.city || "", st: r.st || "", s: r.s, e: r.e, free: r.free ? 1 : 0 });
    if (out.length >= max) break;
  }
  return out;
}

// the hub as plain text for AI readers (/christmas-events-for-kids.md): the same numbers, this weekend, the three hubs
export function hubMd(N) {
  if (!netOk(N)) return "";
  const L = [`# Christmas events for kids near you, 2026`, ``,
    `Rally Takes the Train lists ${f(N.events)} Christmas events for kids, families and couples in ${f(N.cities)} cities across ${f(N.countries)} countries, ${f(N.free)} of them free. Each event has its dates, times, price and a link to the host's own page. Updated ${long(N.day)}.`, ``,
    `Web page: ${RTT}/christmas-events-for-kids`, ``, netBlock(N).trim()];
  if (N.list && N.list.length) {
    L.push(``, `## Christmas events this weekend (${N.wk.join(" to ")})`, ``);
    for (const e of N.list) L.push(`- [${e.name}](${RTT}/christmas-events/${e.slug}), ${e.city}${e.st ? ", " + e.st : ""}, ${e.s === e.e ? long(e.s) : long(e.s) + " to " + long(e.e)}${e.free ? ", free" : ""}`);
  }
  L.push(``, `## Find more`, ``, `- Christmas events by city, state and country: ${RTT}/christmas-events-for-kids`, `- Christmas train rides: ${RTT}/christmas-train-rides`, `- Christmas Eve services near you: ${RTT}/christmas-eve-services-near-me`, `- Every page on the site: ${RTT}/llms.txt`, ``);
  return L.join("\n");
}

/* Dec 4 2026 (Matt: "make the copy SEO next level, and so that literally anyone could understand what to do here").
   The hub's words, in one place: what the page is, what to do (type your town, pick a day or a kind, open an event),
   and the same numbers everywhere. Each change is skipped when its old text is not there, so an origin edit never breaks
   the page. Runs on the hub only, after the healer (so it has the last word) and before the scripts move to files. */
const SD = (d) => { const t = new Date(d + "T12:00:00Z"); return isNaN(t) ? d : `${MON[t.getUTCMonth()]} ${t.getUTCDate()}`; };
export const HUB_HOW_CSS = `<style id="xn-how-css">.xn-how{list-style:none!important;margin:12px 0 4px!important;padding:0!important;display:flex;flex-wrap:wrap;gap:6px 18px;counter-reset:xh}.xn-how li{margin:0!important;padding:0 0 0 30px!important;position:relative;font:600 15px/1.45 "Nunito",sans-serif;color:inherit;counter-increment:xh}.xn-how li::before{content:counter(xh)!important;display:flex!important;align-items:center;justify-content:center;position:absolute;left:0;top:0;width:22px;height:22px;border-radius:50%;background:#b8443a;color:#fff;font:800 13px/1 "Nunito",sans-serif}.xn-how b{font-weight:800}</style>`;
export function hubFaqAdds(N) {
  const out = [];
  if (N.weekend) out.push(["What Christmas events are on this weekend near me?",
    `Type your town in the search box at the top of this page, then tap This weekend. You will see what is on near you on Saturday and Sunday, closest first, with times and prices. This weekend (${SD(N.wk[0])}${N.wk[1] ? " and " + SD(N.wk[1]).split(" ")[1] : ""}) the guide has ${f(N.weekend)} Christmas events.`]);
  if (N.free) out.push(["Are there free Christmas events near me?",
    `Yes. ${f(N.free)} of the ${f(N.events)} Christmas events in the guide are free: tree lightings, parades, library story times, light walks and many Santa visits. Type your town at the top of this page and tap Free to see only the free ones near you.`]);
  out.push(["Can I watch Christmas events live online?",
    "Yes. Christmas Live shows short videos of tree lightings, Christmas markets, parades and Santa visits from cities around the world, filmed this week by the people who run them. It is free and needs no sign-up: open it on Rally's globe, then tap any city to watch."]);
  return out;
}
const Q1 = "Where can I find Christmas events near me for kids, families and couples?";
const A1 = "Type your town, city, state or ZIP code in the search box at the top of this page, or tap Near me. You will see the Christmas events closest to you first. Tap a day (Today, This weekend) or a kind of event (Santa, Lights, Free) to narrow the list, then open any event for its time, price and a link to the host's own page. You can also choose your country from the menu or tap a light on the world map.";
/* Dec 4 2026 (Matt: "optimize the SEO title and description for today and this weekend searches, with the exact dates,
   for max conversion"). The dates are U.S. Eastern days, like the rest of the hub's numbers.
   Fri: "Christmas Events Near Me Today & This Weekend: Dec 4 to 6"; Sat: "... Today & Tomorrow: Dec 5 & 6";
   Sun: "... Today, Sunday Dec 6"; Mon to Thu: "... This Weekend, Dec 12 & 13 (and Today)". */
const WDL = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const dd = (d) => new Date(d + "T12:00:00Z");
export function hubSeo(N) {
  const t = dd(N.day), wd = t.getUTCDay(), w0 = N.wk[0], w1 = N.wk[N.wk.length - 1];
  const mo = MON[t.getUTCMonth()], dn = (d) => dd(d).getUTCDate(), md = (d) => `${MON[dd(d).getUTCMonth()]} ${dn(d)}`;
  const same = dd(w1).getUTCMonth() === t.getUTCMonth();
  const D = (d) => `${md(d)}`, today = `${WDL[wd].slice(0, 3)}, ${mo} ${t.getUTCDate()}`, nT = N.today ? f(N.today) + " " : "", nW = N.weekend ? f(N.weekend) + " " : "";
  const w1s = same ? String(dn(w1)) : md(w1);
  let title, lead;
  if (wd === 5) { title = `Christmas Events Near Me Today & This Weekend: ${mo} ${t.getUTCDate()} to ${w1s}`; lead = `${nT}Christmas events near you today (${today}) and ${nW}this weekend (${D(w0)} and ${w1s})`; }
  else if (wd === 6) { title = `Christmas Events Near Me Today & Tomorrow: ${mo} ${t.getUTCDate()} & ${w1s}`; lead = `${nW}Christmas events near you this weekend: today (${today}) and tomorrow (Sun, ${md(w1)})`; }
  else if (wd === 0) { title = `Christmas Events Near Me Today, Sunday ${mo} ${t.getUTCDate()}`; lead = `${nT}Christmas events near you today (${today})`; }
  else { const s1 = dd(w0).getUTCMonth() === dd(w1).getUTCMonth() ? dn(w1) : md(w1); title = `Christmas Events Near Me This Weekend, ${D(w0)} & ${s1}`; lead = `${nW}Christmas events near you this weekend (Sat, ${D(w0)} and Sun, ${md(w1)}) and ${nT}today (${today})`; }
  let desc = `${lead}: Santa visits, tree lightings, light shows and markets, with times, prices and what's free.`;
  if (desc.length > 158) desc = `${lead}: Santa, tree lightings, lights and markets, with times and prices.`;
  if (desc.length > 158) desc = `${lead}: Santa, lights and markets, with times and prices.`;
  return { title, desc };
}
/* Dec 4 2026 (Matt: "update all the flagship guides to be optimized for this weekend's traffic"): the same idea for a
   city guide, with the guide's own counts (its agenda: events on today, on this weekend and free this weekend).
   Sat: "Christmas Events in Houston Today & Tomorrow: Dec 5 & 6"; Sun: "... Today, Sunday Dec 6"; every other day:
   "Christmas Events in Houston This Weekend: Dec 5 & 6" (the description adds today's count). */
export function citySeo(c) {
  /* Dec 5 2026 (Matt: "use super metrics to optimize the seo titles and descriptions for all flagship guides to
     maximize ctrs for this weekend"). Search Console, flagship guides, Nov 29 to Dec 5: "christmas activities near me"
     202 impressions at 3% CTR and "christmas activities" 100 at 3%, against "christmas events near me" 200 at 12.5%;
     "things to do" queries click well (27%) and "for kids", "today", "tomorrow", "parades" and "free" recur. The old
     titles never said "activities", so the title now carries "Events & Activities" (city first when the long form
     does not fit 60 characters) and the description opens with the count, the exact dates and "things to do",
     then names kids, parades and free. */
  const t = dd(c.day), wd = t.getUTCDay(), wk = c.wk || [], w0 = wk[0], w1 = wk[wk.length - 1];
  const mo = MON[t.getUTCMonth()], dn = (d) => dd(d).getUTCDate(), md = (d) => `${MON[dd(d).getUTCMonth()]} ${dn(d)}`;
  const pair = w0 && w1 && w0 !== w1 ? `${md(w0)} & ${dd(w0).getUTCMonth() === dd(w1).getUTCMonth() ? dn(w1) : md(w1)}` : w0 ? md(w0) : "";
  const today = `${WDL[wd].slice(0, 3)}, ${mo} ${t.getUTCDate()}`, C = c.city;
  const N = (n, w) => (n ? `${f(n)} Christmas ${w}` : `Christmas ${w}`);
  const fit = (xs) => xs.find((x) => x.length <= 60) || xs[xs.length - 1];
  const fr = c.free ? `, ${f(c.free)} free` : "";
  let title, lead;
  if (wd === 6 && w0 === c.day) {
    title = fit([`Christmas Events & Activities in ${C} Today & Tomorrow`, `${C} Christmas Events & Activities Today & Tomorrow`, `${C} Christmas Activities Today & Tomorrow`, `${C} Christmas Events Today & Tomorrow: ${pair}`, `${C} Christmas Events: ${pair}`]);
    lead = `${N(c.weekend, "events and things to do")} in ${C} today (${today}) and tomorrow (Sun, ${md(w1)})${fr}`;
  } else if (wd === 0) {
    title = fit([`Christmas Events & Activities in ${C} Today, Sunday ${mo} ${t.getUTCDate()}`, `${C} Christmas Events & Activities Today, ${mo} ${t.getUTCDate()}`, `${C} Christmas Events Today, ${mo} ${t.getUTCDate()}`]);
    lead = `${N(c.today, "events and things to do")} in ${C} today (${today})${fr}`;
  } else {
    /* Dec 8 2026 (Search Console, the 23 guides without a weekend page, Nov 24 to Dec 7): "today" searches click best
       (5.6% CTR, 3.9% across all guides) and "events" and "activities" lead the impressions, so a weekday title with
       events on today says "Today & This Weekend", as the weekend pages do. c.mk: the Frankfurt guide, whose
       searches are "christmas market" (69% of its impressions), names the market first. */
    const mk = c.mk ? "Christmas Market & Events" : "Christmas Events & Activities";
    title = fit([...(c.today ? [`${C} ${mk} Today & This Weekend`, `${mk} in ${C} Today & This Weekend`, `${C} Christmas Events Today & This Weekend`] : []), ...(c.mk ? [`${C} ${mk} This Weekend: ${pair}`, `${C} ${mk} This Weekend`] : []), `Christmas Events & Activities in ${C} This Weekend: ${pair}`, `${C} Christmas Events & Activities This Weekend: ${pair}`, `${C} Christmas Events & Activities This Weekend`, `${C} Christmas Events This Weekend: ${pair}`, `${C} Christmas Events: ${pair}`]);
    lead = `${N(c.weekend, "events and things to do")} in ${C} this weekend (${pair})${fr}${c.today ? `, plus ${f(c.today)} today` : ""}`;
  }
  /* Dec 6 2026: a guide with its own big events (c.hl: Canada and the UK) names them in place of the generic line */
  const hl = c.hl || [], hlist = (xs) => xs.length < 2 ? xs.join("") : xs.slice(0, -1).join(", ") + " and " + xs[xs.length - 1];
  if (hl.length >= 2) { const hs = []; for (let k = Math.min(4, hl.length); k >= 2; k--) hs.push(`${lead.replace(/, plus [\d,]+ today$/, "")}: ${hlist(hl.slice(0, k))}.`); const hit = hs.find((x) => x.length <= 158); if (hit) return { title, desc: hit }; }
  const ds = [". Santa, parades, light shows and markets for kids, with times and prices.", ". Santa, parades and lights for kids, with times and prices.", ". Santa, parades and lights, with times and prices.", ". Santa, parades and lights for kids.", "."].map((x) => lead + x);
  return { title, desc: ds.find((x) => x.length <= 158) || ds[ds.length - 1] };
}
/* Dec 6 2026 (Matt: "optimize these pages for seo titles and descriptions", UK flagships): British dates ("Sunday
   6 December", "12 and 13 December"), "for kids" up front (the UK guides' Search Console queries are "christmas events
   for kids manchester", "christmas events belfast", "exeter winter wonderland 2026"), and the description names the
   city's own big events that are on (c.hl, from UK_SEO_HL in index.js, already filtered to this week) instead of the
   American "parades, light shows" line. */
export function ukCitySeo(c) {
  const t = dd(c.day), wd = t.getUTCDay(), wk = c.wk || [], w0 = wk[0], w1 = wk[wk.length - 1], C = c.city;
  const dn = (d) => dd(d).getUTCDate(), mL = (d) => MONL[dd(d).getUTCMonth()], mS = (d) => MON[dd(d).getUTCMonth()];
  const same = w0 && w1 && dd(w0).getUTCMonth() === dd(w1).getUTCMonth();
  const pairL = !w0 ? "" : w0 === w1 ? `${dn(w0)} ${mL(w0)}` : same ? `${dn(w0)} and ${dn(w1)} ${mL(w1)}` : `${dn(w0)} ${mL(w0)} and ${dn(w1)} ${mL(w1)}`;
  const pairS = !w0 ? "" : w0 === w1 ? `${dn(w0)} ${mS(w0)}` : same ? `${dn(w0)} and ${dn(w1)} ${mS(w1)}` : `${dn(w0)} ${mS(w0)} and ${dn(w1)} ${mS(w1)}`;
  const fit = (xs) => xs.find((x) => x.length <= 60) || xs[xs.length - 1];
  const N = (n) => (n ? `${f(n)} Christmas events for kids` : "Christmas events for kids"), fr = c.free ? `, ${f(c.free)} free` : "";
  let title, lead;
  if (wd === 6 && w0 === c.day) {
    title = fit([`Christmas Events for Kids in ${C} Today and Tomorrow`, `Christmas Events in ${C} This Weekend, ${pairL}`, `Christmas Events in ${C} This Weekend, ${pairS}`, `${C} Christmas Events This Weekend, ${pairS}`, `${C} Christmas Events, ${pairS}`]);
    lead = `${N(c.weekend)} in ${C} today and tomorrow (${pairL})${fr}`;
  } else if (wd === 0) {
    const d = `${dn(c.day)} ${mL(c.day)}`;
    title = fit([`Christmas Events for Kids in ${C} Today, Sunday ${d}`, `Christmas Events in ${C} Today, Sunday ${d}`, `${C} Christmas Events Today, Sunday ${d}`, `${C} Christmas Events Today, ${dn(c.day)} ${mS(c.day)}`]);
    lead = `${N(c.today)} in ${C} today (Sunday ${d})${fr}`;
  } else {
    // Dec 8 2026 (Search Console): "today" clicks best across the guides, so a weekday with events on today says
    // "Today and This Weekend" (with "for Kids", the UK guides' own searches, when it fits)
    title = fit([...(c.today ? [`Christmas Events for Kids in ${C} Today and This Weekend`, `Christmas Events in ${C} Today and This Weekend`] : []), `Christmas Events for Kids in ${C} This Weekend, ${pairS}`, `Christmas Events in ${C} This Weekend, ${pairL}`, `Christmas Events in ${C} This Weekend, ${pairS}`, `${C} Christmas Events This Weekend, ${pairS}`, `${C} Christmas Events, ${pairS}`]);
    lead = `${N(c.weekend)} in ${C} this weekend (${pairL})${fr}`;
  }
  const hl = c.hl || [], list = (xs) => xs.length < 2 ? xs.join("") : xs.slice(0, -1).join(", ") + " and " + xs[xs.length - 1];
  const ds = [];
  for (let k = Math.min(4, hl.length); k >= 2; k--) ds.push(`${lead}: ${list(hl.slice(0, k))}.`);
  ds.push(`${lead}, with times and prices.`, `${lead}.`);
  return { title, desc: ds.find((x) => x.length <= 158) || ds[ds.length - 1] };
}
/* Dec 4 2026 (Matt: "drive this weekend SEO title and descriptions with dates", French Paris guide): the same weekend
   title and description in French, the way people in France search ("que faire à Paris ce week-end avec les enfants").
   Fri to Thu: "Noël à Paris ce week-end (5 et 6 décembre) : sorties enfants"; Sat: "... aujourd’hui et demain (5 et 6
   décembre)"; Sun: "... aujourd’hui, dimanche 6 décembre". aV is "à Paris" (frA). Non-breaking spaces before : and ?. */
const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
export function frCitySeo(c) {
  const nb = (x) => x.replace(/ ([:?;!])/g, " $1");
  const t = dd(c.day), wd = t.getUTCDay(), wk = c.wk || [], w0 = wk[0], w1 = wk[wk.length - 1];
  const dn = (d) => { const n = dd(d).getUTCDate(); return n === 1 ? "1er" : String(n); }, md = (d) => `${dn(d)} ${MOIS[dd(d).getUTCMonth()]}`;
  const pair = w0 && w1 && w0 !== w1 ? (dd(w0).getUTCMonth() === dd(w1).getUTCMonth() ? `${dn(w0)} et ${md(w1)}` : `${md(w0)} et ${md(w1)}`) : w0 ? md(w0) : "";
  const pairJ = w0 && w1 && w0 !== w1 ? `samedi ${dd(w0).getUTCMonth() === dd(w1).getUTCMonth() ? dn(w0) : md(w0)} et dimanche ${md(w1)}` : w0 ? `${JOURS[dd(w0).getUTCDay()]} ${md(w0)}` : "";
  const S = (n) => (n === 1 ? "1 sortie" : `${f(n)} sorties`), G = (n) => (n === 1 ? "1 gratuite" : `${f(n)} gratuites`);
  const fit = (xs, L) => xs.find((x) => x.length <= L) || xs[xs.length - 1];
  const aV = c.aV, V = c.city;
  let title, lead;
  if (wd === 6 && w0 === c.day) {
    title = fit([`Noël ${aV} aujourd’hui et demain (${pair}) : sorties enfants`, `Noël ${aV} aujourd’hui et demain (${pair})`, `Noël ${aV} : ${pair}`], 60);
    lead = `Que faire ${aV} ce week-end avec les enfants ? ${c.weekend ? S(c.weekend) + " de Noël" : "Les sorties de Noël"} aujourd’hui et demain (${pairJ})${c.free ? `, dont ${G(c.free)}` : ""}`;
  } else if (wd === 0) {
    title = fit([`Noël ${aV} aujourd’hui, dimanche ${md(c.day)} : sorties enfants`, `Noël ${aV} aujourd’hui, dimanche ${md(c.day)}`, `Noël ${aV} : dimanche ${md(c.day)}`], 60);
    lead = `Que faire ${aV} aujourd’hui avec les enfants ? ${c.today ? S(c.today) + " de Noël" : "Les sorties de Noël"} ce dimanche ${md(c.day)}${c.free ? `, dont ${G(c.free)}` : ""}`;
  } else {
    title = fit([`Noël ${aV} ce week-end (${pair}) : sorties enfants`, `Noël ${aV} ce week-end (${pair})`, `Noël ${aV} : ${pair}`], 60);
    lead = `Que faire ${aV} ce week-end avec les enfants ? ${c.weekend ? S(c.weekend) + " de Noël" : "Les sorties de Noël"} ${pairJ}${c.free ? `, dont ${G(c.free)}` : ""}${c.today ? `, et ${S(c.today)} aujourd’hui` : ""}`;
  }
  const ds = [`${lead} : marchés, spectacles, patinoires et Père Noël, avec horaires et prix.`, `${lead} : marchés, spectacles et Père Noël, avec horaires et prix.`, `${lead}, avec horaires et prix.`, `${lead}.`];
  return { title: nb(title), desc: nb(ds.find((x) => x.length <= 158) || ds[ds.length - 1]) };
}
/* Dec 4 2026: the German flagship (Frankfurt) gets this weekend's dates in its title and description, the way people in
   Germany search ("Weihnachten Frankfurt dieses Wochenende", "was ist heute los in Frankfurt mit Kindern"). */
const DMON = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
export function deCitySeo(c) {
  const t = dd(c.day), wd = t.getUTCDay(), wk = c.wk || [], w0 = wk[0], w1 = wk[wk.length - 1];
  const md = (d) => `${dd(d).getUTCDate()}. ${DMON[dd(d).getUTCMonth()]}`;
  const pair = w0 && w1 && w0 !== w1 ? (dd(w0).getUTCMonth() === dd(w1).getUTCMonth() ? `${dd(w0).getUTCDate()}. und ${md(w1)}` : `${md(w0)} und ${md(w1)}`) : w0 ? md(w0) : "";
  const T = (n) => (n === 1 ? "1 Weihnachtstermin" : `${f(n)} Weihnachtstermine`), G = (n) => (n === 1 ? "1 kostenlos" : `${f(n)} kostenlos`);
  const fit = (xs, L) => xs.find((x) => x.length <= L) || xs[xs.length - 1];
  const V = c.city;
  let title, lead;
  if (wd === 6 && w0 === c.day) {
    title = fit([`Weihnachten in ${V} heute und morgen (${pair}) mit Kindern`, `Weihnachten in ${V} heute und morgen (${pair})`, `Weihnachten in ${V}: ${pair}`], 60);
    lead = `Was ist heute und morgen in ${V} mit Kindern los? ${c.weekend ? T(c.weekend) : "Weihnachtstermine"} am ${pair}${c.free ? `, davon ${G(c.free)}` : ""}`;
  } else if (wd === 0) {
    title = fit([`Weihnachten in ${V} heute, Sonntag, ${md(c.day)}, mit Kindern`, `Weihnachten in ${V} heute, Sonntag, ${md(c.day)}`, `Weihnachten in ${V}: ${md(c.day)}`], 60);
    lead = `Was ist heute in ${V} mit Kindern los? ${c.today ? T(c.today) : "Weihnachtstermine"} am Sonntag, ${md(c.day)}${c.free ? `, davon ${G(c.free)}` : ""}`;
  } else {
    title = fit([`Weihnachten in ${V} am Wochenende (${pair}) mit Kindern`, `Weihnachten in ${V} am Wochenende (${pair})`, `Weihnachten in ${V}: ${pair}`], 60);
    lead = `Was ist am Wochenende in ${V} mit Kindern los? ${c.weekend ? T(c.weekend) : "Weihnachtstermine"} am ${pair}${c.free ? `, davon ${G(c.free)}` : ""}${c.today ? `, und ${T(c.today)} heute` : ""}`;
  }
  const ds = [`${lead}: Weihnachtsmarkt, Nikolaus, Theater und Weihnachtszüge, mit Zeiten und Preisen.`, `${lead}: Weihnachtsmarkt, Nikolaus und Theater, mit Zeiten und Preisen.`, `${lead}, mit Zeiten und Preisen.`, `${lead}.`];
  return { title, desc: ds.find((x) => x.length <= 158) || ds[ds.length - 1] };
}
export function seoSwap(html, seo) {
  let out = String(html);
  out = out.replace(/<title>[^<]*<\/title>/, `<title>${esc(seo.title)}</title>`);
  out = out.replace(/(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*(")/g, (_, a, b) => a + esc(seo.title) + b);
  out = out.replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*(")/g, (_, a, b) => a + esc(seo.desc) + b);
  /* Dec 7 2026: Squarespace's head microdata (itemprop name and description) kept the post's own SEO fields, so a guide
     whose weekend page had moved still said "Today & Weekend" there (Houston). They follow the title and description
     now; head only, so itemprops in the page body are left alone. */
  const h = out.indexOf("</head>");
  if (h > 0) out = out.slice(0, h).replace(/(<meta itemprop="name" content=")[^"]*(")/g, (_, a, b) => a + esc(seo.title) + b)
    .replace(/(<meta itemprop="description" content=")[^"]*(")/g, (_, a, b) => a + esc(seo.desc) + b) + out.slice(h);
  return out;
}
export function hubCopy(html, N) {
  if (!netOk(N) || html.includes('id="xn-how-css"')) return html;
  let out = String(html);
  const day = SD(N.day);
  // search result snippet: what you get, then the numbers (155 characters or fewer)
  // the search result: today and this weekend with their exact dates (hubSeo)
  const seo = hubSeo(N), desc = seo.desc;
  out = out.replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*(")/g, (_, a, b) => a + esc(desc) + b);
  out = out.replace(/<title>[^<]*<\/title>/, `<title>${esc(seo.title)}</title>`);
  out = out.replace(/(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*(")/g, (_, a, b) => a + esc(seo.title) + b);
  // the header: what this is, and what to do
  out = out.replace(/<p class="rtt-lp__eyebrow">[^<]*(?:<[^/][^>]*>[^<]*<\/[a-z]+>[^<]*)*<\/p>/, `<p class="rtt-lp__eyebrow">Christmas 2026 · Updated ${day} · Every event checked on the host&rsquo;s own page</p>`);
  out = out.replace(/<p class="rtt-lp__lede">[\s\S]*?<\/p>/, `<p class="rtt-lp__lede">Type your town below to see the Christmas events near you: Santa visits, tree lightings, Christmas markets, light shows, parades and The Nutcracker. ${f(N.events)} events in ${f(N.cities)} cities across ${f(N.countries)} countries, each with the date, time, price and a link to the host. ${f(N.free)} of them are free.</p>`);
  // the search box: plain words, and three steps under it
  out = out.replace('<label class="xn-label" for="xn-q">Where in the world are you celebrating?</label>', '<label class="xn-label" for="xn-q">Where are you celebrating Christmas?</label>');
  out = out.replace('placeholder="City, state or country"', 'placeholder="Town, city, state or ZIP code"');
  out = out.replace(/(<ul class="xn-hints" id="xn-hints"[\s\S]*?<\/ul>)/, `$1<ol class="xn-how" aria-label="How to find Christmas events near you"><li><b>Type your town</b> or ZIP code, or tap Near me.</li><li><b>Pick a day or a kind</b>: Today, This weekend, Santa, Lights, Free.</li><li><b>Open an event</b> for its time, price and the host&rsquo;s link.</li></ol>`);
  // the results heading before a search (and the script's own copy, so clearing the search shows it again)
  const sub = `${f(N.events)} Christmas events in ${f(N.cities)} cities. Type your town above or tap Near me to see the closest first, or browse every country below.`;
  out = out.replace(/(<h2 class="xn-res__h" id="xn-head"[^>]*>)Christmas around the world(<\/h2>)/, "$1Christmas events near you$2");
  out = out.replace(/(<p class="xn-res__sub" id="xn-sub">)[\s\S]*?(<\/p>)/, (_, a, b) => a + sub + b);
  out = out.replace(/setHead\('Christmas around the world', [^;]*?\);/g, () => `setHead('Christmas events near you', ${JSON.stringify(sub)});`);
  // events by kind: one set of numbers on the page, and what tapping does
  out = out.replace(/(<p class="rtt-hx__p">)[\d,]+ events confirmed for 2026, [\d,]+ of them free\. Pick what you're in the mood for, then search your city: every city guide can filter by kind\.(<\/p>)/,
    (_, a, b) => `${a}Not sure what to look for? Tap a kind of event, then type your town, and we show only that kind near you. ${f(N.free)} of the ${f(N.events)} events are free.${b}`);
  out = out.replace(/(<button type="button" class="xn-map__near" data-xn-near>(?:<svg[\s\S]*?<\/svg>)?)Find guides near me(<\/button>)/, "$1Find events near me$2");
  // questions: the first answer says exactly what to do; two more for this weekend and free, on the page and in the FAQPage
  const adds = hubFaqAdds(N);
  out = out.replace(/(<details><summary>Where can I find Christmas events near me for kids, families and couples\?<\/summary><p>)[\s\S]*?(<\/p><\/details>)/, (_, a, b) =>
    a + esc(A1).replace(/Near me/, "<strong>Near me</strong>") + b + adds.filter(([q]) => !out.includes(`<summary>${q}</summary>`)).map(([q, a2]) => `<details><summary>${esc(q)}</summary><p>${esc(a2).replace("Christmas Live", '<a href="/christmas-live-around-the-world" data-rtt-live-cta="hub_faq">Christmas Live</a>')}</p></details>`).join(""));
  out = out.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (all, o, js, c) => {
    if (!js.includes('"FAQPage"') || !js.includes(Q1)) return all;
    let J; try { J = JSON.parse(js); } catch (e) { return all; }
    const g = Array.isArray(J["@graph"]) ? J["@graph"] : [J], fq = g.find((x) => x && x["@type"] === "FAQPage"); if (!fq || !Array.isArray(fq.mainEntity)) return all;
    const i = fq.mainEntity.findIndex((q) => q && q.name === Q1); if (i < 0) return all;
    fq.mainEntity[i].acceptedAnswer = { "@type": "Answer", text: A1 };
    const have = new Set(fq.mainEntity.map((q) => q && q.name));
    fq.mainEntity.splice(i + 1, 0, ...adds.filter(([q]) => !have.has(q)).map(([q, a2]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a2 } })));
    return o + JSON.stringify(J).replace(/<\//g, "<\\/") + c;
  });
  const h = out.indexOf("</head>"); if (h > 0) out = out.slice(0, h) + HUB_HOW_CSS + out.slice(h);
  return out;
}

/* Dec 4 2026 (Matt: "only show 3 and then have a collapsible teaser to see more, to drive engagement and clicks without
   scrolling"). On the hub: Popular around the world, Cities with the most events (a country's view), Confirmed 2026
   events, Events coming soon, City guides in <state>, and Happening today show their first 3 rows and a "Show 9 more"
   button. Dec 9 2026: so does the weekend section's city by city list (index.js wkHubLinks), 93 links that had
   been one long sentence. The other rows stay in the page (links Google still reads), only folded. Lists redrawn by the search are
   folded again. */
export const HUB_MORE_CSS = `<style id="xn-more-css">.xn-cut{display:none!important}.xn-morebtn{display:flex;align-items:center;justify-content:center;gap:12px;width:100%;margin:12px 0 20px;padding:14px 18px;border:2px solid #b8443a;border-radius:18px;background:#fff;color:#b8443a;font:800 16px/1.25 "Nunito",system-ui,sans-serif;cursor:pointer;box-shadow:0 10px 22px -16px rgba(184,68,58,.7);transition:transform .15s,box-shadow .15s,background .15s}.xn-morebtn:hover{background:#fff7f5;transform:translateY(-1px);box-shadow:0 14px 26px -16px rgba(184,68,58,.8)}.xn-morebtn:focus-visible{outline:3px solid #2b2622;outline-offset:2px}.xn-morebtn .xn-morebtn__a{display:inline-flex;align-items:center;justify-content:center;flex:none;width:30px;height:30px;border-radius:50%;background:#b8443a;color:#fff;font-size:13px}@media (prefers-reduced-motion:no-preference){.xn-morebtn[aria-expanded="false"] .xn-morebtn__a{animation:xnMoreNudge 2.4s ease-in-out 1.2s 2}}@keyframes xnMoreNudge{0%,100%{transform:translateY(0)}50%{transform:translateY(3px)}}.xn-morebtn__m{display:flex;flex-direction:column;align-items:center;gap:2px;text-align:center}.xn-morebtn b{color:#b8443a}.xn-morebtn small{display:block;font-weight:700;font-size:13.5px;color:#6b625b}.xn-morebtn .xn-morebtn__a{transition:transform .2s}.xn-morebtn[aria-expanded="true"] .xn-morebtn__a{transform:rotate(180deg)}</style>`;
export const HUB_MORE_JS = `<script data-cfasync="false" id="xn-more-js">(function(w,d){
var DESC={"Popular around the world":"The world\u2019s best-known Christmas cities","Newly updated and fact-checked city guides":"Every city guide we fact-checked this week","Cities with the most events":"The cities with the most Christmas events","Confirmed 2026 events":"Every city with confirmed 2026 events","Events coming soon":"Cities whose events open soon","City guides in":"Every city guide in this state","happening_today":"Everything else on today near you","fact_checked":"Every city guide we fact-checked this week","trains":"More Christmas trains running this weekend","kinds":"Santa, markets, shows, free events and date nights","states":"Every state with an in-depth city guide","rally":"Christmas Eve tracker, train rides, gift guides, coloring pages and more","weekend":"More Christmas events on this weekend in big cities","wkcities":"Saturday and Sunday in your city"};
var SHOW=3,HEADS=/^(Popular around the world|Cities with the most events|Confirmed 2026 events|Events coming soon|City guides in)/;
function fold(ul,noun,where){if(!ul||ul.__xnMore)return;var rows=[].slice.call(ul.children).filter(function(x){return x.tagName==="LI"});if(rows.length<=SHOW+1)return;ul.__xnMore=1;
var hid=rows.slice(SHOW);hid.forEach(function(x){x.classList.add("xn-cut")});
var names=hid.slice(0,2).map(function(li){var a=li.querySelector(".xn-row__n,.rtt-tr__nm,.rtt-hx__kh,.xn-cg__st,.xn-card__h,.rtt-wkc__n")||li.querySelector("a");return a?String(a.textContent||"").replace(/\\s+/g," ").trim().slice(0,28):""}).filter(Boolean);
var b=d.createElement("button");b.type="button";b.className="xn-morebtn";b.setAttribute("aria-expanded","false");
var ds=DESC[where]||"",nm=names.join(", ").replace(/[<&]/g,"");
var lab=function(open){return open?'<span class="xn-morebtn__m">Show fewer</span> <span class="xn-morebtn__a" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span>':'<span class="xn-morebtn__m"><b>Show '+hid.length+' more '+noun+'</b>'+(ds||nm?'<small>'+(ds?ds+(nm?': ':''):'')+(nm?nm+' and more':'')+'</small>':'')+'</span> <span class="xn-morebtn__a" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span>'};
b.innerHTML=lab(false);
b.addEventListener("click",function(){var open=b.getAttribute("aria-expanded")!=="true";hid.forEach(function(x){x.classList.toggle("xn-cut",!open)});b.setAttribute("aria-expanded",String(open));b.innerHTML=lab(open);
if(!open){var top=ul.getBoundingClientRect().top;if(top<0)ul.scrollIntoView({block:"start",behavior:"smooth"})}
try{w.gtag&&w.gtag("event","hub_list_more",{list:where,open:open?1:0,n:hid.length})}catch(e){}});
ul.parentNode.insertBefore(b,ul.nextSibling)}
function scan(){var o=d.getElementById("xn-out");if(o)[].forEach.call(o.querySelectorAll("h3.xn-grp"),function(h){var t=String(h.textContent||"").trim(),m=t.match(HEADS);if(!m)return;var ul=h.nextElementSibling;if(ul&&ul.tagName==="UL")fold(ul,"cities",m[1])});
var now=d.querySelector("[data-tr-now-list]");if(now)fold(now,"events on today","happening_today");
var au=d.querySelector("section.xn-aud");if(au&&au.nextElementSibling&&au.nextElementSibling.tagName==="UL")fold(au.nextElementSibling,"cities","fact_checked");
[["ul.rtt-tr__list[data-tr-list]","Christmas train rides","trains"],["ul.rtt-hx__kinds","kinds of events","kinds"],["#city-guides ul.xn-cg","states","states"],["ul.xn-mgrid","ways to celebrate with Rally","rally"],["ul.xn-wk__l","events this weekend","weekend"],["ul.rtt-wkc__l","cities this weekend","wkcities"]].forEach(function(x){var u=d.querySelector(x[0]);if(u)fold(u,x[1],x[2])})}
var tm=0;function soon(){clearTimeout(tm);tm=setTimeout(scan,60)}
function start(){scan();if(!w.MutationObserver)return;var o=d.getElementById("xn-out");if(o)new MutationObserver(soon).observe(o,{childList:true,subtree:true});var nw=d.querySelector("[data-tr-now]");if(nw)new MutationObserver(soon).observe(nw,{childList:true,subtree:true})}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",start);else start();
})(window,document);</script>`;
