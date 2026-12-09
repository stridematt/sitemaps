// Oakland, Berkeley and the East Bay this-weekend page settings (Dec 9 2026; docs/california-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ca/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-CA/east-bay), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/east-bay-ca",
  guide: "/california-events/east-bay/best-christmas-activities",
  stay22: { lat: "37.8044", lng: "-122.2712", v: "Oakland, East Bay", c: "east-bay-ca-this-weekend-map" },
  short: "East Bay",
  seo: "East Bay",
  inName: "Oakland, Berkeley and the East Bay",
  say: "Oakland, Berkeley and the East Bay", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Oakland near Jack London Square. From there Berkeley is a short BART ride north and Alameda is across the estuary.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Oakland, California",
    state: "-ca", stateName: "California",
    links: [["/california-events/east-bay/best-christmas-activities/this-weekend", "Christmas events this weekend: Oakland, Berkeley and the East Bay", "Saturday and Sunday by area, with times and the forecast"], ["/california-events/san-francisco/best-christmas-activities", "Christmas events in San Francisco", "Our city guide"], ["/california-events/tri-valley/best-christmas-activities", "Christmas events in Walnut Creek, Concord and the Tri-Valley", "Our region guide"], ["/california-events/monterey-bay/best-christmas-activities", "Christmas events in Monterey Bay and Santa Cruz", "Our region guide"], ["/blog/christmas-train-ride-california", "Christmas train rides in California", "The Train of Lights in Niles Canyon, Santa Cruz and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/ca/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /tilden|hornet|fairy winterland|chabot|lawrence hall|santa stroll|santa on solano|revels|nutcracker|snow day/i,
  guideSkip: /train of lights|niles canyon/i,
  wkLandmark: { name: "Selfies with Santa", re: /selfies with santa/i, main: /selfies with santa/i },
  landmark: { name: "Tilden Steam Train", re: /tilden steam train/i, main: /tilden steam train/i,
    tip: "$5 per ride, on the dates on its card through January 1" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/oakland|berkeley|alameda|albany|emeryville|piedmont/.test(l)) return "Oakland, Berkeley and Alameda";
    if (/san leandro|castro valley|hayward|union city|newark|fremont/.test(l)) return "San Leandro to Fremont";
    if (/richmond|san pablo|pinole|hercules|el cerrito/.test(l)) return "Richmond and the north shore";
    return "Oakland, Berkeley and Alameda"; },
  order: ["Oakland, Berkeley and Alameda", "San Leandro to Fremont", "Richmond and the north shore"],
  unit: "area",
  hub: "oakland-ca", lat: 37.8, lng: -122.25, r: 0.25, city: "Oakland, Berkeley and the East Bay", metro: "san-francisco", state: "/christmas-events/california",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for Oakland, Berkeley and the East Bay, from Richmond and Berkeley through Oakland and Alameda down to Hayward and Fremont. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "Saturday, December 12 is an Oakland day: free selfies with Santa at Jack London Square and the Laurel Santa Stroll, both noon to 4. For two of you, Midwinter Revels in Hayward is the easy pick. With the kids we would ride the little Tilden steam train in the Berkeley hills, $5 a ride."],
  stay: {"Oakland, Berkeley and Alameda": "Oakland, California", "San Leandro to Fremont": "Oakland, California", "Richmond and the north shore": "Oakland, California"},
  stayCity: "Oakland, California",
  around: "Getting around: BART runs through Richmond, Berkeley, Oakland, San Leandro, Hayward and Fremont, and the ferry links Alameda and Oakland with San Francisco. The Tilden train is a drive up into the hills.",
};
