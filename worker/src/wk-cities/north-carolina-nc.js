// North Carolina this-weekend page settings (Dec 9 2026; docs/north-carolina-regions.md, docs/state-autopilot.md).
// Written by tools/regions/nc/mk_wk.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-NC/north-carolina), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/north-carolina-nc",
  guide: "/north-carolina-events/best-christmas-activities",
  stay22: { lat: "35.5951", lng: "-82.5515", v: "Asheville, North Carolina", c: "north-carolina-nc-this-weekend-map" },
  short: "North Carolina",
  seo: "North Carolina",
  inName: "North Carolina",
  say: "North Carolina", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Asheville for the mountains or in Wilmington for the coast. The Triangle, the Triad and Charlotte each have their own guide with a place to stay.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "North Carolina",
    state: "-nc", stateName: "North Carolina",
    links: [["/north-carolina-events/best-christmas-activities/this-weekend", "Christmas events this weekend: North Carolina", "Saturday and Sunday by area, with times and the forecast"], ["/north-carolina-events/raleigh/best-christmas-activities", "Christmas events in Raleigh", "Our city guide"], ["/north-carolina-events/charlotte/best-christmas-activities", "Christmas events in Charlotte", "Our city guide"], ["/north-carolina-events/durham/best-christmas-activities", "Christmas events in Durham", "Our city guide"], ["/north-carolina-events/greensboro/best-christmas-activities", "Christmas events in Greensboro", "Our city guide"], ["/north-carolina-events/winston-salem/best-christmas-activities", "Christmas events in Winston-Salem", "Our city guide"], ["/north-carolina-events/wake-county/best-christmas-activities", "Christmas events in Cary and Wake County", "Our region guide"], ["/north-carolina-events/concord-lake-norman/best-christmas-activities", "Christmas events in Concord and Lake Norman", "Our region guide"], ["/blog/christmas-train-ride-north-carolina", "Christmas train rides in North Carolina", "The Polar Express in Spencer, Tweetsie, Denton FarmPark and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/nc/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /candlelight|winter lights|tweetsie|leland in lights|railroad museum|poplar grove|festival of lights|christmas town|speedway|lantern/i,
  guideSkip: /polar express|tanglewood|festibull|pullen park|kersey valley|celebration of lights/i,
  wkLandmark: { name: "Winter Lights in Asheville", re: /winter lights in asheville/i, main: /winter lights in asheville/i },
  landmark: { name: "Biltmore Candlelight", re: /candlelight christmas evenings/i, main: /candlelight christmas evenings/i,
    tip: "Evenings from November 3 to January 9; every Candlelight ticket includes daytime admission to the estate grounds" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/asheville|weaverville|fairview|leicester|brevard|chimney rock|blowing rock|boone|lenoir/.test(l)) return "Asheville and the mountains";
    if (/wilmington|leland|kure beach|carolina beach|wrightsville/.test(l)) return "Wilmington and the coast";
    if (/fayetteville|hope mills|rocky mount|greenville|tarboro|nashville|wilson/.test(l)) return "Fayetteville and the east";
    if (/raleigh|cary|durham|chapel hill|apex|holly springs|fuquay|clayton|smithfield|wake forest|knightdale|morrisville|hillsborough|carrboro|pittsboro|wendell/.test(l)) return "The Triangle";
    if (/charlotte|concord|kannapolis|huntersville|cornelius|mooresville|gastonia|mcadenville|matthews|mint hill|waxhaw|spencer|salisbury|china grove/.test(l)) return "Charlotte and the Piedmont";
    if (/greensboro|winston|high point|burlington|graham|clemmons|kernersville|thomasville|asheboro|archdale|denton|mount airy|jonesville|elkin/.test(l)) return "The Triad";
    return "Asheville and the mountains"; },
  order: ["Asheville and the mountains", "Wilmington and the coast", "Fayetteville and the east", "The Triangle", "Charlotte and the Piedmont", "The Triad"],
  unit: "area",
  // the state weekend page and the state guide's counts take in every North Carolina guide's cards (wkPoolMerge); an event on two guides is kept once
  // Dec 9 2026 (Matt: keep state weekend pages under 2 MB for indexing): the 50 biggest events, then a link to every
  // guide's own weekend page (wkPoolLinks), as California, Washington and Virginia
  poolTop: 50,
  pool: ["/christmas-events/raleigh-nc", "/christmas-events/charlotte-nc", "/christmas-events/durham-nc", "/christmas-events/greensboro-nc", "/christmas-events/winston-salem-nc", "/christmas-events/wake-county-nc", "/christmas-events/concord-lake-norman-nc"],
  hub: "asheville-nc", lat: 35.55, lng: -79.4, r: 1, city: "North Carolina", metro: "raleigh", state: "/north-carolina-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for all of North Carolina: the biggest Christmas events on our North Carolina guides this weekend (every guide's full weekend list is linked at the bottom), from Asheville and Blowing Rock to Raleigh, Charlotte, the Triad and Wilmington. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "The state is a long drive end to end, so we would pick one area a day. In the mountains, Winter Lights at the NC Arboretum and Biltmore's candlelight evenings run every night. On the coast, Leland in Lights runs its Leland Express on weekend nights, and in the middle of the state the Triangle and Charlotte guides each fill a weekend on their own."],
  stay: {"Asheville and the mountains": "Asheville, North Carolina", "Wilmington and the coast": "Asheville, North Carolina", "Fayetteville and the east": "Asheville, North Carolina", "The Triangle": "Asheville, North Carolina", "Charlotte and the Piedmont": "Asheville, North Carolina", "The Triad": "Asheville, North Carolina"},
  stayCity: "Asheville, North Carolina",
  around: "Getting around: North Carolina is a driving state. I-40 runs from Asheville through Winston-Salem, Greensboro and Raleigh to Wilmington, and I-85 and I-77 meet in Charlotte.",
};
