// Long Island this-weekend page settings (Dec 10 2026; docs/new-york-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ny/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-NY/long-island), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/long-island-ny",
  guide: "/new-york-events/long-island/best-christmas-activities",
  stay22: { lat: "40.7490", lng: "-73.6407", v: "Mineola", c: "long-island-ny-this-weekend-map" },
  short: "Long Island",
  seo: "Long Island",
  inName: "Long Island",
  say: "Long Island", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would base ourselves in Garden City or Mineola, near the Long Island Rail Road. From there Jones Beach and the Coliseum are a short drive, and Port Jefferson and Riverhead are an easy day out east.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Long Island, New York",
    state: "-ny", stateName: "New York",
    links: [["/new-york-events/long-island/best-christmas-activities/this-weekend", "Christmas events this weekend: Long Island", "Saturday and Sunday by area, with times and the forecast"], ["/new-york-events/nyc-boroughs/best-christmas-activities", "Christmas events in Brooklyn, Queens, the Bronx and Staten Island", "Our region guide"], ["/new-york-events/westchester-hudson-valley/best-christmas-activities", "Christmas events in Westchester and the Hudson Valley", "Our region guide"], ["/new-york-events/new-york-city/best-christmas-activities", "Christmas events in New York City", "Our Manhattan guide, from Rockefeller Center to Bryant Park"], ["/blog/christmas-train-ride-new-york", "Christmas train rides in New York", "The Polar Express, the Holiday Nostalgia Train and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ny/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /jones beach|nassau county holiday light|candlelight evenings|westbury house|christmasland|riverhead holiday light|christmas carol|festival of trees|santa/i,
  guideSkip: /polar express|luminocity/i,
  wkLandmark: { name: "Nassau Coliseum Light Show", re: /nassau county holiday light show/i, main: /nassau county holiday light show/i },
  landmark: { name: "Jones Beach Magic of Lights", re: /magic of lights/i, main: /magic of lights/i,
    tip: "Nightly to January 3, 5 to 10 pm (to 11 on Fridays and Saturdays); priced by the car" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/wantagh|uniondale|east meadow|old bethpage|old westbury|westbury|mineola|garden city|hempstead|long beach|freeport|rockville centre|hicksville|sands point|levittown/.test(l)) return "Nassau County";
    if (/deer park|port jefferson|calverton|riverhead|greenport|east islip|west islip|huntington|stony brook|smithtown/.test(l)) return "Suffolk County";
    return "Nassau County"; },
  order: ["Nassau County", "Suffolk County"],
  unit: "area",
  hub: "mineola-ny", lat: 40.78, lng: -73.25, r: 0.6, city: "Long Island", metro: "new-york-city", state: "/christmas-events/new-york",
  hood: (pc, area) => area,
  intro: ["Long Island's December mostly happens after dark and from the car, with drive-through lights at Jones Beach, Nassau Coliseum and Calverton, so a weekend here is easy to plan around nap times. Matt and Kelsey here, and this is every event on our Long Island guide for Saturday and Sunday, from Mineola and Wantagh out to Port Jefferson and Greenport, each one checked on its host's page and sorted by county with times, prices and the forecast.", "Saturday, December 12 has the Mineola Village Holiday Festival from 3 pm, the Children's Christmas Party at Old Westbury Gardens and Santa arriving in Greenport on the Greenport Scoot. Sunday, December 13 is brunch with Santa in Wantagh and at the Long Island Aquarium, then the lights."],
  stay: {"Nassau County": "Garden City, New York", "Suffolk County": "Garden City, New York"},
  stayCity: "Garden City, New York",
  around: "Getting around: the Long Island Rail Road reaches Mineola, Wantagh, Port Jefferson and Riverhead, but the light shows are drive-throughs, so a car is the way to do this weekend.",
};
