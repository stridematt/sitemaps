/* Dec 24 2026 (Matt: "optimize this page for ads and design", /kirchen-in-deutschland/kirche-bredenfelde-woldegk-ot-bredenfelde-de):
   a German church page in the New York design, in German, with six Mediavine slots between its sections.

   The old page said 16:30 at Kirche Bredenfelde. The parish calendar (read Dec 24 2026, German time) puts that service in
   the church in Hinrichshagen, and lists nothing on Dec 24 in Bredenfelde's own church. So the page now leads with that.

   PAGES holds one entry per church, every fact with the page it came from (sources). Everything else on this
   template keeps the old design until it has an entry. A page whose markup is not the expected one is left alone.
   In the pages that link to a corrected church (its small-towns list, churches nearby), linkFix sets the place right too.
   test/kirchen.test.mjs, docs/christmas-eve-services-system.md */
import { CHURCH_CSS, MV_SLOT, FONTS_URL } from "./church-page.js";
import { applyChurchPage } from "./church-edge.js";
import { kirchenTimes } from "./kirchen-times.js";

const ORIGIN = "https://www.rallytakesthetrain.com";
const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const DIR = "/kirchen-in-deutschland/";
const CAL = "https://www.kirche-mv.de/bredenfelde/gottesdienste-und-veranstaltungen";
const TOWN = "https://www.amt.windmuehlenstadt-woldegk.de/";
const WIKI = "https://de.wikipedia.org/wiki/Dorfkirche_Bredenfelde_(Woldegk)";
const thumb = (p, f, w) => `https://upload.wikimedia.org/wikipedia/commons/thumb/${p}/${f}/${w}px-${f}`;

