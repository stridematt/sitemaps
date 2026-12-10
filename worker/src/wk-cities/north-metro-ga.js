// Roswell, Alpharetta and Cumming this-weekend page settings (Dec 10 2026; docs/georgia-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ga/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-GA/north-metro), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/north-metro-ga",
  guide: "/georgia-events/north-metro/best-christmas-activities",
  stay22: { lat: "34.0754", lng: "-84.2941", v: "Alpharetta, North Metro Atlanta", c: "north-metro-ga-this-weekend-map" },
  short: "Roswell",
  seo: "Roswell",
  inName: "Roswell, Alpharetta and Cumming",
  say: "Roswell, Alpharetta and Cumming", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base near Avalon or downtown Alpharetta. Roswell is ten minutes south, Cumming is up GA 400, and Norcross and Duluth are about 25 minutes east.",
    todoH: "More to book with the family nearby",
    todoP: "A Georgia Christmas weekend leaves plenty of daylight between the parades and the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Alpharetta, Georgia",
    state: "-ga", stateName: "Georgia",
    links: [["/georgia-events/north-metro/best-christmas-activities/this-weekend", "Christmas events this weekend: Roswell, Alpharetta and Cumming", "Saturday and Sunday by area, with times and the forecast"], ["/georgia-events/atlanta/best-christmas-activities", "Christmas events in Atlanta", "Our city guide"], ["/georgia-events/northwest-metro/best-christmas-activities", "Christmas events in Marietta, Kennesaw and Canton", "Our region guide"], ["/georgia-events/middle-georgia/best-christmas-activities", "Christmas events in Macon, Warner Robins and Middle Georgia", "Our region guide"], ["/georgia-events/best-christmas-activities", "Christmas events across Georgia", "Our Georgia state guide"], ["/blog/christmas-train-ride-georgia", "Christmas train rides in Georgia", "The Blue Ridge Holiday Express, Stone Mountain and the SAM Shortline"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ga/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /parade|deck the square|christkindl|christmas train experience|carriage|jingle jog|santa at avalon|pancake breakfast|nutcracker|holiday celebration|holiday glow/i,
  guideSkip: /dunwoody holiday lights|avalon on ice|holly jolly holiday market|santa and mrs\.? santa arrive|sparkle sandy springs/i,
  wkLandmark: { name: "Cumming Christmas Parade", re: /city of cumming christmas parade/i, main: /city of cumming christmas parade/i },
  landmark: { name: "Alpharetta Winter Parade", re: /alpharetta winter parade/i, main: /alpharetta winter parade/i,
    tip: "Saturday, December 12 at 5:30 pm on Canton Street, from Innovation Academy to the Alpharetta Community Center" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/roswell|milton/.test(l)) return "Roswell and Milton";
    if (/alpharetta|johns creek/.test(l)) return "Alpharetta and Johns Creek";
    if (/cumming/.test(l)) return "Cumming";
    if (/duluth|norcross|lilburn|peachtree corners|sugar hill|dunwoody|lawrenceville/.test(l)) return "Gwinnett and Dunwoody";
    return "Roswell and Milton"; },
  order: ["Roswell and Milton", "Alpharetta and Johns Creek", "Cumming", "Gwinnett and Dunwoody"],
  unit: "area",
  hub: "roswell-ga", lat: 34.03, lng: -84.25, r: 0.3, city: "Roswell, Alpharetta and Cumming", metro: "atlanta", state: "/christmas-events/georgia",
  hood: (pc, area) => area,
  intro: ["North of the Perimeter, Christmas weekends here run on parades and town squares, and we, Matt and Kelsey, would pick one side of GA 400 per evening rather than cross it at rush hour. Roswell keeps its trees and its market going all month, Alpharetta and Cumming hold their parades, and Gwinnett has the trains and carriage rides. Every event below was checked on its host's own page, set out by area with times, prices and the forecast.", "On Saturday, December 12, Lilburn's parade starts the day at 10 am on Main Street, Cumming's parade runs from 5 to 7 pm, and Alpharetta's comes down Canton Street at 5:30. Milton's fire station serves pancakes with Santa from 8, and the Norcross train layouts open their first public weekend that Saturday and Sunday."],
  stay: {"Roswell and Milton": "Alpharetta, Georgia", "Alpharetta and Johns Creek": "Alpharetta, Georgia", "Cumming": "Alpharetta, Georgia", "Gwinnett and Dunwoody": "Alpharetta, Georgia"},
  stayCity: "Alpharetta, Georgia",
  around: "Getting around: the north suburbs are a driving area. GA 400 runs from Sandy Springs up through Roswell, Alpharetta and Milton to Cumming, and Peachtree Industrial Boulevard and I-85 reach Norcross, Duluth and Lilburn; MARTA rail ends at North Springs.",
};
