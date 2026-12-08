// Viator banner on individual Christmas event pages (Dec 8 2026, Matt: "install a Viator banner on all Christmas
// events pages that are for individual events ... put it in the best place possible", then "use a Cloudflare worker
// ... make it perfect and make there be Google Analytics tracking when it is clicked").
//
// Where: directly under the event card (section.rvx-list, which ends with the Share button) and above "Quick
// answers". It sits below "See dates and details", so nothing comes between a family and the host's link, and it
// meets the reader at the moment the event's own details end ("what else can we do nearby").
// Sizes: Viator's own banner art, 728x90 from 768px wide and 300x250 below that (the event card is 680px wide, so
// the 728 banner has to sit outside the card).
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
// other ad on the site; Viator's script is not even requested for them).
// Speed: nothing loads with the page. The slot is added once the ad gate opens and Viator's script is requested
// only when the slot comes within 800px of the screen. Its space is reserved, so nothing jumps. If Viator's script
// cannot load (an ad blocker), the whole block is removed.
//
// GA4 events (property G-XZGK9M350Q), both with placement, banner_size, city, link_kind (destination | search |
// home), viator_destination (Viator's id), event_slug, page_lang and page_path:
//   viator_banner_view   half of the banner was on screen (once per page view)
//   viator_banner_click  the banner was clicked (left click, or middle click to a new tab); sent as a beacon
//
// Languages: the label and the note follow the page's language (en, fr, de, es, it, pt, nl); Viator has banner art
// in en, fr, de, es, it and pt, so Dutch pages show the English art.

export const VB_PARTNER = "P00336553";
export const VB_CAMPAIGN = "rally-event-banner";
export const VB_MAX_KM = 40;

