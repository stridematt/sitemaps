// St. Charles and the Fox Valley this-weekend page settings (Dec 9 2026; docs/illinois-regions.md, docs/state-autopilot.md).
// Written by tools/regions/il/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-IL/fox-valley), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/fox-valley-il",
  guide: "/illinois-events/fox-valley/best-christmas-activities",
  stay22: { lat: "41.9142", lng: "-88.3087", v: "St. Charles, Fox Valley", c: "fox-valley-il-this-weekend-map" },
  short: "Fox Valley",
  seo: "Fox Valley",
  inName: "St. Charles and the Fox Valley",
  say: "St. Charles and the Fox Valley", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in St. Charles, by the river. From there Geneva is five minutes south and Woodstock is 45 minutes north.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "St. Charles, Illinois",
    state: "-il", stateName: "Illinois",
    links: [["/illinois-events/fox-valley/best-christmas-activities/this-weekend", "Christmas events this weekend: St. Charles and the Fox Valley", "Saturday and Sunday by area, with times and the forecast"], ["/illinois-events/naperville/best-christmas-activities", "Christmas events in Naperville", "Our city guide"], ["/illinois-events/chicago/best-christmas-activities", "Christmas events in Chicago", "Our city guide"], ["/illinois-events/north-shore/best-christmas-activities", "Christmas events in Evanston and the North Shore", "Our region guide"], ["/illinois-events/northwest-suburbs/best-christmas-activities", "Christmas events in Schaumburg and the Northwest Suburbs", "Our region guide"], ["/illinois-events/dupage-county/best-christmas-activities", "Christmas events in Wheaton and DuPage County", "Our region guide"], ["/illinois-events/joliet-southwest-suburbs/best-christmas-activities", "Christmas events in Joliet and the Southwest Suburbs", "Our region guide"], ["/christmas-events/illinois", "Christmas events across Illinois", "Our Illinois page"], ["/blog/christmas-train-ride-illinois", "Christmas train rides in Illinois", "The Happy Holiday Railway in Union, the trolley in South Elgin and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/il/reg_*.py. The guide and the weekend
  // page lead with different events; events that are over or are train rides stay out of the description (guideSkip).
  demand: /peck farm|rock n|carriage|santa.s cottage|giving trees|nutcracker|saint lucia|santa hut|tree walk|gingerbread house walk|caroling to the animals/i,
  guideSkip: /tree lighting|electric christmas parade|christmas walk|holly jolly fest|happy holiday railway|santa express train|trolley express in south elgin/i,
  wkLandmark: { name: "Horse-Drawn Carriage Rides in Geneva", re: /horse-drawn carriage rides/i, main: /horse-drawn carriage rides/i },
  landmark: { name: "Peck Farm Park Winter Wonder Lights", re: /winter wonder lights at peck farm/i, main: /winter wonder lights at peck farm/i,
    tip: "Free with no registration, nightly 5 to 10 pm to January 1" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/st. charles|saint charles|geneva|batavia|elgin|south elgin/.test(l)) return "St. Charles, Geneva and Elgin";
    if (/algonquin|west dundee|east dundee|carpentersville|lake in the hills|huntley/.test(l)) return "Algonquin, Dundee and Huntley";
    if (/crystal lake|woodstock|mchenry|cary/.test(l)) return "Crystal Lake, Woodstock and McHenry";
    return "St. Charles, Geneva and Elgin"; },
  order: ["St. Charles, Geneva and Elgin", "Algonquin, Dundee and Huntley", "Crystal Lake, Woodstock and McHenry"],
  unit: "area",
  hub: "st-charles-il", lat: 42.05, lng: -88.32, r: 0.3, city: "St. Charles and the Fox Valley", metro: "chicago", state: "/christmas-events/illinois",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for St. Charles and the Fox Valley, from St. Charles, Geneva and Elgin along the river to Algonquin, Huntley and the Dundees, and up to Crystal Lake, Woodstock and McHenry. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "Geneva's free carriage rides run Saturday and Sunday mornings, Santa's Cottage opens on the St. Charles plaza at 1 and Peck Farm Park lights up at 5. In Woodstock the Santa Hut and the gingerbread walk are on the square; for two of you, the Saint Lucia tea in Crystal Lake is the easy pick."],
  stay: {"St. Charles, Geneva and Elgin": "St. Charles, Illinois", "Algonquin, Dundee and Huntley": "St. Charles, Illinois", "Crystal Lake, Woodstock and McHenry": "St. Charles, Illinois"},
  stayCity: "St. Charles, Illinois",
  around: "Getting around: the Fox Valley is a driving area along Route 31 and Randall Road. Metra's Union Pacific West line reaches Geneva and the Milwaukee District West line reaches Elgin; the Union Pacific Northwest line runs to Crystal Lake, Woodstock and McHenry.",
};
