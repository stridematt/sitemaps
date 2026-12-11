// Bowling Green this-weekend page settings (Dec 10 2026, Kentucky pass 3; docs/kentucky-regions.md, docs/weekend-cities/bowling-green-area-ky.md).
// A city guide: its base is a placeholder address that never had a page (the key "bowling-green-area" is not a town slug; the
// D1 move row joins it to the guide by place_id US-KY/bowling-green-area), so the weekend machinery works as for every guide.
export default {
  base: "/christmas-events/bowling-green-area-ky",
  guide: "/kentucky-events/bowling-green/best-christmas-activities",
  stay22: { lat: "36.9903", lng: "-86.4436", v: "Downtown Bowling Green", c: "bowling-green-area-ky-this-weekend-map" },
  short: "Bowling Green",
  seo: "Bowling Green",
  inName: "Bowling Green",
  say: "Bowling Green", placeWord: "city",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would stay downtown near Fountain Square Park: the SOKY Center's rink, SKyPAC on College Street and the Houchens Center on Adams Street are a short walk or drive apart, and Flea Land is out on Three Springs Road.",
    todoH: "More to book with the family nearby",
    todoP: "South central Kentucky has caves, a car museum and a railpark to fill the daylight between Santa visits. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Bowling Green, Kentucky",
    state: "-ky", stateName: "Kentucky",
    links: [["/kentucky-events/bowling-green/best-christmas-activities/this-weekend", "Christmas events this weekend: Bowling Green", "Saturday and Sunday by area, with times and the forecast"],
      ["/kentucky-events/bowling-green/best-christmas-activities", "Christmas events in Bowling Green", "Our Bowling Green guide, every event we checked"],
      ["/kentucky-events/best-christmas-activities", "Christmas events across Kentucky", "Our Kentucky state guide"],
      ["/kentucky-events/louisville/best-christmas-activities", "Christmas events in Louisville", "Our city guide, two hours up I-65"],
      ["/blog/christmas-train-ride-kentucky", "Christmas train rides in Kentucky", "The Kentucky Railway Museum in New Haven and every other ride"],
      ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ky/reg_bg.py. No query names an event still
  // ahead, so the guide and the weekend page both lead with the SoKY Ice Rink ("Trees of Christmas" is too plain a name for the
  // weekend description, which skips names made only of everyday words); the Polar Express storytime and parade searches are for
  // events now over.
  demand: /soky|trees of christmas|orchestra kentucky|santa sundays|grinch|nutcracker/i,
  guideSkip: /polar express|christmas parade|tree lighting/i,
  wkLandmark: { name: "SoKY Ice Rink", re: /^soky ice rink/i, main: /^soky ice rink/i },
  landmark: { name: "SoKY Ice Rink", re: /^soky ice rink/i, main: /^soky ice rink/i,
    tip: "Thursday to Sunday, 1 to 9 pm, into January; $12 adults, $10 under 12, skates included" },
  // by ZIP: downtown (42101) and the Flea Land side of town (42104)
  areas: (pc) => /42104/.test(String(pc || "")) ? "Three Springs Road" : "Downtown",
  order: ["Downtown", "Three Springs Road"],
  unit: "area",
  hub: "bowling-green-ky", lat: 36.99, lng: -86.44, r: 0.2, city: "Bowling Green", metro: "bowling-green", state: "/christmas-events/kentucky",
  hood: (pc, area) => area,
  intro: ["Bowling Green's December keeps close to downtown, where an outdoor rink, a hall full of decorated trees and the performing arts center sit a few blocks apart, and we, Matt and Kelsey, would add the free Santa and Grinch photos at Flea Land on the edge of town. Every event below was checked on its host's own page and comes with start times, prices and the forecast. Times are Central.",
    "On Saturday the Grinch poses for free photos at Flea Land from noon to 3, and Orchestra Kentucky's Christmas Spectacular fills SKyPAC at 7:30. Sunday has Santa at Flea Land from 1 to 3 and Trees of Christmas at the Houchens Center from 1 to 4, and the SoKY Ice Rink is open both afternoons until 9."],
  stay: { "Downtown": "Downtown Bowling Green, Bowling Green", "Three Springs Road": "Bowling Green, Kentucky" },
  stayCity: "Bowling Green, Kentucky",
  around: "Getting around: you need a car. Downtown Bowling Green is compact, with the SOKY Center, SKyPAC and the Houchens Center close together; Flea Land is on Three Springs Road near I-65, about ten minutes south.",
};
