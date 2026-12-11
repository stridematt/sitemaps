// Lincoln this-weekend page settings (Dec 10 2026; docs/nebraska-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ne/mk_wk.py. A city guide: its base is the old town page /christmas-events/lincoln-ne (gone once the merge SQL runs; the Wisconsin model) (the D1
// move row joins it to the guide by place_id US-NE/lincoln), so the weekend machinery works as for every other guide.
// state: the old state page (/christmas-events/nebraska), never the state guide (docs/state-autopilot.md, Missouri lesson).
export default {
  base: "/christmas-events/lincoln-ne",
  guide: "/nebraska-events/lincoln/best-christmas-activities",
  stay22: { lat: "40.8136", lng: "-96.7026", v: "Downtown Lincoln", c: "lincoln-ne-this-weekend-map" },
  short: "Lincoln NE",
  seo: "Lincoln",
  inName: "Lincoln",
  say: "Lincoln", placeWord: "city",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would stay downtown near the Haymarket: the Lied Center and the Children&rsquo;s Museum are a walk away, and the zoo and the lights show are short drives.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend in Nebraska has daylight hours to fill before the lights come on. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Lincoln, Nebraska",
    state: "-ne", stateName: "Nebraska",
    links: [["/nebraska-events/lincoln/best-christmas-activities/this-weekend", "Christmas events this weekend: Lincoln", "Saturday and Sunday by area, with times and the forecast"], ["/nebraska-events/omaha/best-christmas-activities", "Christmas events in Omaha", "Our city guide"], ["/nebraska-events/best-christmas-activities", "Christmas events across Nebraska", "Our Nebraska state guide"], ["/blog/christmas-train-ride-nebraska", "Christmas train rides in Nebraska", "Every Santa train in and near Nebraska, with dates and prices"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ne/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /nebraska christmas lights show|nutcracker|grinch|santa fun run|soup with santa|cookies with santa|southpointe|robber|candy cane/i,
  guideSkip: /zoo lights/i,
  wkLandmark: { name: "Lincoln Nutcracker", re: /nutcracker/i, main: /nutcracker/i },
  landmark: { name: "Nebraska Christmas Lights Show", re: /nebraska christmas lights show/i, main: /nebraska christmas lights show/i,
    tip: "A walk-through Christmas village of more than a million lights at the Sandhills Global Event Center, to December 27" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase(), z = String(pc || "").slice(0, 5);
    if (["68502", "68503", "68508"].includes(z)) return "Downtown and the Haymarket";
    if (["68504", "68505", "68507", "68521", "68524", "68528", "68529"].includes(z)) return "North Lincoln";
    if (/lincoln/.test(l)) return "South Lincoln";
    if (/raymond|hickman/.test(l)) return "Raymond and Hickman";
    return "South Lincoln"; },
  order: ["Downtown and the Haymarket", "North Lincoln", "South Lincoln", "Raymond and Hickman"],
  unit: "area",
  hub: "lincoln-ne", lat: 40.81, lng: -96.7, r: 0.4, city: "Lincoln", metro: "lincoln", state: "/christmas-events/nebraska",
  hood: (pc, area) => area,
  intro: ["Lincoln is a city where a Christmas weekend can stay inside a few miles, and as Matt and Kelsey we would plan it around one show, one Santa and one set of lights after dark. The Lied Center, the Children's Zoo and the big lights show on North 84th Street are all short drives apart. Every event below was checked on its organizer's own page, with times, prices and the forecast.", "This weekend is the busiest of the month: the Lincoln Midwest Ballet Nutcracker at the Lied Center on Saturday at 2 and 7 pm and Sunday at 2, the Santa Fun Run from the Railyard on Saturday morning, Cookies with Santa at Makit Takit that afternoon, and the last weekend of the Grinch at the Lincoln Community Playhouse."],
  stay: {"Downtown and the Haymarket": "Lincoln, Nebraska", "North Lincoln": "Lincoln, Nebraska", "South Lincoln": "Lincoln, Nebraska", "Raymond and Hickman": "Lincoln, Nebraska"},
  stayCity: "Lincoln, Nebraska",
  around: "Getting around: Lincoln is easy by car. The Haymarket and the Lied Center are downtown, the Children&rsquo;s Zoo is on South 27th Street, and the lights show is at the Sandhills Global Event Center off North 84th. StarTran runs city buses.",
};
