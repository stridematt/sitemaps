// Sanford and Seminole County this-weekend page settings (Dec 9 2026; docs/florida-regions.md, docs/state-autopilot.md).
// Written by tools/regions/fl/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-FL/seminole-county), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/seminole-county-fl",
  guide: "/florida-events/sanford/best-christmas-activities",
  stay22: { lat: "28.8001", lng: "-81.2731", v: "Sanford, Seminole County", c: "seminole-county-fl-this-weekend-map" },
  short: "Sanford",
  seo: "Sanford",
  inName: "Sanford and Seminole County",
  say: "Sanford and Seminole County", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Sanford, near Lake Monroe. From there Lake Mary and Oviedo are a short drive south and DeLand is up I-4.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Sanford, Florida",
    state: "-fl", stateName: "Florida",
    links: [["/florida-events/sanford/best-christmas-activities/this-weekend", "Christmas events this weekend: Sanford and Seminole County", "Saturday and Sunday by area, with times and the forecast"], ["/florida-events/orlando/best-christmas-activities", "Christmas events in Orlando", "Our city guide"], ["/florida-events/lake-county/best-christmas-activities", "Christmas events in Clermont and Lake County", "Our region guide"], ["/florida-events/space-coast/best-christmas-activities", "Christmas events in Melbourne and the Space Coast", "Our region guide"], ["/blog/christmas-train-ride-florida", "Christmas train rides in Florida", "The North Pole Express in Parrish, the Santa Express in Sebring and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/fl/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /light show|walk of lights|candlelight|winterfest|parade|st\. lucia|campfire christmas|santa run|parrandas/i,
  guideSkip: /light up the holidays|holiday in the park|sanford holiday parade|butler express|christmas on mainstreet/i,
  wkLandmark: { name: "Deltona Holiday Parade", re: /deltona holiday parade/i, main: /deltona holiday parade/i },
  landmark: { name: "DeLand Christmas Light Show", re: /deland christmas light show/i, main: /deland christmas light show/i,
    tip: "Free every night through December 31, with shows from 5:30 pm" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/sanford|lake mary|heathrow/.test(l)) return "Sanford and Lake Mary";
    if (/oviedo|winter springs|casselberry|longwood|altamonte|chuluota/.test(l)) return "Oviedo, Winter Springs and Altamonte";
    if (/deland|deltona|debary|orange city|lake helen/.test(l)) return "DeLand, Deltona and DeBary";
    return "Sanford and Lake Mary"; },
  order: ["Sanford and Lake Mary", "Oviedo, Winter Springs and Altamonte", "DeLand, Deltona and DeBary"],
  unit: "area",
  hub: "sanford-fl", lat: 28.85, lng: -81.22, r: 0.3, city: "Sanford and Seminole County", metro: "orlando", state: "/christmas-events/florida",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for Sanford and Seminole County, from Altamonte Springs, Lake Mary and Oviedo up through Sanford to DeLand, Deltona and DeBary across the St. Johns River. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "Saturday, December 12 has Winterfest in Oviedo by day and parades in Deltona and Orange City after dark; the Sanford parade was canceled this year because of flooding. For two of you, the DeBary Hall candlelight tours are the easy pick. Every night the DeLand light show plays for free."],
  stay: {"Sanford and Lake Mary": "Sanford, Florida", "Oviedo, Winter Springs and Altamonte": "Sanford, Florida", "DeLand, Deltona and DeBary": "Sanford, Florida"},
  stayCity: "Sanford, Florida",
  around: "Getting around: this is a driving area. I-4 runs from Altamonte Springs past Lake Mary and Sanford to Deltona and DeLand, and SunRail stops in Altamonte Springs, Longwood, Lake Mary, Sanford and DeBary.",
};
