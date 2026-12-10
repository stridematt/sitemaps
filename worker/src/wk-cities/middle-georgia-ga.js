// Macon, Warner Robins and Middle Georgia this-weekend page settings (Dec 10 2026; docs/georgia-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ga/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-GA/middle-georgia), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/middle-georgia-ga",
  guide: "/georgia-events/middle-georgia/best-christmas-activities",
  stay22: { lat: "32.8407", lng: "-83.6324", v: "Macon, Middle Georgia", c: "middle-georgia-ga-this-weekend-map" },
  short: "Macon",
  seo: "Macon",
  inName: "Macon, Warner Robins and Middle Georgia",
  say: "Macon, Warner Robins and Middle Georgia", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in downtown Macon, close to the lights. Warner Robins and Perry are 20 to 30 minutes south, and Milledgeville is about 45 minutes east.",
    todoH: "More to book with the family nearby",
    todoP: "A Georgia Christmas weekend leaves plenty of daylight between the parades and the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Macon, Georgia",
    state: "-ga", stateName: "Georgia",
    links: [["/georgia-events/middle-georgia/best-christmas-activities/this-weekend", "Christmas events this weekend: Macon, Warner Robins and Middle Georgia", "Saturday and Sunday by area, with times and the forecast"], ["/georgia-events/atlanta/best-christmas-activities", "Christmas events in Atlanta", "Our city guide"], ["/georgia-events/north-metro/best-christmas-activities", "Christmas events in Roswell, Alpharetta and Cumming", "Our region guide"], ["/georgia-events/northwest-metro/best-christmas-activities", "Christmas events in Marietta, Kennesaw and Canton", "Our region guide"], ["/georgia-events/best-christmas-activities", "Christmas events across Georgia", "Our Georgia state guide"], ["/blog/christmas-train-ride-georgia", "Christmas train rides in Georgia", "The Blue Ridge Holiday Express, Stone Mountain and the SAM Shortline"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ga/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /light extravaganza|christmas market|lockerly|festival of trees|nutcracker|ice skating|eatonton|buzzard drop|christmas at the creek|elf jr/i,
  guideSkip: /planes and trains|model railroad/i,
  wkLandmark: { name: "Macon Christmas Market", re: /macon christmas market/i, main: /macon christmas market/i },
  landmark: { name: "Macon Christmas Light Extravaganza", re: /macon christmas light extravaganza/i, main: /macon christmas light extravaganza/i,
    tip: "Free and nightly into January downtown; shows start on the hour at 6, 7, 8 and 9 pm" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/macon|forsyth/.test(l)) return "Macon";
    if (/warner robins|robins afb|perry|centerville|hawkinsville/.test(l)) return "Warner Robins and Perry";
    if (/milledgeville|eatonton/.test(l)) return "Milledgeville and Eatonton";
    if (/dublin/.test(l)) return "Dublin";
    return "Macon"; },
  order: ["Macon", "Warner Robins and Perry", "Milledgeville and Eatonton", "Dublin"],
  unit: "area",
  hub: "macon-ga", lat: 32.75, lng: -83.55, r: 0.6, city: "Macon, Warner Robins and Middle Georgia", metro: "atlanta", state: "/christmas-events/georgia",
  hood: (pc, area) => area,
  intro: ["Middle Georgia's December weekends start under the lights in downtown Macon and spread out to the courthouse towns around it, and for us, Matt and Kelsey, that means one free evening downtown and one trip out to Milledgeville, Eatonton or Dublin. Every event below was checked on its host's own page and laid out by area with times, prices and the forecast.", "This weekend is the last of Marche de Noel, Macon's Christmas market on Cherry Street, and the Nutcracker of Middle Georgia plays the Grand Opera House on Saturday and Sunday. Eatonton's parade steps off at 6 pm on Saturday, Dublin's Nutcracker has three shows, and Lockerly in Lights is open Friday and Saturday night."],
  stay: {"Macon": "Macon, Georgia", "Warner Robins and Perry": "Macon, Georgia", "Milledgeville and Eatonton": "Macon, Georgia", "Dublin": "Macon, Georgia"},
  stayCity: "Macon, Georgia",
  around: "Getting around: Middle Georgia is a driving area. I-75 runs south from Macon to Warner Robins and Perry, I-16 heads southeast to Dublin, and US 441 runs east of Macon through Milledgeville to Eatonton.",
};
