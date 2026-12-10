// Kent and South King County this-weekend page settings (Dec 9 2026; docs/washington-regions.md, docs/state-autopilot.md).
// Written by tools/regions/wa/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-WA/south-king-county), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/south-king-county-wa",
  guide: "/washington-events/south-king-county/best-christmas-activities",
  stay22: { lat: "47.3809", lng: "-122.2348", v: "Kent, South King County", c: "south-king-county-wa-this-weekend-map" },
  short: "Kent area",
  seo: "Kent",
  inName: "Kent and South King County",
  say: "Kent and South King County", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Kent, near Kent Station. From there Renton is a short drive north and Auburn is just south on 167.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Kent, Washington",
    state: "-wa", stateName: "Washington",
    links: [["/washington-events/south-king-county/best-christmas-activities/this-weekend", "Christmas events this weekend: Kent and South King County", "Saturday and Sunday by area, with times and the forecast"], ["/washington-events/tacoma/best-christmas-activities", "Christmas events in Tacoma", "Our city guide"], ["/washington-events/eastside/best-christmas-activities", "Christmas events in Bellevue and the Eastside", "Our region guide"], ["/washington-events/north-sound/best-christmas-activities", "Christmas events in Everett and the North Sound", "Our region guide"], ["/washington-events/central-washington/best-christmas-activities", "Christmas events in Leavenworth and Central Washington", "Our region guide"], ["/washington-events/best-christmas-activities", "Christmas events across Washington", "Our Washington state guide"], ["/blog/christmas-train-ride-washington", "Christmas train rides in Washington", "The Polar Express in Chehalis, Steam Into Christmas in Elbe and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/wa/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /clam lights|battle of the badges|santa house|gingerbread|nutcracker|carpinito|yeti|holiday engine|breakfast with santa|lights out swim/i,
  guideSkip: /the santa house at kent station|auburn.*parade|renton tree lighting|maple valley/i,
  wkLandmark: { name: "Battle of the Badges", re: /battle of the badges/i, main: /battle of the badges/i },
  landmark: { name: "Clam Lights in Renton", re: /clam lights/i, main: /clam lights/i,
    tip: "Free, lit nightly from 4 to 9 pm through January 3 at Gene Coulon Memorial Beach Park" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/renton/.test(l)) return "Renton";
    if (/kent|covington|maple valley/.test(l)) return "Kent, Covington and Maple Valley";
    if (/auburn|des moines/.test(l)) return "Auburn and Des Moines";
    return "Renton"; },
  order: ["Renton", "Kent, Covington and Maple Valley", "Auburn and Des Moines"],
  unit: "area",
  hub: "kent-wa", lat: 47.4, lng: -122.2, r: 0.25, city: "Kent and South King County", metro: "seattle", state: "/washington-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["South of Seattle the weekend runs from Renton and Des Moines to Kent, Covington and Maple Valley, and down to Auburn. As parents picking for parents, Matt and Kelsey put these South King County events under their towns; each day's forecast is there too, since the rain decides a lot down here. Renton, Kent and Auburn all sit along Highway 167, so two stops in one evening is an easy drive.", "Saturday, December 12 is the big day: free Santa photos at the Renton Civic Theatre in the afternoon, Battle of the Badges lighting up Renton Technical College from 5:30, and Evergreen City Ballet's Nutcracker in Auburn. Clam Lights at Coulon Park is lit every night, free."],
  stay: {"Renton": "Kent, Washington", "Kent, Covington and Maple Valley": "Kent, Washington", "Auburn and Des Moines": "Kent, Washington"},
  stayCity: "Kent, Washington",
  around: "Getting around: South King County is a driving area. Highway 167 runs from Renton through Kent to Auburn, and Highway 18 links Auburn with Covington and Maple Valley.",
};
