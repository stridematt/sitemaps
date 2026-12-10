// New Jersey this-weekend page settings (Dec 9 2026; docs/new-jersey-regions.md, docs/state-autopilot.md).
// Written by tools/regions/nj/mk_wk.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-NJ/new-jersey), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/new-jersey-nj",
  guide: "/new-jersey-events/best-christmas-activities",
  stay22: { lat: "40.3573", lng: "-74.6672", v: "Princeton, New Jersey", c: "new-jersey-nj-this-weekend-map" },
  short: "New Jersey",
  seo: "New Jersey",
  inName: "New Jersey",
  say: "New Jersey", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Princeton, in the middle of the state. From there New Brunswick is 25 minutes, Newark an hour north, and the shore about an hour east.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "New Jersey",
    state: "-nj", stateName: "New Jersey",
    links: [["/new-jersey-events/best-christmas-activities/this-weekend", "Christmas events this weekend: New Jersey", "Saturday and Sunday by area, with times and the forecast"], ["/new-jersey-events/north-jersey/best-christmas-activities", "Christmas events in North Jersey", "Our region guide"], ["/new-jersey-events/jersey-shore/best-christmas-activities", "Christmas events on the Jersey Shore", "Our region guide"], ["/new-jersey-events/south-jersey/best-christmas-activities", "Christmas events in South Jersey", "Our region guide"], ["/blog/christmas-train-ride-new-jersey", "Christmas train rides in New Jersey", "The Polar Express, the Santa Express and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/nj/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /christmas carol|nutcracker|model train|winter wonders|santa|holidays around the world/i,
  guideSkip: /turtle back|morristown green|pajama party|bergen county|holiday light show|smithville|christmas fantasy|storybook|vintner|christmas underwater|adventure aquarium|harbaugh|didonato|manahawkin|polar express|santa express|tree lighting/i,
  wkLandmark: { name: "Woodbridge Model Train Show", re: /bac holiday model train show/i, main: /bac holiday model train show/i },
  landmark: { name: "McCarter Christmas Carol", re: /christmas carol/i, main: /christmas carol/i,
    tip: "December 8 to 27 at McCarter Theatre; recommended for ages 5 and up" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/newark|jersey city|hoboken|secaucus|kearny|harrison|bayonne|union city|weehawken|elizabeth|union|rahway|westfield|linden|roselle|cranford|west orange|nutley|montclair|glen ridge|verona|morristown|chatham|whippany|randolph|roseland|paramus|bergenfield|hackensack|clifton|hawthorne|wayne|mahwah|lyndhurst|maywood|wallington|hasbrouck heights/.test(l)) return "Newark and the north";
    if (/princeton|new brunswick|edison|woodbridge|bridgewater|warren|north plainfield|somerville|flemington/.test(l)) return "Princeton and New Brunswick";
    if (/atlantic city|smithville|galloway|egg harbor|beach haven|manahawkin|ship bottom|barnegat|toms river|brick|point pleasant|freehold|holmdel|lincroft|middletown|red bank|long branch|wall/.test(l)) return "The shore";
    if (/camden|gloucester city|cherry hill|collingswood|haddon|voorhees|mount laurel|moorestown|medford|marlton|clementon|blackwood|sewell|pitman|glassboro|mullica hill|swedesboro|hammonton|vineland|bridgeton|willingboro|burlington/.test(l)) return "Camden and the south";
    return "Camden and the south"; },
  order: ["Newark and the north", "Princeton and New Brunswick", "The shore", "Camden and the south"],
  unit: "area",
  // Dec 9 2026 (state autopilot): the state weekend page counts every New Jersey event this weekend, so it takes in the
  // cards of the state's other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once
  // Dec 9 2026 (Matt: keep state weekend pages under 2 MB): the 50 biggest events, then a link to every guide's own weekend page
  poolTop: 50,
  pool: ["/christmas-events/north-jersey-nj", "/christmas-events/jersey-shore-nj", "/christmas-events/south-jersey-nj"],
  hub: "princeton-nj", lat: 40.3, lng: -74.5, r: 1, city: "New Jersey", metro: "new-york-city", state: "/new-jersey-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["New Jersey is small enough that a Christmas weekend can take in Princeton, the shore and a zoo full of lights, if you plan it by area. We're Matt and Kelsey, and this is our pick of the biggest Christmas events on our New Jersey guides this weekend (each guide's full weekend list is linked at the bottom), every one checked on its host's own page and sorted by area with start times, prices and the forecast.", "In Central Jersey, the Barron Arts Center's model train show in Woodbridge is free on Saturday and Sunday from 2 to 4, and McCarter's A Christmas Carol runs in Princeton through December 27. Farther afield, the Turtle Back Zoo lights, the Smithville lake and Harbaugh Village's North Pole are open both nights."],
  stay: {"Newark and the north": "Princeton, New Jersey", "Princeton and New Brunswick": "Princeton, New Jersey", "The shore": "Princeton, New Jersey", "Camden and the south": "Princeton, New Jersey"},
  stayCity: "Princeton, New Jersey",
  around: "Getting around: New Jersey is a driving state with good trains. NJ Transit runs from Newark through New Brunswick and Princeton Junction toward Trenton, the Garden State Parkway follows the shore, and the Turnpike ties it all together.",
};
