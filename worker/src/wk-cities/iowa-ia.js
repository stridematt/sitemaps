// Iowa this-weekend page settings (Dec 10 2026; docs/iowa-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ia/mk_wk.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-IA/iowa), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/iowa-ia",
  guide: "/iowa-events/best-christmas-activities",
  stay22: { lat: "42.4966", lng: "-90.6646", v: "Dubuque, Iowa", c: "iowa-ia-this-weekend-map" },
  short: "Iowa",
  seo: "Iowa",
  inName: "Iowa",
  say: "Iowa", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base by the part of the state we are visiting: downtown Dubuque near the Five Flags Center, downtown Cedar Falls for its Main Street, or Council Bluffs near the river for the western events.",
    todoH: "More to book with the family nearby",
    todoP: "An Iowa December is cold and dark by five, so we like one booked indoor stop to go with the light shows. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Iowa",
    state: "-ia", stateName: "Iowa",
    links: [["/iowa-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Iowa", "Saturday and Sunday by area, with times and the forecast"], ["/iowa-events/des-moines/best-christmas-activities/this-weekend", "Christmas events this weekend: Des Moines", "Our Des Moines weekend list"], ["/iowa-events/des-moines/best-christmas-activities", "Christmas events in Des Moines", "Our city guide"], ["/iowa-events/quad-cities/best-christmas-activities", "Christmas events in Davenport and the Quad Cities", "Our region guide"], ["/iowa-events/cedar-rapids-iowa-city/best-christmas-activities", "Christmas events in Cedar Rapids and Iowa City", "Our region guide"], ["/blog/christmas-train-ride-iowa", "Christmas train rides in Iowa", "The Santa Express in Boone and the North Pole Express in Mount Pleasant"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ia/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /symphony of lights|christmas carol|baby it|syrup with santa|community christmas party|polar express|train mountain|holiday nights/i,
  guideSkip: /santa photos at kennedy|reindeer games|fejervary|polar express pajama|christmas in his light|holiday photo experience|christkindl|jingle in the junction|holiday promenade|miracle on 86th/i,
  wkLandmark: { name: "A Christmas Carol in Dubuque", re: /a christmas carol in dubuque/i, main: /a christmas carol in dubuque/i },
  landmark: { name: "Dubuque Nutcracker: Symphony of Lights", re: /symphony of lights/i, main: /symphony of lights/i,
    tip: "Sunday, December 27 at 3 pm at the Five Flags Theater in Dubuque; outer doors open at 2 pm" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/dubuque|asbury|peosta|holy cross|epworth|farley|dyersville/.test(l)) return "Dubuque and Northeast Iowa";
    if (/cedar falls|waterloo/.test(l)) return "Cedar Falls and Waterloo";
    if (/council bluffs|honey creek|missouri valley|sioux city/.test(l)) return "Council Bluffs and Western Iowa";
    if (/davenport|bettendorf|rock island|moline|cedar rapids|marion|iowa city|coralville|north liberty|amana/.test(l)) return "Eastern Iowa";
    if (/des moines|west des moines|urbandale|ankeny|johnston|waukee|altoona|windsor heights|granger|clive|ames|nevada/.test(l)) return "Des Moines and Central Iowa";
    return "Des Moines and Central Iowa"; },
  order: ["Dubuque and Northeast Iowa", "Cedar Falls and Waterloo", "Council Bluffs and Western Iowa", "Eastern Iowa", "Des Moines and Central Iowa"],
  unit: "area",
  // Dec 10 2026 (state autopilot): the state weekend page counts every Iowa event this weekend, so it takes in the
  // cards of the state's other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once
  // The 50 biggest events this weekend, then links to every guide's own weekend page (as Washington and Virginia)
  poolTop: 50,
  pool: ["/christmas-events/des-moines-ia", "/christmas-events/quad-cities-ia", "/christmas-events/cedar-rapids-iowa-city-ia"],
  // Search Console (28 days to Dec 10 2026): the Des Moines weekend page ranks (445 impressions, 23 clicks at 7.9) while
  // this page is new, so its events stay on that page, linked in the footer
  wkLeave: { bases: ["/christmas-events/des-moines-ia"] },
  hub: "dubuque-ia", lat: 42.0, lng: -93.5, r: 1, city: "Iowa", metro: "des-moines", state: "/christmas-events/iowa",
  hood: (pc, area) => area,
  intro: ["Iowa is a state of river towns, and Matt and Kelsey would plan this weekend around one of them: Dubuque on the Mississippi, Cedar Falls on the Cedar, or Council Bluffs across the Missouri from Omaha. Des Moines keeps its own weekend list, linked at the bottom, and the Quad Cities and Cedar Rapids events are folded in here. Every event below was checked on its host's own page.", "This Saturday, Cedar Falls holds Reindeer Games downtown from 10 to noon with Santa's Workshop open on River Place Plaza, the PACE Children's Choir sings at the Hoff Center in Council Bluffs at 10, and the Five Flags Theater in Dubuque stages A Christmas Carol at 3. On Sunday, Santa drops in on a free party at J's Coffee and Donuts in Council Bluffs from 2 to 4."],
  stay: {"Dubuque and Northeast Iowa": "Dubuque, Iowa", "Cedar Falls and Waterloo": "Cedar Falls, Iowa", "Council Bluffs and Western Iowa": "Council Bluffs, Iowa", "Eastern Iowa": "Cedar Rapids, Iowa", "Des Moines and Central Iowa": "Des Moines, Iowa"},
  stayCity: "Dubuque, Iowa",
  around: "Getting around: Iowa is a driving state in winter. I-80 crosses the state from Council Bluffs through Des Moines to the Quad Cities, I-380 links Cedar Rapids with Waterloo and Cedar Falls, and US 20 runs east to Dubuque; check road conditions before a long drive in snow.",
};
