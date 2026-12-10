// Bellevue and the Eastside this-weekend page settings (Dec 9 2026; docs/washington-regions.md, docs/state-autopilot.md).
// Written by tools/regions/wa/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-WA/eastside), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/eastside-wa",
  guide: "/washington-events/eastside/best-christmas-activities",
  stay22: { lat: "47.6101", lng: "-122.2015", v: "Bellevue, Eastside", c: "eastside-wa-this-weekend-map" },
  short: "the Eastside",
  seo: "Bellevue",
  inName: "Bellevue and the Eastside",
  say: "Bellevue and the Eastside", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in downtown Bellevue, near Snowflake Lane. From there Redmond and Kirkland are a short drive north and Issaquah is out I-90.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Bellevue, Washington",
    state: "-wa", stateName: "Washington",
    links: [["/washington-events/eastside/best-christmas-activities/this-weekend", "Christmas events this weekend: Bellevue and the Eastside", "Saturday and Sunday by area, with times and the forecast"], ["/washington-events/seattle/best-christmas-activities", "Christmas events in Seattle", "Our city guide"], ["/washington-events/north-sound/best-christmas-activities", "Christmas events in Everett and the North Sound", "Our region guide"], ["/washington-events/south-king-county/best-christmas-activities", "Christmas events in Kent and South King County", "Our region guide"], ["/washington-events/central-washington/best-christmas-activities", "Christmas events in Leavenworth and Central Washington", "Our region guide"], ["/washington-events/best-christmas-activities", "Christmas events across Washington", "Our Washington state guide"], ["/blog/christmas-train-ride-washington", "Christmas train rides in Washington", "The Polar Express in Chehalis, Steam Into Christmas in Elbe and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/wa/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /snowflake lane|garden d|redmond lights|light parade|nativity|feriton|bothell landing|reindeer|nutcracker|ice rink|holiday express/i,
  guideSkip: /north pole limited|yuletide express|issaquah reindeer festival|kirkland winterfest|redmond christmas parade/i,
  wkLandmark: { name: "Woodinville Light Parade", re: /woodinville christmas light parade/i, main: /woodinville christmas light parade/i },
  landmark: { name: "Snowflake Lane in Bellevue", re: /snowflake lane/i, main: /snowflake lane/i,
    tip: "Free, nightly at 7 pm through December 24 on Bellevue Way, with free parking in The Bellevue Collection garages" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/bellevue|mercer island/.test(l)) return "Bellevue and Mercer Island";
    if (/redmond|kirkland|bothell|woodinville|kenmore/.test(l)) return "Redmond, Kirkland and the north end";
    if (/issaquah|sammamish|snoqualmie|north bend|fall city/.test(l)) return "Issaquah and the Snoqualmie Valley";
    return "Bellevue and Mercer Island"; },
  order: ["Bellevue and Mercer Island", "Redmond, Kirkland and the north end", "Issaquah and the Snoqualmie Valley"],
  unit: "area",
  hub: "bellevue-wa", lat: 47.62, lng: -122.15, r: 0.3, city: "Bellevue and the Eastside", metro: "seattle", state: "/washington-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for Bellevue and the Eastside, from Bellevue and Mercer Island to Redmond, Kirkland, Bothell and Woodinville, and out through Issaquah to Snoqualmie and North Bend. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "The evenings are the draw here: Snowflake Lane's parade on Bellevue Way every night at 7 and Garden d'Lights at the Bellevue Botanical Garden, where kids 10 and under are free. On Sunday, December 13, Woodinville sends more than 150 lit vehicles through town from 6 pm, and the Bellevue Festival of the Nativity has its last day."],
  stay: {"Bellevue and Mercer Island": "Bellevue, Washington", "Redmond, Kirkland and the north end": "Bellevue, Washington", "Issaquah and the Snoqualmie Valley": "Bellevue, Washington"},
  stayCity: "Bellevue, Washington",
  around: "Getting around: the Eastside is a driving area. I-405 runs north and south through Bellevue, Kirkland and Bothell, and I-90 heads east past Issaquah to Snoqualmie and North Bend.",
};
