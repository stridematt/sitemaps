// St. Augustine and Palm Coast this-weekend page settings (Dec 10 2026, Florida pass 2; docs/florida-regions.md, docs/weekend-cities/st-augustine-area-fl.md).
// A region guide: its base is a placeholder address that never had a page (the region key "st-augustine-area" is not a town slug; the D1 move
// row joins it to the guide by place_id US-FL/st-augustine-area), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/st-augustine-area-fl",
  guide: "/florida-events/st-augustine/best-christmas-activities",
  stay22: { lat: "29.8947", lng: "-81.3145", v: "Historic Downtown St. Augustine", c: "st-augustine-area-fl-this-weekend-map" },
  short: "St. Augustine",
  seo: "St. Augustine",
  inName: "St. Augustine and Palm Coast",
  say: "St. Augustine and Palm Coast", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would stay in or near the historic district so the lights, the Colonial Quarter and the bayfront are a walk; Palm Coast is about 30 minutes south for its parade.",
    todoH: "More to book with the family nearby",
    todoP: "St. Augustine's forts, museums and trolley tours fill a December day before the lights come on. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "St. Augustine, Florida",
    state: "-fl", stateName: "Florida",
    links: [["/florida-events/st-augustine/best-christmas-activities/this-weekend", "Christmas events this weekend: St. Augustine and Palm Coast", "Saturday and Sunday by area, with times and the forecast"], ["/florida-events/st-augustine/best-christmas-activities", "Christmas events in St. Augustine and Palm Coast", "Our region guide, every event we checked"], ["/florida-events/jacksonville/best-christmas-activities", "Christmas events in Jacksonville", "Our city guide, about 45 minutes north"], ["/florida-events/best-christmas-activities", "Christmas events across Florida", "Our Florida page, with every city and region guide"], ["/blog/christmas-train-ride-florida", "Christmas train rides in Florida", "Santa trains across the state, with dates and prices"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/fl/reg_*.py. The guide and the weekend page lead
  // with different events; names a page of ours already wins, and past events, stay out of the description (guideSkip).
  demand: /regatta|farmstead|zorayda|christmas market|starlight|holiday market|posadas|festival of lights|hastings|nutcracker|bunnell/i,
  guideSkip: /nights of lights|st\.? augustine christmas parade|tree lighting|ride with santa/i,
  wkLandmark: { name: "Holiday Regatta of Lights", re: /holiday regatta of lights/i, main: /holiday regatta of lights/i },
  landmark: { name: "Ancient City Farmstead Christmas", re: /ancient city farmstead/i, main: /ancient city farmstead/i,
    tip: "Seven dates from December 12 to 22: Santa&rsquo;s Workshop and a tree over 50 feet tall" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/palm coast|bunnell|flagler/.test(l)) return "Palm Coast and Bunnell";
    if (/hastings|palatka/.test(l)) return "Hastings and Palatka";
    return "St. Augustine"; },
  order: ["St. Augustine", "Palm Coast and Bunnell", "Hastings and Palatka"],
  unit: "area",
  hub: "st-augustine-fl", lat: 29.75, lng: -81.3, r: 0.5, city: "St. Augustine", metro: "st-augustine", state: "/christmas-events/florida",
  hood: (pc, area) => area,
  intro: ["St. Augustine on a December weekend is mostly on foot, and we, Matt and Kelsey, would park once in the historic district and walk: the bayfront, the Colonial Quarter, the museums, then the lights. Palm Coast and the farm towns west of the city fill in the daytime. Every event here was checked on its host's own page, with times, prices and the forecast.", "Friday, Bunnell holds its Christmas festival at JB King Park and Putnam's Festival of Lights runs in East Palatka. Saturday starts with the Hastings parade at 10; Las Posadas fills Mission Nombre de Dios from 3, the beach market opens at the pier at 3, the Holiday Regatta of Lights crosses Matanzas Bay at 6, and Palm Coast's Starlight Parade steps off at 6. Ancient City Farmstead's Christmas Experience opens both days."],
  stay: { "St. Augustine": "Historic Downtown St. Augustine, St. Augustine", "Palm Coast and Bunnell": "Palm Coast, Florida", "Hastings and Palatka": "St. Augustine, Florida" },
  stayCity: "St. Augustine, Florida",
  around: "Getting around: downtown is a walking town once you park. St. Augustine Beach is across the Bridge of Lions, Ancient City Farmstead is west of the city, Palm Coast is about 30 minutes south on I-95 or US 1, and Hastings and East Palatka are 20 to 40 minutes west.",
};
