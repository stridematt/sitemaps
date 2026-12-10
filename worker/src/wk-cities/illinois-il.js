// Illinois this-weekend page settings (Dec 10 2026, Illinois pass 2; docs/illinois-regions.md, docs/state-autopilot.md).
// A state guide: its base is a placeholder address that never had a page (the D1 move row joins it to the guide by place_id
// US-IL/illinois), so the weekend machinery works as for every other guide. The guide holds Rockford, Peoria, Champaign and
// Monticello, Bloomington and Normal, Springfield and Decatur, Kankakee, Moline, the Metro East and Carbondale, plus the lead
// events of the five Chicagoland region guides and Aurora's market. Written by hand (tools/regions/il/mk_wk.py writes the pass 1
// region files only).
const zip = (pc) => String(pc || "").slice(0, 3);
export default {
  base: "/christmas-events/illinois-il",
  guide: "/illinois-events/best-christmas-activities",
  stay22: { lat: "40.6936", lng: "-89.5890", v: "Peoria, Illinois", c: "illinois-il-this-weekend-map" },
  short: "Illinois",
  seo: "Illinois",
  inName: "Illinois",
  say: "Illinois", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base by the part of the state we are visiting. Peoria puts Folepi's and the Riverfront Museum within minutes, Champaign is 25 minutes from Allerton Park, Springfield sits beside Chatham, and Rockford has three light displays of its own.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Peoria, Illinois",
    state: "-il", stateName: "Illinois",
    links: [["/illinois-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Illinois", "Saturday and Sunday by area, with times and the forecast"],
      ["/illinois-events/chicago/best-christmas-activities", "Christmas events in Chicago", "Our Chicago city guide"],
      ["/illinois-events/north-shore/best-christmas-activities", "Christmas events in Evanston and the North Shore", "Our region guide, with Lightscape and Willow Hill"],
      ["/illinois-events/northwest-suburbs/best-christmas-activities", "Christmas events in Schaumburg and the Northwest Suburbs", "Our region guide, with Arlington Heights and Palatine"],
      ["/illinois-events/dupage-county/best-christmas-activities", "Christmas events in Wheaton and DuPage County", "Our region guide, with Oak Brook and Oak Park"],
      ["/illinois-events/naperville/best-christmas-activities", "Christmas events in Naperville", "Our Naperville city guide, with Aurora and Plainfield"],
      ["/illinois-events/fox-valley/best-christmas-activities", "Christmas events in St. Charles and the Fox Valley", "Our region guide, with Geneva and Crystal Lake"],
      ["/illinois-events/joliet-southwest-suburbs/best-christmas-activities", "Christmas events in Joliet and the Southwest Suburbs", "Our region guide, with Romeoville and Orland Park"],
      ["/illinois-events/waukegan/best-christmas-activities", "Christmas events in Waukegan", "Our Waukegan city guide, with Gurnee and Libertyville"],
      ["/blog/christmas-train-ride-illinois", "Christmas train rides in Illinois", "The Polar Express in Monticello, the Happy Holiday Railway in Union and more"],
      ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/il/reg_il.py. The guide leads with Holiday
  // GLOW at Allerton Park, the weekend page with Light Up the Park in Chatham; the Chicagoland guides' leads, parades (all over)
  // and train rides (their ride pages) stay out of the description.
  demand: /allerton|glow|all aglow|illuminated|folepi|light up the park|zoo lights|christmas town|santa.s station|transfer house|christkindlmarkt|riggs|winter nights|poinsettia/i,
  guideSkip: /romeoville festival|lightscape|winter lights at central park|peck farm|willow hill|christkindlmarket aurora|parade|polar express train|lunch with santa on the train/i,
  wkLandmark: { name: "Chatham Light Up the Park", re: /light up the park/i, main: /light up the park/i },
  landmark: { name: "Allerton Park Holiday GLOW", re: /holiday glow at allerton/i, main: /holiday glow at allerton/i,
    tip: "Nightly 5 to 9 pm through December 31, closed December 24 and 25; $10 a vehicle" },
  areas: (pc, loc) => { const z = zip(pc), l = String(loc || "").toLowerCase();
    if (/dekalb|sycamore|freeport|rockford|belvidere|rockton|roscoe/.test(l) || z === "610" || z === "611") return "Rockford and Northern Illinois";
    if (z >= "600" && z <= "608") return "Chicago and the Suburbs";
    if (z >= "612" && z <= "617") return "Peoria, Normal and the Quad Cities";
    if (z === "620" || z === "622" || z === "628" || z === "629" || /belleville|edwardsville|collinsville|alton|carbondale/.test(l)) return "Metro East and Southern Illinois";
    return "Champaign, Springfield and Kankakee"; },
  order: ["Rockford and Northern Illinois", "Peoria, Normal and the Quad Cities", "Champaign, Springfield and Kankakee", "Metro East and Southern Illinois", "Chicago and the Suburbs"],
  unit: "area",
  // The state weekend page counts every Illinois event this weekend, so it takes in the cards of every Illinois guide
  // (serveWeekend, wkPoolMerge); an event on two guides is kept once. No Illinois weekend page ranks strongly on its own (Chicago's
  // 82 impressions at 8.5, Naperville's 64 at 7.2, 28 days), so none is left out (no wkLeave).
  poolTop: 50,
  pool: ["/christmas-events/chicago-il", "/christmas-events/naperville-il", "/christmas-events/waukegan-il", "/christmas-events/north-shore-il",
    "/christmas-events/northwest-suburbs-il", "/christmas-events/dupage-county-il", "/christmas-events/fox-valley-il", "/christmas-events/joliet-southwest-suburbs-il"],
  hub: "peoria-il", lat: 40.6, lng: -89.4, r: 1, city: "Illinois", metro: "chicago", state: "/christmas-events/illinois",
  hood: (pc, area) => area,
  intro: ["Most of what we list in Illinois sits around Chicago, so Matt and Kelsey built this weekend page for the rest of the map too: Rockford, Peoria, Champaign, Springfield, the Metro East and the towns between, with the biggest Chicagoland events pooled in from our eight guides up north. Every event was checked on its host's own page, and each day is grouped by area with times, prices and the forecast.",
    "Downstate, this is a weekend for lights you can drive. Chatham's Light Up the Park and Folepi's floats in East Peoria are open after dark, Allerton Park's GLOW path is lit 5 to 9, and Rockford's conservatory stays aglow all night for free. Peoria's museum pairs a Polar Express breakfast with a laser Nutcracker on Saturday, Kankakee holds its parade at 4:30, and Santa keeps hours in Normal, Decatur and DeKalb."],
  stay: { "Rockford and Northern Illinois": "Rockford, Illinois", "Peoria, Normal and the Quad Cities": "Peoria, Illinois", "Champaign, Springfield and Kankakee": "Champaign, Illinois",
    "Metro East and Southern Illinois": "Edwardsville, Illinois", "Chicago and the Suburbs": "Chicago, Illinois" },
  stayCity: "Peoria, Illinois",
  around: "Getting around: downstate Illinois is a driving trip. I-74 links the Quad Cities, Peoria, Bloomington and Champaign, I-55 runs from Chicago through Bloomington and Springfield to the Metro East, and I-39 and I-90 reach Rockford; Amtrak's Lincoln Service stops in Normal and Springfield.",
};
