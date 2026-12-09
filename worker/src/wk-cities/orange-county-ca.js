// Orange County this-weekend page settings (Dec 9 2026; docs/california-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ca/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-CA/orange-county), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/orange-county-ca",
  guide: "/california-events/orange-county/best-christmas-activities",
  stay22: { lat: "33.6846", lng: "-117.8265", v: "Irvine, Orange County", c: "orange-county-ca-this-weekend-map" },
  short: "Orange County",
  seo: "Orange County",
  inName: "Orange County",
  say: "Orange County", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Irvine, in the middle of the county. From there Newport Beach is a short drive south and Anaheim is up the 5.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Orange County, California",
    state: "-ca", stateName: "California",
    links: [["/california-events/orange-county/best-christmas-activities/this-weekend", "Christmas events this weekend: Orange County", "Saturday and Sunday by area, with times and the forecast"], ["/california-events/los-angeles/best-christmas-activities", "Christmas events in Los Angeles", "Our city guide"], ["/california-events/long-beach/best-christmas-activities", "Christmas events in Long Beach and the South Bay", "Our region guide"], ["/california-events/san-gabriel-valley/best-christmas-activities", "Christmas events in Pasadena and the San Gabriel Valley", "Our region guide"], ["/california-events/inland-empire/best-christmas-activities", "Christmas events in Rancho Cucamonga and the Inland Empire", "Our region guide"], ["/california-events/north-county-san-diego/best-christmas-activities", "Christmas events in North County San Diego", "Our region guide"], ["/blog/christmas-train-ride-california", "Christmas train rides in California", "The Polar Express in Perris, Irvine Park Railroad and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/ca/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /boat parade|hikari|nutcracker|christmas carol|sherman|muckenthaler|capistrano lights|sawdust|train of lights|oc zoo|cruise of lights/i,
  guideSkip: /irvine park|christmas train|european christmas market|nights of coastal lights|photos with santa at fashion island/i,
  wkLandmark: { name: "Huntington Harbour Boat Parade", re: /huntington harbour boat parade/i, main: /huntington harbour boat parade/i },
  landmark: { name: "Newport Beach Boat Parade", re: /118th newport beach christmas boat parade/i, main: /118th newport beach christmas boat parade/i,
    tip: "Free to watch from Marina Park, December 16 to 20, from about 6:30 pm each night" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/irvine|newport|costa mesa|corona del mar|tustin|santa ana|lake forest|laguna hills|huntington/.test(l)) return "Central Orange County";
    if (/anaheim|orange|fullerton|buena park|la habra|brea|cypress|stanton|garden grove|westminster|fountain valley|seal beach|los alamitos|whittier/.test(l)) return "North Orange County";
    if (/laguna|dana point|san juan capistrano|san clemente|mission viejo/.test(l)) return "South Orange County";
    return "Central Orange County"; },
  order: ["Central Orange County", "North Orange County", "South Orange County"],
  unit: "area",
  hub: "irvine-ca", lat: 33.7, lng: -117.83, r: 0.3, city: "Orange County", metro: "los-angeles", state: "/christmas-events/california",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for Orange County, from Anaheim, Orange and Fullerton through Irvine, Newport and Huntington Beach down to Laguna, Dana Point and San Juan Capistrano. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "The harbors are the draw: the Huntington Harbour Boat Parade on December 12 and 13 and Newport's boat parade from December 16. For two of you, Merry and Bright Nights at Sherman Gardens is the easy pick. With the kids we would start at the OC Zoo on Saturday morning and end on the water."],
  stay: {"Central Orange County": "Irvine, California", "North Orange County": "Irvine, California", "South Orange County": "Irvine, California"},
  stayCity: "Irvine, California",
  around: "Getting around: Orange County is a driving county. The 5 and the 405 run its length, and PCH links the beach towns from Seal Beach to Dana Point.",
};
