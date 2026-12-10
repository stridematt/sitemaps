// Carmel, Fishers and Hamilton County this-weekend page settings (Dec 10 2026; docs/indiana-regions.md, docs/state-autopilot.md).
// Written by tools/regions/in/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-IN/hamilton-county), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/hamilton-county-in",
  guide: "/indiana-events/hamilton-county/best-christmas-activities",
  stay22: { lat: "39.9784", lng: "-86.1180", v: "Carmel, Indiana", c: "hamilton-county-in-this-weekend-map" },
  short: "Fishers",
  seo: "Fishers",
  inName: "Carmel, Fishers and Hamilton County",
  say: "Carmel, Fishers and Hamilton County", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Carmel near the Arts and Design District. The Christkindlmarkt is a walk away, Westfield is ten minutes north and Noblesville about twenty.",
    todoH: "More to book with the family nearby",
    todoP: "An Indiana Christmas weekend has short days and long drives between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Carmel, Indiana",
    state: "-in", stateName: "Indiana",
    links: [["/indiana-events/hamilton-county/best-christmas-activities/this-weekend", "Christmas events this weekend: Carmel, Fishers and Hamilton County", "Saturday and Sunday by area, with times and the forecast"], ["/indiana-events/indianapolis/best-christmas-activities", "Christmas events in Indianapolis", "Our city guide"], ["/indiana-events/fort-wayne/best-christmas-activities", "Christmas events in Fort Wayne and Northeast Indiana", "Our region guide"], ["/indiana-events/southern-indiana/best-christmas-activities", "Christmas events in Clarksville and Southern Indiana", "Our region guide"], ["/indiana-events/best-christmas-activities", "Christmas events across Indiana", "Our Indiana state guide"], ["/blog/christmas-train-ride-indiana", "Christmas train rides in Indiana", "The Polar Express in French Lick, the Reindeer Express in Noblesville and the Indiana Christmas Train"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/in/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /christkindlmarkt|forest of lights|ice ribbon|santa house|seminary|conner prairie|nutcracker|sensory santa|whitestown/i,
  guideSkip: /reindeer express|nickel plate|christmas at the zoo|circle of lights|winterlights|jingle rails/i,
  wkLandmark: { name: "Forest of Lights in Noblesville", re: /forest of lights/i, main: /forest of lights/i },
  landmark: { name: "Carmel\u2019s Christkindlmarkt", re: /carmel christkindlmarkt/i, main: /carmel christkindlmarkt/i,
    tip: "Free to walk in at Carter Green through December 24; Friday and Saturday hours run noon to 9 pm" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/carmel/.test(l)) return "Carmel";
    if (/fishers|mccordsville/.test(l)) return "Fishers and McCordsville";
    if (/noblesville|westfield|cicero/.test(l)) return "Noblesville and Westfield";
    if (/zionsville|whitestown/.test(l)) return "Zionsville and Whitestown";
    return "Carmel"; },
  order: ["Carmel", "Fishers and McCordsville", "Noblesville and Westfield", "Zionsville and Whitestown"],
  unit: "area",
  hub: "carmel-in", lat: 40.0, lng: -86.07, r: 0.25, city: "Carmel, Fishers and Hamilton County", metro: "indianapolis", state: "/christmas-events/indiana",
  hood: (pc, area) => area,
  intro: ["Hamilton County keeps its Christmas close to home, on courthouse squares and new plazas a few minutes north of Indianapolis, and for us, Matt and Kelsey, that makes it an easy place to fit a lot into one weekend without long drives. Carmel has its German market, Westfield its skating ribbon and Noblesville its Santa House and two free light walks. Every event below was checked on its host's own page and is laid out by town with times, prices and the forecast.", "Saturday, December 12 has Santa in three places: Sensory Santa in Westfield from 10 to noon, the Whitestown workshop from noon to 2 and the Santa House on the Noblesville square from noon to 5. Conner Prairie serves breakfast with Santa both mornings, and the Forest of Lights in Forest Park is free every night from 5 to 9."],
  stay: {"Carmel": "Carmel, Indiana", "Fishers and McCordsville": "Carmel, Indiana", "Noblesville and Westfield": "Carmel, Indiana", "Zionsville and Whitestown": "Carmel, Indiana"},
  stayCity: "Carmel, Indiana",
  around: "Getting around: Hamilton County is a driving area. US 31 and Keystone Parkway run north through Carmel to Westfield, I-69 serves Fishers and Noblesville, and Zionsville and Whitestown sit west of US 421. Parking is free at most stops, and the Monon Trail links Carmel and Westfield on foot.",
};
