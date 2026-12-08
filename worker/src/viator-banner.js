// Viator banner on individual Christmas event pages (Dec 8 2026, Matt: "install a Viator banner on all Christmas
// events pages that are for individual events", then "use a Cloudflare worker ... make it perfect and make there be
// Google Analytics tracking when it is clicked", then, with a picture of the Audible card under the blue header:
// "I want to move it so it replaced this audible ad").
//
// Where: the top spot of the event page, between the blue header (.rvx-hero) and the event card (section.rvx-list).
// It takes the place of the card the site's own code used to put there: the Audible card on US event pages and the
// Google "Below Header" banner on every other event page. The first version sat under the event card, where it
// ended up stacked against Google's first in-article ad.
// Sizes: Viator's own banner art, 728x90 from 768px wide and 300x250 below that.
//
// How it takes the spot: the Worker writes the banner's box into the page itself, just before the event card, as
// <aside class="rtt-vb rtt-ad--top">. Both pieces of site code that fill the top spot look for an aside.rtt-ad--top
// in the article first and leave the spot alone when one is there (the "RTT Black Friday top card, early render"
// block in the site header, and "RTT AdSense v3"); the footer's "RTT book ads" block never converts a top box on an
// event page. So nothing in Squarespace has to change, and nothing is drawn and then taken away. The box does not
// carry the plain rtt-ad class, so the house promos and the ad label code leave it alone too.
// Because the box is in the page from the start, its space is reserved and the event card never jumps.
//
// Which pages: an individual event page only (article#rvx with exactly one section.rvx-list). City, state, hub,
// train ride and church pages never get it. The script checks the page again in the browser (article.rvx[data-ev]).
//
// Where a click goes: the Viator destination page for the event's own city. The Worker picks the destination from
// tools/offers/viator-destinations.json (the same list the Viator tour search uses): the nearest one within 40 km of
// the event's place in the events database, same country, an exact name match first, then type CITY. Without
// coordinates it takes a destination with the city's exact name in the same state or country. When there is none,
// the link is a Viator search for "City, ST" (or "City, Country"), and Viator's home page as the last resort.
// Viator redirects /<any-name>/d<id>-ttd to the destination's own address and keeps the tracking (checked Dec 8).
//
// Commission: the link is built by Viator's own script (partners.vtrcdn.com/static/scripts/banners/banners.js) from
// the data-* attributes of Viator's banner tag, exactly as their partner dashboard hands it out, so pid, mcid and
// medium are always Viator's. The campaign value is "rally-event-banner", apart from the tour cards' "rally".
//
// Who never sees it: Lifetime Christmas Event Pass holders and the kids view (rttAdGate, the same gate as every
// other ad on the site; Viator's script is not even requested for them, and the box is closed).
// Speed: nothing loads with the page. The words and the picture stay hidden until the ad gate opens, and Viator's
// script is requested only when the box comes within 800px of the screen. If Viator's script cannot load (an ad
// blocker), or the gate has not opened after 5 seconds (the gate itself decides within 3), the box is closed.
// Closed means hidden, never taken out of the page: the site's top card code may look for it at any moment while
// the page loads, and a box that is gone would let the Audible card or Google's banner back into the spot.
//
// GA4 events (property G-XZGK9M350Q), both with placement (event_page_top), banner_size, city, link_kind
// (destination | search | home), viator_destination (Viator's id), event_slug, page_lang and page_path:
//   viator_banner_view   half of the banner was on screen (once per page view)
//   viator_banner_click  the banner was clicked (left click, or middle click to a new tab); sent as a beacon
//
// Languages: the label and the note follow the page's language (en, fr, de, es, it, pt, nl); Viator has banner art
// in en, fr, de, es, it and pt, so Dutch pages show the English art. The words sit inside data-nosnippet, so the
// same two lines on every event page never show up in a search result.

export const VB_PARTNER = "P00336553";
export const VB_CAMPAIGN = "rally-event-banner";
export const VB_MAX_KM = 40;

