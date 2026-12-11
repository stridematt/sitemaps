// Fort Smith and Van Buren this-weekend page settings (Dec 10 2026, Arkansas pass 2; docs/arkansas-regions.md,
// docs/weekend-cities/fort-smith-area-ar.md). A region guide: its base is a placeholder address that never had a page (the region
// key "fort-smith-area" is not a town slug; the D1 move row joins it to the guide by place_id US-AR/fort-smith-area), so the
// weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/fort-smith-area-ar",
  guide: "/arkansas-events/fort-smith/best-christmas-activities",
  stay22: { lat: "35.3859", lng: "-94.3985", v: "Downtown Fort Smith", c: "fort-smith-area-ar-this-weekend-map" },
  short: "Fort Smith",
  seo: "Fort Smith",
  inName: "Fort Smith and Van Buren",
  say: "Fort Smith and Van Buren", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would stay in downtown Fort Smith, a short drive over the river from Van Buren's Main Street and Freedom Park, with Creekmore Park and Central Mall on the south side of town.",
    todoH: "More to book with the family nearby",
    todoP: "The river valley's daytime list leans to history and the outdoors, from the national historic site downtown to the Ozark foothills. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Fort Smith, Arkansas",
    state: "-ar", stateName: "Arkansas",
    links: [["/arkansas-events/fort-smith/best-christmas-activities/this-weekend", "Christmas events this weekend: Fort Smith and Van Buren", "Saturday and Sunday by area, with times and the forecast"],
      ["/arkansas-events/fort-smith/best-christmas-activities", "Christmas events in Fort Smith and Van Buren", "Our region guide, every event we checked"],
      ["/arkansas-events/northwest-arkansas/best-christmas-activities", "Christmas events in Fayetteville and Northwest Arkansas", "Our region guide, an hour up I-49"],
      ["/arkansas-events/best-christmas-activities", "Christmas events across Arkansas", "Our Arkansas page"],
      ["/blog/christmas-train-ride-arkansas", "Christmas train rides in Arkansas", "The Holiday Express from Springdale and more"],
      ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ar/reg_fs.py. The guide leads with Christmas
  // at the Parks, the weekend page with the Van Buren parade; train searches belong to the train guide and ride pages (guideSkip).
  demand: /christmas at the parks|van buren christmas parade|whoville|holiday open house|community band|central mall|pajama party|candy canes/i,
  guideSkip: /polar express|holiday express|pajama train|christmas train|tree lighting/i,
  wkLandmark: { name: "Van Buren Christmas Parade", re: /van buren christmas parade/i, main: /van buren christmas parade/i },
  landmark: { name: "Van Buren Christmas at the Parks", re: /christmas at the parks/i, main: /christmas at the parks/i,
    tip: "Freedom Park downtown and Peer Park to January 1, built around the 40-foot Freedom Christmas Tree" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/van buren|alma/.test(l)) return "Van Buren";
    return "Fort Smith"; },
  order: ["Fort Smith", "Van Buren"],
  unit: "area",
  hub: "fort-smith-ar", lat: 35.42, lng: -94.38, r: 0.3, city: "Fort Smith", metro: "fort-smith", state: "/christmas-events/arkansas",
  hood: (pc, area) => area,
  intro: ["Fort Smith and Van Buren sit on either side of the Arkansas River, close enough that we, Matt and Kelsey, would treat a December weekend here as one town: Santa and the library in Fort Smith, Main Street and the park lights in Van Buren. Every event below was checked on its host's own page and comes with start times, prices and the forecast.",
    "Saturday is Van Buren's day: Holiday in Whoville fills historic Main Street from 10 to 3, and the Christmas Parade comes down the same street at 6. Sunday moves to Fort Smith, with the Main Library's Holiday Open House from 1 to 5 and the River Valley Community Band's free concert at Southside High at 3, Western Arkansas Ballet dancing The Nutcracker Suite."],
  stay: { "Fort Smith": "Downtown Fort Smith, Fort Smith", "Van Buren": "Van Buren, Arkansas" },
  stayCity: "Fort Smith, Arkansas",
  around: "Getting around: you need a car. Downtown Van Buren is across the Arkansas River from Fort Smith on I-540 or the Garrison Avenue bridge; Creekmore Park and Central Mall are on the south and east sides of Fort Smith, a few miles from downtown.",
};
