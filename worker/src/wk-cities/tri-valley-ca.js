// Walnut Creek, Concord and the Tri-Valley this-weekend page settings (Dec 9 2026; docs/california-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ca/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-CA/tri-valley), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/tri-valley-ca",
  guide: "/california-events/tri-valley/best-christmas-activities",
  stay22: { lat: "37.9101", lng: "-122.0652", v: "Walnut Creek", c: "tri-valley-ca-this-weekend-map" },
  short: "Walnut Creek",
  seo: "Walnut Creek",
  inName: "Walnut Creek, Concord and the Tri-Valley",
  say: "Walnut Creek, Concord and the Tri-Valley", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Walnut Creek, near Civic Park. From there Concord is a short drive north and Danville is down the 680.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Walnut Creek, California",
    state: "-ca", stateName: "California",
    links: [["/california-events/tri-valley/best-christmas-activities/this-weekend", "Christmas events this weekend: Walnut Creek, Concord and the Tri-Valley", "Saturday and Sunday by area, with times and the forecast"], ["/california-events/san-francisco/best-christmas-activities", "Christmas events in San Francisco", "Our city guide"], ["/california-events/east-bay/best-christmas-activities", "Christmas events in Oakland, Berkeley and the East Bay", "Our region guide"], ["/california-events/monterey-bay/best-christmas-activities", "Christmas events in Monterey Bay and Santa Cruz", "Our region guide"], ["/blog/christmas-train-ride-california", "Christmas train rides in California", "The Train of Lights in Niles Canyon, Santa Cruz and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/ca/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /garden of d|walnut creek on ice|yamaguchi|christmas carol|blackhawk|holidays in the valley|jolly landing|yuletide|nutcracker|donuts with santa/i,
  guideSkip: /wonder of lights|magic of lights|concord pavilion/i,
  wkLandmark: { name: "Santa's Jolly Landing", re: /jolly landing/i, main: /jolly landing/i },
  landmark: { name: "Garden of D'Lights", re: /garden of d.{0,8}lights/i, main: /garden of d.{0,8}lights/i,
    tip: "Select evenings through January 1; adults $29 to $35" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/walnut creek|lafayette|moraga|orinda|concord|pleasant hill|martinez|alamo/.test(l)) return "Walnut Creek, Lafayette and Concord";
    if (/danville|san ramon|dublin|blackhawk/.test(l)) return "Danville, San Ramon and Dublin";
    if (/pleasanton|livermore/.test(l)) return "Pleasanton and Livermore";
    if (/pittsburg|antioch|oakley|brentwood/.test(l)) return "Pittsburg and Antioch";
    return "Walnut Creek, Lafayette and Concord"; },
  order: ["Walnut Creek, Lafayette and Concord", "Danville, San Ramon and Dublin", "Pleasanton and Livermore", "Pittsburg and Antioch"],
  unit: "area",
  hub: "walnut-creek-ca", lat: 37.85, lng: -121.98, r: 0.3, city: "Walnut Creek, Concord and the Tri-Valley", metro: "san-francisco", state: "/christmas-events/california",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for Walnut Creek, Concord and the Tri-Valley, from Concord, Walnut Creek and Lafayette through Danville and San Ramon to Dublin, Pleasanton and Livermore. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "On Saturday, December 12 Santa lands by helicopter at Buchanan Field in Concord at 10 am, weather permitting, and Livermore has donuts with Santa that morning. For two of you, the Garden of D'Lights and A Christmas Carol in Walnut Creek are the easy pick. With the kids we would skate at Walnut Creek on Ice."],
  stay: {"Walnut Creek, Lafayette and Concord": "Walnut Creek, California", "Danville, San Ramon and Dublin": "Walnut Creek, California", "Pleasanton and Livermore": "Walnut Creek, California", "Pittsburg and Antioch": "Walnut Creek, California"},
  stayCity: "Walnut Creek, California",
  around: "Getting around: this is a driving area. The 680 runs from Concord through Walnut Creek and Danville to Dublin, and the 580 links Dublin, Pleasanton and Livermore. BART reaches Walnut Creek, Concord and Dublin.",
};
