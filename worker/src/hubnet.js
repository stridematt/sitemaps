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
    [N.events, "Christmas events", "#city-guides"], [N.cities, "cities", "#other-countries"], [N.countries, "countries", "#other-countries"],
    [N.free, "free events", "#by-kind"], [N.weekend, "this weekend", "#this-weekend"], [N.trains, "Christmas train rides", "/christmas-train-rides"],
    [N.churches, "churches for Christmas Eve", "/christmas-eve-services-near-me"], [N.guides, "fact-checked city guides", "#city-guides"]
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
