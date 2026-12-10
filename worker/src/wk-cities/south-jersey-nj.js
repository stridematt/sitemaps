// South Jersey this-weekend page settings (Dec 9 2026; docs/new-jersey-regions.md, docs/state-autopilot.md).
// Written by tools/regions/nj/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-NJ/south-jersey), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/south-jersey-nj",
  guide: "/new-jersey-events/south-jersey/best-christmas-activities",
  stay22: { lat: "39.9348", lng: "-75.0307", v: "Cherry Hill", c: "south-jersey-nj-this-weekend-map" },
  short: "South Jersey",
  seo: "South Jersey",
  inName: "South Jersey",
  say: "South Jersey", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Cherry Hill. From there Camden is 15 minutes, Mullica Hill and Pitman about 30, and Hammonton 35 down the Expressway.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Cherry Hill, New Jersey",
    state: "-nj", stateName: "New Jersey",
    links: [["/new-jersey-events/south-jersey/best-christmas-activities/this-weekend", "Christmas events this weekend: South Jersey", "Saturday and Sunday by area, with times and the forecast"], ["/new-jersey-events/north-jersey/best-christmas-activities", "Christmas events in North Jersey", "Our region guide"], ["/new-jersey-events/jersey-shore/best-christmas-activities", "Christmas events on the Jersey Shore", "Our region guide"], ["/new-jersey-events/best-christmas-activities", "Christmas events across New Jersey", "Our state guide, with Princeton and Central Jersey"], ["/blog/christmas-train-ride-new-jersey", "Christmas train rides in New Jersey", "The Polar Express, the Santa Express and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/nj/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /harbaugh|holiday express|grinch|santa|christmas village|winter wonderland|olde stone house/i,
  guideSkip: /collingswood.*parade|vineland|dickens|boro in lights|creamy acres|tree lighting/i,
  wkLandmark: { name: "North Pole at Harbaugh Village", re: /north pole at harbaugh village/i, main: /north pole at harbaugh village/i },
  landmark: { name: "Adventure Aquarium Christmas", re: /christmas underwater/i, main: /christmas underwater/i,
    tip: "Through Christmas Eve on the Camden waterfront; included with general admission" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/camden|gloucester city|cherry hill|collingswood|haddon|voorhees|mount laurel|moorestown|marlton|medford|willingboro|burlington/.test(l)) return "Camden and Cherry Hill";
    if (/clementon|blackwood|sewell|pitman|glassboro|mullica hill|swedesboro/.test(l)) return "Gloucester County";
    if (/hammonton|vineland|bridgeton/.test(l)) return "Hammonton and Cumberland County";
    return "Camden and Cherry Hill"; },
  order: ["Camden and Cherry Hill", "Gloucester County", "Hammonton and Cumberland County"],
  unit: "area",
  hub: "cherry-hill-nj", lat: 39.8, lng: -75.05, r: 0.45, city: "South Jersey", metro: "philadelphia", state: "/new-jersey-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["South Jersey does Christmas close to home, at farm markets, fire stations and a small-town theater, with the Camden waterfront a bridge away from Philadelphia. We're Matt and Kelsey, and this is every Christmas event on our South Jersey guide this weekend, each one checked on its host's own page and sorted by area with start times, prices and the forecast.", "Saturday, December 12 is full: Christmas villages at Duffield's in Sewell and at Veterans Park in Clementon, free Santa visits in Collingswood, the Bridgeton parade at noon and the Olde Stone House evening in Sewell. Harbaugh Village's North Pole and DiDonato's lights train in Hammonton are on both nights."],
  stay: {"Camden and Cherry Hill": "Cherry Hill, New Jersey", "Gloucester County": "Cherry Hill, New Jersey", "Hammonton and Cumberland County": "Cherry Hill, New Jersey"},
  stayCity: "Cherry Hill, New Jersey",
  around: "Getting around: the PATCO train links Philadelphia with Camden, Collingswood and Voorhees, and NJ Transit buses cover Camden County. Gloucester County and Hammonton are easiest by car on Route 55 and the Atlantic City Expressway.",
};
