// Pennsylvania this-weekend page settings (Dec 10 2026, Pennsylvania pass 2; docs/pennsylvania-regions.md, docs/state-autopilot.md).
// A state guide: its base is a placeholder address that never had a page (the D1 move row joins it to the guide by place_id
// US-PA/pennsylvania), so the weekend machinery works as for every other guide. The guide holds Greensburg, Washington, New
// Castle, Altoona, Reading and the rest of the state outside the three city guides and the three region guides, plus the
// biggest events of every one of those six guides.
const zip = (pc) => String(pc || "").slice(0, 5);
export default {
  base: "/christmas-events/pennsylvania-pa",
  guide: "/pennsylvania-events/best-christmas-activities",
  stay22: { lat: "40.4706", lng: "-78.3952", v: "Altoona, Pennsylvania", c: "pennsylvania-pa-this-weekend-map" },
  short: "Pennsylvania",
  seo: "Pennsylvania",
  inName: "Pennsylvania",
  say: "Pennsylvania", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base by the corner of the state we are visiting. Greensburg puts Overly's and the Laurel Highlands within reach, Altoona sits on I-99 between Lakemont and the Horseshoe Curve, and Reading is the nearest city to Koziar's in Bernville.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the light shows. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Altoona, Pennsylvania",
    state: "-pa", stateName: "Pennsylvania",
    links: [["/pennsylvania-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Pennsylvania", "Saturday and Sunday by area, with times and the forecast"],
      ["/pennsylvania-events/philadelphia/best-christmas-activities", "Christmas events in Philadelphia", "Our Philadelphia city guide"],
      ["/pennsylvania-events/pittsburgh/best-christmas-activities", "Christmas events in Pittsburgh", "Our Pittsburgh city guide, with Bethel Park, Mount Lebanon, Monroeville and Cranberry"],
      ["/pennsylvania-events/lancaster/best-christmas-activities", "Christmas events in Lancaster", "Our Lancaster city guide, with Strasburg and Lititz"],
      ["/pennsylvania-events/philadelphia-suburbs/best-christmas-activities", "Christmas events in the Philadelphia Suburbs", "Our region guide, with West Chester, Media and Bucks County"],
      ["/pennsylvania-events/lehigh-valley/best-christmas-activities", "Christmas events in Allentown and the Lehigh Valley", "Our region guide, with Bethlehem and Easton"],
      ["/pennsylvania-events/harrisburg-hershey/best-christmas-activities", "Christmas events in Harrisburg, Hershey and York", "Our region guide, with Mechanicsburg and York"],
      ["/blog/christmas-train-ride-pennsylvania", "Christmas train rides in Pennsylvania", "Strasburg, New Hope, Jim Thorpe and more"],
      ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/pa/reg_pa.py. The guide leads with
  // Koziar's Christmas Village (new, only on this page) and the weekend page with Overly's Country Christmas; the city and
  // region guides' leads stay out of the description (guideSkip), and so does every parade.
  demand: /koziar|lights on the lake|overly|old economy|christmas in the park|compass inn|holly jolly stroll|parade of lights|santa trolley|winter nights/i,
  guideSkip: /zoo lights|kennywood|christmas village in philadelphia|morris arboretum|ironstone|longwood|wild lights|christkindlmarkt|coca-cola|illumination|candylane|hershey gardens|parade/i,
  wkLandmark: { name: "Overly's Country Christmas", re: /overly.{1,8}s country christmas/i, main: /overly.{1,8}s country christmas/i },
  landmark: { name: "Koziar's Christmas Village", re: /koziar/i, main: /koziar/i,
    tip: "Every night through January 2; pay at the gate, and Monday to Thursday outside Christmas week skips the $5 Prime Night charge" },
  areas: (pc, loc) => { const z = zip(pc), l = String(loc || "").toLowerCase();
    if (/^1(5\d|6[0-5])\d\d$/.test(z) || /pittsburgh|greensburg|latrobe|washington|new castle|ellwood|pulaski|ambridge|monaca|kittanning|laughlintown/.test(l)) return "Pittsburgh and the West";
    if (/^1(75|76|95|96)\d\d$/.test(z) || /lancaster|reading|bernville|elizabethtown|strasburg|lititz|ephrata/.test(l)) return "Lancaster and Reading";
    if (/^1[89]\d\d\d$/.test(z) || /philadelphia|allentown|bethlehem|easton|kennett|norristown|west chester|media|doylestown/.test(l)) return "Philadelphia and the East";
    return "Central Pennsylvania"; },
  order: ["Pittsburgh and the West", "Central Pennsylvania", "Lancaster and Reading", "Philadelphia and the East"],
  unit: "area",
  // Dec 10 2026 (state autopilot): the state weekend page counts every Pennsylvania event this weekend, so it takes in the cards
  // of the state's city and region guides (serveWeekend, wkPoolMerge); an event on two guides is kept once. The 50 biggest
  // events this weekend, then links to every guide's own weekend page.
  poolTop: 50,
  pool: ["/christmas-events/philadelphia-pa", "/christmas-events/pittsburgh-pa", "/christmas-events/lancaster-pa", "/christmas-events/philadelphia-suburbs-pa",
    "/christmas-events/lehigh-valley-pa", "/christmas-events/harrisburg-hershey-pa"],
  // The Philadelphia and Lancaster weekend pages rank on their own (Search Console, 28 days: Philadelphia 955 impressions and 32
  // clicks, Lancaster 782 and 30), so this page leaves their events, and its own reused Philadelphia and Elizabethtown cards, to them.
  wkLeave: { bases: ["/christmas-events/philadelphia-pa", "/christmas-events/lancaster-pa"], ids: /^ev-(?:philadelphia|elizabethtown)-/ },
  hub: "pittsburgh-pa", lat: 40.6, lng: -77.6, r: 1, city: "Pennsylvania", metro: "pittsburgh", state: "/christmas-events/pennsylvania",
  hood: (pc, area) => area,
  intro: ["Pennsylvania at Christmas runs from Pittsburgh's rinks to Philadelphia's markets, with long drives of light shows in between, and this weekend page from Matt and Kelsey gathers every corner of it: the biggest events from all six of our Pennsylvania guides, then the towns between them, from Greensburg and Washington to Altoona and Reading. Each event was checked on its host's own page and is laid out by area with start times, prices and the forecast.",
    "West of the mountains, Overly's Country Christmas in Greensburg is open until 10 on Saturday, the Santa Trolley runs in Washington ahead of the downtown parade at 7, and Compass Inn opens by candlelight both evenings. In the middle of the state Lakemont's Lights on the Lake in Altoona is lit every night, and so is Koziar's Christmas Village near Reading."],
  stay: { "Pittsburgh and the West": "Greensburg, Pennsylvania", "Central Pennsylvania": "Altoona, Pennsylvania", "Lancaster and Reading": "Reading, Pennsylvania", "Philadelphia and the East": "Philadelphia, Pennsylvania" },
  stayCity: "Altoona, Pennsylvania",
  around: "Getting around: Pennsylvania is a driving state. The Turnpike crosses it from Pittsburgh to Philadelphia, I-99 runs north from the Turnpike to Altoona, and I-78 and US 222 link Reading with Allentown and Lancaster.",
};
