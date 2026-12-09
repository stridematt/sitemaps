// MetroWest this-weekend page settings (Dec 9 2026; docs/massachusetts-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ma/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-MA/metrowest), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/metrowest-ma",
  guide: "/massachusetts-events/metrowest/best-christmas-activities",
  stay22: { lat: "42.2793", lng: "-71.4162", v: "MetroWest, Framingham", c: "metrowest-ma-this-weekend-map" },
  short: "MetroWest",
  seo: "MetroWest",
  inName: "MetroWest",
  say: "MetroWest", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base near Natick or Framingham, close to the Mass Pike. From there Wellesley and Weston are a short drive east and Concord is north on Route 126.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Framingham, Massachusetts",
    state: "-ma", stateName: "Massachusetts",
    links: [["/massachusetts-events/metrowest/best-christmas-activities/this-weekend", "Christmas events this weekend: MetroWest", "Saturday and Sunday by area, with times and the forecast"], ["/massachusetts-events/boston/best-christmas-activities", "Christmas events in Boston", "Our Boston city guide"], ["/massachusetts-events/north-shore/best-christmas-activities", "Christmas events in Salem and the North Shore", "Our region guide"], ["/massachusetts-events/merrimack-valley/best-christmas-activities", "Christmas events in Lowell and the Merrimack Valley", "Our region guide"], ["/massachusetts-events/south-shore/best-christmas-activities", "Christmas events in Quincy and the South Shore", "Our region guide"], ["/massachusetts-events/southeastern-massachusetts/best-christmas-activities", "Christmas events in Southeastern Massachusetts", "Our region guide"], ["/massachusetts-events/best-christmas-activities", "Christmas events across Massachusetts", "Our state guide, with Springfield and Worcester"], ["/blog/christmas-train-ride-massachusetts", "Christmas train rides in Massachusetts", "Edaville, the Cape Cod Central and the Berkshire Scenic Railway"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/ma/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /festival of trees|elm bank|family trees|nutcracker|christmastime|wayside inn|holiday pops|trimming the tavern/i,
  guideSkip: /waltham santa parade|wellesley holiday stroll/i,
  wkLandmark: { name: "Festival of Trees at Elm Bank", re: /festival of trees at the garden at elm bank/i, main: /festival of trees at the garden at elm bank/i },
  landmark: { name: "Concord Museum Family Trees", re: /family trees/i, main: /family trees/i,
    tip: "Dozens of picture-book trees at the Concord Museum through January 3, with a scavenger hunt for kids" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/wellesley|weston|waltham|needham|newton/.test(l)) return "Wellesley, Weston and Waltham";
    if (/concord|sudbury|natick|framingham|acton|lexington|hopkinton|milford/.test(l)) return "Concord, Sudbury and Natick";
    return "Wellesley, Weston and Waltham"; },
  order: ["Wellesley, Weston and Waltham", "Concord, Sudbury and Natick"],
  unit: "area",
  hub: "framingham-ma", lat: 42.34, lng: -71.35, r: 0.25, city: "MetroWest", metro: "boston", state: "/massachusetts-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for MetroWest, from Waltham and Wellesley out to Concord, Sudbury and Natick. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "This is a weekend of stages and stories: two Nutcrackers, Reagle's ChristmasTime and the Concord Museum's picture-book trees. For two of you, A Christmas Carol at the Wayside Inn is the easy pick. With the kids we would start at the Concord Museum's story trees, then book a timed ticket for the lights and model trains at the Garden at Elm Bank in Wellesley."],
  stay: {"Wellesley, Weston and Waltham": "Framingham, Massachusetts", "Concord, Sudbury and Natick": "Framingham, Massachusetts"},
  stayCity: "Framingham, Massachusetts",
  around: "Getting around: MetroWest is a driving region. Route 128 and the Mass Pike link Waltham and Wellesley to Natick, and Route 2 and Route 20 run out to Concord and Sudbury.",
};
