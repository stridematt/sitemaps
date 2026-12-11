// Pensacola and the Emerald Coast this-weekend page settings (Dec 10 2026, Florida pass 2; docs/florida-regions.md, docs/weekend-cities/pensacola-area-fl.md).
// A region guide: its base is a placeholder address that never had a page (the region key "pensacola-area" is not a town slug; the D1 move
// row joins it to the guide by place_id US-FL/pensacola-area), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/pensacola-area-fl",
  guide: "/florida-events/pensacola/best-christmas-activities",
  stay22: { lat: "30.4213", lng: "-87.2169", v: "Downtown Pensacola", c: "pensacola-area-fl-this-weekend-map" },
  short: "Pensacola",
  seo: "Pensacola",
  inName: "Pensacola and the Emerald Coast",
  say: "Pensacola and the Emerald Coast", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would stay downtown near Palafox Place for Winterfest and the parade; for Fort Walton Beach or Panama City we would move east for a night rather than drive back.",
    todoH: "More to book with the family nearby",
    todoP: "The Emerald Coast's beaches and the naval aviation history around Pensacola fill a December day well. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Pensacola, Florida",
    state: "-fl", stateName: "Florida",
    links: [["/florida-events/pensacola/best-christmas-activities/this-weekend", "Christmas events this weekend: Pensacola and the Emerald Coast", "Saturday and Sunday by area, with times and the forecast"], ["/florida-events/pensacola/best-christmas-activities", "Christmas events in Pensacola and the Emerald Coast", "Our region guide, every event we checked"], ["/florida-events/tallahassee/best-christmas-activities", "Christmas events in Tallahassee and the Big Bend", "Our region guide for the capital"], ["/florida-events/best-christmas-activities", "Christmas events across Florida", "Our Florida page, with every city and region guide"], ["/blog/christmas-train-ride-florida", "Christmas train rides in Florida", "Santa trains across the state, with dates and prices"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/fl/reg_*.py. The guide and the weekend page lead
  // with different events; names a page of ours already wins, and past events, stay out of the description (guideSkip).
  demand: /winterfest|pensacola christmas parade|boat parade of lights|beachy little christmas|harders park|nutcracker|gingerbread|children.s market|sapp house|holiday tea|fiesta/i,
  guideSkip: /elf parade|navarre community christmas parade|christmas carol|polar express/i,
  wkLandmark: { name: "Pensacola Christmas Parade", re: /pensacola christmas parade/i, main: /pensacola christmas parade/i },
  landmark: { name: "Pensacola Winterfest", re: /winterfest christmas special stage show/i, main: /winterfest christmas special stage show/i,
    tip: "A free 30 minute show on the Artel Gallery steps at Winterfest Plaza, select nights to December 23" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/panama city/.test(l)) return "Panama City";
    if (/navarre|fort walton|miramar|destin/.test(l)) return "Navarre to Destin";
    return "Pensacola, Gulf Breeze and Pace"; },
  order: ["Pensacola, Gulf Breeze and Pace", "Navarre to Destin", "Panama City"],
  unit: "area",
  hub: "pensacola-fl", lat: 30.45, lng: -86.8, r: 0.5, city: "Pensacola", metro: "pensacola", state: "/christmas-events/florida",
  hood: (pc, area) => area,
  intro: ["The western Panhandle splits a December weekend between a downtown, the beaches and a bay, and Matt and Kelsey would pick one end rather than drive the whole coast: Pensacola's Palafox Place, the sand around Fort Walton Beach, or Panama City's marina. Each event was read on its host's own page and is laid out with start times, prices and the forecast.", "Saturday is the big day: Santa's Workshop Children's Market from 9 and the Gingerbread House Competition from 11 in Pensacola, the Pensacola Christmas Parade on Palafox at 5, Santa on the beach at the Island Resort in Fort Walton Beach from noon, and Panama City's boat parade on St. Andrews Bay after a 5 pm drone show. On Sunday the Sapp House has free Santa photos from noon to 2."],
  stay: { "Pensacola, Gulf Breeze and Pace": "Downtown Pensacola, Pensacola", "Navarre to Destin": "Fort Walton Beach, Florida", "Panama City": "Panama City, Florida" },
  stayCity: "Pensacola, Florida",
  around: "Getting around: you need a car. Gulf Breeze is across the Pensacola Bay Bridge, Navarre and Fort Walton Beach are 30 to 60 minutes east on US 98, and Panama City is about two hours east along the coast.",
};
