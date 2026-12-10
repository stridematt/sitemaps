// Texas this-weekend page settings (Dec 10 2026; docs/texas-regions.md, docs/state-autopilot.md).
// Written by tools/regions/tx/fin/mk_wk2.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-TX/texas), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/texas-tx",
  guide: "/texas-events/best-christmas-activities",
  stay22: { lat: "31.4638", lng: "-100.4370", v: "San Angelo, Texas", c: "texas-tx-this-weekend-map" },
  short: "Texas",
  seo: "Texas",
  inName: "Texas",
  say: "Texas", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base by the corner of the state we are visiting: San Angelo or Abilene in West Texas, Tyler in East Texas, Rockport on the coast or McAllen in the Valley.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "San Angelo, Texas",
    state: "-tx", stateName: "Texas",
    links: [["/texas-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Texas", "Saturday and Sunday across the state, with times and the forecast"], ["/texas-events/dallas/best-christmas-activities", "Christmas events in Dallas", "Our city guide"], ["/texas-events/houston/best-christmas-activities", "Christmas events in Houston", "Our city guide"], ["/texas-events/austin/best-christmas-activities", "Christmas events in Austin", "Our city guide"], ["/texas-events/san-antonio/best-christmas-activities", "Christmas events in San Antonio", "Our city guide"], ["/texas-events/fort-worth/best-christmas-activities", "Christmas events in Fort Worth", "Our city guide"], ["/texas-events/corpus-christi/best-christmas-activities", "Christmas events in Corpus Christi", "Our city guide"], ["/texas-events/woodlands-katy/best-christmas-activities", "Christmas events in The Woodlands, Katy and Spring", "Our region guide"], ["/texas-events/galveston-pearland/best-christmas-activities", "Christmas events in Galveston, Pearland and Sugar Land", "Our region guide"], ["/texas-events/round-rock-georgetown/best-christmas-activities", "Christmas events in Round Rock, Georgetown and Cedar Park", "Our region guide"], ["/texas-events/new-braunfels-san-marcos/best-christmas-activities", "Christmas events in New Braunfels, San Marcos and Boerne", "Our region guide"], ["/texas-events/waco-killeen/best-christmas-activities", "Christmas events in Waco, Temple and Killeen", "Our region guide"], ["/blog/christmas-train-ride-texas", "Christmas train rides in Texas", "The Polar Express in Galveston and Palestine, the North Pole Flyer from Bertram and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/tx/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /concho|starbright|christmas at the farm|abilene zoo|fantasy of lights|bright|denison on ice|south pole|christmas on the beach|wonderland of lights|tree forest/i,
  guideSkip: /christmas in the park lights on|nutcracker at tyler|carol of lights|gaylord|prairie lights|light park|vitruvian|holiday in the gardens|market street|santa.{1,7}s ranch|wild lights|silos|parade/i,
  wkLandmark: { name: "Odessa Starbright Village", re: /starbright village at mckinney park/i, main: /starbright village at mckinney park/i },
  landmark: { name: "San Angelo Concho Christmas Celebration", re: /concho christmas celebration/i, main: /concho christmas celebration/i,
    tip: "A 2.5-mile drive along the Concho River, nightly December 5 to 31" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/san angelo|abilene|clyde|midland|odessa|lubbock|amarillo|wichita falls|burkburnett|el paso/.test(l)) return "West Texas";
    if (/denison|sherman|tyler|longview|marshall|nacogdoches|huntsville|bryan|college station|dallas|fort worth|plano|grapevine|grand prairie|frisco|addison|waco/.test(l)) return "North and East Texas";
    if (/beaumont|port arthur|orange|sabine pass|victoria|rockport|portland|port aransas|corpus christi|galveston|houston|the woodlands/.test(l)) return "Gulf Coast";
    if (/mcallen|pharr|brownsville|harlingen|la feria|south padre|laredo|kingsville|san antonio|new braunfels|austin|round rock/.test(l)) return "South Texas";
    return "West Texas"; },
  order: ["West Texas", "North and East Texas", "Gulf Coast", "South Texas"],
  unit: "area",
  // Dec 10 2026: the state weekend page counts every Texas event this weekend, so it takes in the cards of every Texas city and
  // region guide that has a weekend page (serveWeekend, wkPoolMerge); an event on two guides is kept once. The 50 biggest
  // events this weekend, then links to every guide's own weekend page. San Antonio and Houston rank on their own weekend pages, so they are left to them (wkLeave).
  poolTop: 50,
  pool: ["/christmas-events/dallas-tx", "/christmas-events/fort-worth-tx", "/christmas-events/plano-tx", "/christmas-events/houston-tx", "/christmas-events/austin-tx", "/christmas-events/san-antonio-tx", "/christmas-events/mid-cities-tx", "/christmas-events/frisco-mckinney-tx", "/christmas-events/denton-lewisville-tx", "/christmas-events/rockwall-garland-tx", "/christmas-events/waxahachie-cedar-hill-tx", "/christmas-events/woodlands-katy-tx", "/christmas-events/galveston-pearland-tx", "/christmas-events/round-rock-georgetown-tx", "/christmas-events/new-braunfels-san-marcos-tx", "/christmas-events/waco-killeen-tx"],
  wkLeave: { bases: ["/christmas-events/san-antonio-tx", "/christmas-events/houston-tx"] },
  hub: "san-angelo-tx", lat: 31.0, lng: -99.0, r: 1, city: "Texas", metro: "austin", state: "/christmas-events/texas",
  hood: (pc, area) => area,
  intro: ["Texas is too big for one weekend, so Matt and Kelsey built this page as the whole-state view: the 50 biggest Christmas events on this Saturday and Sunday from every Texas guide, then the towns between the cities, from San Angelo and Odessa to Tyler, Rockport and McAllen. We checked every event on its host's own page.", "Out west, San Angelo's Concho River drive and Odessa's Starbright Village are lit every night, and Christmas at the Farm near Abilene is open Friday to Sunday. In East Texas, Tyler has A Pineywoods Christmas and its Nutcracker, and down on the coast Rockport's beach lights run nightly. The Dallas, Austin and region guides each have a weekend page with every event there."],
  stay: {"West Texas": "San Angelo, Texas", "North and East Texas": "San Angelo, Texas", "Gulf Coast": "San Angelo, Texas", "South Texas": "San Angelo, Texas"},
  stayCity: "San Angelo, Texas",
  around: "Getting around: Texas is a driving state. I-35 links San Antonio, Austin, Waco and Dallas, I-10 crosses from El Paso through San Antonio and Houston to Beaumont, I-20 runs from Midland and Odessa through Abilene to Tyler and Longview, and Highway 77 heads south to the Valley.",
};
