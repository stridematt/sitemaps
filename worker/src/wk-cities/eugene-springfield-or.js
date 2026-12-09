// Eugene and Springfield this-weekend page settings (Dec 9 2026; docs/oregon-regions.md, docs/state-autopilot.md).
// Written by tools/regions/or/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-OR/eugene-springfield), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/eugene-springfield-or",
  guide: "/oregon-events/eugene/best-christmas-activities",
  stay22: { lat: "44.0521", lng: "-123.0868", v: "Eugene", c: "eugene-springfield-or-this-weekend-map" },
  short: "Eugene",
  seo: "Eugene",
  inName: "Eugene and Springfield",
  say: "Eugene and Springfield", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in downtown Eugene, near the Hult Center. From there Springfield is across the river and Cottage Grove is 20 minutes south.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Eugene, Oregon",
    state: "-or", stateName: "Oregon",
    links: [["/oregon-events/eugene/best-christmas-activities/this-weekend", "Christmas events this weekend: Eugene and Springfield", "Saturday and Sunday by area, with times and the forecast"], ["/oregon-events/portland/best-christmas-activities", "Christmas events in Portland", "Our Portland city guide"], ["/oregon-events/beaverton-hillsboro/best-christmas-activities", "Christmas events in Beaverton and Hillsboro", "Our region guide"], ["/oregon-events/salem/best-christmas-activities", "Christmas events in Salem and the Mid-Valley", "Our region guide"], ["/oregon-events/best-christmas-activities", "Christmas events across Oregon", "Our state guide, with the coast and Medford"], ["/blog/christmas-train-ride-oregon", "Christmas train rides in Oregon", "The Holiday Express, the Candy Cane Express and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/or/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /nutcracker|winter wonderland|candlelight|snow shows|heart of christmas|christmas at pemberley|winter lights|cirque|northern lights|elf/i,
  guideSkip: /oakway|festival of trees|saturday market|sensory santa/i,
  wkLandmark: { name: "Cottage Grove Speedway Lights", re: /walking in a winter wonderland at cottage grove speedway/i, main: /walking in a winter wonderland at cottage grove speedway/i },
  landmark: { name: "Eugene Ballet Nutcracker", re: /eugene ballet: the nutcracker/i, main: /eugene ballet: the nutcracker/i,
    tip: "Six shows at the Hult Center from December 19 to 24; tickets from $32" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/eugene|springfield|veneta|junction city|pleasant hill|leaburg|oakridge|crescent lake|mckenzie/.test(l)) return "Eugene and Springfield";
    if (/cottage grove|creswell/.test(l)) return "Cottage Grove and Creswell";
    return "Eugene and Springfield"; },
  order: ["Eugene and Springfield", "Cottage Grove and Creswell"],
  unit: "area",
  hub: "eugene-or", lat: 44.0, lng: -123.03, r: 0.4, city: "Eugene and Springfield", metro: "portland", state: "/oregon-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for Eugene and Springfield, with Cottage Grove and Creswell to the south and Pleasant Hill, Veneta and the McKenzie valley around them. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "Saturday, December 12 is busy: a free family music morning downtown, Santa and the 6 pm snow show at 5th Street Public Market, and the Creswell Winter Lights Festival. For the whole family, the Cottage Grove Speedway lights are open that night until 10. For two of you, the Holiday Concert in Eugene that evening is the easy pick."],
  stay: {"Eugene and Springfield": "Eugene, Oregon", "Cottage Grove and Creswell": "Eugene, Oregon"},
  stayCity: "Eugene, Oregon",
  around: "Getting around: Eugene and Springfield are a driving area with good buses. LTD buses and the EmX line link downtown Eugene with Springfield, and the 5 runs south to Creswell and Cottage Grove.",
};
