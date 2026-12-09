// Rockwall, Garland and Richardson this-weekend page settings (Dec 9 2026; docs/texas-regions.md, docs/state-autopilot.md).
// Written by tools/regions/tx/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-TX/rockwall-garland), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/rockwall-garland-tx",
  guide: "/texas-events/rockwall-garland/best-christmas-activities",
  stay22: { lat: "32.9312", lng: "-96.4597", v: "Rockwall", c: "rockwall-garland-tx-this-weekend-map" },
  short: "Rockwall",
  seo: "Rockwall",
  inName: "Rockwall, Garland and Richardson",
  say: "Rockwall, Garland and Richardson", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Rockwall, near the harbor. From there Garland is across the lake and Richardson is up the Bush Turnpike.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Rockwall, Texas",
    state: "-tx", stateName: "Texas",
    links: [["/texas-events/rockwall-garland/best-christmas-activities/this-weekend", "Christmas events this weekend: Rockwall, Garland and Richardson", "Saturday and Sunday by area, with times and the forecast"], ["/texas-events/dallas/best-christmas-activities", "Christmas events in Dallas", "Our city guide"], ["/texas-events/mid-cities/best-christmas-activities", "Christmas events in Grapevine, Arlington and the Mid-Cities", "Our region guide"], ["/texas-events/frisco-mckinney/best-christmas-activities", "Christmas events in Frisco, McKinney and Allen", "Our region guide"], ["/texas-events/denton-lewisville/best-christmas-activities", "Christmas events in Denton, Lewisville and Addison", "Our region guide"], ["/texas-events/waxahachie-cedar-hill/best-christmas-activities", "Christmas events in Waxahachie, Cedar Hill and Ellis County", "Our region guide"], ["/blog/christmas-train-ride-texas", "Christmas train rides in Texas", "Santa's North Pole Express in Grapevine, The Polar Express in Palestine and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/tx/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /trail of lights|nutcracker|christmas story|clara|parade of lights|breakfast with santa|candy cane|ranch/i,
  guideSkip: /terrell christmas parade|santa.s village|kiwanis|christmas in the park|extravaganza/i,
  wkLandmark: { name: "Royse City Parade of Lights", re: /christmas parade of lights in downtown royse city/i, main: /christmas parade of lights in downtown royse city/i },
  landmark: { name: "Sachse Trail of Lights", re: /sachse trail of lights/i, main: /sachse trail of lights/i,
    tip: "A city map of decorated homes, December 11 to January 4" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/richardson|garland|sachse|wylie|murphy/.test(l)) return "Richardson, Garland and Sachse";
    if (/rockwall|rowlett|heath|royse city/.test(l)) return "Rockwall and Rowlett";
    if (/mesquite|forney|terrell|balch springs/.test(l)) return "Mesquite, Forney and Terrell";
    return "Richardson, Garland and Sachse"; },
  order: ["Richardson, Garland and Sachse", "Rockwall and Rowlett", "Mesquite, Forney and Terrell"],
  unit: "area",
  hub: "rockwall-tx", lat: 32.9, lng: -96.55, r: 0.25, city: "Rockwall, Garland and Richardson", metro: "dallas", state: "/christmas-events/texas",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for Rockwall, Garland and Richardson, from Richardson, Garland and Sachse across Lake Ray Hubbard to Rockwall and Rowlett, and down to Mesquite, Forney and Terrell. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "Saturday, December 12 is the big one: Breakfast with Santa in Rockwall, the Terrell parade in the morning, Christmas at the Ranch in Mesquite and the Royse City Parade of Lights at night. For two of you, a Nutcracker at the Eisemann Center is the easy pick. With the kids we would drive the Sachse Trail of Lights after dark."],
  stay: {"Richardson, Garland and Sachse": "Rockwall, Texas", "Rockwall and Rowlett": "Rockwall, Texas", "Mesquite, Forney and Terrell": "Rockwall, Texas"},
  stayCity: "Rockwall, Texas",
  around: "Getting around: this is a driving area. I-30 runs east from Dallas through Mesquite and Rockwall to Royse City, the George Bush Turnpike links Richardson, Garland and Rowlett, and DART rail reaches Richardson, Garland and Rowlett.",
};
