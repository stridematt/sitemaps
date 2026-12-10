// Evanston and the North Shore this-weekend page settings (Dec 9 2026; docs/illinois-regions.md, docs/state-autopilot.md).
// Written by tools/regions/il/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-IL/north-shore), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/north-shore-il",
  guide: "/illinois-events/north-shore/best-christmas-activities",
  stay22: { lat: "42.0451", lng: "-87.6877", v: "Evanston, North Shore", c: "north-shore-il-this-weekend-map" },
  short: "Evanston",
  seo: "North Shore",
  inName: "Evanston and the North Shore",
  say: "Evanston and the North Shore", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Evanston, near the Metra. From there Glencoe and the Botanic Garden are 20 minutes north, and Chicago is a train ride south.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Evanston, Illinois",
    state: "-il", stateName: "Illinois",
    links: [["/illinois-events/north-shore/best-christmas-activities/this-weekend", "Christmas events this weekend: Evanston and the North Shore", "Saturday and Sunday by area, with times and the forecast"], ["/illinois-events/chicago/best-christmas-activities", "Christmas events in Chicago", "Our city guide"], ["/illinois-events/waukegan/best-christmas-activities", "Christmas events in Waukegan", "Our city guide"], ["/illinois-events/northwest-suburbs/best-christmas-activities", "Christmas events in Schaumburg and the Northwest Suburbs", "Our region guide"], ["/illinois-events/dupage-county/best-christmas-activities", "Christmas events in Wheaton and DuPage County", "Our region guide"], ["/illinois-events/fox-valley/best-christmas-activities", "Christmas events in St. Charles and the Fox Valley", "Our region guide"], ["/illinois-events/joliet-southwest-suburbs/best-christmas-activities", "Christmas events in Joliet and the Southwest Suburbs", "Our region guide"], ["/christmas-events/illinois", "Christmas events across Illinois", "Our Illinois page"], ["/blog/christmas-train-ride-illinois", "Christmas train rides in Illinois", "The Happy Holiday Railway in Union, the trolley in South Elgin and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/il/reg_*.py. The guide and the weekend
  // page lead with different events; events that are over or are train rides stay out of the description (guideSkip).
  demand: /lightscape|willow hill|holiday train|nutcracker|grove|ice show|follies|santa trail|elawa|symphony|ornament hunt|winter celebration/i,
  guideSkip: /tree lighting|electric christmas parade|christmas walk|holly jolly fest|happy holiday railway|santa express train|trolley express in south elgin/i,
  wkLandmark: { name: "Willow Hill Lights in Northbrook", re: /willow hill lights/i, main: /willow hill lights/i },
  landmark: { name: "Lightscape at the Chicago Botanic Garden", re: /lightscape/i, main: /lightscape/i,
    tip: "Timed tickets on select evenings to January 3, 4:30 to 10:30 pm; the price changes by date and time" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/evanston|skokie|wilmette|winnetka|kenilworth|lincolnwood|morton grove/.test(l)) return "Evanston, Skokie and Wilmette";
    if (/glenview|northbrook|niles|park ridge|des plaines|rosemont|golf/.test(l)) return "Glenview, Northbrook and Niles";
    if (/glencoe|highland park|deerfield|lake forest|highwood|lake bluff/.test(l)) return "Glencoe to Lake Forest";
    return "Evanston, Skokie and Wilmette"; },
  order: ["Evanston, Skokie and Wilmette", "Glenview, Northbrook and Niles", "Glencoe to Lake Forest"],
  unit: "area",
  hub: "evanston-il", lat: 42.07, lng: -87.75, r: 0.25, city: "Evanston and the North Shore", metro: "chicago", state: "/christmas-events/illinois",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for Evanston and the North Shore, from Evanston, Skokie and Wilmette through Glenview, Northbrook, Niles and Park Ridge, up the lake to Glencoe, Highland Park, Deerfield and Lake Forest. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "Two light shows carry the season: Lightscape at the Chicago Botanic Garden in Glencoe and the Willow Hill drive-thru in Northbrook. On Saturday the Santa Trail fills Maine Park in Park Ridge and the Hollyday Follies ice show plays Niles; for two of you, the candlelit Christmas past at The Grove in Glenview is the easy pick on Friday."],
  stay: {"Evanston, Skokie and Wilmette": "Evanston, Illinois", "Glenview, Northbrook and Niles": "Evanston, Illinois", "Glencoe to Lake Forest": "Evanston, Illinois"},
  stayCity: "Evanston, Illinois",
  around: "Getting around: the North Shore is easy without a car. Metra's Union Pacific North line runs up the lake from Evanston to Lake Forest, and the CTA Purple Line reaches Evanston and Wilmette; Glenview and Northbrook are on the Milwaukee District North line.",
};
