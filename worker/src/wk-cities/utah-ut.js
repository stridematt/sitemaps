// Utah this-weekend page settings (Dec 10 2026; docs/utah-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ut/mk_wk.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-UT/utah), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/utah-ut",
  guide: "/utah-events/best-christmas-activities",
  stay22: { lat: "37.0965", lng: "-113.5684", v: "St. George, Utah", c: "utah-ut-this-weekend-map" },
  short: "Utah",
  seo: "Utah",
  inName: "Utah",
  say: "Utah", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base by the end of the state we are visiting: St. George for the red rock and the Tuacahn amphitheatre, Logan for Cache Valley, and Ogden or Provo for the Wasatch Front outside Salt Lake City.",
    todoH: "More to book with the family nearby",
    todoP: "A Utah Christmas weekend leaves daylight to fill between the evening lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Utah",
    state: "-ut", stateName: "Utah",
    links: [["/utah-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Utah", "Saturday and Sunday by area, with times and the forecast"], ["/utah-events/salt-lake-city/best-christmas-activities/this-weekend", "Christmas events this weekend: Salt Lake City", "Our Salt Lake City weekend list"], ["/utah-events/salt-lake-city/best-christmas-activities", "Christmas events in Salt Lake City", "Our city guide"], ["/blog/christmas-train-ride-utah", "Christmas train rides in Utah", "The North Pole Express from Heber City and every other Utah ride"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ut/reg_ut.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /red hills|zootah|pioneer christmas|staheli|sleigh|spirit of christmas|tree festival|union station/i,
  guideSkip: /tuacahn|gingerbread homes|barker park|ogden christmas village|hogle|zoolights|luminaria|lantern festival|tracy aviary|temple square/i,
  wkLandmark: { name: "Zoo Lights at Zootah", re: /zootah/i, main: /zootah/i },
  landmark: { name: "Red Hills Desert Garden Lights", re: /red hills desert garden/i, main: /red hills desert garden/i,
    tip: "Free and open nightly until 10 pm to December 31 at the Red Hills Desert Garden in St. George; an easy after-dinner walk with a stroller" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/st\.? george|saint george|ivins|hurricane|washington|santa clara|cedar city|kanab|springdale/.test(l)) return "Southern Utah";
    if (/logan|wellsville|hyrum|providence|smithfield|north logan/.test(l)) return "Cache Valley";
    if (/north ogden|ogden|layton|clearfield|syracuse|centerville|kaysville|farmington|bountiful/.test(l)) return "Ogden and Davis County";
    if (/provo|springville|pleasant grove|american fork|orem|lehi|spanish fork/.test(l)) return "Utah County";
    if (/salt lake|murray|draper|sandy|herriman|west jordan|south jordan|holladay|taylorsville|kearns|millcreek|bluffdale|riverton|tooele/.test(l)) return "Salt Lake and Tooele";
    return "Southern Utah"; },
  order: ["Southern Utah", "Cache Valley", "Ogden and Davis County", "Utah County", "Salt Lake and Tooele"],
  unit: "area",
  // Dec 10 2026 (state autopilot): the state weekend page counts every Utah event this weekend, so it takes in the
  // cards of the state's other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once
  // The 50 biggest events this weekend, then links to every guide's own weekend page (as Washington and Virginia)
  poolTop: 50,
  pool: ["/christmas-events/salt-lake-city-ut"],
  // Search Console (28 days to Dec 10 2026): Salt Lake City's own weekend page (1,393 impressions, 23 clicks) ranks while
  // this page is new, so its events stay on that page, linked in the footer
  wkLeave: { bases: ["/christmas-events/salt-lake-city-ut"] },
  hub: "saint-george-ut", lat: 39.3, lng: -111.7, r: 1, city: "Utah", metro: "salt-lake-city", state: "/utah-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["Utah outside Salt Lake City is two different Christmas weekends, and we, Matt and Kelsey, would choose between them before choosing events: red rock afternoons and garden lights around St. George, or cold nights, farm wagons and zoo lights up north in Logan and Ogden. Every event here was checked on its host's own page and is laid out by area with start times, prices and the forecast; Salt Lake City keeps its own weekend list, linked below.", "This weekend, Zootah in Logan lights its paths Thursday to Sunday from 4:30 pm with Santa on Saturday, the American West Heritage Center runs its holiday rides in Wellsville on Saturday, and Ogden starts Saturday with Breakfast with Santa at Union Station. Provo's Pioneer Christmas is free Friday and Saturday evenings, and the Red Hills garden in St. George is lit every night."],
  stay: {"Southern Utah": "St. George, Utah", "Cache Valley": "St. George, Utah", "Ogden and Davis County": "St. George, Utah", "Utah County": "St. George, Utah", "Salt Lake and Tooele": "St. George, Utah"},
  stayCity: "St. George, Utah",
  around: "Getting around: Utah is a driving state. I-15 runs the length of it, from Logan and Ogden through Salt Lake City and Provo down to St. George, about four hours south of Salt Lake; FrontRunner trains link Ogden, Salt Lake City and Provo. Check canyon and mountain roads for snow before you go.",
};
