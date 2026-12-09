// Salem and the North Shore this-weekend page settings (Dec 9 2026; docs/massachusetts-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ma/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-MA/north-shore), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/north-shore-ma",
  guide: "/massachusetts-events/north-shore/best-christmas-activities",
  stay22: { lat: "42.5195", lng: "-70.8967", v: "Salem, North Shore", c: "north-shore-ma-this-weekend-map" },
  short: "Salem",
  seo: "Salem",
  inName: "Salem and the North Shore",
  say: "Salem and the North Shore", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Salem, near the trolley and the Peabody Essex Museum. From there Beverly is just over the bridge and Newburyport is up I-95.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Salem, Massachusetts",
    state: "-ma", stateName: "Massachusetts",
    links: [["/massachusetts-events/north-shore/best-christmas-activities/this-weekend", "Christmas events this weekend: Salem and the North Shore", "Saturday and Sunday by area, with times and the forecast"], ["/massachusetts-events/boston/best-christmas-activities", "Christmas events in Boston", "Our Boston city guide"], ["/massachusetts-events/merrimack-valley/best-christmas-activities", "Christmas events in Lowell and the Merrimack Valley", "Our region guide"], ["/massachusetts-events/metrowest/best-christmas-activities", "Christmas events in MetroWest", "Our region guide"], ["/massachusetts-events/south-shore/best-christmas-activities", "Christmas events in Quincy and the South Shore", "Our region guide"], ["/massachusetts-events/southeastern-massachusetts/best-christmas-activities", "Christmas events in Southeastern Massachusetts", "Our region guide"], ["/massachusetts-events/best-christmas-activities", "Christmas events across Massachusetts", "Our state guide, with Springfield and Worcester"], ["/blog/christmas-train-ride-massachusetts", "Christmas train rides in Massachusetts", "Edaville, the Cape Cod Central and the Berkshire Scenic Railway"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/ma/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /a christmas carol|castle hill|port gingerbread|polar express|through the wardrobe|deck the hulls|middle street walk/i,
  guideSkip: /beverly holiday parade|salem tree lighting|an artful christmas/i,
  wkLandmark: { name: "Port Gingerbread Festival", re: /port gingerbread festival/i, main: /port gingerbread festival/i },
  landmark: { name: "Salem Trolley Christmas Carol", re: /a christmas carol on the salem trolley/i, main: /a christmas carol on the salem trolley/i,
    tip: "Tickets are $36 and shows sell out; the trolley leaves from 68 Wharf Street in Salem through December 23" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/salem|peabody|beverly|lynn|swampscott|marblehead|danvers|saugus|lynnfield/.test(l)) return "Salem, Peabody and Beverly";
    if (/gloucester|rockport|ipswich|newburyport|essex|rowley/.test(l)) return "Cape Ann and Newburyport";
    return "Salem, Peabody and Beverly"; },
  order: ["Salem, Peabody and Beverly", "Cape Ann and Newburyport"],
  unit: "area",
  hub: "salem-ma", lat: 42.6, lng: -70.85, r: 0.3, city: "Salem and the North Shore", metro: "boston", state: "/massachusetts-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for Salem and the North Shore, from Salem, Peabody and Beverly up to Ipswich, Gloucester and Newburyport. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "We would keep each day to one end of the shore: Salem and Beverly one day, Newburyport and Cape Ann the other. For two of you, the trolley's A Christmas Carol in Salem is the easy pick. With the kids, Saturday's free Port Gingerbread Festival in Newburyport and Santa on Brown Square make a morning, and Gloucester's Middle Street Walk has free wagon rides the same day."],
  stay: {"Salem, Peabody and Beverly": "Salem, Massachusetts", "Cape Ann and Newburyport": "Salem, Massachusetts"},
  stayCity: "Salem, Massachusetts",
  around: "Getting around: the North Shore is a driving region. Route 1A and Route 128 link Salem and Beverly to Cape Ann, and I-95 runs north to Newburyport.",
};
