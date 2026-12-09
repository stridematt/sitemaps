// Southeastern Massachusetts this-weekend page settings (Dec 9 2026; docs/massachusetts-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ma/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-MA/southeastern-massachusetts), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/southeastern-massachusetts-ma",
  guide: "/massachusetts-events/southeastern-massachusetts/best-christmas-activities",
  stay22: { lat: "42.0654", lng: "-71.2478", v: "Foxborough, Southeastern Massachusetts", c: "southeastern-massachusetts-ma-this-weekend-map" },
  short: "Attleboro",
  seo: "Attleboro",
  inName: "Southeastern Massachusetts",
  say: "Southeastern Massachusetts", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base near Foxborough and Patriot Place. From there Attleboro is down I-95 and Easton is a short drive east.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Foxborough, Massachusetts",
    state: "-ma", stateName: "Massachusetts",
    links: [["/massachusetts-events/southeastern-massachusetts/best-christmas-activities/this-weekend", "Christmas events this weekend: Southeastern Massachusetts", "Saturday and Sunday by area, with times and the forecast"], ["/massachusetts-events/boston/best-christmas-activities", "Christmas events in Boston", "Our Boston city guide"], ["/massachusetts-events/north-shore/best-christmas-activities", "Christmas events in Salem and the North Shore", "Our region guide"], ["/massachusetts-events/merrimack-valley/best-christmas-activities", "Christmas events in Lowell and the Merrimack Valley", "Our region guide"], ["/massachusetts-events/metrowest/best-christmas-activities", "Christmas events in MetroWest", "Our region guide"], ["/massachusetts-events/south-shore/best-christmas-activities", "Christmas events in Quincy and the South Shore", "Our region guide"], ["/massachusetts-events/best-christmas-activities", "Christmas events across Massachusetts", "Our state guide, with Springfield and Worcester"], ["/blog/christmas-train-ride-massachusetts", "Christmas train rides in Massachusetts", "Edaville, the Cape Cod Central and the Berkshire Scenic Railway"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/ma/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /la salette|buttonwood|grinch|muppet|davio|nutcracker|christmas carol/i,
  guideSkip: /taunton|easton festival of trees|brockton holiday parade|mansfield christmas parade|walpole santa parade/i,
  wkLandmark: { name: "Buttonwood Park Zoo Breakfast with Santa", re: /buttonwood park zoo/i, main: /buttonwood park zoo/i },
  landmark: { name: "La Salette Christmas Lights", re: /la salette christmas festival of lights/i, main: /la salette christmas festival of lights/i,
    tip: "Entry is free, and the lights are on every night from 5 to 9 pm through January 3, with Santa photos Fridays to Sundays" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/attleboro|foxborough|easton|north|easton|mansfield|norwood|westwood|walpole|dedham|franklin|stoughton|brockton|medfield/.test(l)) return "Attleboro, Foxborough and Easton";
    if (/new|bedford|taunton|seekonk|rehoboth|swansea|fall|river/.test(l)) return "New Bedford, Taunton and the South Coast";
    return "Attleboro, Foxborough and Easton"; },
  order: ["Attleboro, Foxborough and Easton", "New Bedford, Taunton and the South Coast"],
  unit: "area",
  hub: "attleboro-ma", lat: 41.9, lng: -71.1, r: 0.35, city: "Southeastern Massachusetts", metro: "boston", state: "/massachusetts-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for Southeastern Massachusetts, from Attleboro, Foxborough and Easton down to New Bedford. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "La Salette's lights are free every night, so we would end a day there. For two of you, a show in Foxborough and dinner at Patriot Place is the easy pick. With the kids we would book breakfast with Santa at Buttonwood Park Zoo in New Bedford, or the Grinch morning at the Children's Museum in Easton for the little ones."],
  stay: {"Attleboro, Foxborough and Easton": "Foxborough, Massachusetts", "New Bedford, Taunton and the South Coast": "Foxborough, Massachusetts"},
  stayCity: "Foxborough, Massachusetts",
  around: "Getting around: this is a driving region. I-95 links Attleboro and Foxborough, Route 24 runs south through Brockton and Taunton, and I-195 reaches New Bedford.",
};
