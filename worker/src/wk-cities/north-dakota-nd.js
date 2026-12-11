// North Dakota this-weekend page settings (Dec 10 2026; docs/north-dakota-regions.md, docs/state-autopilot.md).
// Written by tools/regions/nd/mk_wk.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-ND/north-dakota), so the weekend machinery works as for every other guide.
// state: the old state page (/christmas-events/north-dakota), never the state guide (docs/state-autopilot.md, Missouri lesson).
export default {
  base: "/christmas-events/north-dakota-nd",
  guide: "/north-dakota-events/best-christmas-activities",
  stay22: { lat: "46.8772", lng: "-96.7898", v: "Fargo, North Dakota", c: "north-dakota-nd-this-weekend-map" },
  short: "North Dakota",
  seo: "North Dakota",
  inName: "North Dakota",
  say: "North Dakota", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would stay in Fargo near downtown for the Fargo and West Fargo events, or in Bismarck for the zoo and the Mandan lights.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend in North Dakota has daylight hours to fill before the lights come on. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "North Dakota",
    state: "-nd", stateName: "North Dakota",
    links: [["/north-dakota-events/best-christmas-activities/this-weekend", "Christmas events this weekend: North Dakota", "Saturday and Sunday by area, with times and the forecast"], ["/minnesota-events/best-christmas-activities", "Christmas events in Minnesota", "Our Minnesota state guide"], ["/minnesota-events/minneapolis/best-christmas-activities", "Christmas events in Minneapolis", "Our Minneapolis city guide"], ["/blog/christmas-train-ride-north-dakota", "Christmas train rides near North Dakota", "The holiday trains nearest the state, with dates and prices"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/nd/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /holiday lights on main|santa fly-in|story time with santa|skate with santa|book flood|window wonderland|stories with santa|noon year/i,
  guideSkip: /holiday lights at the fairgrounds|parade/i,
  wkLandmark: { name: "Santa at the Dakota Zoo", re: /story time with santa/i, main: /story time with santa/i },
  landmark: { name: "Mandan Holiday Lights on Main", re: /holiday lights on main/i, main: /holiday lights on main/i,
    tip: "Nightly through January 9, 5 to 10 pm, in Dykshoorn and Heritage Parks in Mandan" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase(), z = String(pc || "").slice(0, 5);
    if (/west fargo|fargo|moorhead/.test(l)) return "Fargo and West Fargo";
    if (/bismarck|mandan/.test(l)) return "Bismarck and Mandan";
    if (/grand forks|minot/.test(l)) return "Grand Forks and Minot";
    return "Fargo and West Fargo"; },
  order: ["Fargo and West Fargo", "Bismarck and Mandan", "Grand Forks and Minot"],
  unit: "area",
  hub: "fargo-nd", lat: 47.0, lng: -99.5, r: 1, city: "North Dakota", metro: "fargo", state: "/christmas-events/north-dakota",
  hood: (pc, area) => area,
  intro: ["North Dakota's December weekends are cold and dark early, and as Matt and Kelsey we would plan them around one indoor visit with Santa and one set of lights seen from a warm car. Fargo and West Fargo hold most of the season; Bismarck and Mandan the rest. Every event here was checked on its organizer's own page, laid out by area with start times, prices and the forecast.", "This weekend, Santa flies in to the Fargo Air Museum on Saturday morning and the Fargo Main Library throws its Christmas Book Flood party that afternoon. In Bismarck, Santa reads stories at the Dakota Zoo on Saturday and Sunday afternoons, and both Holiday Lights at the Fairgrounds in West Fargo and Mandan's Holiday Lights on Main are lit every evening."],
  stay: {"Fargo and West Fargo": "Fargo, North Dakota", "Bismarck and Mandan": "Fargo, North Dakota", "Grand Forks and Minot": "Fargo, North Dakota"},
  stayCity: "Fargo, North Dakota",
  around: "Getting around: North Dakota is a driving state. Fargo and West Fargo sit side by side on I-94 and I-29; Bismarck and Mandan are about three hours west on I-94, across the Missouri River from each other. Winter roads can close: check the state road report before a long drive.",
};
