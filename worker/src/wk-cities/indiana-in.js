// Indiana this-weekend page settings (Dec 10 2026; docs/indiana-regions.md, docs/state-autopilot.md).
// Written by tools/regions/in/mk_wk.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-IN/indiana), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/indiana-in",
  guide: "/indiana-events/best-christmas-activities",
  stay22: { lat: "40.4864", lng: "-86.1336", v: "Kokomo, Indiana", c: "indiana-in-this-weekend-map" },
  short: "Indiana",
  seo: "Indiana",
  inName: "Indiana",
  say: "Indiana", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base by the part of the state we are visiting: Evansville for the southwest, Lafayette or Kokomo for the north central towns, and Crown Point or Valparaiso for Northwest Indiana.",
    todoH: "More to book with the family nearby",
    todoP: "An Indiana Christmas weekend has short days and long drives between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Indiana",
    state: "-in", stateName: "Indiana",
    links: [["/indiana-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Indiana", "Saturday and Sunday by area, with times and the forecast"], ["/indiana-events/indianapolis/best-christmas-activities/this-weekend", "Christmas events this weekend: Indianapolis", "Our Indianapolis weekend list"], ["/indiana-events/south-bend/best-christmas-activities/this-weekend", "Christmas events this weekend: South Bend", "Our South Bend weekend list"], ["/indiana-events/indianapolis/best-christmas-activities", "Christmas events in Indianapolis", "Our city guide"], ["/indiana-events/south-bend/best-christmas-activities", "Christmas events in South Bend", "Our city guide"], ["/indiana-events/hamilton-county/best-christmas-activities", "Christmas events in Carmel, Fishers and Hamilton County", "Our region guide"], ["/indiana-events/fort-wayne/best-christmas-activities", "Christmas events in Fort Wayne and Northeast Indiana", "Our region guide"], ["/indiana-events/southern-indiana/best-christmas-activities", "Christmas events in Clarksville and Southern Indiana", "Our region guide"], ["/indiana-events/evansville/best-christmas-activities", "Christmas events in Evansville", "Our Evansville guide"], ["/blog/christmas-train-ride-indiana", "Christmas train rides in Indiana", "The Polar Express in French Lick, the Reindeer Express in Noblesville and the Indiana Christmas Train"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Pass 3 (Dec 10 2026): Evansville has its own guide (pooled below); Santa Land, its weekend lead, stays out of this guide's description.
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/in/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /seiberling|kirkendall|prophetstown|nutcracker|skate with santa|santa land|terre haute|grinch|thunderbolts/i,
  guideSkip: /santa land|fantasy of lights|festival of lights|city of lights|christmas story|living nativity|christmas parade|lighted parade|wild lights|gingerbread|christkindlmarkt|forest of lights|christmas in charlestown|white christmas|christmas at the zoo|holiday lights on the diamond/i,
  wkLandmark: { name: "Skate with Santa in Bloomington", re: /skate with santa in bloomington/i, main: /skate with santa in bloomington/i },
  landmark: { name: "Nights of Lights at Mounds State Park", re: /nights of lights/i, main: /nights of lights/i,
    tip: "Friday to Sunday evenings, 6 to 9 pm, through December 27; $10 a vehicle" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/anderson|muncie|bloomington|terre haute|greensburg|nashville|indianapolis|carmel|fishers|noblesville|westfield|zionsville|whitestown|mccordsville|greenwood|avon|plainfield|brownsburg|danville|greenfield|franklin|martinsville|shelbyville|lebanon|beech grove|lawrence|new palestine/.test(l)) return "Central Indiana";
    if (/lafayette|west lafayette|battle ground|delphi|kokomo/.test(l)) return "Lafayette and Kokomo";
    if (/crown point|valparaiso|hammond|gary|merrillville|lowell|michigan city|hobart|chesterton/.test(l)) return "Northwest Indiana";
    if (/fort wayne|new haven|monroeville|pleasant lake|south bend|mishawaka|notre dame|elkhart|goshen/.test(l)) return "Northern Indiana";
    if (/evansville|new harmony|clarksville|new albany|jeffersonville|charlestown|corydon|sellersburg/.test(l)) return "Southern Indiana";
    return "Central Indiana"; },
  order: ["Central Indiana", "Lafayette and Kokomo", "Northwest Indiana", "Northern Indiana", "Southern Indiana"],
  unit: "area",
  // Dec 10 2026 (state autopilot): the state weekend page counts every Indiana event this weekend, so it takes in the
  // cards of the state's other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once
  // The 50 biggest events this weekend, then links to every guide's own weekend page (as Washington and Virginia)
  poolTop: 50,
  pool: ["/christmas-events/indianapolis-in", "/christmas-events/south-bend-in", "/christmas-events/hamilton-county-in", "/christmas-events/fort-wayne-area-in", "/christmas-events/southern-indiana-in", "/christmas-events/evansville-area-in"],
  // Search Console (28 days to Dec 10 2026): Indianapolis's own weekend page ranks (1,159 impressions, 52 clicks at 8.1) and so
  // does South Bend's (204, 11 at 10.5), so their events stay on those pages, linked in the footer
  wkLeave: { bases: ["/christmas-events/indianapolis-in", "/christmas-events/south-bend-in"] },
  hub: "evansville-in", lat: 39.9, lng: -86.3, r: 1, city: "Indiana", metro: "indianapolis", state: "/christmas-events/indiana",
  hood: (pc, area) => area,
  intro: ["Indiana's Christmas weekends spread from the Ohio River to Lake Michigan, and we, Matt and Kelsey, would keep each day to one part of the state rather than chase it all. Indianapolis and South Bend keep their own weekend lists, and Hamilton County, Fort Wayne, Southern Indiana and Evansville have theirs too, linked at the bottom. Every event here was checked on its host's own page and is laid out by area with times, prices and the forecast.", "This weekend, Kokomo has Christmas at Kirkendall on Saturday evening and the Seiberling Mansion's trees all weekend, Bloomington skates with Santa on Saturday, and Evansville's Santa Land hands out free photos and cocoa both afternoons. Nights of Lights at Mounds State Park near Anderson runs Friday to Sunday, and Ballet Indiana dances The Nutcracker in Evansville."],
  stay: {"Central Indiana": "Indianapolis, Indiana", "Lafayette and Kokomo": "Indianapolis, Indiana", "Northwest Indiana": "Indianapolis, Indiana", "Northern Indiana": "Indianapolis, Indiana", "Southern Indiana": "Indianapolis, Indiana"},
  stayCity: "Indianapolis, Indiana",
  around: "Getting around: Indiana is a driving state. I-65 runs from Northwest Indiana through Lafayette and Indianapolis to the Louisville bridges, I-69 links Evansville, Bloomington, Indianapolis and Fort Wayne, and Northwest Indiana and Evansville keep Central Time, an hour behind the rest.",
};
