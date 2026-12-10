// Dayton and the Miami Valley this-weekend page settings (Dec 10 2026, Ohio pass 2; docs/ohio-regions.md, docs/weekend-cities/dayton-area-oh.md).
// A region guide: its base is a placeholder address that never had a page (the region key "dayton-area" is not a town slug;
// the D1 move row joins it to the guide by place_id US-OH/dayton-area), so the weekend machinery works as for every other guide.
const zip = (pc) => String(pc || "").slice(0, 5);
export default {
  base: "/christmas-events/dayton-area-oh",
  guide: "/ohio-events/dayton/best-christmas-activities",
  stay22: { lat: "39.7589", lng: "-84.1916", v: "Downtown Dayton", c: "dayton-area-oh-this-weekend-map" },
  short: "Dayton",
  seo: "Dayton",
  inName: "Dayton and the Miami Valley",
  say: "Dayton and the Miami Valley", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would stay downtown or just south of it. Carillon Park and the Schuster Center are a few minutes away, Kettering and Washington Township are a short drive south, and Clifton Mill is about 40 minutes east.",
    todoH: "More to book with the family nearby",
    todoP: "Dayton is the city of the Wright brothers, so the daytime list leans to flight and history. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Dayton, Ohio",
    state: "-oh", stateName: "Ohio",
    links: [["/ohio-events/dayton/best-christmas-activities/this-weekend", "Christmas events this weekend: Dayton and the Miami Valley", "Saturday and Sunday by area, with times and the forecast"],
      ["/ohio-events/cincinnati/best-christmas-activities", "Christmas events in Cincinnati", "Our Cincinnati city guide, with Hamilton, Middletown and Lebanon"],
      ["/ohio-events/columbus/best-christmas-activities", "Christmas events in Columbus", "Our Columbus city guide"],
      ["/ohio-events/toledo/best-christmas-activities", "Christmas events in Toledo and Northwest Ohio", "Our region guide, with Findlay and Maumee"],
      ["/ohio-events/best-christmas-activities", "Christmas events across Ohio", "Our Ohio page"],
      ["/blog/christmas-train-ride-ohio", "Christmas train rides in Ohio", "The North Pole Express in Lebanon, the Polar Express in Dennison and more"],
      ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/oh/reg_dayton.py. The guide leads with A
  // Carillon Christmas, the weekend page with Clifton Mill's lights; parades, tree lightings and holiday walks are over.
  demand: /carillon|clifton mill|woodland lights|holiday festival|santa saturday|christmas carol|candy cane hunt|santa palooza|winter welcome|luminary walk|grinch/i,
  guideSkip: /parade|tree lighting|holiday walk|stroll|polar express/i,
  wkLandmark: { name: "Clifton Mill Legendary Lights", re: /clifton mill/i, main: /clifton mill/i },
  landmark: { name: "A Carillon Christmas", re: /carillon christmas/i, main: /carillon christmas/i,
    tip: "Nightly through December 30, 5 to 9 pm Sunday to Thursday and 5 to 10 pm Friday and Saturday, with Santa in the Heritage Center through December 23" },
  areas: (pc, loc) => { const z = zip(pc), l = String(loc || "").toLowerCase();
    if (/kettering|centerville|washington township|miamisburg|bellbrook/.test(l) || ["45429", "45439", "45440", "45458", "45459", "45342"].includes(z)) return "Kettering, Centerville and Washington Township";
    if (/beavercreek|fairborn|clifton|xenia|yellow springs|cedarville/.test(l)) return "Beavercreek, Fairborn and Clifton";
    if (/huber heights|vandalia|englewood|sidney|piqua|troy|tipp city|clayton/.test(l)) return "Huber Heights to Sidney";
    if (/dayton/.test(l)) return "Downtown Dayton and the city";
    return "Around the Miami Valley"; },
  order: ["Downtown Dayton and the city", "Kettering, Centerville and Washington Township", "Beavercreek, Fairborn and Clifton", "Huber Heights to Sidney", "Around the Miami Valley"],
  unit: "area",
  hub: "dayton-oh", lat: 39.76, lng: -84.15, r: 0.45, city: "Dayton", metro: "columbus", state: "/christmas-events/ohio",
  hood: (pc, area) => area,
  intro: ["Dayton at Christmas is a city lighting up its own history: the Carillon's historic park after dark, the old Rike's department store windows downtown, a mill in Clifton strung with five million lights. As Matt and Kelsey, we sorted this weekend the way we would with our own kids, by part of the valley, with start times, prices and the forecast, and every event checked on its host's page.",
    "Saturday starts with free photos at Santa Saturday in the Dayton Arcade and a free Grinch matinee up in Sidney, then A Carillon Christmas is open until 10. Sunday is the candy cane hunt in Kettering at 5 and Woodland Lights at Countryside Park after it. Clifton Mill is lit both nights; the mill says Saturday is its busiest, so we would save it for Sunday."],
  stay: { "Downtown Dayton and the city": "Downtown Dayton, Dayton", "Kettering, Centerville and Washington Township": "Kettering, Ohio", "Beavercreek, Fairborn and Clifton": "Beavercreek, Ohio", "Huber Heights to Sidney": "Huber Heights, Ohio", "Around the Miami Valley": "Dayton, Ohio" },
  stayCity: "Dayton, Ohio",
  around: "Getting around: this is a driving weekend. Carillon Park sits off I-75 just south of downtown, Kettering and Centerville are 15 to 20 minutes south, Beavercreek and Fairborn are east on I-675 and US 35, and Sidney is about 40 minutes north on I-75. Clifton Mill is out past Yellow Springs, about 40 minutes east.",
};
