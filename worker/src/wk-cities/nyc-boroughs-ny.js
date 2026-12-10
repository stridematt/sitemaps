// Brooklyn, Queens, Bronx, Staten Island this-weekend page settings (Dec 10 2026; docs/new-york-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ny/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-NY/nyc-boroughs), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/nyc-boroughs-ny",
  guide: "/new-york-events/nyc-boroughs/best-christmas-activities",
  stay22: { lat: "40.6782", lng: "-73.9442", v: "Brooklyn", c: "nyc-boroughs-ny-this-weekend-map" },
  short: "NYC boroughs",
  seo: "Brooklyn and Queens",
  inName: "Brooklyn, Queens, Bronx, Staten Island",
  say: "Brooklyn, Queens, Bronx, Staten Island", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would stay in Downtown Brooklyn, near the subway. From there the Botanic Garden is a few stops, BAM is a walk, and the Bronx Zoo is one long ride on the 2 train.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Brooklyn, New York",
    state: "-ny", stateName: "New York",
    links: [["/new-york-events/nyc-boroughs/best-christmas-activities/this-weekend", "Christmas events this weekend: Brooklyn, Queens, Bronx, Staten Island", "Saturday and Sunday by area, with times and the forecast"], ["/new-york-events/long-island/best-christmas-activities", "Christmas events on Long Island", "Our region guide"], ["/new-york-events/westchester-hudson-valley/best-christmas-activities", "Christmas events in Westchester and the Hudson Valley", "Our region guide"], ["/new-york-events/new-york-city/best-christmas-activities", "Christmas events in New York City", "Our Manhattan guide, from Rockefeller Center to Bryant Park"], ["/blog/christmas-train-ride-new-york", "Christmas train rides in New York", "The Polar Express, the Holiday Nostalgia Train and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ny/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /bronx zoo|lightscape|lantern|illuminate the farm|nutcracker|candlelight|christmas show|santa/i,
  guideSkip: /holiday train show|menorah|staten island mall|dyker/i,
  wkLandmark: { name: "Winter Lantern Festival", re: /winter lantern festival at snug harbor/i, main: /winter lantern festival at snug harbor/i },
  landmark: { name: "Bronx Zoo Holiday Lights", re: /holiday lights at the bronx zoo/i, main: /holiday lights at the bronx zoo/i,
    tip: "Select nights to January 3, including December 10 to 13 and 17 to 23; timed tickets" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/brooklyn/.test(l)) return "Brooklyn";
    if (/queens|flushing|elmhurst|astoria|jamaica|bayside|ridgewood/.test(l)) return "Queens";
    if (/bronx/.test(l)) return "The Bronx";
    if (/staten island/.test(l)) return "Staten Island";
    return "Brooklyn"; },
  order: ["Brooklyn", "Queens", "The Bronx", "Staten Island"],
  unit: "area",
  hub: "brooklyn-ny", lat: 40.68, lng: -73.92, r: 0.25, city: "Brooklyn, Queens, Bronx, Staten Island", metro: "new-york-city", state: "/christmas-events/new-york",
  hood: (pc, area) => area,
  intro: ["Getting around the boroughs at Christmas is mostly about picking one and staying put: the zoo and the Bronx Museum pair up nicely, Brooklyn's evenings are Lightscape and BAM, and Staten Island is a ferry ride to Snug Harbor's lanterns. Matt and Kelsey here; this is every event on our guide for these four boroughs that falls on this weekend, each checked against the host's own page, with times, prices and the forecast.", "Saturday, December 12 is the big one: the Bronx Museum's free Winter Wonderland family day from 1 pm, Holidaytopia at City Point, the Conference House holiday tour on Staten Island and The Brooklyn Nutcracker at 7. The lanterns at Snug Harbor and the Bronx Zoo lights are both open that night."],
  stay: {"Brooklyn": "Brooklyn, New York", "Queens": "Brooklyn, New York", "The Bronx": "Brooklyn, New York", "Staten Island": "Brooklyn, New York"},
  stayCity: "Brooklyn, New York",
  around: "Getting around: the 2 and 5 trains reach the Bronx Zoo, the 2 and 3 stop near the Brooklyn Botanic Garden, the 7 runs to Flushing, and the free Staten Island Ferry leaves Whitehall for St. George.",
};