export const PAGES = {
  "kirche-bredenfelde-woldegk-ot-bredenfelde-de": {
    name: "Kirche Bredenfelde", checked: "2026-12-24", checkedLabel: "24. Dezember 2026",
    title: "Kirche Bredenfelde bei Woldegk: Heiligabend 2026",
    h1: "Heiligabend 2026 in der Kirchengemeinde Bredenfelde bei Woldegk",
    description: "Heiligabend 2026 in der Kirchengemeinde Bredenfelde: 14:00 Uhr Krippenspiel in Cantnitz, 16:30 Uhr Christvesper in Hinrichshagen. In Bredenfelde selbst steht nichts im Kalender.",
    crumbs: [["Start", "/"], ["Deutschland", "/gottesdienste-heiligabend-deutschland/deutschland"], ["Mecklenburg-Vorpommern", "/gottesdienste-heiligabend-deutschland/mecklenburg-vorpommern"]],
    eye: "Do., 24. Dezember 2026 · Evangelisch-lutherisch",
    sub: "Bredenfelde, 17348 Woldegk, Mecklenburg-Vorpommern",
    answer: "Die Gemeinde feiert um <b>14:00 Uhr in Cantnitz</b> und um <b>16:30 Uhr in Hinrichshagen</b>. In der Kirche Bredenfelde selbst steht an Heiligabend kein Gottesdienst im Gemeindekalender.",
    fix: "Bis zum 24. Dezember stand hier 16:30 Uhr in Bredenfelde. Das war falsch: Diese Christvesper ist in Hinrichshagen.",
    source: { label: "kirche-mv.de", url: CAL },
    photo: { src: thumb("8/84", "Bredenfelde_Kirche_2011-03-07_279.JPG", 500), big: thumb("8/84", "Bredenfelde_Kirche_2011-03-07_279.JPG", 960), w: 500, h: 375, alt: "Feldsteinkirche Bredenfelde mit Backsteinturm, von Südosten gesehen", by: "Niteshift", lic: "CC BY-SA 3.0", licUrl: "https://creativecommons.org/licenses/by-sa/3.0/deed.de", page: "https://commons.wikimedia.org/wiki/File:Bredenfelde_Kirche_2011-03-07_279.JPG" },
    services: [
      { d: "2026-12-24", t: "14:00", e: "15:00", n: "Andacht mit Krippenspiel", at: "Kirche Cantnitz", street: "Strelitzer Straße", post: "17258", town: "Feldberger Seenlandschaft OT Cantnitz", note: "Der Termin mit Krippenspiel, also der naheliegende für Familien mit Kindern.", kids: 1 },
      { d: "2026-12-24", t: "16:30", e: "17:30", n: "Christvesper", at: "Kirche Hinrichshagen", street: "Kirchgasse", post: "17348", town: "Woldegk OT Hinrichshagen", note: "Der Gottesdienst am späten Nachmittag, wenn es draußen schon dunkel ist." }
    ],
    later: [
      { d: "2026-12-31", t: "16:00", e: "17:00", n: "Andacht zum Jahresschluss", at: "Gemeindehaus Bredenfelde", street: "Am Presterpohl 4", post: "17348", town: "Woldegk", day: "Do., 31. Dezember", note: "Dieser Termin ist in Bredenfelde selbst." },
      { d: "2027-01-03", t: "17:00", e: "18:00", n: "Lichtergottesdienst", at: "Kirche Krumbeck", street: "An der Kirche", post: "17258", town: "Feldberger Seenlandschaft OT Krumbeck", day: "So., 3. Januar 2027", note: "Gottesdienst zum Jahresbeginn im Kerzenschein." }
    ],
    host: { title: "Die Kirche in Hinrichshagen, 16:30 Uhr", paras: [
      "Wer am Nachmittag zur Christvesper kommt, steht vor einer Dorfkirche aus dem 15. Jahrhundert, gemauert aus unregelmäßigen Findlingen. Ihr Turm beginnt quadratisch, wird oben achteckig und war lange als schiefer Turm von Hinrichshagen bekannt. Nach der Sanierung wurde er im Mai 2001 neu eingeweiht.",
      "Drinnen lohnt sich der Blick nach vorn und nach oben: ein Flügelaltar aus der Zeit um 1500, eine Renaissancekanzel von 1611 bis 1616 und ein Bronzeleuchter aus dem 17. Jahrhundert. Die Orgel baute Grüneberg aus Stettin 1901.",
      "Gegenüber steht das alte Pfarrhaus. Dort richtete Pastor Philipp Wilhelm Prozell 1848 die erste Wetterstation Mecklenburgs ein."
    ], src: [["Stadt Woldegk", TOWN + "kirche-hinrichshagen/"]] },
    story: { title: "Was die Kirche Bredenfelde besonders macht", paras: [
      "Die Feldsteinkirche ist rund 700 Jahre alt. Die Quellen nennen das Ende des 13. oder die erste Hälfte des 14. Jahrhunderts. Drei schmale Fenster sitzen hinter dem Altar, und das Backsteingeschoss des Turms kam erst 1864 dazu.",
      "Ihr Schatz ist der geschnitzte Altar, entstanden um 1480 bis 1500: in der Mitte die Kreuzigung mit Maria und Johannes, in den Flügeln die zwölf Apostel. Unter der Kanzel aus dem 18. Jahrhundert steht statt einer Säule eine mittelalterliche Maria mit Kind und trägt sie bis heute.",
      "Die kleine Sauer-Orgel mit sechs Registern stammt von 1967 und kam 2008 hierher. Im Sommer ist die Kirche zur Besichtigung offen."
    ], src: [["Stadt Woldegk", TOWN + "kirche-bredenfelde/"], ["Wikipedia", WIKI]],
      photo: { src: thumb("4/41", "Altar_Bredenfelde.jpg", 500), w: 500, h: 667, alt: "Geschnitzter Flügelaltar in der Kirche Bredenfelde mit Kreuzigung und Aposteln", by: "Elias Weißhaar", lic: "CC BY-SA 4.0", licUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.de", page: "https://commons.wikimedia.org/wiki/File:Altar_Bredenfelde.jpg" } },
    church: { street: "Strelitzer Straße", post: "17348", town: "Woldegk OT Bredenfelde", lat: 53.420059, lng: 13.427548 },
    parish: { name: "Ev.-Luth. Kirchengemeinde Bredenfelde", addr: "Am Presterpohl 4, 17348 Woldegk", person: "Pastorin Manuela Markowsky", tel: "03964 210236", mail: "bredenfelde@elkm.de", url: "https://www.kirche-mv.de/bredenfelde", also: "Zur Gemeinde gehören die Kirchen in Ballin, Bredenfelde, Cantnitz, Grauenhagen, Hinrichshagen, Krumbeck, Lichtenberg und Rehberg und die Kapelle in Wrechen." },
    near: [
      ["13:30 Uhr", "Dorfkirche Kreckow", "Christvesper · Kreckow 32, Groß Miltzow", DIR + "dorfkirche-kreckow-gro-miltzow-ot-kreckow-de"],
      ["14:00 Uhr", "Dorfkirche Neetzka", "Christvesper · Dorfstraße 30, Neetzka", DIR + "dorfkirche-neetzka-de"],
      ["14:00 Uhr", "Versöhnungskirche Rattey", "Christvesper · 17349 Rattey", DIR + "versohnungskirche-rattey-de"],
      ["15:00 Uhr", "St. Petri Woldegk", "Christvesper mit Krippenspiel · Goldberg, Woldegk", DIR + "st-petri-kirche-woldegk-de"]
    ],
    nearSrc: ["Kirchengemeinde Woldegk", "https://www.kirche-mv.de/woldegk/gottesdienste-und-veranstaltungen"],
    links: [["Kleinere Orte in Mecklenburg-Vorpommern", DIR + "kleinere-orte-mecklenburg-vorpommern"], ["Heiligabend in Burg Stargard", "/gottesdienste-heiligabend-deutschland/burg-stargard-de"]],
    faq: [
      ["Gibt es an Heiligabend 2026 einen Gottesdienst in der Kirche Bredenfelde bei Woldegk?", "Im Kalender der Gemeinde steht für den 24. Dezember keiner. Die Christvesper der Gemeinde beginnt um 16:30 Uhr in der Kirche Hinrichshagen."],
      ["Wo gibt es ein Krippenspiel?", "In der Kirche Cantnitz, um 14:00 Uhr. Auch in St. Petri in Woldegk gehört ein Krippenspiel zur Christvesper um 15:00 Uhr."],
      ["Meinst du das andere Bredenfelde?", "Es gibt noch ein Bredenfelde mit der Postleitzahl 17153. Die Kirche dort, Dorfstraße 28, steht im Kalender der Nordkirche mit 15:00 Uhr an Heiligabend."],
      ["Was findet nach Weihnachten in Bredenfelde statt?", "An Silvester um 16:00 Uhr die Andacht zum Jahresschluss im Gemeindehaus, Am Presterpohl 4."],
      ["Wen kann ich fragen, wenn ich unsicher bin?", "Das Pfarrbüro der Kirchengemeinde Bredenfelde unter 03964 210236 oder bredenfelde@elkm.de."]
    ],
    linkFix: (h, href) => h
      .split(`<a href="${href}" data-church="Kirche Bredenfelde"><b>Kirche Bredenfelde</b><span><time datetime="2026-12-24T16:30:00+01:00">16:30 Uhr</time> Christvesper</span>`)
      .join(`<a href="${href}" data-church="Kirche Bredenfelde"><b>Kirchengemeinde Bredenfelde</b><span><time datetime="2026-12-24T16:30:00+01:00">16:30 Uhr</time> Christvesper in der Kirche Hinrichshagen</span>`)
      .replace(/Kirche Bredenfelde um (<time datetime="2026-12-24T16:30:00\+01:00">)?16:30 Uhr/g, "Kirche Hinrichshagen (Gemeinde Bredenfelde) um $116:30 Uhr")
  }
};

export const KP_CSS = `.rtt-house-ad{display:none!important}
.kp .cp-cta>a:first-child{display:inline-flex!important}.kp .cp-art{display:block;margin:0}.kp .cp-art img{width:100%;height:auto;border-radius:20px;border:5px solid #fff;box-shadow:0 6px 18px #0002;transform:none;aspect-ratio:4/3;object-fit:cover;background:#e8dccb}
.kp-cr{font-size:12.5px;line-height:1.4;color:var(--mut);margin:8px 0 0}.kp-cr a{color:var(--mut)!important}
.kp-fix{margin:14px 0 0;padding:11px 14px;border-left:4px solid var(--gold);background:#fff8e2;border-radius:0 12px 12px 0;font-size:15.5px;line-height:1.5}
.kp .cp-answer b{font-weight:800}.kp-where{color:var(--ink)!important;font-weight:700}.kp .cp-card.over{opacity:.62}.kp-over{display:none}.kp .cp-card.over .kp-over{display:inline-block}
.kp-day{font:800 13px Nunito,sans-serif!important;color:var(--ink)!important;display:block}
.kp-alt{display:grid;gap:18px}.kp-alt figure{margin:0}.kp-alt img{width:100%;height:auto;border-radius:16px;display:block;background:#e8dccb}
.kp-book{display:grid;grid-template-columns:96px 1fr;gap:16px;align-items:center}.kp-book img{width:96px;height:96px;border-radius:10px;box-shadow:0 4px 12px #0003}
.kp .cp-near i{color:var(--red);font-size:15px}.kp-now{margin:14px 0 0;font-weight:800}.kp-now[hidden]{display:none}
@media(min-width:760px){.kp .cp-hero{grid-template-columns:1fr 300px}.kp .cp-near{grid-template-columns:1fr 1fr}.kp-alt{grid-template-columns:1fr 240px;align-items:start}}
@media(max-width:759px){.cp.kp{padding-bottom:28px}.kp .cp-card{grid-template-columns:1fr}.kp .cp-acts>:first-child{grid-column:1/-1}}
@media print{.kp-alt figure,.kp-book,.kp .cp-art{display:none!important}}`;

// The page is most read on the day itself: a service that is over says so, and the next one in the parish is named.
export const KP_JS = `(function(d){var c=[].slice.call(d.querySelectorAll(".kp [data-end]")),n=d.getElementById("kp-now");function t(){var now=Date.now(),nx=null;c.forEach(function(e){var o=now>new Date(e.getAttribute("data-end")).getTime();e.classList.toggle("over",o);if(!o&&!nx)nx=e});
if(n){var l=nx?nx.getAttribute("data-next"):"";n.textContent=l?"Als Nächstes: "+l:"";n.hidden=!l}}t();setInterval(t,60000)})(document);`;

const stamp = (d, t) => d.replace(/-/g, "") + "T" + t.replace(":", "") + "00";
const iso = (d, t) => d + "T" + t + ":00+01:00";
const place = (s) => [s.street, [s.post, s.town].filter(Boolean).join(" ")].filter(Boolean).join(", ");
const route = (q) => "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(q);
const gcal = (s, url) => "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(s.n + ", " + s.at) + "&dates=" + stamp(s.d, s.t) + "/" + stamp(s.d, s.e) + "&ctz=Europe%2FBerlin&details=" + encodeURIComponent("Alle Angaben: " + url) + "&location=" + encodeURIComponent(s.at + ", " + place(s));
// UTC: Germany is one hour ahead in winter
const utc = (d, t) => new Date(iso(d, t)).toISOString().replace(/[-:]/g, "").replace(".000", "");
const icsEsc = (t) => String(t).replace(/([,;\\])/g, "\\$1");
const ics = (s, url) => "data:text/calendar;charset=utf-8," + encodeURIComponent(["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Rally Takes the Train//DE", "BEGIN:VEVENT", "UID:" + stamp(s.d, s.t) + "-" + s.at.toLowerCase().replace(/[^a-z]+/g, "-") + "@rallytakesthetrain.com", "DTSTAMP:20261224T080000Z", "DTSTART:" + utc(s.d, s.t), "DTEND:" + utc(s.d, s.e), "SUMMARY:" + icsEsc(s.n + ", " + s.at), "LOCATION:" + icsEsc(s.at + ", " + place(s)), "URL:" + url, "END:VEVENT", "END:VCALENDAR"].join("\r\n"));
const credit = (p) => `<p class="kp-cr">Foto: <a href="${esc(p.page)}" target="_blank" rel="noopener">${esc(p.by)}, Wikimedia Commons</a>, <a href="${esc(p.licUrl)}" target="_blank" rel="noopener">${esc(p.lic)}</a></p>`;
const pic = (p, first) => `<img src="${esc(p.src)}" width="${p.w}" height="${p.h}" alt="${esc(p.alt)}" ${first ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" onerror="this.closest('figure').style.display='none'">`;
const cite = (l) => `<p class="cp-cite">Quelle: ${l.map((x) => `<a href="${esc(x[1])}" target="_blank" rel="noopener">${esc(x[0])}</a>`).join(", ")}.</p>`;
const paras = (a) => a.map((x) => `<p>${esc(x)}</p>`).join("");
const sec = (id, h, inner, lead) => `<section class="cp-sec" aria-labelledby="${id}"><h2 id="${id}">${esc(h)}</h2>${lead ? `<p class="cp-lead">${esc(lead)}</p>` : ""}${inner}</section>`;

export function renderKirche(slug) {
  const p = PAGES[slug], url = ORIGIN + DIR + slug, all = p.services.concat(p.later);
  const card = (s) => `<li class="cp-card" data-end="${iso(s.d, s.e)}" data-next="${esc((s.day ? s.day + ", " : "heute, ") + s.t + " Uhr, " + s.n + ", " + s.at)}"><div class="cp-when">${s.day ? `<span class="kp-day">${esc(s.day)}</span>` : ""}<time datetime="${iso(s.d, s.t)}">${s.t}</time><span>Uhr</span></div><div class="cp-what"><h3>${esc(s.n)}</h3><p class="kp-where">${esc(s.at)}${place(s) ? ", " + esc(place(s)) : ""}</p><p>${esc(s.note)}</p>`
    + `<div class="cp-acts"><a class="cp-btn p" href="${esc(route(s.at + ", " + place(s)))}" target="_blank" rel="noopener" aria-label="Route: ${esc(s.at)}">Route</a><a class="cp-btn" href="${esc(gcal(s, url))}" target="_blank" rel="noopener" aria-label="${esc(s.n)} in den Google Kalender">Google Kalender</a><a class="cp-btn" href="${esc(ics(s, url))}" download="${esc(s.at.toLowerCase().replace(/[^a-z]+/g, "-"))}.ics" aria-label="${esc(s.n)} in Apple Kalender oder Outlook">Apple/Outlook</a></div>`
    + `<div class="cp-tags">${s.kids ? '<span class="cp-tag t-fam">Krippenspiel</span>' : ""}<span class="cp-tag kp-over">Schon vorbei</span></div></div></li>`;
  const main = p.services[p.services.length - 1], c = p.church, k = p.parish;
  const crumbs = p.crumbs.concat([[p.name, DIR + slug]]);
  const addr = (s) => ({ "@type": "PostalAddress", ...(s.street ? { streetAddress: s.street } : {}), ...(s.post ? { postalCode: s.post } : {}), addressLocality: s.town, addressRegion: "Mecklenburg-Vorpommern", addressCountry: "DE" });
  const org = { "@type": "Organization", "@id": url + "#gemeinde", name: k.name, url: k.url, telephone: "+49 " + k.tel.replace(/^0/, ""), email: k.mail };
  const graph = [
    { "@type": "WebPage", "@id": url + "#page", url, name: p.title, description: p.description, inLanguage: "de-DE", dateModified: p.checked, lastReviewed: p.checked, image: p.photo.big, isPartOf: { "@type": "WebSite", "@id": ORIGIN + "/#website", url: ORIGIN + "/" }, breadcrumb: { "@id": url + "#crumbs" }, about: { "@id": url + "#church" } },
    { "@type": "BreadcrumbList", "@id": url + "#crumbs", itemListElement: crumbs.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x[0], item: ORIGIN + x[1] })) },
    { "@type": "Church", "@id": url + "#church", name: p.name, image: p.photo.big, address: addr(c), geo: { "@type": "GeoCoordinates", latitude: c.lat, longitude: c.lng }, sameAs: WIKI },
    org,
    ...all.map((s, i) => ({ "@type": "Event", "@id": url + "#event-" + (i + 1), name: s.n + ", " + s.at, startDate: iso(s.d, s.t), endDate: iso(s.d, s.e), eventStatus: "https://schema.org/EventScheduled", eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode", location: { "@type": /^Kirche/.test(s.at) ? "Church" : "Place", name: s.at, address: addr(s) }, organizer: { "@id": org["@id"] }, url, inLanguage: "de", description: s.n + " der Kirchengemeinde Bredenfelde. Ort: " + s.at + "." })),
    { "@type": "FAQPage", "@id": url + "#faq", mainEntity: p.faq.map((q) => ({ "@type": "Question", name: q[0], acceptedAnswer: { "@type": "Answer", text: q[1] } })) }
  ];
  const ld = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  const AD = MV_SLOT;
  const block = `<script type="application/ld+json">${ld}</script><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="stylesheet" href="${esc(FONTS_URL)}"><style>${CHURCH_CSS}${KP_CSS}</style>`
    + `<div class="cp kp mv-dual-edge" id="c3v2" lang="de-DE"><header class="cp-hero"><div><nav class="cp-crumbs" aria-label="Navigationspfad"><ol>${crumbs.map((x, i) => i < crumbs.length - 1 ? `<li><a href="${x[1]}">${esc(x[0])}</a></li>` : `<li><span aria-current="page">${esc(x[0])}</span></li>`).join("")}</ol></nav>`
    + `<p class="cp-eye" style="margin-top:14px">${esc(p.eye)}</p><p class="cp-sub">${esc(p.sub)}</p><p class="cp-answer">${p.answer}</p><p class="kp-now" id="kp-now" hidden></p><p class="kp-fix">${esc(p.fix)}</p>`
    + `<p class="cp-verify">Zeiten aus dem Gemeindekalender auf ${esc(p.source.label)}, geprüft am ${esc(p.checkedLabel)}</p>`
    + `<div class="cp-cta"><a class="cp-link p" href="${esc(route(main.at + ", " + place(main)))}" target="_blank" rel="noopener">Route nach Hinrichshagen</a><a class="cp-link" href="${esc(p.source.url)}" target="_blank" rel="noopener">Zum Gemeindekalender</a></div></div>`
    + `<figure class="cp-art">${pic(p.photo, true)}${credit(p.photo)}</figure></header><div class="cp-main">`
    + sec("cp-t", "Die Gottesdienste an Heiligabend", `<ol class="cp-list">${p.services.map(card).join("")}</ol>`) + AD
    + sec("cp-h", p.host.title, `<div class="cp-story">${paras(p.host.paras)}${cite(p.host.src)}</div>`) + AD
    + sec("cp-s", p.story.title, `<div class="cp-story"><div class="kp-alt"><div>${paras(p.story.paras)}${cite(p.story.src)}</div><figure>${pic(p.story.photo)}${credit(p.story.photo)}</figure></div></div>`) + AD
    + sec("cp-a", "Silvester und Neujahr in der Gemeinde", `<ol class="cp-list">${p.later.map(card).join("")}</ol>`) + AD
    + sec("cp-p", "Adresse und Kontakt", `<div class="cp-two"><div class="cp-box"><h3>${esc(p.name)}</h3><p>${esc(c.street)}, ${esc(c.post + " " + c.town)}</p><p class="cp-links" style="margin-top:12px"><a class="cp-link" href="${esc(route(c.lat + "," + c.lng))}" target="_blank" rel="noopener">Route nach Bredenfelde</a></p></div>`
      + `<div class="cp-box"><h3>${esc(k.name)}</h3><p>${esc(k.person)}<br>${esc(k.addr)}</p><p><a href="tel:+49${k.tel.replace(/\D/g, "").replace(/^0/, "")}">${esc(k.tel)}</a><br><a href="mailto:${esc(k.mail)}">${esc(k.mail)}</a><br><a href="${esc(k.url)}" target="_blank" rel="noopener">Seite der Gemeinde</a></p></div></div><p class="cp-src">${esc(k.also)}</p>`)
    + sec("cp-n", "Heiligabend in den Nachbarorten", `<ul class="cp-near">${p.near.map((n) => `<li><a href="${n[3]}"><i>${esc(n[0])}</i><b>${esc(n[1])}</b><span>${esc(n[2])}</span></a></li>`).join("")}</ul><p class="cp-src">Zeiten aus dem Kalender der <a href="${esc(p.nearSrc[1])}" target="_blank" rel="noopener">${esc(p.nearSrc[0])}</a>, geprüft am ${esc(p.checkedLabel)}.</p><p class="cp-links" style="margin-top:12px">${p.links.map((l) => `<a class="cp-link" href="${l[1]}">${esc(l[0])}</a>`).join("")}</p>`) + AD
    + sec("cp-f", "Fragen zu Heiligabend in Bredenfelde", p.faq.map((q, i) => `<details${i ? "" : " open"}><summary>${esc(q[0])}</summary><p>${esc(q[1])}</p></details>`).join("") + `<p class="cp-src">Etwas hat sich geändert? <a href="/update-christmas-eve-service?city=${slug.replace(/^kirche-bredenfelde-/, "")}" rel="nofollow">Korrektur senden</a></p>`) + AD
    + sec("cp-b", "Für die Fahrt nach Hause", `<div class="cp-box kp-book"><img src="/img/book/image/upload/c_limit,f_auto,q_auto,w_192/rally-takes-the-train.png" width="96" height="96" loading="lazy" decoding="async" alt="Titelbild von Rally Takes the Train: ein Corgi schaut aus einem roten Zugfenster"><div><h3>Rally Takes the Train</h3><p>Ein Corgi fährt zum ersten Mal Zug und fasst im dunklen Tunnel Mut. Gereimtes Bilderbuch mit Aquarellen, auf Englisch. Wir geben es heraus, und wir führen diese Liste.</p><p class="cp-links"><a class="cp-link" href="/our-story">Zur Geschichte dahinter</a></p></div></div>`)
    + `</div><p class="cp-fine">Rally führt diese Gemeinde kostenlos auf und empfiehlt keine Kirche. Pläne können sich ändern: Schau vor der Fahrt noch einmal in den Gemeindekalender.</p></div><script>${KP_JS}</script>`;
  return { block, h1: p.h1, head: { title: p.title, description: p.description, canonical: url, image: p.photo.big } };
}

// Rally's own banner opened a blank box 2,675px tall between the title and the service times: its loader leaves this page
const HOUSE = ["<!-- Rally house ad, site-wide", "<!-- /Rally house ad, site-wide -->"];
const HOLDS_LINKS = /^\/(kirchen-in-deutschland|gottesdienste-heiligabend-deutschland)\/[a-z0-9-]+$/;
export function kirchenLayer(html, path) {
  const p = String(path || "").replace(/\/+$/, "");
  if (!HOLDS_LINKS.test(p)) return html;
  const slug = p.startsWith(DIR) ? p.slice(DIR.length) : "";
  if (Object.hasOwn(PAGES, slug) && html.includes(`data-cev-church="`) && !html.includes('class="cp kp')) {
    const out = applyChurchPage(html, renderKirche(slug), "");
    if (!out) return html;
    const i = out.indexOf(HOUSE[0]), j = i < 0 ? -1 : out.indexOf(HOUSE[1], i);
    return j > 0 ? out.slice(0, i) + out.slice(j + HOUSE[1].length) : out;
  }
  for (const s of Object.keys(PAGES)) if (PAGES[s].linkFix && html.includes(DIR + s)) html = PAGES[s].linkFix(html, DIR + s);
  return kirchenTimes(html, p);
}
