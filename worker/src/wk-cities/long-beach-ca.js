// Long Beach and the South Bay this-weekend page settings (Dec 9 2026; docs/california-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ca/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-CA/long-beach), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/long-beach-ca",
  guide: "/california-events/long-beach/best-christmas-activities",
  stay22: { lat: "33.7701", lng: "-118.1937", v: "Long Beach", c: "long-beach-ca-this-weekend-map" },
  short: "Long Beach",
  seo: "Long Beach",
  inName: "Long Beach and the South Bay",
  say: "Long Beach and the South Bay", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in downtown Long Beach, near the Queen Mary. From there the beach cities are a short drive west.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Long Beach, California",
    state: "-ca", stateName: "California",
    links: [["/california-events/long-beach/best-christmas-activities/this-weekend", "Christmas events this weekend: Long Beach and the South Bay", "Saturday and Sunday by area, with times and the forecast"], ["/california-events/los-angeles/best-christmas-activities", "Christmas events in Los Angeles", "Our city guide"], ["/california-events/orange-county/best-christmas-activities", "Christmas events in Orange County", "Our region guide"], ["/california-events/san-gabriel-valley/best-christmas-activities", "Christmas events in Pasadena and the San Gabriel Valley", "Our region guide"], ["/california-events/inland-empire/best-christmas-activities", "Christmas events in Rancho Cucamonga and the Inland Empire", "Our region guide"], ["/california-events/north-county-san-diego/best-christmas-activities", "Christmas events in North County San Diego", "Our region guide"], ["/blog/christmas-train-ride-california", "Christmas train rides in California", "The Polar Express in Perris, Irvine Park Railroad and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/ca/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /queen mary|santa stroll|redondo pier|fireworks|nutcracker|christmas carol|bembridge|candlelight/i,
  guideSkip: /long beach tree lighting|belmont shore|santa takes flight|torrance memorial/i,
  wkLandmark: { name: "Hermosa Beach Santa Stroll", re: /california great santa stroll/i, main: /california great santa stroll/i },
  landmark: { name: "Queen Mary Gingerbread Workshop", re: /gingerbread house holiday workshop at the queen mary/i, main: /gingerbread house holiday workshop at the queen mary/i,
    tip: "Hourly afternoon sessions on December 19 and 20; tickets from $36.98" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/long beach|lakewood|paramount|norwalk|bellflower|pico rivera|la mirada|la habra/.test(l)) return "Long Beach and Lakewood";
    if (/hermosa|redondo|manhattan|torrance|lomita|palos verdes|san pedro|gardena|carson/.test(l)) return "The beach cities and Palos Verdes";
    return "Long Beach and Lakewood"; },
  order: ["Long Beach and Lakewood", "The beach cities and Palos Verdes"],
  unit: "area",
  hub: "long-beach-ca", lat: 33.85, lng: -118.2, r: 0.25, city: "Long Beach and the South Bay", metro: "los-angeles", state: "/christmas-events/california",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for Long Beach and the South Bay, from Long Beach and Lakewood to Hermosa, Redondo and Manhattan Beach, Palos Verdes and San Pedro. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "Saturday, December 12 is a beach day here: the free Santa Stroll in Hermosa at 9 am and the free concert on the Redondo pier in the afternoon. For two of you, A Christmas Carol in Long Beach is the easy pick. With the kids we would book the Queen Mary gingerbread workshop."],
  stay: {"Long Beach and Lakewood": "Long Beach, California", "The beach cities and Palos Verdes": "Long Beach, California"},
  stayCity: "Long Beach, California",
  around: "Getting around: the South Bay is a driving area. PCH links the beach cities, and the 405 and the 710 reach Long Beach. Metro's A Line runs into downtown Long Beach.",
};
