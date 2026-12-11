// Delaware this-weekend page settings (Dec 10 2026; docs/delaware-regions.md, docs/state-autopilot.md).
// Written by tools/regions/de/mk_wk.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-DE/delaware), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/delaware-de",
  guide: "/delaware-events/best-christmas-activities",
  stay22: { lat: "39.7391", lng: "-75.5398", v: "Wilmington, Delaware", c: "delaware-de-this-weekend-map" },
  short: "Delaware",
  seo: "Delaware",
  inName: "Delaware",
  say: "Delaware", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would stay in Wilmington for Winterthur, Hagley, Nemours, the riverfront and the railroad, or in Dover for the speedway lights, the farm Santas and the Kent County parades.",
    todoH: "More to book with the family nearby",
    todoP: "Between the estates by day and the lights by night, a Delaware weekend still has a few hours to fill. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Delaware",
    state: "-de", stateName: "Delaware",
    links: [["/delaware-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Delaware", "Saturday and Sunday by area, with times and the forecast"], ["/delaware-events/best-christmas-activities", "Christmas events across Delaware", "Our Delaware state guide"], ["/blog/christmas-train-ride-delaware", "Christmas train rides in Delaware", "The Wilmington and Western Santa trains and every other Delaware ride"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/de/reg_de.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /gift of lights|yuletide|holiday nights|nemours|hagley|zoo lights|riverbright|holiday lights express|nutcracker|old new castle|donuts with santa/i,
  guideSkip: /santa claus express|santa claus special|jaycees|light up middletown|twinklefest/i,
  wkLandmark: { name: "Yuletide at Winterthur", re: /yuletide/i, main: /yuletide/i },
  landmark: { name: "Gift of Lights in Dover", re: /gift of lights/i, main: /gift of lights/i,
    tip: "Nightly to January 3 around Dover Motor Speedway, from 5 pm; one ticket covers the whole carload, so the kids can watch in pajamas" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/wilmington|winterthur|new castle|newark|hockessin|claymont|delaware city|greenville|yorklyn|bear/.test(l)) return "Wilmington and Brandywine";
    if (/middletown|odessa|townsend|smyrna/.test(l)) return "Middletown and Odessa";
    if (/dover|camden|wyoming|felton|harrington|cheswold|milford|magnolia/.test(l)) return "Dover and Kent County";
    if (/greenwood|bridgeville|ellendale|seaford|frankford|lewes|rehoboth|georgetown|milton|selbyville/.test(l)) return "Sussex County";
    return "Wilmington and Brandywine"; },
  order: ["Wilmington and Brandywine", "Middletown and Odessa", "Dover and Kent County", "Sussex County"],
  unit: "area",
  hub: "wilmington-de", lat: 39.15, lng: -75.5, r: 1, city: "Delaware", metro: "wilmington", state: "/delaware-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["Delaware's Christmas sits along one highway, and we, Matt and Kelsey, would pick a weekend here by which end of it we want: the du Pont estates, the riverwalk and the railroad around Wilmington, or the speedway lights, farm Santas and small-town parades around Dover. Every event was checked on its host's own page and is listed by area with times and prices.", "This weekend, Winterthur keeps Yuletide open both days with Holiday Nights on Saturday, the Santa Claus Express leaves Greenbank Station on Saturday and Sunday, and A Day in Old New Castle fills the old town on Saturday. Downtown Dover has its parade Saturday at 5:30, and Gift of Lights circles the Dover speedway both nights."],
  stay: {"Wilmington and Brandywine": "Wilmington, Delaware", "Middletown and Odessa": "Middletown, Delaware", "Dover and Kent County": "Dover, Delaware", "Sussex County": "Rehoboth Beach, Delaware"},
  stayCity: "Wilmington, Delaware",
  around: "Getting around: Delaware is a short drive end to end. I-95 and US 13 run past Wilmington and Newark, and DE 1 carries you south past Middletown and Odessa to Dover and the beaches. DART buses link Wilmington and Dover, but a car is easier for the estates and farms.",
};
