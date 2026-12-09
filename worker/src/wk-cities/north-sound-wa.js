// Everett and the North Sound this-weekend page settings (Dec 9 2026; docs/washington-regions.md, docs/state-autopilot.md).
// Written by tools/regions/wa/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-WA/north-sound), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/north-sound-wa",
  guide: "/washington-events/north-sound/best-christmas-activities",
  stay22: { lat: "47.9790", lng: "-122.2021", v: "Everett, North Sound", c: "north-sound-wa-this-weekend-map" },
  short: "North Sound",
  seo: "Everett",
  inName: "Everett and the North Sound",
  say: "Everett and the North Sound", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in downtown Everett, near the Port. From there Edmonds is a short drive south and Snohomish is east on Highway 2.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Everett, Washington",
    state: "-wa", stateName: "Washington",
    links: [["/washington-events/north-sound/best-christmas-activities/this-weekend", "Christmas events this weekend: Everett and the North Sound", "Saturday and Sunday by area, with times and the forecast"], ["/washington-events/seattle/best-christmas-activities", "Christmas events in Seattle", "Our city guide"], ["/washington-events/eastside/best-christmas-activities", "Christmas events in Bellevue and the Eastside", "Our region guide"], ["/washington-events/south-king-county/best-christmas-activities", "Christmas events in Kent and South King County", "Our region guide"], ["/washington-events/central-washington/best-christmas-activities", "Christmas events in Leavenworth and Central Washington", "Our region guide"], ["/washington-events/best-christmas-activities", "Christmas events across Washington", "Our Washington state guide"], ["/blog/christmas-train-ride-washington", "Christmas train rides in Washington", "The Polar Express in Chehalis, Steam Into Christmas in Elbe and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/wa/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /holiday hooves|winter to imagine|deck the boughs|nativity|carousel|dairyland|santa in the shops|nutcracker|mukilteo holiday lights|winterfest|cliffside/i,
  guideSkip: /trail lights|cedar springs|edmonds tree lighting|marysville|light up monroe|snohomish tree lighting/i,
  wkLandmark: { name: "Arlington Nativity Festival", re: /arlington nativity festival/i, main: /arlington nativity festival/i },
  landmark: { name: "Holiday Hooves reindeer in Everett", re: /holiday hooves/i, main: /holiday hooves/i,
    tip: "Free; live reindeer on the Port of Everett waterfront, December 13 to 24" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/everett|mukilteo/.test(l)) return "Everett and Mukilteo";
    if (/edmonds|lynnwood|mill creek|mountlake terrace/.test(l)) return "Edmonds, Lynnwood and Mill Creek";
    if (/snohomish|lake stevens|monroe/.test(l)) return "Snohomish, Lake Stevens and Monroe";
    if (/arlington|marysville|oak harbor|stanwood|bellingham/.test(l)) return "Arlington, Marysville and Whidbey";
    return "Everett and Mukilteo"; },
  order: ["Everett and Mukilteo", "Edmonds, Lynnwood and Mill Creek", "Snohomish, Lake Stevens and Monroe", "Arlington, Marysville and Whidbey"],
  unit: "area",
  hub: "everett-wa", lat: 47.95, lng: -122.2, r: 0.4, city: "Everett and the North Sound", metro: "seattle", state: "/washington-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for Everett and the North Sound, from Edmonds, Lynnwood and Mill Creek to Everett and Mukilteo, up the valley to Snohomish, Lake Stevens and Monroe, and north to Arlington and Oak Harbor. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "This weekend the Arlington Nativity Festival shows more than 500 nativity sets for free, and the free carousel and Ferris wheel by Legion Park have their last days. On Sunday, December 13, live reindeer arrive at the Port of Everett, and snow falls indoors every afternoon at Imagine Children's Museum."],
  stay: {"Everett and Mukilteo": "Everett, Washington", "Edmonds, Lynnwood and Mill Creek": "Everett, Washington", "Snohomish, Lake Stevens and Monroe": "Everett, Washington", "Arlington, Marysville and Whidbey": "Everett, Washington"},
  stayCity: "Everett, Washington",
  around: "Getting around: the North Sound is a driving area. I-5 runs from Lynnwood through Everett and Marysville to Arlington, and Highway 2 heads east to Snohomish and Monroe.",
};
