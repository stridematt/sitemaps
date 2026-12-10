// California this-weekend page settings (Dec 9 2026; docs/california-regions.md, docs/state-autopilot.md).
// Written by hand for the state guide (pass 3). A state guide: its base is a placeholder address that never had a page
// (the D1 move row joins it to the guide by place_id US-CA/california), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/california-ca",
  guide: "/california-events/best-christmas-activities",
  stay22: { lat: "36.7378", lng: "-119.7871", v: "California", c: "california-ca-this-weekend-map" },
  short: "California",
  seo: "California",
  inName: "California",
  say: "California", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "California is too big for one base. We would stay near the area we picked: each region and city guide has a stay suggestion for its part of the state.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "California",
    state: "-ca", stateName: "California",
    links: [["/california-events/best-christmas-activities/this-weekend", "Christmas events this weekend: California", "Saturday and Sunday by area, with times and the forecast"], ["/california-events/los-angeles/best-christmas-activities", "Christmas events in Los Angeles", "Our city guide"], ["/california-events/san-francisco/best-christmas-activities", "Christmas events in San Francisco", "Our city guide"], ["/california-events/san-diego/best-christmas-activities", "Christmas events in San Diego", "Our city guide"], ["/california-events/sacramento/best-christmas-activities", "Christmas events in Sacramento", "Our city guide"], ["/blog/christmas-train-ride-california", "Christmas train rides in California", "The Polar Express in Perris and Sacramento and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/ca/reg_ca.py. The guide leads with
  // Bakersfield's Christmas Town; the weekend page with the Vine Street Victorian Showcase in Paso Robles.
  demand: /christmas town|holidaylights|wildlights|ice rink|vine street|snowtopia|garden lights|nutcracker|christmas carol|polar express/i,
  guideSkip: /bakersfield christmas parade/i,
  wkLandmark: { name: "Vine Street Victorian Showcase", re: /vine street christmas victorian showcase/i, main: /vine street christmas victorian showcase/i },
  landmark: { name: "Bakersfield Christmas Town", re: /bakersfield christmas town/i, main: /bakersfield christmas town/i,
    tip: "Evenings from 5:30 pm through January 2; $25 on green days, $30 on red days" },
  // by ZIP code: the state weekend page takes in every California guide's events, so towns are far too many to list
  areas: (pc, loc) => { const z = parseInt(String(pc || "").slice(0, 3), 10);
    if ((z >= 900 && z <= 918) || (z >= 926 && z <= 928) || z === 935) return "Los Angeles and Orange County";
    if (z >= 919 && z <= 925) return "San Diego and the Inland Empire";
    if (z === 930 || z === 931 || z === 934 || z === 939) return "The Central Coast";
    if ((z >= 940 && z <= 941) || (z >= 943 && z <= 951) || z === 954) return "The Bay Area";
    if (z === 932 || z === 933 || (z >= 936 && z <= 938) || z === 952 || z === 953) return "The Central Valley";
    if (z === 942 || (z >= 955 && z <= 961)) return "Sacramento and the north";
    const l = String(loc || "").toLowerCase();
    if (/san francisco|oakland|san jose|berkeley|santa rosa|napa/.test(l)) return "The Bay Area";
    if (/sacramento|chico|redding|truckee|eureka/.test(l)) return "Sacramento and the north";
    if (/fresno|bakersfield|stockton|modesto|visalia/.test(l)) return "The Central Valley";
    if (/san diego|riverside|palm|temecula/.test(l)) return "San Diego and the Inland Empire";
    return "Los Angeles and Orange County"; },
  order: ["Los Angeles and Orange County", "San Diego and the Inland Empire", "The Central Coast", "The Bay Area", "The Central Valley", "Sacramento and the north"],
  unit: "area",
  // Dec 9 2026 (state autopilot): the state weekend page counts every California event this weekend, so it takes in the
  // cards of the state's other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once
  // Dec 9 2026 (Matt): the 50 biggest events this weekend, then links to every guide's own weekend page
  poolTop: 50,
  pool: ["/christmas-events/los-angeles-ca", "/christmas-events/san-diego-ca", "/christmas-events/riverside-ca", "/christmas-events/san-francisco-ca", "/christmas-events/san-jose-ca", "/christmas-events/santa-rosa-ca", "/christmas-events/sacramento-ca", "/christmas-events/stockton-ca", "/christmas-events/fresno-ca", "/christmas-events/orange-county-ca", "/christmas-events/long-beach-ca", "/christmas-events/san-gabriel-valley-ca", "/christmas-events/inland-empire-ca", "/christmas-events/north-county-san-diego-ca", "/christmas-events/chula-vista-ca", "/christmas-events/ventura-county-ca", "/christmas-events/east-bay-ca", "/christmas-events/tri-valley-ca", "/christmas-events/monterey-bay-ca"],
  hub: "fresno-ca", lat: 36.8, lng: -119.8, r: 1, city: "California", metro: "los-angeles", state: "/california-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for all of California: the biggest Christmas events on our California guides this weekend (every guide's full weekend list is linked at the bottom), from San Diego and Los Angeles to the Bay Area, Sacramento and the Central Valley. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "California is far too big for one weekend, so we would pick one area a day. On Saturday, December 12, Paso Robles opens its Victorian houses on Vine Street for free, Oildale holds its 53rd Christmas parade, and Chico has a free evening at Meriam Park. For the whole family, Christmas Town in Bakersfield and Wildlights in Palm Desert are open every evening."],
  stay: {"Los Angeles and Orange County": "Los Angeles, California", "San Diego and the Inland Empire": "San Diego, California", "The Central Coast": "Monterey, California", "The Bay Area": "San Francisco, California", "The Central Valley": "Fresno, California", "Sacramento and the north": "Sacramento, California"},
  stayCity: "Los Angeles, California",
  around: "Getting around: California is a driving state. The 5 runs the length of the Central Valley from Los Angeles to Sacramento, the 101 follows the coast, and each region guide has its own way around.",
};
