// Arizona this-weekend page settings (Dec 10 2026; docs/arizona-regions.md, docs/state-autopilot.md).
// Written by tools/regions/az/mk_wk.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-AZ/arizona), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/arizona-az",
  guide: "/arizona-events/best-christmas-activities",
  stay22: { lat: "31.7129", lng: "-110.0676", v: "Tombstone, Arizona", c: "arizona-az-this-weekend-map" },
  short: "Arizona",
  seo: "Arizona",
  inName: "Arizona",
  say: "Arizona", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base by the part of the state we are visiting: Flagstaff for the north, Sierra Vista or Tombstone for Cochise County, and the Valley for everything around Phoenix.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend in the desert has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Arizona",
    state: "-az", stateName: "Arizona",
    links: [["/arizona-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Arizona", "Saturday and Sunday by area, with times and the forecast"], ["/arizona-events/tucson/best-christmas-activities/this-weekend", "Christmas events this weekend: Tucson", "Our Tucson weekend list"], ["/arizona-events/scottsdale/best-christmas-activities/this-weekend", "Christmas events this weekend: Scottsdale", "Our Scottsdale weekend list"], ["/arizona-events/phoenix/best-christmas-activities", "Christmas events in Phoenix", "Our city guide"], ["/arizona-events/scottsdale/best-christmas-activities", "Christmas events in Scottsdale", "Our city guide"], ["/arizona-events/mesa/best-christmas-activities", "Christmas events in Mesa", "Our city guide"], ["/arizona-events/tucson/best-christmas-activities", "Christmas events in Tucson", "Our city guide"], ["/arizona-events/east-valley/best-christmas-activities", "Christmas events in Chandler, Gilbert and the East Valley", "Our region guide"], ["/arizona-events/west-valley/best-christmas-activities", "Christmas events in Glendale, Peoria and the West Valley", "Our region guide"], ["/blog/christmas-train-ride-arizona", "Christmas train rides in Arizona", "The Polar Express in Williams, the Verde Canyon Railroad and the Mesa Santa Express"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/az/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /christmas in toyland|tombstone|riordan|empire ranch|willcox|winter movie|deck the house|noon year/i,
  guideSkip: /holiday lights parade|courthouse lighting|winter magic|peoria holiday festival|boat parade|loop of lights|hometown parade|maricopa live steamers|wickenburg|prescott christmas parade|desert lights|schnepf|winterhaven|zoolights|mesa temple|mccormick|luminarias|riparian|glow on monroe/i,
  wkLandmark: { name: "Douglas on Ice", re: /douglas on ice/i, main: /douglas on ice/i },
  landmark: { name: "Benson Christmas Light Tours", re: /old frontier christmas/i, main: /old frontier christmas/i,
    tip: "Free bus tours of the town lights from Benson City Hall at 6 pm on December 11, 12, 18 and 19; register online, seats are capped at 56" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/flagstaff|prescott|williams|sedona|cottonwood|clarkdale|kingman|lake havasu/.test(l)) return "Northern Arizona";
    if (/tombstone|sierra vista|bisbee|benson|douglas|willcox|sonoita|nogales|safford|thatcher|tucson|oro valley|marana|sahuarita|green valley|vail|yuma/.test(l)) return "Southern Arizona";
    if (/casa grande|coolidge|florence|queen creek|san tan valley|maricopa|apache junction/.test(l)) return "Pinal County";
    if (/phoenix|scottsdale|mesa|tempe|chandler|gilbert|sun lakes|glendale|peoria|surprise|wickenburg|goodyear|avondale|litchfield park|buckeye|fountain hills|cave creek|carefree|anthem/.test(l)) return "The Phoenix area";
    return "Northern Arizona"; },
  order: ["Northern Arizona", "Southern Arizona", "Pinal County", "The Phoenix area"],
  unit: "area",
  // Dec 10 2026 (state autopilot): the state weekend page counts every Arizona event this weekend, so it takes in the
  // cards of the state's other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once
  // The 50 biggest events this weekend, then links to every guide's own weekend page (as Washington and Virginia)
  poolTop: 50,
  pool: ["/christmas-events/phoenix-az", "/christmas-events/scottsdale-az", "/christmas-events/mesa-az", "/christmas-events/tucson-az", "/christmas-events/east-valley-az", "/christmas-events/west-valley-az"],
  // Search Console (28 days to Dec 10 2026): Tucson's (413 impressions, 20 clicks at 8.3) and Scottsdale's (536, 17 at 8.5)
  // own weekend pages rank while this page is new, so their events stay on those pages, linked in the footer
  wkLeave: { bases: ["/christmas-events/tucson-az", "/christmas-events/scottsdale-az"] },
  hub: "flagstaff-az", lat: 33.3, lng: -111.4, r: 1, city: "Arizona", metro: "phoenix", state: "/arizona-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["Arizona's Christmas weekends reach from the pines of Flagstaff to the old silver towns near the border, and we, Matt and Kelsey, would pick one corner of the state per day rather than try to see it all. The Phoenix, Scottsdale and Tucson guides keep their own weekend lists, linked at the bottom. Every event here was checked on its host's own page, laid out by area with start times, prices and the forecast.", "This weekend in the south, Tombstone holds three Christmas events on Saturday, December 12, ending with its light parade on Allen Street at 6 pm, Safford's Christmas in Toyland parade rolls at 6 on Main Street, and Douglas on Ice skates Friday to Sunday by donation. In the Valley, Tempe's boat parade and Peoria's tree lighting fill Saturday night."],
  stay: {"Northern Arizona": "Tucson, Arizona", "Southern Arizona": "Tucson, Arizona", "Pinal County": "Tucson, Arizona", "The Phoenix area": "Tucson, Arizona"},
  stayCity: "Tucson, Arizona",
  around: "Getting around: Arizona is a driving state. I-17 climbs from Phoenix to Flagstaff, I-10 runs southeast through Tucson toward Benson and Willcox, and SR 80 and SR 90 reach Tombstone, Bisbee and Sierra Vista; check mountain roads up north before you go.",
};
