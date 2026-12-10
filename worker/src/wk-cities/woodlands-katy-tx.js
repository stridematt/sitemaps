// The Woodlands, Katy and Spring this-weekend page settings (Dec 10 2026; docs/texas-regions.md, docs/state-autopilot.md).
// Written by tools/regions/tx/fin/mk_wk2.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-TX/woodlands-katy), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/woodlands-katy-tx",
  guide: "/texas-events/woodlands-katy/best-christmas-activities",
  stay22: { lat: "30.1658", lng: "-95.4613", v: "The Woodlands", c: "woodlands-katy-tx-this-weekend-map" },
  short: "Woodlands",
  seo: "The Woodlands",
  inName: "The Woodlands, Katy and Spring",
  say: "The Woodlands, Katy and Spring", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in The Woodlands, near the Waterway. Tomball is twenty minutes west, Conroe twenty minutes north, and Katy is down the Grand Parkway.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "The Woodlands, Texas",
    state: "-tx", stateName: "Texas",
    links: [["/texas-events/woodlands-katy/best-christmas-activities/this-weekend", "Christmas events this weekend: The Woodlands, Katy and Spring", "Saturday and Sunday by area, with times and the forecast"], ["/texas-events/houston/best-christmas-activities", "Christmas events in Houston", "Our city guide"], ["/texas-events/best-christmas-activities", "Christmas events across Texas", "Our state guide, with every city and region guide"], ["/texas-events/galveston-pearland/best-christmas-activities", "Christmas events in Galveston, Pearland and Sugar Land", "Our region guide"], ["/texas-events/round-rock-georgetown/best-christmas-activities", "Christmas events in Round Rock, Georgetown and Cedar Park", "Our region guide"], ["/texas-events/new-braunfels-san-marcos/best-christmas-activities", "Christmas events in New Braunfels, San Marcos and Boerne", "Our region guide"], ["/blog/christmas-train-ride-texas", "Christmas train rides in Texas", "The Polar Express in Galveston and Palestine, the North Pole Flyer from Bertram and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/tx/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /waterway|market street|tomball|light park|candlelight|tubachristmas|christmas at the park|old time christmas tree farm|sensory santa/i,
  guideSkip: /humble christmas parade|parade of lights|polar express/i,
  wkLandmark: { name: "Tomball German Christmas Market", re: /tomball german christmas market/i, main: /tomball german christmas market/i },
  landmark: { name: "Holiday on The Waterway", re: /holiday on the waterway/i, main: /holiday on the waterway/i,
    tip: "Nightly from November 21 to January 3, with free fireworks on December Friday nights" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/the woodlands|spring|tomball/.test(l)) return "The Woodlands, Spring and Tomball";
    if (/conroe|montgomery|magnolia/.test(l)) return "Conroe, Montgomery and Magnolia";
    if (/humble|atascocita|kingwood/.test(l)) return "Humble and Atascocita";
    if (/katy|cypress|fulshear/.test(l)) return "Katy and Cypress";
    return "The Woodlands, Spring and Tomball"; },
  order: ["The Woodlands, Spring and Tomball", "Conroe, Montgomery and Magnolia", "Humble and Atascocita", "Katy and Cypress"],
  unit: "area",
  hub: "the-woodlands-tx", lat: 30.1, lng: -95.55, r: 0.4, city: "The Woodlands, Katy and Spring", metro: "houston", state: "/christmas-events/texas",
  hood: (pc, area) => area,
  intro: ["North of Houston the Christmas weekends happen outside, on the Waterway, on Market Street and in Tomball's old downtown, and Matt and Kelsey sorted them by town for families who would rather not cross the whole metro twice. We checked each one on its host's own page, then laid out Saturday and Sunday by area with start times, prices and the forecast.", "Tomball's German Christmas Market fills downtown Friday night through Sunday afternoon, free to walk in. Montgomery has its parade, Kressmas and the candlelight home tour all on Saturday, and Katy has TubaChristmas and Christmas at The Park. The Waterway lights in The Woodlands and both Light Parks in Spring and Katy run every evening, so any night works for those."],
  stay: {"The Woodlands, Spring and Tomball": "The Woodlands, Texas", "Conroe, Montgomery and Magnolia": "The Woodlands, Texas", "Humble and Atascocita": "The Woodlands, Texas", "Katy and Cypress": "The Woodlands, Texas"},
  stayCity: "The Woodlands, Texas",
  around: "Getting around: this is a driving area. I-45 runs north from Houston past Spring and The Woodlands to Conroe, the Grand Parkway (99) links Katy, Cypress and Spring, and Highway 249 heads up to Tomball and Magnolia.",
};
