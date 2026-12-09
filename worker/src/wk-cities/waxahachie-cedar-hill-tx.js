// Waxahachie, Cedar Hill and Ellis County this-weekend page settings (Dec 9 2026; docs/texas-regions.md, docs/state-autopilot.md).
// Written by tools/regions/tx/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-TX/waxahachie-cedar-hill), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/waxahachie-cedar-hill-tx",
  guide: "/texas-events/waxahachie-cedar-hill/best-christmas-activities",
  stay22: { lat: "32.3866", lng: "-96.8483", v: "Waxahachie", c: "waxahachie-cedar-hill-tx-this-weekend-map" },
  short: "Waxahachie",
  seo: "Waxahachie",
  inName: "Waxahachie, Cedar Hill and Ellis County",
  say: "Waxahachie, Cedar Hill and Ellis County", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Waxahachie, near the courthouse square. From there Midlothian is fifteen minutes west and Cedar Hill is up Highway 67.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Waxahachie, Texas",
    state: "-tx", stateName: "Texas",
    links: [["/texas-events/waxahachie-cedar-hill/best-christmas-activities/this-weekend", "Christmas events this weekend: Waxahachie, Cedar Hill and Ellis County", "Saturday and Sunday by area, with times and the forecast"], ["/texas-events/dallas/best-christmas-activities", "Christmas events in Dallas", "Our city guide"], ["/texas-events/mid-cities/best-christmas-activities", "Christmas events in Grapevine, Arlington and the Mid-Cities", "Our region guide"], ["/texas-events/frisco-mckinney/best-christmas-activities", "Christmas events in Frisco, McKinney and Allen", "Our region guide"], ["/texas-events/denton-lewisville/best-christmas-activities", "Christmas events in Denton, Lewisville and Addison", "Our region guide"], ["/texas-events/rockwall-garland/best-christmas-activities", "Christmas events in Rockwall, Garland and Richardson", "Our region guide"], ["/blog/christmas-train-ride-texas", "Christmas train rides in Texas", "Santa's North Pole Express in Grapevine, The Polar Express in Palestine and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/tx/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /tour of homes|penn farm|wonka|carriage|path of lights|rudolph|candlelight|jingle|candy cane/i,
  guideSkip: /bethlehem revisited|christmas parade and community tree|beauville|lights of ennis/i,
  wkLandmark: { name: "Penn Farm Christmas", re: /christmas on the farm/i, main: /christmas on the farm/i },
  landmark: { name: "Waxahachie Christmas Tour of Homes", re: /christmas tour of homes/i, main: /christmas tour of homes/i,
    tip: "Five historic homes, December 12 and 13, 1 to 7 pm" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/cedar hill|desoto|duncanville/.test(l)) return "Cedar Hill, DeSoto and Duncanville";
    if (/lancaster/.test(l)) return "Lancaster";
    if (/waxahachie|midlothian|ennis|red oak/.test(l)) return "Waxahachie, Midlothian and Ennis";
    return "Cedar Hill, DeSoto and Duncanville"; },
  order: ["Cedar Hill, DeSoto and Duncanville", "Lancaster", "Waxahachie, Midlothian and Ennis"],
  unit: "area",
  hub: "waxahachie-tx", lat: 32.52, lng: -96.85, r: 0.3, city: "Waxahachie, Cedar Hill and Ellis County", metro: "dallas", state: "/christmas-events/texas",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for Waxahachie, Cedar Hill and Ellis County, from Cedar Hill, DeSoto and Duncanville through Lancaster to Waxahachie, Midlothian and Ennis. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "Saturday, December 12 is packed: Christmas on the Farm at Penn Farm, the Wonka Land parade in Lancaster at 1 pm, the Tour of Homes in Waxahachie and Santa at Midlothian City Hall. For two of you, the candlelight string quartet in Ennis is the easy pick. On Sunday we would walk through Bethlehem Revisited."],
  stay: {"Cedar Hill, DeSoto and Duncanville": "Waxahachie, Texas", "Lancaster": "Waxahachie, Texas", "Waxahachie, Midlothian and Ennis": "Waxahachie, Texas"},
  stayCity: "Waxahachie, Texas",
  around: "Getting around: this is a driving area. I-35E runs south from Dallas through Lancaster and Red Oak to Waxahachie, Highway 67 through Cedar Hill and Midlothian, and I-45 to Ennis.",
};
