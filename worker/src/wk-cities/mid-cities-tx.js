// Grapevine, Arlington and the Mid-Cities this-weekend page settings (Dec 9 2026; docs/texas-regions.md, docs/state-autopilot.md).
// Written by tools/regions/tx/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-TX/mid-cities), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/mid-cities-tx",
  guide: "/texas-events/mid-cities/best-christmas-activities",
  stay22: { lat: "32.9343", lng: "-97.0781", v: "Grapevine, Mid-Cities", c: "mid-cities-tx-this-weekend-map" },
  short: "Mid-Cities",
  seo: "Grapevine",
  inName: "Grapevine, Arlington and the Mid-Cities",
  say: "Grapevine, Arlington and the Mid-Cities", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Grapevine, near Main Street. From there Irving is a short drive east and Arlington is down Highway 360.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Grapevine, Texas",
    state: "-tx", stateName: "Texas",
    links: [["/texas-events/mid-cities/best-christmas-activities/this-weekend", "Christmas events this weekend: Grapevine, Arlington and the Mid-Cities", "Saturday and Sunday by area, with times and the forecast"], ["/texas-events/fort-worth/best-christmas-activities", "Christmas events in Fort Worth", "Our city guide"], ["/texas-events/frisco-mckinney/best-christmas-activities", "Christmas events in Frisco, McKinney and Allen", "Our region guide"], ["/texas-events/denton-lewisville/best-christmas-activities", "Christmas events in Denton, Lewisville and Addison", "Our region guide"], ["/texas-events/rockwall-garland/best-christmas-activities", "Christmas events in Rockwall, Garland and Richardson", "Our region guide"], ["/texas-events/waxahachie-cedar-hill/best-christmas-activities", "Christmas events in Waxahachie, Cedar Hill and Ellis County", "Our region guide"], ["/blog/christmas-train-ride-texas", "Christmas train rides in Texas", "Santa's North Pole Express in Grapevine, The Polar Express in Palestine and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/tx/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /gaylord|prairie lights|christkindl|tree exhibition|nash farm|heritage park|mandalay|epic waters|santa saturdays/i,
  guideSkip: /north pole express|polar express|drone show|parade of lights|carol of lights/i,
  wkLandmark: { name: "Prairie Lights in Grand Prairie", re: /prairie lights/i, main: /prairie lights/i },
  landmark: { name: "Gaylord Texan Christmas", re: /christmas at gaylord texan/i, main: /christmas at gaylord texan/i,
    tip: "Ticketed by activity, November 13 to January 3" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/grapevine|coppell|keller|southlake|colleyville/.test(l)) return "Grapevine, Coppell and Keller";
    if (/irving|las colinas/.test(l)) return "Irving and Las Colinas";
    if (/arlington|grand prairie|mansfield/.test(l)) return "Arlington, Grand Prairie and Mansfield";
    return "Grapevine, Coppell and Keller"; },
  order: ["Grapevine, Coppell and Keller", "Irving and Las Colinas", "Arlington, Grand Prairie and Mansfield"],
  unit: "area",
  hub: "arlington-tx", lat: 32.84, lng: -97.07, r: 0.25, city: "Grapevine, Arlington and the Mid-Cities", metro: "dallas", state: "/christmas-events/texas",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for Grapevine, Arlington and the Mid-Cities, from Grapevine, Coppell and Keller through Irving and Las Colinas down to Arlington, Grand Prairie and Mansfield. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "Saturday, December 12 is the full one: the free craft fair in Grand Prairie, Santa Saturdays at the Irving Arts Center, Victorian Christmas at Nash Farm and Sights and Sounds at Heritage Park in Irving. For two of you, the Mandalay Canal lights that evening are the easy pick. With the kids we would end the day in the car at Prairie Lights."],
  stay: {"Grapevine, Coppell and Keller": "Grapevine, Texas", "Irving and Las Colinas": "Grapevine, Texas", "Arlington, Grand Prairie and Mansfield": "Grapevine, Texas"},
  stayCity: "Grapevine, Texas",
  around: "Getting around: the Mid-Cities are a driving area. Highway 114 and 121 run past Grapevine, the 183 and I-30 cross east to west, and TEXRail stops at Grapevine Main Street on its way between Fort Worth and DFW Airport.",
};
