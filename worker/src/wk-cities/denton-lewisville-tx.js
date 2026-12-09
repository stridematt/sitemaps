// Denton, Lewisville and Addison this-weekend page settings (Dec 9 2026; docs/texas-regions.md, docs/state-autopilot.md).
// Written by tools/regions/tx/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-TX/denton-lewisville), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/denton-lewisville-tx",
  guide: "/texas-events/denton-lewisville/best-christmas-activities",
  stay22: { lat: "33.0462", lng: "-96.9942", v: "Lewisville", c: "denton-lewisville-tx-this-weekend-map" },
  short: "Denton",
  seo: "Denton",
  inName: "Denton, Lewisville and Addison",
  say: "Denton, Lewisville and Addison", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Lewisville, near Old Town. From there Addison is twenty minutes south and Denton is up I-35E.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Lewisville, Texas",
    state: "-tx", stateName: "Texas",
    links: [["/texas-events/denton-lewisville/best-christmas-activities/this-weekend", "Christmas events this weekend: Denton, Lewisville and Addison", "Saturday and Sunday by area, with times and the forecast"], ["/texas-events/dallas/best-christmas-activities", "Christmas events in Dallas", "Our city guide"], ["/texas-events/mid-cities/best-christmas-activities", "Christmas events in Grapevine, Arlington and the Mid-Cities", "Our region guide"], ["/texas-events/frisco-mckinney/best-christmas-activities", "Christmas events in Frisco, McKinney and Allen", "Our region guide"], ["/texas-events/rockwall-garland/best-christmas-activities", "Christmas events in Rockwall, Garland and Richardson", "Our region guide"], ["/texas-events/waxahachie-cedar-hill/best-christmas-activities", "Christmas events in Waxahachie, Cedar Hill and Ellis County", "Our region guide"], ["/blog/christmas-train-ride-texas", "Christmas train rides in Texas", "Santa's North Pole Express in Grapevine, The Polar Express in Palestine and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/tx/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /vitruvian|spectacular|charlie brown|elf jr|cabin|circus|grinchmas|movie festival|perry/i,
  guideSkip: /addison aglow|wassail|holiday lighting festival|holiday stroll/i,
  wkLandmark: { name: "LLELA Christmas at the Cabin", re: /christmas at the cabin/i, main: /christmas at the cabin/i },
  landmark: { name: "Vitruvian Lights in Addison", re: /vitruvian lights/i, main: /vitruvian lights/i,
    tip: "Free, every night from November 28 to January 1" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/addison|carrollton|farmers branch/.test(l)) return "Addison, Carrollton and Farmers Branch";
    if (/lewisville|the colony|little elm|highland village|flower mound/.test(l)) return "Lewisville, The Colony and Little Elm";
    if (/denton|corinth/.test(l)) return "Denton";
    return "Addison, Carrollton and Farmers Branch"; },
  order: ["Addison, Carrollton and Farmers Branch", "Lewisville, The Colony and Little Elm", "Denton"],
  unit: "area",
  hub: "denton-tx", lat: 33.05, lng: -96.95, r: 0.25, city: "Denton, Lewisville and Addison", metro: "dallas", state: "/christmas-events/texas",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for Denton, Lewisville and Addison, from Addison, Carrollton and Farmers Branch up through Lewisville, The Colony and Little Elm to Denton. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "Saturday, December 12 runs from pancakes in Farmers Branch to Christmas at the Cabin at LLELA and the circus in Little Elm, with A Charlie Brown Christmas on stage in Addison. For two of you, Vitruvian Lights is the easy pick. With the kids we would add Grinchmas at The Cove on Sunday."],
  stay: {"Addison, Carrollton and Farmers Branch": "Lewisville, Texas", "Lewisville, The Colony and Little Elm": "Lewisville, Texas", "Denton": "Lewisville, Texas"},
  stayCity: "Lewisville, Texas",
  around: "Getting around: I-35E runs from Carrollton through Lewisville to Denton, and the DCTA A-train links Denton and Lewisville with the DART Green Line at Trinity Mills in Carrollton.",
};
