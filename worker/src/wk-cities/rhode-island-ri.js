// Rhode Island this-weekend page settings (Dec 10 2026; docs/rhode-island-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ri/mk_wk.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-RI/rhode-island), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/rhode-island-ri",
  guide: "/rhode-island-events/best-christmas-activities",
  stay22: { lat: "41.8240", lng: "-71.4128", v: "Providence, Rhode Island", c: "rhode-island-ri-this-weekend-map" },
  short: "Rhode Island",
  seo: "Rhode Island",
  inName: "Rhode Island",
  say: "Rhode Island", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would stay in Providence for the zoo lights and the library events, or in Newport for the mansions, with Bristol and Blithewold halfway between.",
    todoH: "More to book with the family nearby",
    todoP: "A Rhode Island weekend is short drives between the bay towns, with time left over between the mansions and the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Rhode Island",
    state: "-ri", stateName: "Rhode Island",
    links: [["/rhode-island-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Rhode Island", "Saturday and Sunday by area, with times and the forecast"], ["/rhode-island-events/best-christmas-activities", "Christmas events across Rhode Island", "Our Rhode Island state guide"], ["/blog/christmas-train-ride-rhode-island", "Christmas train rides in Rhode Island", "The Polar Express from Woonsocket and every other ride nearby"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ri/reg_ri.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /newport mansions|blithewold|holiday lights spectacular|lewis family|visit with santa|christmas pops|diamond jubilee/i,
  guideSkip: /apponaug|garden city|rhode island christmas festival|polar express/i,
  wkLandmark: { name: "Roger Williams Park Zoo Lights", re: /holiday lights spectacular/i, main: /holiday lights spectacular/i },
  landmark: { name: "Newport Mansions at Christmas", re: /newport mansions/i, main: /newport mansions/i,
    tip: "The Breakers and Marble House are dressed for the holidays every day to January 3; book The Breakers for a set entry time, and Marble House needs none" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/providence|pawtucket|east providence|lincoln|cranston|woonsocket|cumberland|north providence|johnston/.test(l)) return "Providence and the north";
    if (/warwick|west warwick|coventry|east greenwich|north kingstown/.test(l)) return "Warwick and Kent County";
    if (/newport|middletown|portsmouth|bristol|warren|barrington|jamestown/.test(l)) return "Newport and the bay";
    if (/westerly|south kingstown|narragansett|wakefield|charlestown|kingston/.test(l)) return "South County";
    return "Providence and the north"; },
  order: ["Providence and the north", "Warwick and Kent County", "Newport and the bay", "South County"],
  unit: "area",
  hub: "providence-ri", lat: 41.7, lng: -71.5, r: 1, city: "Rhode Island", metro: "providence", state: "/rhode-island-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["Rhode Island is small enough that we, Matt and Kelsey, would plan a Christmas weekend here as one loop around the bay: Providence and Pawtucket for the zoo lights and a library Santa, then down to Bristol and Newport for the mansions dressed for the season. Every event was checked on its host's own page and is listed by area with times and prices.", "This weekend, Pawtucket's library has Santa reading a story on Saturday afternoon, the Warwick Symphony plays its Diamond Jubilee concert in North Kingstown on Sunday, and The Breakers and Marble House are open both days. Roger Williams Park Zoo's lights and the Lewis family's show in Warwick run both evenings, and Blithewold lights up from 4 pm."],
  stay: {"Providence and the north": "Providence, Rhode Island", "Warwick and Kent County": "Warwick, Rhode Island", "Newport and the bay": "Newport, Rhode Island", "South County": "Westerly, Rhode Island"},
  stayCity: "Providence, Rhode Island",
  around: "Getting around: I-95 runs from Westerly through Warwick and Providence to Pawtucket, and Route 114 and Route 138 take you down the bay to Bristol and Newport over the bridges. RIPTA buses link Providence and Newport, but a car is easier for the evening light shows.",
};
