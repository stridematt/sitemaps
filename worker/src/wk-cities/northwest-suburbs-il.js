// Schaumburg and the Northwest Suburbs this-weekend page settings (Dec 9 2026; docs/illinois-regions.md, docs/state-autopilot.md).
// Written by tools/regions/il/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-IL/northwest-suburbs), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/northwest-suburbs-il",
  guide: "/illinois-events/northwest-suburbs/best-christmas-activities",
  stay22: { lat: "42.0334", lng: "-88.0834", v: "Schaumburg", c: "northwest-suburbs-il-this-weekend-map" },
  short: "Schaumburg",
  seo: "Schaumburg",
  inName: "Schaumburg and the Northwest Suburbs",
  say: "Schaumburg and the Northwest Suburbs", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Schaumburg, near Woodfield. From there Hoffman Estates is just west and Arlington Heights is up Route 53.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Schaumburg, Illinois",
    state: "-il", stateName: "Illinois",
    links: [["/illinois-events/northwest-suburbs/best-christmas-activities/this-weekend", "Christmas events this weekend: Schaumburg and the Northwest Suburbs", "Saturday and Sunday by area, with times and the forecast"], ["/illinois-events/chicago/best-christmas-activities", "Christmas events in Chicago", "Our city guide"], ["/illinois-events/waukegan/best-christmas-activities", "Christmas events in Waukegan", "Our city guide"], ["/illinois-events/north-shore/best-christmas-activities", "Christmas events in Evanston and the North Shore", "Our region guide"], ["/illinois-events/dupage-county/best-christmas-activities", "Christmas events in Wheaton and DuPage County", "Our region guide"], ["/illinois-events/fox-valley/best-christmas-activities", "Christmas events in St. Charles and the Fox Valley", "Our region guide"], ["/illinois-events/joliet-southwest-suburbs/best-christmas-activities", "Christmas events in Joliet and the Southwest Suburbs", "Our region guide"], ["/christmas-events/illinois", "Christmas events across Illinois", "Our Illinois page"], ["/blog/christmas-train-ride-illinois", "Christmas train rides in Illinois", "The Happy Holiday Railway in Union, the trolley in South Elgin and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/il/reg_*.py. The guide and the weekend
  // page lead with different events; events that are over or are train rides stay out of the description (guideSkip).
  demand: /cabela|christmas schooner|legoland|christmas carol|lollipop lane|frostival|cocoa crawl|real story of christmas|arboretum|holiday trolley|raupp/i,
  guideSkip: /tree lighting|electric christmas parade|christmas walk|holly jolly fest|happy holiday railway|santa express train|trolley express in south elgin/i,
  wkLandmark: { name: "Lollipop Lane in Wheeling", re: /lollipop lane/i, main: /lollipop lane/i },
  landmark: { name: "Santa at Cabela&rsquo;s in Hoffman Estates", re: /santa.s wonderland at cabela/i, main: /santa.s wonderland at cabela/i,
    tip: "Free photos with Santa every day through December 24; reserve up to seven days ahead" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/schaumburg|hoffman estates|south barrington|barrington|streamwood|hanover park|bartlett|elk grove/.test(l)) return "Schaumburg, Hoffman Estates and Barrington";
    if (/arlington heights|palatine|mount prospect|rolling meadows/.test(l)) return "Arlington Heights, Palatine and Mount Prospect";
    if (/wheeling|buffalo grove|prospect heights|lake zurich|long grove/.test(l)) return "Wheeling, Buffalo Grove and Lake Zurich";
    return "Schaumburg, Hoffman Estates and Barrington"; },
  order: ["Schaumburg, Hoffman Estates and Barrington", "Arlington Heights, Palatine and Mount Prospect", "Wheeling, Buffalo Grove and Lake Zurich"],
  unit: "area",
  hub: "schaumburg-il", lat: 42.06, lng: -88.05, r: 0.25, city: "Schaumburg and the Northwest Suburbs", metro: "chicago", state: "/christmas-events/illinois",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for Schaumburg and the northwest suburbs, from Schaumburg, Hoffman Estates and South Barrington to Arlington Heights, Palatine and Mount Prospect, and up to Wheeling, Buffalo Grove and Lake Zurich. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "On Saturday, December 12 we would start at Frostival at the Arlington Heights Historical Museum and end at Lollipop Lane in Wheeling, where the Santa photo is free. For two of you, the Bartlett cocoa crawl and a night of The Christmas Schooner at Metropolis are the easy pair. Cabela's free Santa photos run every day."],
  stay: {"Schaumburg, Hoffman Estates and Barrington": "Schaumburg, Illinois", "Arlington Heights, Palatine and Mount Prospect": "Schaumburg, Illinois", "Wheeling, Buffalo Grove and Lake Zurich": "Schaumburg, Illinois"},
  stayCity: "Schaumburg, Illinois",
  around: "Getting around: the northwest suburbs are mostly a driving area along I-90 and Route 53, though Metra's Union Pacific Northwest line stops in Arlington Heights and Palatine, a short walk from Metropolis.",
};
