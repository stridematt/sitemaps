// North Jersey this-weekend page settings (Dec 9 2026; docs/new-jersey-regions.md, docs/state-autopilot.md).
// Written by tools/regions/nj/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-NJ/north-jersey), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/north-jersey-nj",
  guide: "/new-jersey-events/north-jersey/best-christmas-activities",
  stay22: { lat: "40.7357", lng: "-74.1724", v: "Newark", c: "north-jersey-nj-this-weekend-map" },
  short: "North Jersey",
  seo: "North Jersey",
  inName: "North Jersey",
  say: "North Jersey", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Newark or Jersey City, near the PATH. From there the zoo in West Orange is 20 minutes by car and Morristown about 40.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Newark, New Jersey",
    state: "-nj", stateName: "New Jersey",
    links: [["/new-jersey-events/north-jersey/best-christmas-activities/this-weekend", "Christmas events this weekend: North Jersey", "Saturday and Sunday by area, with times and the forecast"], ["/new-jersey-events/jersey-shore/best-christmas-activities", "Christmas events on the Jersey Shore", "Our region guide"], ["/new-jersey-events/south-jersey/best-christmas-activities", "Christmas events in South Jersey", "Our region guide"], ["/new-jersey-events/best-christmas-activities", "Christmas events across New Jersey", "Our state guide, with Princeton and Central Jersey"], ["/blog/christmas-train-ride-new-jersey", "Christmas train rides in New Jersey", "The Polar Express, the Santa Express and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/nj/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /turtle back|pajama party|winter wonderland|snow village|nutcracker|kwanzaa|holiday market|santa/i,
  guideSkip: /polar express|whippany|tree lighting|caroling/i,
  wkLandmark: { name: "Morristown Green Christmas Festival", re: /christmas festival at the morristown green/i, main: /christmas festival at the morristown green/i },
  landmark: { name: "Turtle Back Zoo Holiday Lights", re: /holiday lights at turtle back zoo/i, main: /holiday lights at turtle back zoo/i,
    tip: "Nightly to December 31 (closed December 24 and 25), 5 to 9 pm; free, no reservation" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/newark|jersey city|hoboken|secaucus|kearny|harrison|bayonne|union city|weehawken/.test(l)) return "Newark, Jersey City and Hoboken";
    if (/elizabeth|union|rahway|westfield|linden|roselle|cranford/.test(l)) return "Union County";
    if (/west orange|nutley|montclair|glen ridge|verona|morristown|chatham|whippany|randolph|roseland/.test(l)) return "West Orange and Morris County";
    if (/paramus|bergenfield|hackensack|clifton|hawthorne|wayne|mahwah|lyndhurst|maywood|wallington|hasbrouck heights/.test(l)) return "Bergen and Passaic";
    return "Newark, Jersey City and Hoboken"; },
  order: ["Newark, Jersey City and Hoboken", "Union County", "West Orange and Morris County", "Bergen and Passaic"],
  unit: "area",
  hub: "newark-nj", lat: 40.8, lng: -74.25, r: 0.35, city: "North Jersey", metro: "new-york-city", state: "/new-jersey-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["North Jersey is the easiest part of the state to do without a long drive: the PATH links Newark, Jersey City and Hoboken, and West Orange, Morristown and Paramus are each a short hop off the parkways. We're Matt and Kelsey, and this list is every Christmas event on our North Jersey guide this weekend, checked on its host's own page and laid out by area with start times, prices and the forecast.", "Saturday, December 12 is the busy one: a free Winter Wonderland day at the Newark Museum of Art, the Christmas Festival on the Morristown Green with its miniature train, and the Turtle Back Zoo lights from 5, with Santa in the gazebo. For two of you, the New Jersey Symphony's Nutcracker at Mayo Performing Arts Center is the pick."],
  stay: {"Newark, Jersey City and Hoboken": "Newark, New Jersey", "Union County": "Newark, New Jersey", "West Orange and Morris County": "Newark, New Jersey", "Bergen and Passaic": "Newark, New Jersey"},
  stayCity: "Newark, New Jersey",
  around: "Getting around: PATH trains link Newark, Jersey City and Hoboken, and NJ Transit runs from Newark to Morristown and the Oranges. West Orange, Paramus and Chatham are easiest by car.",
};
