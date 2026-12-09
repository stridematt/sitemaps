// North County San Diego this-weekend page settings (Dec 9 2026; docs/california-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ca/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-CA/north-county-san-diego), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/north-county-san-diego-ca",
  guide: "/california-events/north-county-san-diego/best-christmas-activities",
  stay22: { lat: "33.1959", lng: "-117.3795", v: "Oceanside, North County", c: "north-county-san-diego-ca-this-weekend-map" },
  short: "North County",
  seo: "Oceanside",
  inName: "North County San Diego",
  say: "North County San Diego", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Oceanside, near the harbor. From there Carlsbad is just south and Escondido is inland on the 78.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Oceanside, California",
    state: "-ca", stateName: "California",
    links: [["/california-events/north-county-san-diego/best-christmas-activities/this-weekend", "Christmas events this weekend: North County San Diego", "Saturday and Sunday by area, with times and the forecast"], ["/california-events/san-diego/best-christmas-activities", "Christmas events in San Diego", "Our city guide"], ["/california-events/orange-county/best-christmas-activities", "Christmas events in Orange County", "Our region guide"], ["/california-events/long-beach/best-christmas-activities", "Christmas events in Long Beach and the South Bay", "Our region guide"], ["/california-events/san-gabriel-valley/best-christmas-activities", "Christmas events in Pasadena and the San Gabriel Valley", "Our region guide"], ["/california-events/inland-empire/best-christmas-activities", "Christmas events in Rancho Cucamonga and the Inland Empire", "Our region guide"], ["/blog/christmas-train-ride-california", "Christmas train rides in California", "The Polar Express in Perris, Irvine Park Railroad and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/ca/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /parade of lights|coastal christmas|bethlehem walk|boat ride with santa|lakehouse|nutcracker|christmas carol|magee park|teddy bear tea/i,
  guideSkip: /christmas in the park|coaster holiday express|encinitas holiday parade|escondido christmas parade/i,
  wkLandmark: { name: "Oceanside Harbor Parade of Lights", re: /oceanside harbor parade of lights/i, main: /oceanside harbor parade of lights/i },
  landmark: { name: "Del Mar Coastal Christmas Lights", re: /coastal christmas holiday light spectacular/i, main: /coastal christmas holiday light spectacular/i,
    tip: "Adults $27 and children 4 to 12 $22, on select nights through December 26" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/oceanside|carlsbad|vista|san marcos|fallbrook/.test(l)) return "Oceanside, Carlsbad and Vista";
    if (/del mar|solana beach|encinitas/.test(l)) return "Del Mar, Solana Beach and Encinitas";
    if (/escondido|poway|ramona|julian/.test(l)) return "Escondido, Poway and Julian";
    return "Oceanside, Carlsbad and Vista"; },
  order: ["Oceanside, Carlsbad and Vista", "Del Mar, Solana Beach and Encinitas", "Escondido, Poway and Julian"],
  unit: "area",
  hub: "oceanside-ca", lat: 33.13, lng: -117.2, r: 0.3, city: "North County San Diego", metro: "san-diego", state: "/christmas-events/california",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for North County San Diego, from Oceanside, Carlsbad and Vista down the coast to Del Mar, and inland to Escondido, Poway and Julian. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "Oceanside Harbor is the place to be on Saturday, December 12: Santa's boat rides from 11 am and the Parade of Lights from 7. For two of you, Coastal Christmas at the Del Mar Fairgrounds is the easy pick. With the whole family we would walk the Bethlehem Walk in Escondido."],
  stay: {"Oceanside, Carlsbad and Vista": "Oceanside, California", "Del Mar, Solana Beach and Encinitas": "Oceanside, California", "Escondido, Poway and Julian": "Oceanside, California"},
  stayCity: "Oceanside, California",
  around: "Getting around: North County is a driving area. The 5 runs up the coast, the 15 inland through Escondido, and the Coaster and Sprinter trains link Oceanside with the coast and Escondido.",
};
