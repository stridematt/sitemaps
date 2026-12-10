// Madison and Dane County this-weekend page settings (Dec 9 2026; docs/wisconsin-regions.md, docs/state-autopilot.md).
// Written by tools/regions/wi/mk_wk.py. A region guide: its base is the old town page /christmas-events/madison-wi (gone once the
// merge SQL runs; the D1 move row joins it to the guide by place_id US-WI/madison, as for a city guide), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/madison-wi",
  guide: "/wisconsin-events/madison/best-christmas-activities",
  stay22: { lat: "43.0747", lng: "-89.3841", v: "Capitol Square, Madison", c: "madison-wi-this-weekend-map" },
  short: "Madison area",
  seo: "Madison",
  inName: "Madison and Dane County",
  say: "Madison and Dane County", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base near the Capitol Square. From there State Street, Overture and the zoo are close, and Verona and Mount Horeb are a short drive west.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Madison, Wisconsin",
    state: "-wi", stateName: "Wisconsin",
    links: [["/wisconsin-events/madison/best-christmas-activities/this-weekend", "Christmas events this weekend: Madison and Dane County", "Saturday and Sunday by area, with times and the forecast"], ["/wisconsin-events/milwaukee/best-christmas-activities", "Christmas events in Milwaukee", "Our city guide"], ["/wisconsin-events/green-bay/best-christmas-activities", "Christmas events in Green Bay and the Fox Cities", "Our region guide"], ["/wisconsin-events/janesville/best-christmas-activities", "Christmas events in Janesville, Beloit and Lake Geneva", "Our region guide"], ["/christmas-events/wisconsin", "Christmas events across Wisconsin", "Our Wisconsin page"], ["/blog/christmas-train-ride-wisconsin", "Christmas train rides in Wisconsin", "The Polar Express in Green Bay, the East Troy trains and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/wi/reg_*.py. The guide and the weekend
  // page lead with different events; events that are over or are train rides stay out of the description (guideSkip).
  demand: /zoo lights|holiday express|santa on state|nutcracker|christmas carol|christkindlmarket|cave of lights|rotary lights|trollidays|adventsfenster|cabela|pigeon|hilldale/i,
  guideSkip: /polar express|christmas parade|tree lighting|christkindli market|light the night|edgewater/i,
  wkLandmark: { name: "Olbrich Holiday Express", re: /holiday express model train/i, main: /holiday express model train/i },
  landmark: { name: "Vilas Zoo Lights", re: /henry vilas zoo lights/i, main: /henry vilas zoo lights/i,
    tip: "Weekend evenings, 4:30 to 8 pm, $12 with the carousel included; Santa is there every night" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/madison|monona|mcfarland/.test(l)) return "Madison and Monona";
    if (/middleton|cross plains|waunakee|deforest|sun prairie|cottage grove|windsor/.test(l)) return "Middleton, Waunakee and Sun Prairie";
    if (/fitchburg|verona|oregon|stoughton|mount horeb|blue mounds|new glarus|spring green/.test(l)) return "Fitchburg, Verona and the southwest";
    return "Madison and Monona"; },
  order: ["Madison and Monona", "Middleton, Waunakee and Sun Prairie", "Fitchburg, Verona and the southwest"],
  unit: "area",
  hub: "madison-wi", lat: 43.07, lng: -89.4, r: 0.35, city: "Madison and Dane County", metro: "milwaukee", state: "/christmas-events/wisconsin",
  hood: (pc, area) => area,
  intro: ["Madison's December happens between two lakes and around the Capitol, and as Matt and Kelsey we built this list the way we would plan a weekend there with our own kids: the zoo after dark, a theater matinee downtown, and one drive out to Waunakee, Verona or Mount Horeb. We checked every event on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "On Saturday, December 12 we would take the trains at Olbrich in the morning, skate with Santa in Monona after lunch and finish at Zoo Lights. Sunday is the Christkindlmarket in Verona, with Cave of Lights in Blue Mounds on the way. For two of you, the ballet's Nutcracker at Overture Hall is the easy pick."],
  stay: {"Madison and Monona": "Madison, Wisconsin", "Middleton, Waunakee and Sun Prairie": "Madison, Wisconsin", "Fitchburg, Verona and the southwest": "Madison, Wisconsin"},
  stayCity: "Madison, Wisconsin",
  around: "Getting around: downtown Madison, State Street and the Overture Center are walkable, and Madison Metro buses reach the zoo and Olbrich. Waunakee, Verona, Mount Horeb and Blue Mounds are a drive of 20 to 30 minutes.",
};
