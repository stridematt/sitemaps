// Slidell, Mandeville and the Northshore this-weekend page settings (Dec 10 2026; docs/louisiana-regions.md, docs/state-autopilot.md).
// Written by tools/regions/la/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-LA/northshore), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/northshore-la",
  guide: "/louisiana-events/northshore/best-christmas-activities",
  stay22: { lat: "30.3591", lng: "-90.0656", v: "Mandeville, Louisiana", c: "northshore-la-this-weekend-map" },
  short: "Northshore",
  seo: "Slidell",
  inName: "Slidell, Mandeville and the Northshore",
  say: "Slidell, Mandeville and the Northshore", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Mandeville or Covington: Old Mandeville, the Trailhead and Madisonville are all within 15 minutes, and Slidell is about 25 minutes east on I-12.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend in Louisiana leaves daylight between the parades and the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Mandeville, Louisiana",
    state: "-la", stateName: "Louisiana",
    links: [["/louisiana-events/northshore/best-christmas-activities/this-weekend", "Christmas events this weekend: Slidell, Mandeville and the Northshore", "Saturday and Sunday by area, with times and the forecast"], ["/louisiana-events/new-orleans/best-christmas-activities", "Christmas events in New Orleans", "Our region guide"], ["/louisiana-events/baton-rouge/best-christmas-activities", "Christmas events in Baton Rouge", "Our region guide"], ["/louisiana-events/shreveport/best-christmas-activities", "Christmas events in Shreveport", "Our region guide"], ["/louisiana-events/acadiana/best-christmas-activities", "Christmas events in Lafayette and Acadiana", "Our region guide"], ["/louisiana-events/best-christmas-activities", "Christmas events across Louisiana", "Our Louisiana state guide"], ["/blog/christmas-train-ride-louisiana", "Christmas train rides in Louisiana", "The Polar Express and the Celebration in the Oaks train in New Orleans"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/la/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /christmas past|twinkle on the tchefuncte|christmas in covington|holiday of lights|candlelight|nutcracker|grinch|vince vance|bogalusa|santa/i,
  guideSkip: /christmas under the stars|krewe of kringle|golf cart parade|hammond|ponchatoula/i,
  wkLandmark: { name: "Old Mandeville Christmas Past", re: /christmas past festival/i, main: /christmas past festival/i },
  landmark: { name: "A Christmas Story in Slidell", re: /a christmas story, the musical/i, main: /a christmas story, the musical/i,
    tip: "Slidell Little Theatre, Fridays and Saturdays at 7:30 pm with matinees, to December 20; $35 adults, $25 students and seniors" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/slidell|pearl river|bogalusa/.test(l)) return "Slidell and Bogalusa";
    if (/mandeville|abita springs/.test(l)) return "Mandeville and Abita Springs";
    if (/covington|madisonville/.test(l)) return "Covington and Madisonville";
    if (/hammond|ponchatoula/.test(l)) return "Hammond and Ponchatoula";
    return "Slidell and Bogalusa"; },
  order: ["Slidell and Bogalusa", "Mandeville and Abita Springs", "Covington and Madisonville", "Hammond and Ponchatoula"],
  unit: "area",
  hub: "slidell-la", lat: 30.4, lng: -89.95, r: 0.4, city: "Slidell, Mandeville and the Northshore", metro: "new-orleans", state: "/christmas-events/louisiana",
  hood: (pc, area) => area,
  intro: ["The Northshore keeps Christmas in its old downtowns, on Girod Street in Mandeville, at the Covington Trailhead and in Olde Towne Slidell, with the lake and the Tchefuncte never far off. Here is every Christmas event Matt and Kelsey have on the Slidell, Mandeville and Northshore guide this weekend, each checked on its host's own page and sorted by town with start times, prices and the forecast.", "This weekend is a full one: Old Mandeville's Christmas Past Festival on Girod Street from 10 am Saturday, Covington's Lollipop Marching Group bringing Santa to the Trailhead at 3, and Christmas Under the Stars in Slidell's Heritage Park both nights. On Sunday the Krewe of Kringle golf carts roll through Olde Towne Slidell at 5, and Vince Vance plays a free concert at the municipal auditorium at 7."],
  stay: {"Slidell and Bogalusa": "Mandeville, Louisiana", "Mandeville and Abita Springs": "Mandeville, Louisiana", "Covington and Madisonville": "Mandeville, Louisiana", "Hammond and Ponchatoula": "Mandeville, Louisiana"},
  stayCity: "Mandeville, Louisiana",
  around: "Getting around: the Northshore is a driving trip. I-12 links Slidell, Mandeville and Covington in about 25 minutes end to end, the Causeway crosses the lake to Metairie in about 30, and Madisonville is 10 minutes west of Mandeville on LA 22.",
};
