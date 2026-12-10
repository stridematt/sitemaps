// Lafayette and Acadiana this-weekend page settings (Dec 10 2026; docs/louisiana-regions.md, docs/state-autopilot.md).
// Written by tools/regions/la/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-LA/acadiana), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/acadiana-la",
  guide: "/louisiana-events/acadiana/best-christmas-activities",
  stay22: { lat: "30.2241", lng: "-92.0198", v: "Lafayette, Louisiana", c: "acadiana-la-this-weekend-map" },
  short: "Acadiana",
  seo: "Lafayette",
  inName: "Lafayette and Acadiana",
  say: "Lafayette and Acadiana", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Lafayette: the Acadian Village is on the south side of town, New Iberia is 30 minutes away, and the Cajun Coast towns are an easy day trip down US 90.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend in Louisiana leaves daylight between the parades and the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Lafayette, Louisiana",
    state: "-la", stateName: "Louisiana",
    links: [["/louisiana-events/acadiana/best-christmas-activities/this-weekend", "Christmas events this weekend: Lafayette and Acadiana", "Saturday and Sunday by area, with times and the forecast"], ["/louisiana-events/new-orleans/best-christmas-activities", "Christmas events in New Orleans", "Our region guide"], ["/louisiana-events/baton-rouge/best-christmas-activities", "Christmas events in Baton Rouge", "Our region guide"], ["/louisiana-events/shreveport/best-christmas-activities", "Christmas events in Shreveport", "Our region guide"], ["/louisiana-events/northshore/best-christmas-activities", "Christmas events in Slidell, Mandeville and the Northshore", "Our region guide"], ["/louisiana-events/best-christmas-activities", "Christmas events across Louisiana", "Our Louisiana state guide"], ["/blog/christmas-train-ride-louisiana", "Christmas train rides in Louisiana", "The Polar Express and the Celebration in the Oaks train in New Orleans"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/la/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /noel acadien|very berry|pancakes|rudolph|parade|boat parade|cookies|gingerbread|grinch|santa/i,
  guideSkip: /prien lake|christmas under the oaks|mistletoe|light up the lake|houma christmas festival/i,
  wkLandmark: { name: "Very Berry Christmas Quest", re: /very berry christmas quest/i, main: /very berry christmas quest/i },
  landmark: { name: "Noel Acadien au Village", re: /noel acadien au village/i, main: /noel acadien au village/i,
    tip: "LARC&rsquo;s Acadian Village in Lafayette, nightly to December 23, 5:30 to 9 pm; $11 online, $12 at the gate" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/lafayette|scott|youngsville|carencro|broussard/.test(l)) return "Lafayette, Scott and Youngsville";
    if (/new iberia/.test(l)) return "New Iberia";
    if (/morgan city|berwick|patterson/.test(l)) return "Morgan City and the Cajun Coast";
    if (/houma|thibodaux|golden meadow|lockport/.test(l)) return "Houma and Bayou Lafourche";
    if (/lake charles|sulphur/.test(l)) return "Lake Charles";
    return "Lafayette, Scott and Youngsville"; },
  order: ["Lafayette, Scott and Youngsville", "New Iberia", "Morgan City and the Cajun Coast", "Houma and Bayou Lafourche", "Lake Charles"],
  unit: "area",
  hub: "lafayette-la", lat: 30.05, lng: -91.6, r: 1, city: "Lafayette and Acadiana", metro: "lafayette", state: "/christmas-events/louisiana",
  hood: (pc, area) => area,
  intro: ["Acadiana spreads its Christmas out: lights and choirs at the Acadian Village in Lafayette, a sticker hunt around New Iberia, pancakes and parades on the Cajun Coast, boats on Bayou Lafourche. Matt and Kelsey keep this list of every event on our Lafayette and Acadiana guide this weekend, each one checked on its host's own page, sorted by town with times, prices and the forecast.", "Saturday is the busy day: Pancakes and PJs in Morgan City from 8 am, the Very Berry Christmas Quest in New Iberia from 9 to 4, and Rudolph at the Berwick Civic Center from 6. Patterson's parade rolls down Main Street at 2 pm Sunday, and Noel Acadien au Village opens at 5:30 both nights."],
  stay: {"Lafayette, Scott and Youngsville": "Lafayette, Louisiana", "New Iberia": "Lafayette, Louisiana", "Morgan City and the Cajun Coast": "Lafayette, Louisiana", "Houma and Bayou Lafourche": "Lafayette, Louisiana", "Lake Charles": "Lafayette, Louisiana"},
  stayCity: "Lafayette, Louisiana",
  around: "Getting around: Acadiana is a car trip. New Iberia is 30 minutes south of Lafayette, Morgan City about an hour down US 90, Houma and Thibodaux about two hours east, and Lake Charles an hour and a quarter west on I-10.",
};
