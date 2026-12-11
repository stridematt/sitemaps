// Arkansas this-weekend page settings (Dec 10 2026; docs/arkansas-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ar/mk_wk.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-AR/arkansas), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/arkansas-ar",
  guide: "/arkansas-events/best-christmas-activities",
  stay22: { lat: "34.5037", lng: "-93.0552", v: "Hot Springs, Arkansas", c: "arkansas-ar-this-weekend-map" },
  short: "Arkansas",
  seo: "Arkansas",
  inName: "Arkansas",
  say: "Arkansas", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would base a statewide weekend in Hot Springs: the Garvan gardens are 15 minutes away, and Little Rock is about an hour.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Hot Springs, Arkansas",
    state: "-ar", stateName: "Arkansas",
    links: [["/arkansas-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Arkansas", "Saturday and Sunday by area, with times and the forecast"], ["/arkansas-events/little-rock/best-christmas-activities/this-weekend", "Christmas events this weekend in Little Rock", "Its own weekend list"], ["/arkansas-events/little-rock/best-christmas-activities", "Christmas events in Little Rock", "Our city guide"], ["/arkansas-events/northwest-arkansas/best-christmas-activities", "Christmas events in Fayetteville and Northwest Arkansas", "Our region guide"], ["/arkansas-events/fort-smith/best-christmas-activities", "Christmas events in Fort Smith and Van Buren", "Our region guide"], ["/blog/christmas-train-ride-arkansas", "Christmas train rides in Arkansas", "The Holiday Express from Springdale, the Christmas Express in Eureka Springs and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ar/reg_*.py. The guide and the weekend
  // page lead with different events; events that are over or are train rides stay out of the description (guideSkip).
  demand: /garvan|van buren christmas parade|christmas at the park|christmas at the parks|creekmore|light the night|west memphis christmas parade|scrooge|whoville|santa|nutcracker/i,
  guideSkip: /polar express|tree lighting|holiday express|pajama train|lighting of the square|christmas express|van buren christmas parade|christmas at the parks/i,
  // Pass 2 (Dec 10 2026): the new Fort Smith and Van Buren guide takes the Van Buren parade and Christmas at the Parks, so this
  // weekend page leads with Christmas at the Park in Jonesboro.
  wkLandmark: { name: "Jonesboro Christmas at the Park", re: /christmas at the park(?!s)/i, main: /christmas at the park(?!s)/i },
  landmark: { name: "Garvan Gardens Holiday Lights", re: /garvan/i, main: /garvan/i,
    tip: "Nightly to December 31, 5 to 9:30 pm, timed tickets, in Hot Springs" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/fort smith|van buren|alma|barling/.test(l)) return "Fort Smith and Van Buren";
    if (/hot springs|searcy|judsonia|benton(?!ville)|bryant|conway|little rock|north little rock|sherwood|jacksonville|maumelle|cabot/.test(l)) return "Hot Springs and Central Arkansas";
    if (/jonesboro|paragould|marion|west memphis|blytheville/.test(l)) return "Jonesboro and the Delta";
    if (/fayetteville|springdale|rogers|bentonville|bella vista|eureka springs/.test(l)) return "Northwest Arkansas";
    return "Fort Smith and Van Buren"; },
  order: ["Fort Smith and Van Buren", "Hot Springs and Central Arkansas", "Jonesboro and the Delta", "Northwest Arkansas"],
  unit: "area",
  // Dec 10 2026 (state autopilot): the state weekend page and the state guide's counts take in every Arkansas guide's cards
  // (wkPoolMerge); an event on two guides is kept once. State weekend pages stay under 2 MB: the 50 biggest events.
  poolTop: 50,
  pool: ["/christmas-events/little-rock-ar", "/christmas-events/northwest-arkansas-ar", "/christmas-events/fort-smith-area-ar"],
  // Search Console (28 days to Dec 10 2026): the Little Rock weekend page already ranks (383 impressions, 17 clicks), so its
  // events stay on it (linked from the intro and footer); the new Northwest Arkansas page is pooled
  wkLeave: { bases: ["/christmas-events/little-rock-ar"] },
  hub: "hot-springs-ar", lat: 35.0, lng: -92.4, r: 1, city: "Arkansas", metro: "little-rock", state: "/christmas-events/arkansas",
  hood: (pc, area) => area,
  intro: ["Arkansas on a December weekend means choosing a corner: the Fort Smith and Van Buren river towns, Hot Springs and Searcy in the middle, Jonesboro and the Delta, or Fayetteville and the I-49 towns up north. Matt and Kelsey list every event we confirmed with its host for Saturday and Sunday, by area, with start times, prices and the forecast. Little Rock has a weekend list of its own, linked at the bottom.", "Saturday, December 12 has a parade at each end of the state: West Memphis rolls down Broadway at 10:30 am, and Van Buren comes down Main Street at 6 pm (our Fort Smith guide has its own weekend page). In between, the Garvan gardens in Hot Springs open their lit paths at 5, and Jonesboro's Christmas at the Park opens at 5:30."],
  stay: {"Fort Smith and Van Buren": "Hot Springs, Arkansas", "Hot Springs and Central Arkansas": "Hot Springs, Arkansas", "Jonesboro and the Delta": "Hot Springs, Arkansas", "Northwest Arkansas": "Hot Springs, Arkansas"},
  stayCity: "Hot Springs, Arkansas",
  around: "Getting around: Arkansas is a driving state. I-40 links Fort Smith, Little Rock and West Memphis, I-49 runs up through Northwest Arkansas, Hot Springs is about an hour southwest of Little Rock on I-30 and US 70, and Jonesboro is an hour north of I-40 on I-555.",
};