// [label, note, what the picture is] per language
export const VB_T = {
  en: ["Make it a day out · tours and activities nearby", "Ad · Rally may earn a commission if you book, at no extra cost to you", "Viator: tours and activities nearby (opens in a new tab)"],
  fr: ["Prolongez la sortie · visites et activités à proximité", "Publicité · Rally peut percevoir une commission si vous réservez, sans frais supplémentaires pour vous", "Viator : visites et activités à proximité (s’ouvre dans un nouvel onglet)"],
  de: ["Mehr aus dem Tag machen · Touren und Aktivitäten in der Nähe", "Anzeige · Rally erhält bei einer Buchung möglicherweise eine Provision, ohne Mehrkosten für Sie", "Viator: Touren und Aktivitäten in der Nähe (öffnet in einem neuen Tab)"],
  es: ["Completa el día · tours y actividades cerca", "Publicidad · Rally puede recibir una comisión si reservas, sin coste adicional para ti", "Viator: tours y actividades cerca (se abre en una pestaña nueva)"],
  it: ["Completa la giornata · tour e attività nelle vicinanze", "Pubblicità · Rally può ricevere una commissione se prenoti, senza costi aggiuntivi per te", "Viator: tour e attività nelle vicinanze (si apre in una nuova scheda)"],
  pt: ["Aproveite o dia · passeios e atividades por perto", "Publicidade · Rally pode receber uma comissão se você reservar, sem custo adicional para você", "Viator: passeios e atividades por perto (abre em uma nova aba)"],
  nl: ["Maak er een dagje uit van · tours en activiteiten in de buurt", "Advertentie · Rally kan een commissie ontvangen als je boekt, zonder extra kosten voor jou", "Viator: tours en activiteiten in de buurt (opent in een nieuw tabblad)"],
};
// the languages Viator has banner art in (checked Dec 8 2026); every other page shows the English art
const VB_ART = new Set(["en", "fr", "de", "es", "it", "pt"]);

