// Galveston, Pearland and Sugar Land this-weekend page settings (Dec 10 2026; docs/texas-regions.md, docs/state-autopilot.md).
// Written by tools/regions/tx/fin/mk_wk2.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-TX/galveston-pearland), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/galveston-pearland-tx",
  guide: "/texas-events/galveston-pearland/best-christmas-activities",
  stay22: { lat: "29.3013", lng: "-94.7977", v: "Galveston", c: "galveston-pearland-tx-this-weekend-map" },
  short: "Galveston",
  seo: "Galveston",
  inName: "Galveston, Pearland and Sugar Land",
  say: "Galveston, Pearland and Sugar Land", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Galveston for the island and Moody Gardens, or in League City to sit between the coast and Pearland.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Galveston, Texas",
    state: "-tx", stateName: "Texas",
    links: [["/texas-events/galveston-pearland/best-christmas-activities/this-weekend", "Christmas events this weekend: Galveston, Pearland and Sugar Land", "Saturday and Sunday by area, with times and the forecast"], ["/texas-events/houston/best-christmas-activities", "Christmas events in Houston", "Our city guide"], ["/texas-events/best-christmas-activities", "Christmas events across Texas", "Our state guide, with every city and region guide"], ["/texas-events/woodlands-katy/best-christmas-activities", "Christmas events in The Woodlands, Katy and Spring", "Our region guide"], ["/texas-events/round-rock-georgetown/best-christmas-activities", "Christmas events in Round Rock, Georgetown and Cedar Park", "Our region guide"], ["/texas-events/new-braunfels-san-marcos/best-christmas-activities", "Christmas events in New Braunfels, San Marcos and Boerne", "Our region guide"], ["/blog/christmas-train-ride-texas", "Christmas train rides in Texas", "The Polar Express in Galveston and Palestine, the North Pole Flyer from Bertram and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/tx/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /holiday in the gardens|boat parade|galveston christmas parade|jingle on the boardwalk|festival of lights|holiday lights|holiday hangout|tour de lites|george ranch/i,
  guideSkip: /polar express|tree lighting and holiday nights|pearland christmas parade/i,
  wkLandmark: { name: "Clear Lake Christmas Boat Parade", re: /christmas boat parade on clear lake/i, main: /christmas boat parade on clear lake/i },
  landmark: { name: "Moody Gardens Lights", re: /holiday in the gardens/i, main: /holiday in the gardens/i,
    tip: "Daily from November 21 to January 2; the lights trail opens at dusk" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/galveston/.test(l)) return "Galveston";
    if (/kemah|league city|webster|dickinson|texas city|friendswood/.test(l)) return "Clear Lake, Kemah and League City";
    if (/pearland|pasadena|deer park|la porte|baytown/.test(l)) return "Pearland, Pasadena and the Bay";
    if (/sugar land|stafford|richmond|rosenberg|missouri city/.test(l)) return "Sugar Land, Richmond and Rosenberg";
    if (/lake jackson|alvin|angleton/.test(l)) return "Lake Jackson";
    return "Galveston"; },
  order: ["Galveston", "Clear Lake, Kemah and League City", "Pearland, Pasadena and the Bay", "Sugar Land, Richmond and Rosenberg", "Lake Jackson"],
  unit: "area",
  hub: "galveston-tx", lat: 29.45, lng: -95.25, r: 0.45, city: "Galveston, Pearland and Sugar Land", metro: "houston", state: "/christmas-events/texas",
  hood: (pc, area) => area,
  intro: ["South of Houston the weekend lives near the water, from Galveston Island to Clear Lake and the ship channel towns, and Matt and Kelsey put it in order for parents choosing one side of the bay. Every event here was read on its organizer's own page, and Saturday and Sunday come laid out by area with start times, prices and the forecast.", "Saturday, December 12 is the big night on the coast: the Christmas Boat Parade sails Clear Lake toward Kemah at 6 pm and the Galveston Christmas Parade rolls at 6:30. Earlier that day there is Santa in Friendswood and S'mores with Santa at George Ranch. Moody Gardens, the Dickinson Festival of Lights and Baytown's Holiday Hangout are open most evenings for a quieter night."],
  stay: {"Galveston": "Galveston, Texas", "Clear Lake, Kemah and League City": "Galveston, Texas", "Pearland, Pasadena and the Bay": "Galveston, Texas", "Sugar Land, Richmond and Rosenberg": "Galveston, Texas", "Lake Jackson": "Galveston, Texas"},
  stayCity: "Galveston, Texas",
  around: "Getting around: I-45 runs from Houston past League City to Galveston, Highway 146 follows the bay through Kemah, La Porte and Baytown, Highway 288 heads to Pearland and Lake Jackson, and the 59 runs out to Sugar Land and Rosenberg.",
};
