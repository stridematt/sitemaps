// Westchester and the Hudson Valley this-weekend page settings (Dec 10 2026; docs/new-york-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ny/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-NY/westchester-hudson-valley), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/westchester-hudson-valley-ny",
  guide: "/new-york-events/westchester-hudson-valley/best-christmas-activities",
  stay22: { lat: "41.0762", lng: "-73.8587", v: "Tarrytown", c: "westchester-hudson-valley-ny-this-weekend-map" },
  short: "Westchester",
  seo: "Westchester",
  inName: "Westchester and the Hudson Valley",
  say: "Westchester and the Hudson Valley", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would stay in Tarrytown, by the Metro-North station. From there Sleepy Hollow is next door, Yonkers is a short drive south, and LEGOLAND in Goshen is across the river.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Hudson Valley, New York",
    state: "-ny", stateName: "New York",
    links: [["/new-york-events/westchester-hudson-valley/best-christmas-activities/this-weekend", "Christmas events this weekend: Westchester and the Hudson Valley", "Saturday and Sunday by area, with times and the forecast"], ["/new-york-events/nyc-boroughs/best-christmas-activities", "Christmas events in Brooklyn, Queens, the Bronx and Staten Island", "Our region guide"], ["/new-york-events/long-island/best-christmas-activities", "Christmas events on Long Island", "Our region guide"], ["/new-york-events/new-york-city/best-christmas-activities", "Christmas events in New York City", "Our Manhattan guide, from Rockefeller Center to Bryant Park"], ["/blog/christmas-train-ride-new-york", "Christmas train rides in New York", "The Polar Express, the Holiday Nostalgia Train and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ny/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /bricktacular|winter stroll|christmas carol|sunnyside|train show|santa claus experience|parade|holiday market/i,
  guideSkip: /ridge hill|watt christmas|untermyer|muscoot/i,
  wkLandmark: { name: "Sleepy Hollow Winter Stroll", re: /tarrytown and sleepy hollow winter stroll/i, main: /tarrytown and sleepy hollow winter stroll/i },
  landmark: { name: "LEGOLAND Holiday Bricktacular", re: /holiday bricktacular/i, main: /holiday bricktacular/i,
    tip: "November 27 to January 2 on park days; the park is closed December 25" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/yonkers|new rochelle|mamaroneck|white plains/.test(l)) return "Yonkers and the Sound Shore";
    if (/tarrytown|sleepy hollow|chappaqua|katonah|pleasantville|yorktown/.test(l)) return "Tarrytown and northern Westchester";
    if (/orangeburg|monroe|goshen|suffern|middletown/.test(l)) return "Rockland and Orange County";
    return "Yonkers and the Sound Shore"; },
  order: ["Yonkers and the Sound Shore", "Tarrytown and northern Westchester", "Rockland and Orange County"],
  unit: "area",
  hub: "yonkers-ny", lat: 41.1, lng: -73.9, r: 0.45, city: "Westchester and the Hudson Valley", metro: "new-york-city", state: "/christmas-events/new-york",
  hood: (pc, area) => area,
  intro: ["Westchester and the river towns do Christmas at a gentler pace than the city to the south: historic houses with Saint Nicholas, model trains in a glasshouse and a free garden full of lights. Matt and Kelsey here, and this page is every event on our Westchester and Hudson Valley guide this weekend, from Yonkers and New Rochelle up to Katonah and across to Goshen, checked on each host's page and grouped by area with times, prices and the forecast.", "Saturday, December 12 is full: the Winter Stroll in Tarrytown and Sleepy Hollow from 1 pm with its free trolleys, Dickens's Christmas Carol in the Old Dutch Church at 2, the Santa Claus Experience in Mamaroneck from 5 and the Orangeburg Holiday Parade at 6. Untermyer Gardens is lit both nights, free."],
  stay: {"Yonkers and the Sound Shore": "Tarrytown, New York", "Tarrytown and northern Westchester": "Tarrytown, New York", "Rockland and Orange County": "Tarrytown, New York"},
  stayCity: "Tarrytown, New York",
  around: "Getting around: Metro-North's Hudson Line stops at Yonkers and Tarrytown, the Harlem Line at Chappaqua and Katonah, and the New Haven Line at New Rochelle and Mamaroneck. Orangeburg, Monroe and Goshen are easiest by car.",
};
