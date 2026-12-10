// Oakland and Macomb Counties this-weekend page settings (Dec 9 2026; docs/michigan-regions.md, docs/state-autopilot.md).
// Written by tools/regions/mi/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-MI/oakland-macomb), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/oakland-macomb-mi",
  guide: "/michigan-events/oakland-macomb/best-christmas-activities",
  stay22: { lat: "42.6806", lng: "-83.1338", v: "Rochester, Oakland County", c: "oakland-macomb-mi-this-weekend-map" },
  short: "Oakland-Macomb",
  seo: "Oakland County",
  inName: "Oakland and Macomb Counties",
  say: "Oakland and Macomb Counties", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Rochester, near Main Street and the light show. From there Royal Oak is 25 minutes south, Holly about 35 minutes northwest and Mount Clemens 30 minutes east.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Royal Oak, Michigan",
    state: "-mi", stateName: "Michigan",
    links: [["/michigan-events/oakland-macomb/best-christmas-activities/this-weekend", "Christmas events this weekend: Oakland and Macomb Counties", "Saturday and Sunday by area, with times and the forecast"], ["/michigan-events/detroit/best-christmas-activities", "Christmas events in Detroit", "Our city guide"], ["/michigan-events/lansing/best-christmas-activities", "Christmas events in Lansing", "Our city guide"], ["/michigan-events/wayne-county/best-christmas-activities", "Christmas events in Dearborn and Wayne County", "Our region guide"], ["/christmas-events/michigan", "Christmas events across Michigan", "Our Michigan page"], ["/blog/christmas-train-ride-michigan", "Christmas train rides in Michigan", "Christmas at Crossroads in Flint, the North Pole Express in Owosso and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/mi/reg_*.py. The guide and the weekend
  // page lead with different events; events that are over or are train rides stay out of the description (guideSkip).
  demand: /big,? bright|wild lights|winter wonder lights|hollydazzle|dickens|bright lights|santa house|glenlore|holiday stroll|blake|tree garden|light parade|polar party|meadow brook/i,
  guideSkip: /north pole express|santa train|santa express/i,
  wkLandmark: { name: "HollyDazzle in Holly", re: /hollydazzle/i, main: /hollydazzle/i },
  landmark: { name: "Rochester Light Show", re: /big,? bright light show/i, main: /big,? bright light show/i,
    tip: "Every night to January 17, 5 pm to midnight, along Main Street; the host lists no admission price" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/royal oak|birmingham|troy|madison heights|hazel park|ferndale|bloomfield|southfield|farmington|novi|wixom/.test(l)) return "Royal Oak, Birmingham and Troy";
    if (/rochester|auburn hills|lake orion|oxford|waterford|clarkston|pontiac/.test(l)) return "Rochester, Auburn Hills and Lake Orion";
    if (/holly|milford|commerce|highland|south lyon|ortonville|lapeer/.test(l)) return "Holly, Milford and the lakes";
    if (/clinton|mount clemens|sterling heights|warren|utica|armada|romeo|shelby|macomb|roseville|fraser|chesterfield|new baltimore/.test(l)) return "Macomb County";
    return "Royal Oak, Birmingham and Troy"; },
  order: ["Royal Oak, Birmingham and Troy", "Rochester, Auburn Hills and Lake Orion", "Holly, Milford and the lakes", "Macomb County"],
  unit: "area",
  hub: "royal-oak-mi", lat: 42.62, lng: -83.15, r: 0.35, city: "Oakland and Macomb Counties", metro: "detroit", state: "/christmas-events/michigan",
  hood: (pc, area) => area,
  intro: ["Oakland and Macomb Counties light up a little differently from Detroit: whole downtowns instead of one big park. Rochester strings its Main Street every night, Royal Oak has Santa and a new tree garden, Holly turns Victorian for the Dickens festival, and Mount Clemens holds a light parade. Matt and Kelsey here, and these are the ones we would pick this weekend, sorted by area with times, prices and the forecast. Each was checked on its organizer's page.", "On Saturday, December 12 we would start with story time and Santa at the Caboose in Royal Oak, then the free Polar Party in Troy at 5, or the Mount Clemens light parade at 7 if you are on the Macomb side. Sunday is the last weekend of the Holly Dickens Festival, and Meadow Brook Hall runs a Family Night at Winter Wonder Lights that evening."],
  stay: {"Royal Oak, Birmingham and Troy": "Rochester, Michigan", "Rochester, Auburn Hills and Lake Orion": "Rochester, Michigan", "Holly, Milford and the lakes": "Rochester, Michigan", "Macomb County": "Rochester, Michigan"},
  stayCity: "Rochester, Michigan",
  around: "Getting around: this is driving country along I-75, I-696, M-59 and Woodward Avenue. SMART buses run up Woodward to Royal Oak and Birmingham, but for the light shows in Rochester, Holly and Milford a car is the practical choice.",
};
