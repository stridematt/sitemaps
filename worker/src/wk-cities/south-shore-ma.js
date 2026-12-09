// Quincy and the South Shore this-weekend page settings (Dec 9 2026; docs/massachusetts-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ma/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-MA/south-shore), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/south-shore-ma",
  guide: "/massachusetts-events/south-shore/best-christmas-activities",
  stay22: { lat: "41.9584", lng: "-70.6673", v: "Plymouth, South Shore", c: "south-shore-ma-this-weekend-map" },
  short: "South Shore",
  seo: "South Shore",
  inName: "Quincy and the South Shore",
  say: "Quincy and the South Shore", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Plymouth, near Brewster Gardens and the waterfront. From there Carver is inland on Route 58 and Marshfield is up Route 3.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Plymouth, Massachusetts",
    state: "-ma", stateName: "Massachusetts",
    links: [["/massachusetts-events/south-shore/best-christmas-activities/this-weekend", "Christmas events this weekend: Quincy and the South Shore", "Saturday and Sunday by area, with times and the forecast"], ["/massachusetts-events/boston/best-christmas-activities", "Christmas events in Boston", "Our Boston city guide"], ["/massachusetts-events/north-shore/best-christmas-activities", "Christmas events in Salem and the North Shore", "Our region guide"], ["/massachusetts-events/merrimack-valley/best-christmas-activities", "Christmas events in Lowell and the Merrimack Valley", "Our region guide"], ["/massachusetts-events/metrowest/best-christmas-activities", "Christmas events in MetroWest", "Our region guide"], ["/massachusetts-events/southeastern-massachusetts/best-christmas-activities", "Christmas events in Southeastern Massachusetts", "Our region guide"], ["/massachusetts-events/best-christmas-activities", "Christmas events across Massachusetts", "Our state guide, with Springfield and Worcester"], ["/blog/christmas-train-ride-massachusetts", "Christmas train rides in Massachusetts", "Edaville, the Cape Cod Central and the Berkshire Scenic Railway"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/ma/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /celebration of lights|marshfield|edaville|plimoth|light the night|show house|pj party|festival of trees|holiday pops|king caesar|lawson tower/i,
  guideSkip: /quincy christmas parade|quincy tree lighting|holly days|plymouth tree/i,
  wkLandmark: { name: "Edaville Winter Wonderland", re: /edaville/i, main: /edaville/i },
  landmark: { name: "Marshfield Christmas Lights", re: /south shore celebration of lights/i, main: /south shore celebration of lights/i,
    tip: "Tickets are by the car, $22.99 online Monday to Thursday and $26.99 online Friday to Sunday, every night through December 30" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/quincy|weymouth|braintree|hingham|hull/.test(l)) return "Quincy, Weymouth and Hingham";
    if (/scituate|marshfield|duxbury/.test(l)) return "Scituate, Marshfield and Duxbury";
    if (/plymouth|carver|kingston/.test(l)) return "Plymouth and Carver";
    return "Quincy, Weymouth and Hingham"; },
  order: ["Quincy, Weymouth and Hingham", "Scituate, Marshfield and Duxbury", "Plymouth and Carver"],
  unit: "area",
  hub: "plymouth-ma", lat: 42.08, lng: -70.8, r: 0.3, city: "Quincy and the South Shore", metro: "boston", state: "/massachusetts-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for Quincy and the South Shore, from Weymouth and Hingham down through Scituate and Marshfield to Plymouth and Carver. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "Edaville's trains and the Marshfield lights are the big two; we would put them on different days. For two of you, a night in Plymouth with the free lights in Brewster Gardens is the easy pick. With the kids we would ride Edaville's Holiday Express early in the afternoon, before the lines build, and keep the drive-through lights for a weeknight."],
  stay: {"Quincy, Weymouth and Hingham": "Plymouth, Massachusetts", "Scituate, Marshfield and Duxbury": "Plymouth, Massachusetts", "Plymouth and Carver": "Plymouth, Massachusetts"},
  stayCity: "Plymouth, Massachusetts",
  around: "Getting around: the South Shore is a driving region. Route 3 runs from Quincy down through Marshfield to Plymouth, and Carver is inland on Route 58.",
};