const kmOf = (a, b, c, d) => { const R = Math.PI / 180, x = (d - b) * R * Math.cos(((a + c) / 2) * R), y = (c - a) * R; return Math.sqrt(x * x + y * y) * 6371; };
const fold = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "");
const norm = (s) => fold(s).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const escAttr = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const unesc = (s) => String(s || "").replace(/&#x27;|&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const CARD = '<section class="rvx-list';

/* an individual event page: article#rvx with exactly one event card (the same test as evgIsEventPage in index.js) */
export function vbIsEventPage(html) {
  return !!html && html.includes('id="rvx"') && (html.match(/<section class="rvx-list\b/g) || []).length === 1;
}

/* the page's own city, state, country and language, from the attributes every event page carries */
export function vbPageFacts(html) {
  const s = String(html);
  const art = (s.match(/<article\b[^>]*\bid="rvx"[^>]*>/) || [""])[0];
  const gate = (s.match(/<div\b[^>]*\bclass="[^"]*\brvx-gated\b[^"]*"[^>]*>/) || [""])[0];
  const top = (s.slice(0, 3000).match(/<html\b[^>]*>/i) || [""])[0];
  const at = (tag, name) => unesc((tag.match(new RegExp("\\s" + name + '="([^"]*)"')) || [])[1] || "").replace(/\s+/g, " ").trim();
  const lang = (at(gate, "data-ke-lang") || at(top, "lang") || "en").slice(0, 2).toLowerCase();
  return { city: at(art, "data-city"), state: at(gate, "data-ke-state").toUpperCase(), cc: at(gate, "data-ke-country").toUpperCase(), lang: /^[a-z]{2}$/.test(lang) ? lang : "en" };
}

/* the nearest Viator destination within 40 km, in the same country when the page names one: an exact name match
   first, then a CITY, then whatever is closest (the rule tools/offers/build_viator_dests.mjs uses for city pages) */
export function vbNearest(dests, lat, lng, city, cc) {
  if (lat == null || lng == null || lat === "" || lng === "") return null;
  lat = Number(lat); lng = Number(lng);
  if (!Array.isArray(dests) || !Number.isFinite(lat) || !Number.isFinite(lng) || (lat === 0 && lng === 0) || Math.abs(lat) > 90 || Math.abs(lng) > 180) return null;
  const want = String(cc || "").toUpperCase();
  const near = dests.filter((d) => d && /^\d+$/.test(String(d.id)) && Number.isFinite(d.lat) && Number.isFinite(d.lng) && (!want || !d.cc || String(d.cc).toUpperCase() === want))
    .map((d) => ({ d, km: kmOf(lat, lng, d.lat, d.lng) })).filter((x) => x.km <= VB_MAX_KM).sort((x, y) => x.km - y.km);
  if (!near.length) return null;
  const nm = norm(city);
  return ((nm && near.find((x) => norm(x.d.name) === nm)) || near.find((x) => x.d.type === "CITY") || near[0]).d;
}

/* no coordinates: the one destination with the city's exact name in the same country (and the same state or
   province where the list has one). Two candidates, or no country on the page, means no pick. */
export function vbByName(dests, city, state, cc) {
  const nm = norm(city), want = String(cc || "").toUpperCase(), st = String(state || "").toUpperCase();
  if (!Array.isArray(dests) || !nm || !want) return null;
  const m = dests.filter((d) => d && /^\d+$/.test(String(d.id)) && norm(d.name) === nm && String(d.cc || "").toUpperCase() === want && (!st || !d.region || String(d.region).toUpperCase() === st));
  return m.length === 1 ? m[0] : null;
}

/* a destination's Viator page. Viator answers on the id alone and redirects to its own spelling of the name. */
export function vbDestUrl(d) {
  if (!d || !/^\d+$/.test(String(d.id))) return "";
  const slug = fold(d.name).replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "things-to-do";
  return `https://www.viator.com/${slug}/d${d.id}-ttd`;
}

/* In the head, so the box is the right size before it is drawn. The heights are the banner (90 or 250) plus the
   label above and the note below; the note runs to three lines at 300px wide. */
export const VB_CSS = `<style id="rtt-vb-css">.rtt-vb{display:block;clear:both;box-sizing:border-box;margin:22px auto 26px;padding:0;max-width:728px;text-align:center}.rtt-vb__in{visibility:hidden}.rtt-vb.is-on .rtt-vb__in{visibility:visible}.rtt-vb__k{margin:0 0 8px!important;padding:0!important;font:700 11px/1.3 Nunito,system-ui,sans-serif!important;letter-spacing:.12em!important;text-transform:uppercase!important;color:#6b6258!important}.rtt-vb__slot{width:728px;max-width:100%;height:90px;margin:0 auto;overflow:hidden}.rtt-vb__slot a{display:block}.rtt-vb__slot img{display:block;height:auto;margin:0 auto}.rtt-vb__d{margin:6px 0 0!important;padding:0!important;font:400 11px/1.4 Nunito,system-ui,sans-serif!important;color:#6b6258!important}@media(max-width:767px){.rtt-vb{max-width:300px;margin:20px auto 22px}.rtt-vb__slot{width:300px;height:250px}}html.rtt-adfree .rtt-vb,html.rtt-kids-mode .rtt-vb{display:none!important}@media print{.rtt-vb{display:none!important}}</style><noscript><style>.rtt-vb{display:none!important}</style></noscript>`;

/* The box, written into the page just before the event card. rtt-ad--top is what tells the site's own top card
   code that the spot is taken; data-nosnippet keeps the words out of search results. */
export function vbBoxHtml(lang, dst) {
  const t = VB_T[lang] || VB_T.en, url = vbDestUrl(dst);
  return `<aside class="rtt-vb rtt-ad--top" id="rtt-vb" aria-label="${escAttr(t[2].replace(/\s*\([^)]*\)\s*$/, ""))}" data-vb-art="${VB_ART.has(lang) ? lang : "en"}" data-vb-alt="${escAttr(t[2])}"${url ? ` data-vd="${escAttr(dst.id)}" data-vu="${escAttr(url)}"` : ""}><div class="rtt-vb__in" data-nosnippet><p class="rtt-vb__k">${escAttr(t[0])}</p><div class="rtt-vb__slot"></div><p class="rtt-vb__d">${escAttr(t[1])}</p></div></aside>`;
}

/* The browser side. Plain ES5, no template characters. */
export const VB_JS = String.raw`(function(w,d){
var a=d.getElementById("rtt-vb"),art=d.querySelector("article.rvx[data-ev]");
if(!a||w.__rttVb)return;w.__rttVb=1;
function drop(){a.style.display="none";a.setAttribute("aria-hidden","true");a.setAttribute("data-vb-off","1")}
var slot=a.querySelector(".rtt-vb__slot"),card=a.nextElementSibling;
if(!art||!slot||a.parentNode!==art||!card||card.tagName!=="SECTION"||!card.classList.contains("rvx-list")){drop();return}
var H=d.documentElement,PID="__PID__",CAMPAIGN="__CAMPAIGN__",SRC="https://partners.vtrcdn.com/static/scripts/banners/banners.js";
function noAds(){try{if(w.rttNoAds||H.classList.contains("rtt-adfree")||H.classList.contains("rtt-kids-mode")||localStorage.getItem("rtt-adfree")||sessionStorage.getItem("rtt-af-v")==="1")return true}catch(e){}return false}
function ga(n,p){try{if(typeof w.gtag==="function")w.gtag("event",n,p);else(w.dataLayer=w.dataLayer||[]).push(Object.assign({event:n},p))}catch(e){}}
var open=0;
function go(){
if(open||a.getAttribute("data-vb-off"))return;
if(noAds()){drop();return}
open=1;
var g=d.querySelector(".rvx-gated");function at(n){return(g&&g.getAttribute(n))||""}
var lang=(at("data-ke-lang")||H.lang||"en").slice(0,2).toLowerCase();
var city=(art.getAttribute("data-city")||"").replace(/\s+/g," ").trim(),st=at("data-ke-state"),cc=at("data-ke-country").toUpperCase();
var url=a.getAttribute("data-vu")||"",dest=a.getAttribute("data-vd")||"",kind="destination";
if(!/^https:\/\/www\.viator\.com\/[^\/?#]+\/d\d+-ttd$/.test(url)){url="https://www.viator.com/";dest="";kind="home";
if(city&&city.length<60&&!/\d/.test(city)){var q=city;
if(!cc||cc==="US"){if(st)q+=", "+st}else{try{var rn=new Intl.DisplayNames(["en"],{type:"region"}).of(cc);if(rn&&rn!==cc)q+=", "+rn}catch(e){}}
url="https://www.viator.com/searchResults/all?text="+encodeURIComponent(q);kind="search"}}
var mob=!!(w.matchMedia&&w.matchMedia("(max-width:767px)").matches),bw=mob?300:728,bh=mob?250:90;
var P={placement:"event_page_top",banner_size:bw+"x"+bh,city:city.slice(0,60),link_kind:kind,viator_destination:dest,event_slug:location.pathname.replace(/\/+$/,"").split("/").pop().slice(0,100),page_lang:lang,page_path:location.pathname};
var b=d.createElement("div");
b.setAttribute("data-id","viator-banner");b.setAttribute("data-partner-id",PID);b.setAttribute("data-url",url);
b.setAttribute("data-banner-width",String(bw));b.setAttribute("data-banner-height",String(bh));
b.setAttribute("data-banner-language",a.getAttribute("data-vb-art")||"en");b.setAttribute("data-banner-selection","banner2");b.setAttribute("data-campaign",CAMPAIGN);
slot.appendChild(b);
var loaded=0,seen=0;
function ready(){var l=b.querySelector("a[href]"),im=b.querySelector("img");
if(!l||!im){drop();return}
im.setAttribute("width",String(bw));im.setAttribute("height",String(bh));im.alt=a.getAttribute("data-vb-alt")||"Viator";
l.rel="sponsored noopener";
function hit(e){if(e.type==="auxclick"&&e.button!==1)return;ga("viator_banner_click",Object.assign({transport_type:"beacon"},P))}
l.addEventListener("click",hit);l.addEventListener("auxclick",hit);
a.classList.add("is-on");
if("IntersectionObserver"in w){var vo=new IntersectionObserver(function(es){for(var j=0;j<es.length;j++){if(es[j].isIntersecting&&!seen){seen=1;vo.disconnect();ga("viator_banner_view",P)}}},{threshold:0.5});vo.observe(slot)}}
function load(){if(loaded)return;loaded=1;var s=d.createElement("script");s.async=true;s.src=SRC;s.onload=ready;s.onerror=drop;d.body.appendChild(s)}
if("IntersectionObserver"in w){var io=new IntersectionObserver(function(es){for(var j=0;j<es.length;j++){if(es[j].isIntersecting){io.disconnect();load();break}}},{rootMargin:"800px 0px"});io.observe(slot)}
else if(d.readyState==="complete")load();else w.addEventListener("load",load)}
(w.rttAdGate||function(f){f()})(go);
setTimeout(function(){if(!open)drop()},5000);
})(window,document);`.replace("__PID__", VB_PARTNER).replace("__CAMPAIGN__", VB_CAMPAIGN);

/* The banner's style (in the head), its box (just before the event card) and its script (before </body>), added
   once to an individual event page. `place` is the event's place from the events database ({ name, lat, lng })
   when the caller has it; `dests` is the destinations list. Any other page comes back unchanged. */
export function viatorBannerAdd(html, dests, place) {
  if (!html || html.includes('id="rtt-vb"') || !vbIsEventPage(html)) return html;
  const c = html.indexOf(CARD), b = html.lastIndexOf("</body>");
  if (c < 0 || b < c) return html;
  const f = vbPageFacts(html);
  let dst = null;
  try { dst = (place && vbNearest(dests, place.lat, place.lng, f.city || place.name, f.cc)) || vbByName(dests, f.city, f.state, f.cc); } catch (e) { dst = null; }
  const h = html.indexOf("</head>"), css = h > 0 && h < c;
  return (css ? html.slice(0, h) + VB_CSS + html.slice(h, c) : html.slice(0, c) + VB_CSS)
    + vbBoxHtml(f.lang, dst) + html.slice(c, b) + `<script id="rtt-vb-js">${VB_JS}</script>` + html.slice(b);
}
