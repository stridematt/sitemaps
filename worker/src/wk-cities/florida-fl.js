// Florida this-weekend page settings (Dec 10 2026, Florida finish; docs/florida-regions.md, docs/state-autopilot.md).
// Written by tools/regions/fl/mk_wk_fin.py. A region or state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-FL/florida), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/florida-fl",
  guide: "/florida-events/best-christmas-activities",
  stay22: { lat: "29.1872", lng: "-82.1401", v: "Ocala, Florida", c: "florida-fl-this-weekend-map" },
  short: "Florida",
  seo: "Florida",
  inName: "Florida",
  say: "Florida", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base by the part of the state we are visiting; for a weekend in the middle of Florida, Ocala puts the World Equestrian Center and the springs in reach.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Tallahassee, Florida",
    state: "-fl", stateName: "Florida",
    links: [["/florida-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Florida", "Saturday and Sunday by area, with times and the forecast"], ["/florida-events/pensacola/best-christmas-activities", "Christmas events in Pensacola and the Emerald Coast", "Our region guide"], ["/florida-events/tallahassee/best-christmas-activities", "Christmas events in Tallahassee and the Big Bend", "Our region guide"], ["/florida-events/st-augustine/best-christmas-activities", "Christmas events in St. Augustine and Palm Coast", "Our region guide"], ["/florida-events/jacksonville/best-christmas-activities", "Christmas events in Jacksonville", "Our city guide, with the beaches and Clay County"], ["/florida-events/orlando/best-christmas-activities", "Christmas events in Orlando", "Our city guide, with Kissimmee and Winter Park"], ["/florida-events/tampa/best-christmas-activities", "Christmas events in Tampa", "Our city guide, with Brandon and Wesley Chapel"], ["/florida-events/miami/best-christmas-activities", "Christmas events in Miami", "Our city guide, with Coral Gables and Miami Beach"], ["/florida-events/fort-lauderdale/best-christmas-activities", "Christmas events in Fort Lauderdale and Broward County", "Our region guide"], ["/florida-events/lakeland/best-christmas-activities", "Christmas events in Lakeland and Polk County", "Our region guide"], ["/florida-events/spring-hill/best-christmas-activities", "Christmas events in Spring Hill and the Nature Coast", "Our region guide"], ["/blog/christmas-train-ride-florida", "Christmas train rides in Florida", "The North Pole Express in Parrish, the Santa Express in Sebring and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/fl/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  // Pass 2 (Dec 10 2026): Tallahassee, Pensacola and St. Augustine have region guides that lead with Oven Park, Winterfest and the
  // Ancient City Farmstead, so this page leads with Winter Wonderland in Ocala and its weekend page with the Breakfast with Santa there.
  demand: /winter wonderland|breakfast with santa|wakulla|regatta|legoland|bricktacular/i,
  guideSkip: /nights of lights|enchant|christmas town|gaylord|zoolights|holiday nights|luminosa|north pole express|ocala christmas parade|winter waterland|winterfest boat parade|st\. augustine christmas parade|oven park|winterfest christmas|farmstead|candy cane lane|pensacola christmas parade/i,
  wkLandmark: { name: "World Equestrian Center Breakfast with Santa", re: /equestrian center breakfast with santa/i, main: /equestrian center breakfast with santa/i },
  landmark: { name: "Ocala Winter Wonderland", re: /winter wonderland in ocala|winter-wonderland-ocala/i, main: /winter wonderland in ocala/i,
    tip: "Wednesday to Sunday, 5 to 9 pm, to December 23, plus December 26 and 27, at the World Equestrian Center" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/tallahassee|wakulla|crawfordville|pensacola|gulf breeze|pace|milton|navarre|fort walton beach|miramar beach|destin|panama city/.test(l)) return "North Florida and the Panhandle";
    if (/st. augustine|st augustine|hastings|palm coast|bunnell|flagler beach|ocala|palatka|east palatka|jacksonville|gainesville/.test(l)) return "The First Coast and Ocala";
    if (/orlando|kissimmee|winter haven|lakeland|sanford|clermont|melbourne|daytona|spring hill|brooksville/.test(l)) return "Central Florida";
    if (/tampa|st. petersburg|sarasota|fort myers|naples|miami|fort lauderdale|west palm beach|port st. lucie|hallandale|davie/.test(l)) return "South Florida and the Gulf Coast";
    return "North Florida and the Panhandle"; },
  order: ["North Florida and the Panhandle", "The First Coast and Ocala", "Central Florida", "South Florida and the Gulf Coast"],
  unit: "area",
  poolTop: 50,
  pool: ["/christmas-events/orlando-fl", "/christmas-events/jacksonville-fl", "/christmas-events/miami-fl", "/christmas-events/tampa-fl", "/christmas-events/st-petersburg-fl", "/christmas-events/fort-myers-fl", "/christmas-events/west-palm-beach-fl", "/christmas-events/sarasota-fl", "/christmas-events/gainesville-fl", "/christmas-events/port-saint-lucie-fl", "/christmas-events/port-orange-fl", "/christmas-events/seminole-county-fl", "/christmas-events/lake-county-fl", "/christmas-events/space-coast-fl", "/christmas-events/broward-fl", "/christmas-events/polk-county-fl", "/christmas-events/tallahassee-area-fl", "/christmas-events/pensacola-area-fl", "/christmas-events/st-augustine-area-fl", "/christmas-events/nature-coast-fl"],
  wkLeave: { bases: ["/christmas-events/miami-fl", "/christmas-events/orlando-fl", "/christmas-events/st-petersburg-fl", "/christmas-events/west-palm-beach-fl", "/christmas-events/jacksonville-fl", "/christmas-events/fort-myers-fl", "/christmas-events/tampa-fl", "/christmas-events/gainesville-fl", "/christmas-events/sarasota-fl"], ids: /^ev-(?:st-augustine-st-augustine-nights|jacksonville-zoolights|kissimmee-christmas-at-gaylord|tampa-christmas-town|st-petersburg-enchant|fort-myers-51st|miami-luminosa)/ },
  hub: "tallahassee-fl", lat: 28.6, lng: -82.4, r: 1, city: "Florida", metro: "orlando", state: "/christmas-events/florida",
  hood: (pc, area) => area,
  intro: ["Florida's December is spread from the Panhandle to the Keys, and Matt and Kelsey's state weekend page gathers it in one place: the biggest events from every Florida guide this weekend, with Ocala in the middle of the state. Each event was checked on its host's own page, and Saturday and Sunday are set out by part of the state with times, prices and the forecast.", "In Ocala, the World Equestrian Center serves Breakfast with Santa on Saturday morning and runs Winter Wonderland in the evenings, and the Ocala Christmas Parade rolls down Silver Springs Boulevard on Saturday. Tallahassee, Pensacola and St. Augustine have their own guides and weekend pages now, linked below, and their biggest events are here too."],
  stay: {"North Florida and the Panhandle": "Tallahassee, Florida", "The First Coast and Ocala": "Tallahassee, Florida", "Central Florida": "Tallahassee, Florida", "South Florida and the Gulf Coast": "Tallahassee, Florida"},
  stayCity: "Tallahassee, Florida",
  around: "Getting around: Florida is a driving state. I-10 crosses the north from Pensacola through Tallahassee to Jacksonville, I-75 runs from the Georgia line through Gainesville, Ocala and Tampa to Naples, and I-95 follows the Atlantic coast from St. Augustine to Miami.",
};
