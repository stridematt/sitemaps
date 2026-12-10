// Maryland this-weekend page settings (Dec 10 2026; docs/maryland-regions.md, docs/state-autopilot.md).
// Written by tools/regions/md/mk_wk.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-MD/maryland), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/maryland-md",
  guide: "/maryland-events/best-christmas-activities",
  stay22: { lat: "39.4143", lng: "-77.4105", v: "Frederick, Maryland", c: "maryland-md-this-weekend-map" },
  short: "Maryland",
  seo: "Maryland",
  inName: "Maryland",
  say: "Maryland", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Frederick for the west and the creek boats, or in Bel Air for the Upper Bay. Frederick is about an hour from Baltimore, and Cumberland two hours further west.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Maryland",
    state: "-md", stateName: "Maryland",
    links: [["/maryland-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Maryland", "Saturday and Sunday by area, with times and the forecast"], ["/maryland-events/dc-suburbs/best-christmas-activities", "Christmas events in Bethesda, Rockville and the DC Suburbs", "Our region guide"], ["/maryland-events/annapolis-columbia/best-christmas-activities", "Christmas events in Annapolis and Columbia", "Our region guide"], ["/maryland-events/baltimore/best-christmas-activities", "Christmas events in Baltimore", "Our Baltimore guide, with Towson and Catonsville"], ["/blog/christmas-train-ride-maryland", "Christmas train rides in Maryland", "The Polar Express, Santa trains and trolleys"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/md/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /christmas carol|charlie brown|storytellers|carriage|santa/i,
  guideSkip: /garden of lights|gaylord|festival of lights|eastport|lights parade|merriweather|yuletide|savage mill|light spectacular|polar express|santa train|tree lighting|kris kringle/i,
  wkLandmark: { name: "Frederick Museums by Candlelight", re: /museums by candlelight/i, main: /museums by candlelight/i },
  landmark: { name: "Carroll Creek Boats in Frederick", re: /sailing through the winter solstice/i, main: /sailing through the winter solstice/i,
    tip: "Lit boats on Carroll Creek in Frederick, November 21 into March; free to watch" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/baltimore|towson|timonium|lutherville|catonsville|arbutus|owings mills|white marsh|perry hall|upperco/.test(l)) return "Baltimore and nearby";
    if (/bethesda|chevy chase|rockville|gaithersburg|germantown|damascus|boyds|kensington|silver spring|wheaton|colesville|potomac|college park|hyattsville|riverdale|bowie|glenn dale|laurel|greenbelt|upper marlboro|national harbor|oxon hill/.test(l)) return "Montgomery and Prince George's";
    if (/annapolis|crownsville|severna park|severn|glen burnie|hanover|gambrills|odenton|crofton|pasadena|stevensville|columbia|savage|ellicott city|elkridge|clarksville/.test(l)) return "Annapolis and Columbia";
    if (/bel air|havre de grace|aberdeen|north east|elkton/.test(l)) return "Bel Air and the Upper Bay";
    if (/frederick|walkersville|brunswick|ijamsville|hagerstown|fairplay|cumberland|frostburg/.test(l)) return "Frederick and Western Maryland";
    return "Frederick and Western Maryland"; },
  order: ["Baltimore and nearby", "Montgomery and Prince George's", "Annapolis and Columbia", "Bel Air and the Upper Bay", "Frederick and Western Maryland"],
  unit: "area",
  // Dec 10 2026 (state autopilot): the state weekend page counts every Maryland event this weekend, so it takes in the
  // cards of the state's other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once
  // Dec 10 2026 (Matt: keep state weekend pages under 2 MB): the 50 biggest events, then a link to every guide's own weekend page
  poolTop: 50,
  pool: ["/christmas-events/baltimore-md", "/christmas-events/dc-suburbs-md", "/christmas-events/annapolis-columbia-md"],
  // Dec 10 2026 (Search Console): Baltimore's own weekend pages rank (1,316 and 819 impressions in 28 days), so the state
  // page leaves Baltimore's events to them, as Virginia does for Richmond
  wkLeave: { bases: ["/christmas-events/baltimore-md"], ids: /^ev-(?:baltimore|timonium|towson|lutherville)-/ },
  hub: "frederick-md", lat: 39.3, lng: -76.8, r: 1, city: "Maryland", metro: "baltimore", state: "/maryland-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["Maryland is a small state with a long reach, from the mountain towns in the west to the old ports at the top of the Bay, and its Christmas is a string of downtowns rather than one big show. Matt and Kelsey here, with our pick of the biggest Christmas events on every Maryland guide this weekend (each guide's full weekend list is linked at the bottom), checked on its host's own page and sorted by area with times, prices and the forecast.", "In Frederick, Saturday, December 12 brings Museums by Candlelight, free from noon to 7, carolers downtown and the lit boats on Carroll Creek after dark; A Christmas Carol plays the Weinberg Center both days. Up the Bay, Bel Air runs its free Winter Wonderland Express in Old Fields Park on Saturday night, and Havre de Grace has carriage rides from 4."],
  stay: {"Baltimore and nearby": "Frederick, Maryland", "Montgomery and Prince George's": "Frederick, Maryland", "Annapolis and Columbia": "Frederick, Maryland", "Bel Air and the Upper Bay": "Frederick, Maryland", "Frederick and Western Maryland": "Frederick, Maryland"},
  stayCity: "Frederick, Maryland",
  around: "Getting around: Maryland is a driving state with a few good trains. MARC runs from Baltimore and Washington to Frederick and up to Perryville, near Havre de Grace, and I-70, I-95 and I-270 tie the rest together.",
};
