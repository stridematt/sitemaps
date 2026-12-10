// Green Bay and the Fox Cities this-weekend page settings (Dec 9 2026; docs/wisconsin-regions.md, docs/state-autopilot.md).
// Written by tools/regions/wi/mk_wk.py. A region guide: its base is the old town page /christmas-events/green-bay-wi (gone once the
// merge SQL runs; the D1 move row joins it to the guide by place_id US-WI/green-bay, as for a city guide), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/green-bay-wi",
  guide: "/wisconsin-events/green-bay/best-christmas-activities",
  stay22: { lat: "44.5133", lng: "-88.0133", v: "Green Bay", c: "green-bay-wi-this-weekend-map" },
  short: "Green Bay",
  seo: "Green Bay",
  inName: "Green Bay and the Fox Cities",
  say: "Green Bay and the Fox Cities", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Appleton, in the middle. From there Green Bay is 30 minutes north and Oshkosh 25 minutes south.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Green Bay, Wisconsin",
    state: "-wi", stateName: "Wisconsin",
    links: [["/wisconsin-events/green-bay/best-christmas-activities/this-weekend", "Christmas events this weekend: Green Bay and the Fox Cities", "Saturday and Sunday by area, with times and the forecast"], ["/wisconsin-events/milwaukee/best-christmas-activities", "Christmas events in Milwaukee", "Our city guide"], ["/wisconsin-events/madison/best-christmas-activities", "Christmas events in Madison and Dane County", "Our region guide"], ["/wisconsin-events/janesville/best-christmas-activities", "Christmas events in Janesville, Beloit and Lake Geneva", "Our region guide"], ["/christmas-events/wisconsin", "Christmas events across Wisconsin", "Our Wisconsin page"], ["/blog/christmas-train-ride-wisconsin", "Christmas train rides in Wisconsin", "The Polar Express in Green Bay, the East Troy trains and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/wi/reg_*.py. The guide and the weekend
  // page lead with different events; events that are over or are train rides stay out of the description (guideSkip).
  demand: /garden of lights|timber rattlers|canopy lights|voyageur|nutcracker in the castle|hearthstone|children only shop|bruce the spruce|skyway to santa|cool city|living windows/i,
  guideSkip: /polar express|holiday parade|very neenah|tree lighting|holidays on the rails/i,
  wkLandmark: { name: "Timber Rattlers Holiday Lights", re: /timber rattlers holiday lights/i, main: /timber rattlers holiday lights/i },
  landmark: { name: "Green Bay Garden of Lights", re: /garden of lights in green bay/i, main: /garden of lights in green bay/i,
    tip: "Select nights to December 19, 4:30 to 9 pm; walking tickets $17 for adults and $10 for ages 3 to 12" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/green bay|de pere|suamico|howard|ashwaubenon|allouez/.test(l)) return "Green Bay, De Pere and Suamico";
    if (/appleton|neenah|menasha|kaukauna|kimberly|little chute|grand chute/.test(l)) return "Appleton, Neenah and Menasha";
    if (/oshkosh|manitowoc|two rivers|fond du lac/.test(l)) return "Oshkosh and the lakeshore";
    return "Green Bay, De Pere and Suamico"; },
  order: ["Green Bay, De Pere and Suamico", "Appleton, Neenah and Menasha", "Oshkosh and the lakeshore"],
  unit: "area",
  hub: "green-bay-wi", lat: 44.27, lng: -88.3, r: 0.45, city: "Green Bay and the Fox Cities", metro: "milwaukee", state: "/christmas-events/wisconsin",
  hood: (pc, area) => area,
  intro: ["Green Bay and the Fox Cities do Christmas with lights you walk through and an old department store's traditions at the Neville. As Matt and Kelsey we picked this weekend the way we would with our own kids: one museum stop by day, one set of lights after dark, and short drives between Green Bay, Appleton and Oshkosh. We checked every event on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "On Saturday the Neville's Children Only Shop and Bruce the Spruce run noon to 3, De Pere's downtown hosts a free kids' shopping day, and the Garden of Lights and the Timber Rattlers ballpark both light up after dark. In Oshkosh the Paine's Nutcracker in the Castle and the co-op's Skyway to Santa fill a day; for two of you, Hearthstone's Victorian evenings in Appleton are the pick."],
  stay: {"Green Bay, De Pere and Suamico": "Green Bay, Wisconsin", "Appleton, Neenah and Menasha": "Green Bay, Wisconsin", "Oshkosh and the lakeshore": "Green Bay, Wisconsin"},
  stayCity: "Green Bay, Wisconsin",
  around: "Getting around: this is a driving area along I-41, with Green Bay, Appleton and Oshkosh about 30 minutes apart. Green Bay Metro and Valley Transit run local buses in Green Bay and the Fox Cities.",
};
