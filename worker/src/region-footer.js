// Dec 9 2026 (Matt, Roanoke and the Blue Ridge): the bottom of a region guide gets what the event pages end with, a
// Stay22 hotel map and Viator's search widget, each with copy written for that place, then a block of links to the
// rest of the state on the site: Christmas trains, train museums, Christmas Live in each of the state's cities with
// videos, the state's events and the other city guides. The guide gets all three; its weekend page, which already has
// hotels and a booking slot, gets the links.
// Settings: wk-cities/<city>.js `footer` { stayH, stayP, todoH, todoP, todoTerm, state, stateName, links: [[href, label, note]] }.
// The map is filled by wkStay22 (the first .rtt-wk__stay section on the page).

const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const VF_REF = "W-ee67ff2c-6488-4e1e-83bb-0b0d8e7f0a0b";

export const RF_CSS = `<style id="rtt-rf-css">
.rtt-rf{margin:40px 0 18px;text-align:left;font-family:Nunito,-apple-system,"Segoe UI",sans-serif}
.rtt-rf__box{scroll-margin-top:110px;margin:0 0 22px;padding:22px 20px;border-radius:18px;background:#f6f1e8}
.rtt-rf__box h2,.rtt-rf__links h2{margin:0 0 8px!important;font-size:clamp(22px,3vw,28px)!important;line-height:1.2!important}
.rtt-rf__box p{margin:0 0 8px!important;font-size:16px;line-height:1.55}
.rtt-rf .rtt-rf__n{font-size:13px!important;color:#6b625b!important}
.rtt-rf__links{padding:20px;border:1px solid #ecdcc6;border-radius:18px;background:#fffaf2}
.rtt-rf__links ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px}
.rtt-rf__links li{margin:0!important;padding:0!important}
.rtt-rf__links li::before{content:none!important}
.rtt-rf__links a{display:block;min-height:48px;box-sizing:border-box;padding:11px 14px;border-radius:12px;background:#f4eadb;color:#24392f!important;text-decoration:none!important;font:700 15px/1.35 Nunito,sans-serif}
.rtt-rf__links a small{display:block;margin-top:2px;font-weight:600;font-size:13px;color:#5b524b}
.rtt-rf__links a:hover,.rtt-rf__links a:focus-visible{background:#ecdcc4;outline:2px solid #24392f;outline-offset:2px}
.rtt-rf__live{margin:16px 0 0!important;font-weight:700}
.rtt-rf__chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.rtt-rf__chips a{display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border-radius:999px;background:#b8443a;color:#fff!important;text-decoration:none!important;font:800 14px/1 Nunito,sans-serif}
.rtt-rf__chips a span{margin-left:6px;font-weight:600;opacity:.85}
a.rtt-stay-go{display:flex;flex-direction:column;justify-content:center;box-sizing:border-box;min-height:48px;margin:10px 0 4px;padding:10px 16px;border:2px solid #24392f;border-radius:14px;background:#fff;color:#24392f!important;text-decoration:none!important;font:800 15.5px/1.25 Nunito,-apple-system,"Segoe UI",sans-serif}
a.rtt-stay-go small{margin-top:2px;font-weight:600;font-size:13px;color:#5b524b}
a.rtt-stay-go:hover,a.rtt-stay-go:focus-visible{background:#f6f1e8;outline:2px solid #24392f;outline-offset:2px}
</style>`;

