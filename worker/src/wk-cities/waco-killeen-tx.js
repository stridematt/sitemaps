// Waco, Temple and Killeen this-weekend page settings (Dec 10 2026; docs/texas-regions.md, docs/state-autopilot.md).
// Written by tools/regions/tx/fin/mk_wk2.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-TX/waco-killeen), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/waco-killeen-tx",
  guide: "/texas-events/waco-killeen/best-christmas-activities",
  stay22: { lat: "31.5493", lng: "-97.1467", v: "Waco", c: "waco-killeen-tx-this-weekend-map" },
  short: "Waco",
  seo: "Waco",
  inName: "Waco, Temple and Killeen",
  say: "Waco, Temple and Killeen", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Waco near the river, or in Temple to sit between Waco and Killeen.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Waco, Texas",
    state: "-tx", stateName: "Texas",
    links: [["/texas-events/waco-killeen/best-christmas-activities/this-weekend", "Christmas events this weekend: Waco, Temple and Killeen", "Saturday and Sunday by area, with times and the forecast"], ["/texas-events/austin/best-christmas-activities", "Christmas events in Austin", "Our city guide"], ["/texas-events/best-christmas-activities", "Christmas events across Texas", "Our state guide, with every city and region guide"], ["/texas-events/woodlands-katy/best-christmas-activities", "Christmas events in The Woodlands, Katy and Spring", "Our region guide"], ["/texas-events/galveston-pearland/best-christmas-activities", "Christmas events in Galveston, Pearland and Sugar Land", "Our region guide"], ["/texas-events/round-rock-georgetown/best-christmas-activities", "Christmas events in Round Rock, Georgetown and Cedar Park", "Our region guide"], ["/blog/christmas-train-ride-texas", "Christmas train rides in Texas", "The Polar Express in Galveston and Palestine, the North Pole Flyer from Bertram and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/tx/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /wild lights|silos|rink on the rails|christmas stroll|critters|mayborn|nutcracker|santa switch|christmas in mcgregor|carol/i,
  guideSkip: /nature in lights|trail of lights at tablerock|christmas parade|wonderland/i,
  wkLandmark: { name: "Waco Christmas at the Silos", re: /christmas at the silos/i, main: /christmas at the silos/i },
  landmark: { name: "Wild Lights at the Cameron Park Zoo", re: /wild lights/i, main: /wild lights/i,
    tip: "Nightly from November 27 to December 30; last entry 8 pm" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/waco|woodway|hewitt|mcgregor/.test(l)) return "Waco, Woodway and Hewitt";
    if (/salado|temple|belton/.test(l)) return "Salado and Temple";
    if (/killeen|harker heights|nolanville|fort hood|copperas cove|gatesville/.test(l)) return "Killeen and Harker Heights";
    if (/lampasas|cameron/.test(l)) return "Lampasas and Cameron";
    return "Waco, Woodway and Hewitt"; },
  order: ["Waco, Woodway and Hewitt", "Salado and Temple", "Killeen and Harker Heights", "Lampasas and Cameron"],
  unit: "area",
  hub: "waco-tx", lat: 31.3, lng: -97.4, r: 0.5, city: "Waco, Temple and Killeen", metro: "austin", state: "/christmas-events/texas",
  hood: (pc, area) => area,
  intro: ["Central Texas sits along one road, so Matt and Kelsey arranged this weekend from Waco south through Salado and Temple to Killeen and Harker Heights, for families who plan around I-35 traffic. We read each event on its host's own page and set Saturday and Sunday out by area with start times, prices and the forecast.", "Saturday, December 12 packs it in: Family Day at Art Center Waco, Christmas at the Mayborn, the Salado Christmas Stroll on Main Street, the Gatesville parade in the morning and Killeen's 63rd parade at 6 pm. Temple's Nutcracker has a matinee and an evening show. Wild Lights at the zoo and Rink on the Rails in Temple are open every night."],
  stay: {"Waco, Woodway and Hewitt": "Waco, Texas", "Salado and Temple": "Waco, Texas", "Killeen and Harker Heights": "Waco, Texas", "Lampasas and Cameron": "Waco, Texas"},
  stayCity: "Waco, Texas",
  around: "Getting around: I-35 runs from Waco through Salado and Temple toward Austin, and Highway 190 heads west from Temple and Belton to Harker Heights, Killeen and Fort Hood.",
};
