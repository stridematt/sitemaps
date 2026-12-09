// Chula Vista and East County this-weekend page settings (Dec 9 2026; docs/california-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ca/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-CA/chula-vista), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/chula-vista-ca",
  guide: "/california-events/chula-vista/best-christmas-activities",
  stay22: { lat: "32.6401", lng: "-117.0842", v: "Chula Vista", c: "chula-vista-ca-this-weekend-map" },
  short: "Chula Vista",
  seo: "Chula Vista",
  inName: "Chula Vista and East County",
  say: "Chula Vista and East County", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Chula Vista, near EastLake. From there Coronado is across the bay and El Cajon is up the 125.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Chula Vista, California",
    state: "-ca", stateName: "California",
    links: [["/california-events/chula-vista/best-christmas-activities/this-weekend", "Christmas events this weekend: Chula Vista and East County", "Saturday and Sunday by area, with times and the forecast"], ["/california-events/san-diego/best-christmas-activities", "Christmas events in San Diego", "Our city guide"], ["/california-events/orange-county/best-christmas-activities", "Christmas events in Orange County", "Our region guide"], ["/california-events/long-beach/best-christmas-activities", "Christmas events in Long Beach and the South Bay", "Our region guide"], ["/california-events/san-gabriel-valley/best-christmas-activities", "Christmas events in Pasadena and the San Gabriel Valley", "Our region guide"], ["/california-events/inland-empire/best-christmas-activities", "Christmas events in Rancho Cucamonga and the Inland Empire", "Our region guide"], ["/blog/christmas-train-ride-california", "Christmas train rides in California", "The Polar Express in Perris, Irvine Park Railroad and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/ca/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /light show|hotel del coronado|lantern|holiday in the village|posada|construction christmas|nutcracker|medieval|candyland/i,
  guideSkip: /gaylord|charlie brown christmas|lightshow spectacular|starlight circle/i,
  wkLandmark: { name: "Santee Lakes Water Lantern Festival", re: /water lantern festival/i, main: /water lantern festival/i },
  landmark: { name: "EastLake Light Show and Snowfall", re: /dazzling holiday light show/i, main: /dazzling holiday light show/i,
    tip: "Free; two 15-minute shows a night on select nights through December 20" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/chula vista|national city|coronado|imperial beach/.test(l)) return "Chula Vista, National City and Coronado";
    if (/el cajon|la mesa|santee|lakeside|spring valley|lemon grove/.test(l)) return "El Cajon, La Mesa and Santee";
    return "Chula Vista, National City and Coronado"; },
  order: ["Chula Vista, National City and Coronado", "El Cajon, La Mesa and Santee"],
  unit: "area",
  hub: "chula-vista-ca", lat: 32.7, lng: -117.0, r: 0.25, city: "Chula Vista and East County", metro: "san-diego", state: "/christmas-events/california",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for Chula Vista and East County, from Chula Vista, National City and Coronado on the bay to El Cajon, La Mesa, Santee and Lakeside. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "Saturday, December 12 is the busy day: a free Posada at Chula Vista Center, Holiday in the Village in La Mesa and the Water Lantern Festival at Santee Lakes. For two of you, the lanterns are the easy pick. With the kids we would end at the free light show and snowfall at Village Walk in EastLake."],
  stay: {"Chula Vista, National City and Coronado": "Chula Vista, California", "El Cajon, La Mesa and Santee": "Chula Vista, California"},
  stayCity: "Chula Vista, California",
  around: "Getting around: this is a driving area. The 805 and the 5 run south through Chula Vista, the 8 heads east to La Mesa and El Cajon, and the trolley links Chula Vista and El Cajon with downtown San Diego.",
};
