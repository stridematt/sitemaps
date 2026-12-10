// Clarksville and Southern Indiana this-weekend page settings (Dec 10 2026; docs/indiana-regions.md, docs/state-autopilot.md).
// Written by tools/regions/in/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-IN/southern-indiana), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/southern-indiana-in",
  guide: "/indiana-events/southern-indiana/best-christmas-activities",
  stay22: { lat: "38.2775", lng: "-85.7372", v: "Jeffersonville, Indiana", c: "southern-indiana-in-this-weekend-map" },
  short: "Clarksville",
  seo: "Clarksville",
  inName: "Clarksville and Southern Indiana",
  say: "Clarksville and Southern Indiana", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Jeffersonville near the riverfront. Clarksville and New Albany are minutes away, Charlestown about 20 minutes north, and downtown Louisville just over the bridge.",
    todoH: "More to book with the family nearby",
    todoP: "An Indiana Christmas weekend has short days and long drives between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Jeffersonville, Indiana",
    state: "-in", stateName: "Indiana",
    links: [["/indiana-events/southern-indiana/best-christmas-activities/this-weekend", "Christmas events this weekend: Clarksville and Southern Indiana", "Saturday and Sunday by area, with times and the forecast"], ["/indiana-events/indianapolis/best-christmas-activities", "Christmas events in Indianapolis", "Our city guide"], ["/indiana-events/hamilton-county/best-christmas-activities", "Christmas events in Carmel, Fishers and Hamilton County", "Our region guide"], ["/indiana-events/fort-wayne/best-christmas-activities", "Christmas events in Fort Wayne and Northeast Indiana", "Our region guide"], ["/indiana-events/best-christmas-activities", "Christmas events across Indiana", "Our Indiana state guide"], ["/kentucky-events/louisville/best-christmas-activities", "Christmas events in Louisville", "Our Louisville guide, across the river"], ["/blog/christmas-train-ride-indiana", "Christmas train rides in Indiana", "The Polar Express in French Lick, the Reindeer Express in Noblesville and the Indiana Christmas Train"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/in/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /christmas in charlestown|white christmas|bass pro|fire museum|gingerbread|hayrides|pageant|polar express party|lapping park/i,
  guideSkip: /light up clarksville|light up new albany|light up corydon|derby dinner|christmas story the musical|candyland/i,
  wkLandmark: { name: "White Christmas in Jeffersonville", re: /white christmas/i, main: /white christmas/i },
  landmark: { name: "Charlestown Christmas City", re: /christmas in charlestown/i, main: /christmas in charlestown/i,
    tip: "The City Square light show runs nightly 6 to 10 pm through January 1, and the Family Activities Park, with free Santa visits, is open Thursdays to Sundays through December 20" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/clarksville|jeffersonville|sellersburg|henryville/.test(l)) return "Clarksville and Jeffersonville";
    if (/new albany|georgetown/.test(l)) return "New Albany";
    if (/charlestown/.test(l)) return "Charlestown";
    if (/corydon|palmyra/.test(l)) return "Corydon";
    return "Clarksville and Jeffersonville"; },
  order: ["Clarksville and Jeffersonville", "New Albany", "Charlestown", "Corydon"],
  unit: "area",
  hub: "clarksville-in", lat: 38.33, lng: -85.8, r: 0.3, city: "Clarksville and Southern Indiana", metro: "louisville", state: "/christmas-events/indiana",
  hood: (pc, area) => area,
  intro: ["The Indiana side of the Ohio River has a December of its own, and we, Matt and Kelsey, like it for how much of it is free: a Christmas City in Charlestown, Santa photos at Bass Pro and library parties in Clarksville and New Albany. Louisville is ten minutes across the bridges and has its own list. Every event below was checked on its host's own page and is laid out by town with times, prices and the forecast.", "Saturday, December 12 starts early: Santa rolls up to the Vintage Fire Museum in Jeffersonville on a fire truck at 10, the New Albany library's Gingerbread Extraveganza runs until noon, and Clarksville's breakfast with Santa is at Lapping Park. Sunday is the last day of White Christmas at the Clark County museum, and Charlestown's square lights up every night."],
  stay: {"Clarksville and Jeffersonville": "Jeffersonville, Indiana", "New Albany": "Jeffersonville, Indiana", "Charlestown": "Jeffersonville, Indiana", "Corydon": "Jeffersonville, Indiana"},
  stayCity: "Jeffersonville, Indiana",
  around: "Getting around: Southern Indiana is a driving area. I-65 runs north from the Kennedy and Lincoln bridges through Clarksville and Sellersburg, IN 62 heads east to Charlestown, and I-64 runs west from New Albany to Corydon. The Big Four pedestrian bridge links Jeffersonville with downtown Louisville.",
};
