// Frisco, McKinney and Allen this-weekend page settings (Dec 9 2026; docs/texas-regions.md, docs/state-autopilot.md).
// Written by tools/regions/tx/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-TX/frisco-mckinney), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/frisco-mckinney-tx",
  guide: "/texas-events/frisco-mckinney/best-christmas-activities",
  stay22: { lat: "33.1507", lng: "-96.8236", v: "Frisco", c: "frisco-mckinney-tx-this-weekend-map" },
  short: "Frisco",
  seo: "Frisco",
  inName: "Frisco, McKinney and Allen",
  say: "Frisco, McKinney and Allen", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Frisco, near The Star. From there McKinney is twenty minutes east and Celina is straight up the Tollway.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Frisco, Texas",
    state: "-tx", stateName: "Texas",
    links: [["/texas-events/frisco-mckinney/best-christmas-activities/this-weekend", "Christmas events this weekend: Frisco, McKinney and Allen", "Saturday and Sunday by area, with times and the forecast"], ["/texas-events/plano/best-christmas-activities", "Christmas events in Plano", "Our city guide"], ["/texas-events/mid-cities/best-christmas-activities", "Christmas events in Grapevine, Arlington and the Mid-Cities", "Our region guide"], ["/texas-events/denton-lewisville/best-christmas-activities", "Christmas events in Denton, Lewisville and Addison", "Our region guide"], ["/texas-events/rockwall-garland/best-christmas-activities", "Christmas events in Rockwall, Garland and Richardson", "Our region guide"], ["/texas-events/waxahachie-cedar-hill/best-christmas-activities", "Christmas events in Waxahachie, Cedar Hill and Ellis County", "Our region guide"], ["/blog/christmas-train-ride-texas", "Christmas train rides in Texas", "Santa's North Pole Express in Grapevine, The Polar Express in Palestine and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/tx/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /light park|heard|skate the square|universal kids|del webb|old celina|saturyay|kringle|north pole|reinsteer/i,
  guideSkip: /cowboys christmas|santa on the square|christmas in the square|merry main street/i,
  wkLandmark: { name: "Holidays at the Heard in McKinney", re: /holidays at the heard/i, main: /holidays at the heard/i },
  landmark: { name: "The Light Park at Riders Field", re: /the light park at riders field/i, main: /the light park at riders field/i,
    tip: "One ticket per car, nightly from 5:30 pm, November 6 to January 3" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/frisco|prosper|little elm/.test(l)) return "Frisco and Prosper";
    if (/mckinney|allen|fairview/.test(l)) return "McKinney and Allen";
    if (/celina|anna|princeton|farmersville|melissa/.test(l)) return "Celina, Anna and Princeton";
    return "Frisco and Prosper"; },
  order: ["Frisco and Prosper", "McKinney and Allen", "Celina, Anna and Princeton"],
  unit: "area",
  hub: "frisco-tx", lat: 33.17, lng: -96.7, r: 0.25, city: "Frisco, McKinney and Allen", metro: "dallas", state: "/christmas-events/texas",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for Frisco, McKinney and Allen, from Frisco and Prosper to McKinney and Allen and up to Celina, Anna and Princeton. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "Saturday, December 12 is the busy day: the free North Pole in Allen in the morning, Christmas at Old Celina Park in the afternoon and the Farmersville parade at night. For two of you, an hour at Skate the Square in Frisco is the easy pick. With the kids we would end with the Heard Museum by night in McKinney."],
  stay: {"Frisco and Prosper": "Frisco, Texas", "McKinney and Allen": "Frisco, Texas", "Celina, Anna and Princeton": "Frisco, Texas"},
  stayCity: "Frisco, Texas",
  around: "Getting around: this is a driving area. The Dallas North Tollway and Preston Road run north through Frisco and Prosper, and Highway 75 links Allen and McKinney.",
};
