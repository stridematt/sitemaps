// Ventura County and Santa Barbara this-weekend page settings (Dec 9 2026; docs/california-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ca/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-CA/ventura-county), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/ventura-county-ca",
  guide: "/california-events/ventura-county/best-christmas-activities",
  stay22: { lat: "34.1975", lng: "-119.1771", v: "Oxnard, Ventura County", c: "ventura-county-ca-this-weekend-map" },
  short: "Ventura County",
  seo: "Ventura County",
  inName: "Ventura County and Santa Barbara",
  say: "Ventura County and Santa Barbara", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Ventura, near the harbor. From there Oxnard is just south and Santa Barbara is up the 101.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Ventura County, California",
    state: "-ca", stateName: "California",
    links: [["/california-events/ventura-county/best-christmas-activities/this-weekend", "Christmas events this weekend: Ventura County and Santa Barbara", "Saturday and Sunday by area, with times and the forecast"], ["/california-events/los-angeles/best-christmas-activities", "Christmas events in Los Angeles", "Our city guide"], ["/california-events/orange-county/best-christmas-activities", "Christmas events in Orange County", "Our region guide"], ["/california-events/long-beach/best-christmas-activities", "Christmas events in Long Beach and the South Bay", "Our region guide"], ["/california-events/san-gabriel-valley/best-christmas-activities", "Christmas events in Pasadena and the San Gabriel Valley", "Our region guide"], ["/california-events/inland-empire/best-christmas-activities", "Christmas events in Rancho Cucamonga and the Inland Empire", "Our region guide"], ["/blog/christmas-train-ride-california", "Christmas train rides in California", "The Polar Express in Perris, Irvine Park Railroad and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/ca/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /parade|wild lights|illumanature|christmas on the farm|bethlehem|festival of trains|gingerbread|christmas carol|familyfest/i,
  guideSkip: /christmas tree lane|photos with santa at the collection|caring santa/i,
  wkLandmark: { name: "Santa Barbara Parade of Lights", re: /santa barbara parade of lights/i, main: /santa barbara parade of lights/i },
  landmark: { name: "Oxnard Parade of Lights", re: /60th annual parade of lights/i, main: /60th annual parade of lights/i,
    tip: "Saturday, December 12, with the holiday market from noon to 9 pm and free pictures with Santa" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/oxnard|ventura|camarillo/.test(l)) return "Oxnard, Ventura and Camarillo";
    if (/thousand oaks|westlake|moorpark|simi valley/.test(l)) return "Thousand Oaks, Moorpark and Simi Valley";
    if (/santa barbara|goleta|santa maria/.test(l)) return "Santa Barbara and Goleta";
    return "Oxnard, Ventura and Camarillo"; },
  order: ["Oxnard, Ventura and Camarillo", "Thousand Oaks, Moorpark and Simi Valley", "Santa Barbara and Goleta"],
  unit: "area",
  hub: "oxnard-ca", lat: 34.3, lng: -119.1, r: 0.4, city: "Ventura County and Santa Barbara", metro: "los-angeles", state: "/christmas-events/california",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for Ventura County and Santa Barbara, from Oxnard, Ventura and Camarillo to Thousand Oaks, Moorpark and Simi Valley, with Santa Barbara up the 101. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "Saturday, December 12 has two parades: Camarillo's in the morning and Oxnard's 60th Parade of Lights with its holiday market. For two of you, Wild Lights in Moorpark is the easy pick. On Sunday we would drive up to Santa Barbara for its Parade of Lights."],
  stay: {"Oxnard, Ventura and Camarillo": "Ventura, California", "Thousand Oaks, Moorpark and Simi Valley": "Ventura, California", "Santa Barbara and Goleta": "Ventura, California"},
  stayCity: "Ventura, California",
  around: "Getting around: Ventura County is a driving county. The 101 runs from Thousand Oaks through Camarillo and Ventura to Santa Barbara, and the 118 links Moorpark and Simi Valley.",
};
