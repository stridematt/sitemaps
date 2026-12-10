// Louisiana this-weekend page settings (Dec 10 2026; docs/louisiana-regions.md, docs/state-autopilot.md).
// Written by tools/regions/la/mk_wk.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-LA/louisiana), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/louisiana-la",
  guide: "/louisiana-events/best-christmas-activities",
  stay22: { lat: "31.7607", lng: "-93.0863", v: "Natchitoches, Louisiana", c: "louisiana-la-this-weekend-map" },
  short: "Louisiana",
  seo: "Louisiana",
  inName: "Louisiana",
  say: "Louisiana", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Natchitoches for the festival lights, about an hour from Alexandria on I-49; New Orleans, Baton Rouge and Shreveport each have their own guide with places to stay.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend in Louisiana leaves daylight between the parades and the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Louisiana",
    state: "-la", stateName: "Louisiana",
    links: [["/louisiana-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Louisiana", "Saturday and Sunday by area, with times and the forecast"], ["/louisiana-events/new-orleans/best-christmas-activities/this-weekend", "Christmas events this weekend: New Orleans", "Our region weekend list"], ["/louisiana-events/baton-rouge/best-christmas-activities/this-weekend", "Christmas events this weekend: Baton Rouge", "Our region weekend list"], ["/louisiana-events/shreveport/best-christmas-activities/this-weekend", "Christmas events this weekend: Shreveport", "Our region weekend list"], ["/louisiana-events/northshore/best-christmas-activities/this-weekend", "Christmas events this weekend: Slidell, Mandeville and the Northshore", "Our region weekend list"], ["/louisiana-events/acadiana/best-christmas-activities/this-weekend", "Christmas events this weekend: Lafayette and Acadiana", "Our region weekend list"], ["/louisiana-events/new-orleans/best-christmas-activities", "Christmas events in New Orleans", "Our region guide"], ["/louisiana-events/baton-rouge/best-christmas-activities", "Christmas events in Baton Rouge", "Our region guide"], ["/louisiana-events/shreveport/best-christmas-activities", "Christmas events in Shreveport", "Our region guide"], ["/louisiana-events/northshore/best-christmas-activities", "Christmas events in Slidell, Mandeville and the Northshore", "Our region guide"], ["/louisiana-events/acadiana/best-christmas-activities", "Christmas events in Lafayette and Acadiana", "Our region guide"], ["/blog/christmas-train-ride-louisiana", "Christmas train rides in Louisiana", "The Polar Express and the Celebration in the Oaks train in New Orleans"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/la/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /festival of lights|light safari|boat parade|fireworks|lincoln lights|coca-cola|santa claus house|many christmas parade|santa/i,
  guideSkip: /celebration in the oaks|louisiana lights|zoo lights|roseland|believe|audubon|christmasfest|timber ridge|cane river kids|cookie crawl|noel acadien|christmas past|twinkle|kenner|reindeer trails|polar express/i,
  wkLandmark: { name: "Alexandria Zoo Light Safari", re: /holiday light safari/i, main: /holiday light safari/i },
  landmark: { name: "Natchitoches Festival of Lights", re: /natchitoches christmas festival of lights/i, main: /natchitoches christmas festival of lights/i,
    tip: "Cane River Lake, nightly to January 6, 2027; no riverbank admission Sunday to Friday" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/new orleans|metairie|kenner|harahan|river ridge|terrytown|gretna|westwego|marrero|algiers|arabi|chalmette|st. bernard|destrehan|luling|norco|lutcher/.test(l)) return "New Orleans and nearby";
    if (/baton rouge|denham springs|central|zachary|walker|gonzales/.test(l)) return "Baton Rouge";
    if (/shreveport|bossier city|haughton|benton|minden|greenwood|belcher|plain dealing|sarepta/.test(l)) return "Shreveport and Bossier City";
    if (/slidell|mandeville|covington|madisonville|abita springs|bogalusa|hammond|ponchatoula/.test(l)) return "The Northshore";
    if (/lafayette|scott|youngsville|carencro|broussard|new iberia|morgan city|berwick|patterson|houma|thibodaux|golden meadow|lake charles|sulphur/.test(l)) return "Acadiana";
    if (/ruston|monroe|west monroe|choudrant|dubach/.test(l)) return "Ruston and Monroe";
    if (/natchitoches|many|alexandria|pineville/.test(l)) return "Natchitoches and Central Louisiana";
    return "Natchitoches and Central Louisiana"; },
  order: ["New Orleans and nearby", "Baton Rouge", "Shreveport and Bossier City", "The Northshore", "Acadiana", "Ruston and Monroe", "Natchitoches and Central Louisiana"],
  unit: "area",
  // Dec 10 2026 (state autopilot): the state weekend page counts every Louisiana event this weekend, so it takes in the
  // cards of the state's region guides (serveWeekend, wkPoolMerge); an event on two guides is kept once
  // The 50 biggest events this weekend, then links to every guide's own weekend page (as Washington and Virginia)
  poolTop: 50,
  pool: ["/christmas-events/new-orleans-la", "/christmas-events/baton-rouge-la", "/christmas-events/shreveport-la", "/christmas-events/northshore-la", "/christmas-events/acadiana-la"],
  // Dec 10 2026 (Search Console, 28 days): the New Orleans weekend page ranks (640 impressions, 24 clicks at 7.7) and so does
  // Shreveport's (223, 10 clicks at 7.1), so the state page leaves their events to them, as Virginia does for Richmond
  wkLeave: { bases: ["/christmas-events/new-orleans-la", "/christmas-events/shreveport-la"], ids: /^ev-(?:new-orleans|metairie|kenner|harahan|terrytown|arabi|st-bernard|destrehan|luling|gretna|westwego|marrero|algiers|chalmette|shreveport|bossier-city|haughton|minden|greenwood|belcher|plain-dealing|benton)-/ },
  hub: "natchitoches-la", lat: 31.0, lng: -92.0, r: 1, city: "Louisiana", metro: "new-orleans", state: "/christmas-events/louisiana",
  hood: (pc, area) => area,
  intro: ["Louisiana's Christmas runs from the river lights of Natchitoches to the bayous and the big city, and the weekend list here covers the middle of the state and the biggest events from every other guide. Matt and Kelsey checked each one on its host's own page; New Orleans and Shreveport keep their own weekend lists, linked at the bottom, and everything is sorted by area with times, prices and the forecast.", "In Natchitoches, Saturday brings the Lighted Boat Parade on Cane River at 5 pm, then a drone show and fireworks at 7, with the Cane River Kids Christmas Village earlier in the day. The Alexandria Zoo's Holiday Light Safari is on Friday and Saturday nights, Many holds its parade at 3 pm Saturday, and Lincoln Lights Up the Pines near Ruston has its last nights."],
  stay: {"New Orleans and nearby": "Natchitoches, Louisiana", "Baton Rouge": "Natchitoches, Louisiana", "Shreveport and Bossier City": "Natchitoches, Louisiana", "The Northshore": "Natchitoches, Louisiana", "Acadiana": "Natchitoches, Louisiana", "Ruston and Monroe": "Natchitoches, Louisiana", "Natchitoches and Central Louisiana": "Natchitoches, Louisiana"},
  stayCity: "Natchitoches, Louisiana",
  around: "Getting around: Louisiana is a driving state. I-49 links Shreveport, Natchitoches, Alexandria and Lafayette, I-20 runs from Shreveport through Ruston to Monroe, and I-10 and I-12 tie Lake Charles, Baton Rouge, New Orleans and the Northshore together.",
};