// the state's cities on Christmas Live (the globe), most videos first
// Dec 9 2026: "-wa" is both Washington State and Western Australia (Perth, Mandurah, Bunbury and the rest); a Washington
// guide must not offer Perth's Christmas Live videos as Washington's
const AU_WA = /^(?:perth|mandurah|bunbury|fremantle|joondalup|rockingham|busselton|geraldton|kalgoorlie|broome|albany|margaret-river|esperance|karratha|port-hedland|armadale|midland|cottesloe|scarborough|subiaco)-wa$/;
// Dec 9 2026: "-co" is both Colorado and Colombia (Bogota, Medellin and the rest); a Colorado guide must not offer
// Colombia's Christmas Live videos as Colorado's
const CO_COL = /^(?:bogota|medellin|cali|barranquilla|cartagena|bucaramanga|pereira|dosquebradas|manizales|santa-marta|cucuta|ibague|villavicencio|pasto|armenia|neiva|monteria|sincelejo|valledupar|popayan|tunja|envigado|itagui|bello|soacha|chia|zipaquira|rionegro|sabaneta|la-ceja|guatape|palmira|buga|girardot|riohacha|leticia|san-andres|villa-de-leyva|barichara|salento|jardin|santa-fe-de-antioquia|floridablanca|giron|piedecuesta|facatativa|fusagasuga|sogamoso|duitama|yopal|quibdo|florencia|mocoa|apartado|turbo|tumaco|buenaventura|cartago|tulua|caldas|copacabana|la-estrella|girardota|marinilla|el-retiro|cajica|cota|funza|mosquera|madrid|la-calera|sopo|tocancipa|tenjo|tabio|subachoque)-co$/;
// Dec 10 2026: "-md" is both Maryland and Moldova (Chisinau and the rest); a Maryland guide must not offer Moldova's
// Christmas Live videos as Maryland's
const MD_MOL = /^(?:chisinau|balti|tiraspol|bender|cahul|ungheni|soroca|orhei|comrat|edinet|hincesti|straseni|causeni|drochia|ialoveni|floresti|calarasi|singerei|briceni|nisporeni|anenii-noi|criuleni|telenesti|rezina|glodeni|riscani|ocnita|donduseni|soldanesti|cimislia|leova|cantemir|basarabeasca|taraclia|vulcanesti|ceadir-lunga|codru|durlesti|vadul-lui-voda)-md$/;
// Dec 10 2026 (Indiana): "-in" is also India (Christmas Live hubs such as mumbai-in, new-delhi-in, chennai-in)
const IN_IND = /^(?:mumbai|new-delhi|delhi|hyderabad|chennai|bengaluru|bangalore|kanpur|lucknow|pathanamthitta|kolkata|goa|panaji|ahmedabad|pune|kochi|cochin|thiruvananthapuram|trivandrum|kottayam|thrissur|kozhikode|kollam|alappuzha|ernakulam|mangaluru|mangalore|mysuru|mysore|jaipur|chandigarh|shillong|aizawl|kohima|imphal|guwahati|nagpur|surat|vadodara|indore|bhopal|patna|ranchi|bhubaneswar|visakhapatnam|vijayawada|coimbatore|madurai|tiruchirappalli|puducherry|pondicherry|noida|gurugram|gurgaon|agra|varanasi|amritsar|dehradun|shimla|darjeeling|tuticorin|thoothukudi|nagercoil|kanyakumari|velankanni|vasai|bandra)-in$/;
// Dec 10 2026 (Illinois pass 2): "-il" is also Israel (Nazareth, Jerusalem, Haifa on Christmas Live); Illinois guides never offer their videos
const IL_ISR = /^(?:nazareth|jerusalem|haifa|tel-aviv|jaffa|tel-aviv-jaffa|bethlehem-of-galilee|tiberias|akko|acre|eilat|beersheba|be-er-sheva|ramla|lod|ein-karem|kafr-kanna|cana|capernaum|mount-tabor|caesarea|ashdod|ashkelon|netanya|herzliya|rishon-lezion|petah-tikva|holon|rehovot|safed|tzfat|shefa-amr|ibillin|fassuta|mi-ilya|jish|isfiya)(?:-[a-z-]+)?-il$/;
// Dec 10 2026 (Kentucky): "-ky" is also the Cayman Islands (camana-bay-ky, west-bay-ky, george-town-ky, place KY/...)
const KY_CAY = /^(?:george-town|george-town-waterfront|west-bay|camana-bay|seven-mile-beach|savannah|bodden-town|east-end|north-side|grand-cayman|cayman-brac|little-cayman|cayman-islands|rum-point)-ky$/;
// Dec 10 2026 (Montana state autopilot): "-mt" is also Malta (valletta-mt, qala-mt, bethlehem-fgajnsielem-mt); Montana's
// guides never offer Malta's Christmas Live videos
const MT_MLT = /(?:^|-)(?:valletta|qala|fgajnsielem|ghajnsielem|gozo|mdina|sliema|birgu|mellieha|rabat|victoria-gozo|malta|marsaxlokk|naxxar|mosta|nadur|xaghra|zabbar|st-julians|san-gwann)-mt$/;
// Dec 10 2026 (Arkansas): "-ar" is also Argentina (navidad-con-ninos-buenos-aires-ar, cordoba-ar, rosario-ar, places AR-*);
// Arkansas guides never offer Argentina's Christmas Live videos
const AR_ARG = /^(?:navidad-[a-z-]+|cascanueces-[a-z-]+|(?:villa-gobernador-galvez|ciudad-de-buenos-aires|concepcion-del-uruguay|malvinas-argentinas|partido-de-la-costa|santiago-del-estero|banda-del-rio-sali|comodoro-rivadavia|concepcion-tucuman|esteban-echeverria|general-san-martin|paso-de-los-libres|rivadavia-san-juan|san-martin-mendoza|san-pedro-de-jujuy|villa-constitucion|general-rodriguez|florencio-varela|presidente-peron|villa-carlos-paz|almirante-brown|lomas-de-zamora|rawson-san-juan|tres-de-febrero|mendoza-ciudad|nueve-de-julio|villa-mercedes|caleta-olivia|lujan-de-cuyo|mar-del-plata|puerto-iguazu|puerto-madryn|san-francisco|venado-tuerto|vicente-lopez|villa-dolores|bahia-blanca|barranqueras|buenos-aires|general-pico|general-roca|gualeguaychu|rio-gallegos|san-fernando|tres-arroyos|villa-gesell|alta-gracia|berazategui|el-calafate|jesus-maria|las-talitas|reconquista|resistencia|rio-tercero|san-lorenzo|san-nicolas|san-vicente|villa-maria|yerba-buena|avellaneda|cipolletti|corrientes|godoy-cruz|guaymallen|hurlingham|jose-c-paz|la-matanza|mar-de-ajo|marcos-paz|punta-alta|rio-cuarto|rio-grande|saenz-pena|san-isidro|san-miguel|san-rafael|santa-rosa|santo-tome|tafi-viejo|alderetes|argentina|bariloche|catamarca|chacabuco|chivilcoy|concordia|cutral-co|ituzaingo|las-heras|olavarria|pergamino|san-pedro|san-telmo|belgrano|canuelas|clorinda|eldorado|ensenada|la-banda|la-plata|la-rioja|martinez|mercedes|necochea|recoleta|san-juan|san-luis|santa-fe|tartagal|berisso|campana|chimbas|cordoba|escobar|formosa|mendoza|neuquen|palermo|palpala|pinamar|posadas|quilmes|rafaela|rosario|tucuman|ushuaia|ezeiza|moreno|parana|perico|tandil|trelew|viedma|zarate|jujuy|junin|lanus|lujan|maipu|merlo|moron|obera|pilar|salta|tigre|azul|caba|goya|oran)(?:-[a-z-]+)?)-ar$/;
// Dec 10 2026 (Idaho): "-id" is also Indonesia; its Christmas Live hubs stay off the Idaho guide's list
const ID_IDN = /^(?:jakarta|bali|denpasar|kuta|ubud|seminyak|surabaya|bandung|medan|yogyakarta|semarang|makassar|manado|batam|bogor|depok|tangerang|bekasi|malang|solo|surakarta|palembang|pekanbaru|padang|balikpapan|samarinda|pontianak|banjarmasin|kupang|ambon|jayapura|labuan-bajo|lombok|mataram|tomohon|bitung|toraja|rantepao|nias|ende|maumere|flores|sumba|timika|sorong|merauke)-id$/;
export function rfLiveCities(G, suffix, own) {
  const list = G && (G.cities || G.list || []);
  const arr = Array.isArray(list) ? list : Object.values(list || {});
  return arr.filter((c) => c && c.hub && String(c.hub).endsWith(suffix) && !(suffix === "-wa" && AU_WA.test(String(c.hub))) && !(suffix === "-co" && CO_COL.test(String(c.hub))) && !(suffix === "-md" && MD_MOL.test(String(c.hub))) && !(suffix === "-in" && IN_IND.test(String(c.hub))) && !(suffix === "-il" && IL_ISR.test(String(c.hub))) && !(suffix === "-ky" && KY_CAY.test(String(c.hub))) && !(suffix === "-ar" && AR_ARG.test(String(c.hub))) && !(suffix === "-id" && ID_IDN.test(String(c.hub))) && !(suffix === "-mt" && MT_MLT.test(String(c.hub))) && Number(c.n) > 0).sort((a, b) => (b.hub === own) - (a.hub === own) || b.n - a.n || String(a.city).localeCompare(b.city)).slice(0, 8);
// Dec 10 2026 (Delaware): "-de" is also Germany (frankfurt-de, berlin-de and hundreds more on Christmas Live), too many to
// list, so a Delaware guide offers only hubs that are Delaware towns. "-me" is also Montenegro (Maine, the same night).
const DE_US = /^(?:wilmington|dover|newark|middletown|new-castle|bear|glasgow|hockessin|pike-creek|claymont|smyrna|milford|seaford|georgetown|lewes|rehoboth-beach|dewey-beach|bethany-beach|fenwick-island|millsboro|selbyville|laurel|harrington|camden|camden-wyoming|felton|greenwood|frankford|delaware-city|odessa|townsend|elsmere|newport|ocean-view|milton|bridgeville|ellendale|yorklyn|winterthur)-de$/;
const ME_MNE = /^(?:podgorica|kotor|budva|tivat|herceg-novi|bar|ulcinj|cetinje|niksic|perast|sveti-stefan|petrovac|pljevlja|bijelo-polje|berane|danilovgrad|kolasin|zabljak)-me$/;
export function rfLiveCities(G, suffix, own) {
  const list = G && (G.cities || G.list || []);
  const arr = Array.isArray(list) ? list : Object.values(list || {});
  return arr.filter((c) => c && c.hub && String(c.hub).endsWith(suffix) && !(suffix === "-wa" && AU_WA.test(String(c.hub))) && !(suffix === "-co" && CO_COL.test(String(c.hub))) && !(suffix === "-md" && MD_MOL.test(String(c.hub))) && !(suffix === "-in" && IN_IND.test(String(c.hub))) && !(suffix === "-il" && IL_ISR.test(String(c.hub))) && !(suffix === "-ky" && KY_CAY.test(String(c.hub))) && !(suffix === "-de" && !DE_US.test(String(c.hub))) && !(suffix === "-me" && ME_MNE.test(String(c.hub))) && Number(c.n) > 0).sort((a, b) => (b.hub === own) - (a.hub === own) || b.n - a.n || String(a.city).localeCompare(b.city)).slice(0, 8);
}

export function rfLinksHtml(F, live, skip) {
  if (!F || !F.links) return "";
  const items = F.links.filter((l) => l[0] !== skip).map(([h, l, n]) => `<li><a href="${esc(h)}">${esc(l)}${n ? `<small>${esc(n)}</small>` : ""}</a></li>`).join("");
  const chips = live && live.length ? `<p class="rtt-rf__live">Watch Christmas live in ${esc(F.stateName)}: videos from the people who run these events</p><div class="rtt-rf__chips">`
    + live.map((c) => `<a href="/christmas-live-around-the-world?city=${encodeURIComponent(c.hub)}" data-rtt-live-cta="region_footer">${esc(c.city)}<span>${c.n} video${c.n === 1 ? "" : "s"}</span></a>`).join("") + `</div>` : "";
  return `<section class="rtt-rf__links" aria-labelledby="rtt-rf-lh"><h2 id="rtt-rf-lh">More Christmas in ${esc(F.stateName)} from Rally</h2><ul>${items}</ul>${chips}</section>`;
}

// Dec 9 2026 (Matt: "a single element being referenced so we are not making the page heavy"): one template on the page;
// when a family opens an event card's parent tip, a copy of it goes in after that card's details link, once per card
export const RF_STAY_BTN = `<template id="rtt-stay-tpl"><a class="rtt-stay-go" href="#hotels" data-rtt-stay="card">Looking for a place to stay?<small>Hotels on our map, with prices for the weekend</small></a></template>`
  + `<script id="rtt-stay-js">document.addEventListener("toggle",function(e){var d=e.target;if(!d.open||!d.matches||!d.matches("details.rtt-xd"))return;var c=d.closest("section.rtt-pe-ride,li");if(!c||c.querySelector(".rtt-stay-go"))return;var a=c.querySelector("a.rtt-pe-ride__book"),t=document.getElementById("rtt-stay-tpl");if(a&&t)a.insertAdjacentElement("afterend",t.content.firstElementChild.cloneNode(true))},true);</script>`;

export function rfGuideHtml(F, C, live, today) {
  const to = new Date(Date.parse(today + "T12:00:00Z") + 3 * 864e5).toISOString().slice(0, 10);
  const stay = `<section class="rtt-rf__box rtt-wk__stay" id="hotels" aria-labelledby="rtt-rf-sh"><h2 id="rtt-rf-sh">${esc(F.stayH)}</h2><p>${F.stayP}</p><p class="rtt-rf__n" data-nosnippet>We earn a commission if you book through this map, at no cost to you.</p></section>`;
  const todo = `<section class="rtt-rf__box" id="rtt-rf-todo" aria-labelledby="rtt-rf-th"><h2 id="rtt-rf-th">${esc(F.todoH)}</h2><p>${F.todoP}</p>`
    + `<div data-vi-partner-id="P00336553" data-vi-widget-ref="${VF_REF}" data-vi-search-term="${esc(F.todoTerm || C.stayCity)}" data-vi-currency="USD" data-vi-language="EN" data-vi-travel-date-from="${esc(today)}" data-vi-travel-date-to="${esc(to)}" data-vi-travellers-adults="2"></div>`
    + `<script async src="https://www.viator.com/orion/partner/widget.js"></script><p class="rtt-rf__n" data-nosnippet>We earn a commission if you book through Viator, at no cost to you.</p></section>`;
  return `<div class="rtt-rf" id="rtt-rf" data-rf="guide">${stay}${todo}${rfLinksHtml(F, live, C.guide)}</div>${RF_STAY_BTN}`;
}