const kmOf = (a, b, c, d) => { const R = Math.PI / 180, x = (d - b) * R * Math.cos(((a + c) / 2) * R), y = (c - a) * R; return Math.sqrt(x * x + y * y) * 6371; };
const fold = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "");
const norm = (s) => fold(s).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const escAttr = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const unesc = (s) => String(s || "").replace(/&#x27;|&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

/* an individual event page: article#rvx with exactly one event card (the same test as evgIsEventPage in index.js) */
export function vbIsEventPage(html) {
  return !!html && html.includes('id="rvx"') && (html.match(/<section class="rvx-list\b/g) || []).length === 1;
}

/* the page's own city, state and country, from the attributes every event page carries */
export function vbPageFacts(html) {
  const art = (String(html).match(/<article\b[^>]*\bid="rvx"[^>]*>/) || [""])[0];
  const gate = (String(html).match(/<div\b[^>]*\bclass="[^"]*\brvx-gated\b[^"]*"[^>]*>/) || [""])[0];
  const at = (tag, name) => unesc((tag.match(new RegExp("\\s" + name + '="([^"]*)"')) || [])[1] || "").replace(/\s+/g, " ").trim();
  return { city: at(art, "data-city"), state: at(gate, "data-ke-state").toUpperCase(), cc: at(gate, "data-ke-country").toUpperCase() };
}

/* the nearest Viator destination within 40 km, in the same country when the page names one: an exact name match
   first, then a CITY, then whatever is closest (the rule tools/offers/build_viator_dests.mjs uses for city pages) */
export function vbNearest(dests, lat, lng, city, cc) {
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

export const VB_CSS = `<style id="rtt-vb-css">.rtt-vb{box-sizing:border-box;margin:28px auto 8px;max-width:728px;text-align:center}.rtt-vb__k{margin:0 0 8px!important;font:700 11px/1.3 Nunito,system-ui,sans-serif!important;letter-spacing:.12em!important;text-transform:uppercase!important;color:#6b6258!important}.rtt-vb__slot{width:728px;max-width:100%;min-height:90px;margin:0 auto}.rtt-vb__slot a{display:block}.rtt-vb__slot img{display:block;height:auto;margin:0 auto}.rtt-vb__d{margin:6px 0 0!important;font:400 11px/1.4 Nunito,system-ui,sans-serif!important;color:#6b6258!important}@media(max-width:767px){.rtt-vb{max-width:300px;margin-top:24px}.rtt-vb__slot{width:300px;min-height:250px}}html.rtt-adfree .rtt-vb,html.rtt-kids-mode .rtt-vb{display:none!important}@media print{.rtt-vb{display:none!important}}</style>`;

/* The browser side. Plain ES5, no template characters. T: [label, note, picture description] per language. */
export const VB_JS = String.raw`(function(w,d){
var me=d.getElementById("rtt-vb-js"),art=d.querySelector("article.rvx[data-ev]");
if(!me||!art||w.__rttVb)return;w.__rttVb=1;
var card=null,i,c;for(i=0;i<art.children.length;i++){c=art.children[i];if(c.tagName==="SECTION"&&c.classList.contains("rvx-list")){card=c;break}}
if(!card)return;
var H=d.documentElement,PID="__PID__",CAMPAIGN="__CAMPAIGN__",SRC="https://partners.vtrcdn.com/static/scripts/banners/banners.js";
var T={
en:["Make it a day out · tours and activities nearby","Ad · Rally may earn a commission if you book, at no extra cost to you","Viator: tours and activities nearby (opens in a new tab)"],
fr:["Prolongez la sortie · visites et activités à proximité","Publicité · Rally peut percevoir une commission si vous réservez, sans frais supplémentaires pour vous","Viator : visites et activités à proximité (s’ouvre dans un nouvel onglet)"],
de:["Mehr aus dem Tag machen · Touren und Aktivitäten in der Nähe","Anzeige · Rally erhält bei einer Buchung möglicherweise eine Provision, ohne Mehrkosten für Sie","Viator: Touren und Aktivitäten in der Nähe (öffnet in einem neuen Tab)"],
es:["Completa el día · tours y actividades cerca","Publicidad · Rally puede recibir una comisión si reservas, sin coste adicional para ti","Viator: tours y actividades cerca (se abre en una pestaña nueva)"],
it:["Completa la giornata · tour e attività nelle vicinanze","Pubblicità · Rally può ricevere una commissione se prenoti, senza costi aggiuntivi per te","Viator: tour e attività nelle vicinanze (si apre in una nuova scheda)"],
pt:["Aproveite o dia · passeios e atividades por perto","Publicidade · Rally pode receber uma comissão se você reservar, sem custo adicional para você","Viator: passeios e atividades por perto (abre em uma nova aba)"],
nl:["Maak er een dagje uit van · tours en activiteiten in de buurt","Advertentie · Rally kan een commissie ontvangen als je boekt, zonder extra kosten voor jou","Viator: tours en activiteiten in de buurt (opent in een nieuw tabblad)"]};
var ART={en:1,fr:1,de:1,es:1,it:1,pt:1};
function noAds(){try{if(w.rttNoAds||H.classList.contains("rtt-adfree")||H.classList.contains("rtt-kids-mode")||localStorage.getItem("rtt-adfree")||sessionStorage.getItem("rtt-af-v")==="1")return true}catch(e){}return false}
function ga(n,p){try{if(typeof w.gtag==="function")w.gtag("event",n,p);else(w.dataLayer=w.dataLayer||[]).push(Object.assign({event:n},p))}catch(e){}}
function go(){
if(noAds()||d.querySelector(".rtt-vb"))return;
var g=d.querySelector(".rvx-gated");function at(n){return(g&&g.getAttribute(n))||""}
var lang=(at("data-ke-lang")||H.lang||"en").slice(0,2).toLowerCase(),t=T[lang]||T.en,bl=ART[lang]?lang:"en";
var city=(art.getAttribute("data-city")||"").replace(/\s+/g," ").trim(),st=at("data-ke-state"),cc=at("data-ke-country").toUpperCase();
var url=me.getAttribute("data-vu")||"",dest=me.getAttribute("data-vd")||"",kind="destination";
if(!/^https:\/\/www\.viator\.com\/[^\/?#]+\/d\d+-ttd$/.test(url)){url="https://www.viator.com/";dest="";kind="home";
if(city&&city.length<60&&!/\d/.test(city)){var q=city;
if(!cc||cc==="US"){if(st)q+=", "+st}else{try{var rn=new Intl.DisplayNames(["en"],{type:"region"}).of(cc);if(rn&&rn!==cc)q+=", "+rn}catch(e){}}
url="https://www.viator.com/searchResults/all?text="+encodeURIComponent(q);kind="search"}}
var mob=!!(w.matchMedia&&w.matchMedia("(max-width:767px)").matches),bw=mob?300:728,bh=mob?250:90;
var P={placement:"event_page",banner_size:bw+"x"+bh,city:city.slice(0,60),link_kind:kind,viator_destination:dest,event_slug:location.pathname.replace(/\/+$/,"").split("/").pop().slice(0,100),page_lang:lang,page_path:location.pathname};
var a=d.createElement("aside");a.className="rtt-vb";a.setAttribute("aria-label",t[2].replace(/\s*\([^)]*\)\s*$/,""));
var k=d.createElement("p");k.className="rtt-vb__k";k.textContent=t[0];
var slot=d.createElement("div");slot.className="rtt-vb__slot";
var b=d.createElement("div");
b.setAttribute("data-id","viator-banner");b.setAttribute("data-partner-id",PID);b.setAttribute("data-url",url);
b.setAttribute("data-banner-width",String(bw));b.setAttribute("data-banner-height",String(bh));
b.setAttribute("data-banner-language",bl);b.setAttribute("data-banner-selection","banner2");b.setAttribute("data-campaign",CAMPAIGN);
slot.appendChild(b);
var n=d.createElement("p");n.className="rtt-vb__d";n.textContent=t[1];
a.appendChild(k);a.appendChild(slot);a.appendChild(n);
card.insertAdjacentElement("afterend",a);
var loaded=0,seen=0;
function drop(){if(a.parentNode)a.parentNode.removeChild(a)}
function ready(){var l=b.querySelector("a[href]"),im=b.querySelector("img");
if(!l||!im){drop();return}
im.setAttribute("width",String(bw));im.setAttribute("height",String(bh));im.alt=t[2];
l.rel="sponsored noopener";
function hit(e){if(e.type==="auxclick"&&e.button!==1)return;ga("viator_banner_click",Object.assign({transport_type:"beacon"},P))}
l.addEventListener("click",hit);l.addEventListener("auxclick",hit);
if("IntersectionObserver"in w){var vo=new IntersectionObserver(function(es){for(var j=0;j<es.length;j++){if(es[j].isIntersecting&&!seen){seen=1;vo.disconnect();ga("viator_banner_view",P)}}},{threshold:0.5});vo.observe(slot)}}
function load(){if(loaded)return;loaded=1;var s=d.createElement("script");s.async=true;s.src=SRC;s.onload=ready;s.onerror=drop;d.body.appendChild(s)}
if("IntersectionObserver"in w){var io=new IntersectionObserver(function(es){for(var j=0;j<es.length;j++){if(es[j].isIntersecting){io.disconnect();load();break}}},{rootMargin:"800px 0px"});io.observe(slot)}
else if(d.readyState==="complete")load();else w.addEventListener("load",load)}
(w.rttAdGate||function(f){f()})(go);
})(window,document);`.replace("__PID__", VB_PARTNER).replace("__CAMPAIGN__", VB_CAMPAIGN);

/* The banner's style and script, added once before </body> on an individual event page. `place` is the event's
   place from the events database ({ name, lat, lng }) when the caller has it; `dests` is the destinations list. */
export function viatorBannerAdd(html, dests, place) {
  if (!html || html.includes('id="rtt-vb-js"') || !vbIsEventPage(html)) return html;
  const b = html.lastIndexOf("</body>");
  if (b < 0) return html;
  let dst = null;
  try {
    const f = vbPageFacts(html);
    dst = (place && vbNearest(dests, place.lat, place.lng, f.city || place.name, f.cc)) || vbByName(dests, f.city, f.state, f.cc);
  } catch (e) { dst = null; }
  const url = vbDestUrl(dst);
  const tag = `<script id="rtt-vb-js"${url ? ` data-vd="${escAttr(dst.id)}" data-vu="${escAttr(url)}"` : ""}>`;
  return html.slice(0, b) + VB_CSS + tag + VB_JS + "</script>" + html.slice(b);
}
