// Tallahassee and the Big Bend this-weekend page settings (Dec 10 2026, Florida pass 2; docs/florida-regions.md, docs/weekend-cities/tallahassee-area-fl.md).
// A region guide: its base is a placeholder address that never had a page (the region key "tallahassee-area" is not a town slug; the D1 move
// row joins it to the guide by place_id US-FL/tallahassee-area), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/tallahassee-area-fl",
  guide: "/florida-events/tallahassee/best-christmas-activities",
  stay22: { lat: "30.4383", lng: "-84.2807", v: "Downtown Tallahassee", c: "tallahassee-area-fl-this-weekend-map" },
  short: "Tallahassee",
  seo: "Tallahassee",
  inName: "Tallahassee and the Big Bend",
  say: "Tallahassee and the Big Bend", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would stay downtown, close to Cascades Park and a short drive from Oven Park and McCarty Park; Wakulla Springs is about 30 minutes south.",
    todoH: "More to book with the family nearby",
    todoP: "Tallahassee's December days are mild enough for the outdoors between the evening lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Tallahassee, Florida",
    state: "-fl", stateName: "Florida",
    links: [["/florida-events/tallahassee/best-christmas-activities/this-weekend", "Christmas events this weekend: Tallahassee and the Big Bend", "Saturday and Sunday by area, with times and the forecast"], ["/florida-events/tallahassee/best-christmas-activities", "Christmas events in Tallahassee and the Big Bend", "Our region guide, every event we checked"], ["/florida-events/pensacola/best-christmas-activities", "Christmas events in Pensacola and the Emerald Coast", "Our region guide for the western Panhandle"], ["/florida-events/best-christmas-activities", "Christmas events across Florida", "Our Florida page, with every city and region guide"], ["/blog/christmas-train-ride-florida", "Christmas train rides in Florida", "Santa trains across the state, with dates and prices"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/fl/reg_*.py. The guide and the weekend page lead
  // with different events; names a page of ours already wins, and past events, stay out of the description (guideSkip).
  demand: /oven park|candy cane lane|holiday stroll|living christmas story|wakulla|yuletide|soul santa|kidtown|christmas in the park|cookies with santa/i,
  guideSkip: /elf night|nutcracker|winter festival|parade/i,
  wkLandmark: { name: "Candy Cane Lane", re: /candy cane lane/i, main: /candy cane lane/i },
  landmark: { name: "Oven Park Holiday Light Display", re: /oven park holiday light/i, main: /oven park holiday light/i,
    tip: "Free, nightly to January 1: weekdays 6 to 10 pm, weekends 5:30 to 11 pm" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/wakulla|crawfordville/.test(l)) return "Wakulla County";
    return "Tallahassee"; },
  order: ["Tallahassee", "Wakulla County"],
  unit: "area",
  hub: "tallahassee-fl", lat: 30.44, lng: -84.28, r: 0.5, city: "Tallahassee", metro: "tallahassee", state: "/christmas-events/florida",
  hood: (pc, area) => area,
  intro: ["Tallahassee's December weekends are built around its parks, and we, Matt and Kelsey, would plan one the way the city lays it out: a park in the daytime, lights after dark, and a drive south to Wakulla Springs if the weekend allows. Every event here was checked on its host's own page and comes with times, prices and the forecast.", "Friday has Cookies with Santa at the Jack McLean Community Center and Christmas in the Park in Crawfordville, and Killearn Methodist opens The Living Christmas Story for three nights. Saturday is Yuletide at Union Bank from 10 and the Holiday Stroll at Cascades Park at 6, with Candy Cane Lane open until 11. Sunday brings Elf Night at Oven Park from 5:30."],
  stay: { "Tallahassee": "Downtown Tallahassee, Tallahassee", "Wakulla County": "Tallahassee, Florida" },
  stayCity: "Tallahassee, Florida",
  around: "Getting around: you need a car. Oven Park, McCarty Park and Cascades Park are 10 to 15 minutes apart in town, and Wakulla Springs and Crawfordville are about 30 minutes south on Crawfordville Highway.",
};
