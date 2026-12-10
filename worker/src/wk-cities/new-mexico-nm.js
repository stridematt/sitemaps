// New Mexico this-weekend page settings (Dec 10 2026; docs/new-mexico-regions.md, docs/state-autopilot.md).
// Written by tools/regions/nm/mk_wk.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-NM/new-mexico), so the weekend machinery works as for every other guide.
// state: the old state page (/christmas-events/new-mexico), never the state guide (docs/state-autopilot.md, Missouri lesson).
export default {
  base: "/christmas-events/new-mexico-nm",
  guide: "/new-mexico-events/best-christmas-activities",
  stay22: { lat: "35.6870", lng: "-105.9378", v: "Santa Fe, New Mexico", c: "new-mexico-nm-this-weekend-map" },
  short: "New Mexico",
  seo: "New Mexico",
  inName: "New Mexico",
  say: "New Mexico", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base by the part of the state we are visiting: Santa Fe for Los Alamos and the Plaza, Las Cruces for Mesilla and Fort Selden, and Carlsbad for a night on the Pecos.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend in New Mexico has daylight hours to fill before the farolitos are lit. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "New Mexico",
    state: "-nm", stateName: "New Mexico",
    links: [["/new-mexico-events/best-christmas-activities/this-weekend", "Christmas events this weekend: New Mexico", "Saturday and Sunday by area, with times and the forecast"], ["/new-mexico-events/albuquerque/best-christmas-activities/this-weekend", "Christmas events this weekend: Albuquerque", "Our Albuquerque weekend list"], ["/new-mexico-events/albuquerque/best-christmas-activities", "Christmas events in Albuquerque", "Our city guide"], ["/blog/christmas-train-ride-new-mexico", "Christmas train rides in New Mexico", "Pablo's Holiday Express from Lamy, Santa's Holiday Express from Chama and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/nm/reg_nm.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /christmas on the pecos|pecos express|la luz|posadas|farolito|luminaria|skate dona ana|home alone|skate with santa/i,
  guideSkip: /river of lights|twinkle light|luminaria tour|polar express|pablo|holiday express/i,
  wkLandmark: { name: "Santa Fe Las Posadas", re: /las posadas/i, main: /las posadas/i },
  landmark: { name: "Christmas on the Pecos", re: /christmas on the pecos boat/i, main: /christmas on the pecos boat/i,
    tip: "Nightly to December 31 (closed December 24) from Pecos River Village in Carlsbad; boats every half hour from 6 to 9:30 pm, $20 ages 13 and up and $15 ages 3 to 12" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/santa fe|lamy|los alamos|white rock|espanola|taos/.test(l)) return "Santa Fe and Los Alamos";
    if (/las cruces|mesilla|radium springs/.test(l)) return "Las Cruces and Mesilla";
    if (/carlsbad|roswell|hobbs|artesia/.test(l)) return "Carlsbad and the southeast";
    if (/albuquerque|rio rancho|corrales|bernalillo|los lunas|belen|edgewood|los ranchos/.test(l)) return "The Albuquerque area";
    if (/farmington|gallup|aztec/.test(l)) return "Farmington and the northwest";
    return "Santa Fe and Los Alamos"; },
  order: ["Santa Fe and Los Alamos", "Las Cruces and Mesilla", "Carlsbad and the southeast", "The Albuquerque area", "Farmington and the northwest"],
  unit: "area",
  // Dec 10 2026 (state autopilot): the state weekend page counts every New Mexico event this weekend, so it takes in the
  // Albuquerque guide's cards (serveWeekend, wkPoolMerge); an event on both guides is kept once
  poolTop: 50,
  pool: ["/christmas-events/albuquerque-nm"],
  hub: "albuquerque-nm", lat: 34.5, lng: -106.0, r: 1, city: "New Mexico", metro: "albuquerque", state: "/christmas-events/new-mexico",
  hood: (pc, area) => area,
  intro: ["New Mexico does Christmas by candlelight, from the farolitos on Canyon Road to the luminarias in Old Mesilla, and as Matt and Kelsey we would pick one part of the state for a weekend rather than drive it end to end. Albuquerque keeps its own weekend list, and its biggest nights are here too. Every event below was checked on its host's own page, set out by area with start times, prices and the forecast.", "On Saturday, December 12, Los Alamos has Home Alone with hot chocolate at the PEEC Nature Center at 4 and a free luminaria walk at North Mesa Stables from 5. Sunday brings the 50th Las Posadas procession around the Santa Fe Plaza at 5:30 pm, and Christmas on the Pecos sends its boats and train past the Carlsbad lights both nights."],
  stay: {"Santa Fe and Los Alamos": "Santa Fe, New Mexico", "Las Cruces and Mesilla": "Santa Fe, New Mexico", "Carlsbad and the southeast": "Santa Fe, New Mexico", "The Albuquerque area": "Santa Fe, New Mexico", "Farmington and the northwest": "Santa Fe, New Mexico"},
  stayCity: "Santa Fe, New Mexico",
  around: "Getting around: New Mexico is a driving state. I-25 runs from Santa Fe through Albuquerque down to Las Cruces, Los Alamos is about 45 minutes northwest of Santa Fe, and Carlsbad is in the southeast corner, about four and a half hours from Albuquerque. The Rail Runner train links Santa Fe and Albuquerque.",
};
