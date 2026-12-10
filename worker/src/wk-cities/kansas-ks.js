// Kansas this-weekend page settings (Dec 10 2026; docs/kansas-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ks/mk_wk.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-KS/kansas), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/kansas-ks",
  guide: "/kansas-events/best-christmas-activities",
  stay22: { lat: "37.6872", lng: "-97.3301", v: "Wichita, Kansas", c: "kansas-ks-this-weekend-map" },
  short: "Kansas",
  seo: "Kansas",
  inName: "Kansas",
  say: "Kansas", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Wichita for a Kansas Christmas weekend. Towanda, Hutchinson and Winfield are each about an hour or less away.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Wichita, Kansas",
    state: "-ks", stateName: "Kansas",
    links: [["/kansas-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Kansas", "Saturday and Sunday by area, with times and the forecast"], ["/kansas-events/wichita/best-christmas-activities/this-weekend", "Christmas events this weekend in Wichita", "Its own weekend list"], ["/kansas-events/topeka/best-christmas-activities/this-weekend", "Christmas events this weekend in Topeka", "Its own weekend list"], ["/kansas-events/wichita/best-christmas-activities", "Christmas events in Wichita", "Our city guide"], ["/kansas-events/topeka/best-christmas-activities", "Christmas events in Topeka", "Our city guide"], ["/kansas-events/johnson-county/best-christmas-activities", "Christmas events in Overland Park and Johnson County", "Our region guide"], ["/blog/christmas-train-ride-kansas", "Christmas train rides in Kansas", "The Cowtown Santa Express in Abilene, Watson&rsquo;s Christmas Express in Wichita and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ks/reg_*.py. The guide and the weekend
  // page lead with different events; events that are over or are train rides stay out of the description (guideSkip).
  demand: /isle of lights|hutchinson zoo|illuminations|wild lights|country christmas|zoo lights|winter wonderland|nutcracker|luminary walk|knights of lights|farmstead lane|cookies with santa/i,
  guideSkip: /polar express|tree lighting|sar-ko|nutcracker tea party|santa rescue|christmas express|santa express/i,
  wkLandmark: { name: "Hutchinson Zoo Holiday Lights", re: /hutchinson zoo/i, main: /hutchinson zoo/i },
  landmark: { name: "Winfield Isle of Lights", re: /isle of lights/i, main: /isle of lights/i,
    tip: "Nightly to December 30, 6 to 10 pm, in Island Park" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/wichita|derby|andover|towanda|newton|halstead|hutchinson|hesston|mcpherson|winfield|el dorado|augusta|maize|haysville|goddard|mulvane|kingman|park city/.test(l)) return "Wichita and South Central Kansas";
    if (/topeka|lawrence|manhattan|emporia/.test(l)) return "Topeka, Lawrence and Manhattan";
    if (/overland park|olathe|lenexa|shawnee|leawood|prairie village|mission|merriam|kansas city|bonner springs|leavenworth|gardner/.test(l)) return "Overland Park and the Kansas City Side";
    return "Wichita and South Central Kansas"; },
  order: ["Wichita and South Central Kansas", "Topeka, Lawrence and Manhattan", "Overland Park and the Kansas City Side"],
  unit: "area",
  // Dec 10 2026 (state autopilot): the state weekend page and the state guide's counts take in every Kansas guide's cards
  // (wkPoolMerge); an event on two guides is kept once. State weekend pages stay under 2 MB: the 50 biggest events.
  poolTop: 50,
  pool: ["/christmas-events/wichita-ks", "/christmas-events/topeka-ks", "/christmas-events/johnson-county-ks"],
  // Search Console (28 days to Dec 10 2026): the Wichita weekend page already ranks (669 impressions, 11 clicks), so its events
  // stay on it (linked from the intro and footer); Topeka's (108) and the new Johnson County page are pooled
  wkLeave: { bases: ["/christmas-events/wichita-ks"] },
  hub: "wichita-ks", lat: 38.5, lng: -97.6, r: 1, city: "Kansas", metro: "wichita", state: "/christmas-events/kansas",
  hood: (pc, area) => area,
  intro: ["Kansas this weekend, outside Wichita, picked by Matt and Kelsey Cecil as two parents planning for their own: Topeka and Lawrence, Overland Park and the Kansas City side, McPherson, Hutchinson, Winfield and Manhattan. Wichita has a weekend list of its own, linked at the bottom. Every event here was confirmed with its organizer, and Saturday and Sunday are set out by area with start times, prices and the forecast.", "It is a big state for one weekend, so we would choose a corner. Saturday, December 12 opens the Hutchinson Zoo's Holiday Lights at 6, after Cookies with Santa and a free movie in McPherson. In the northeast, the Lawrence Nutcracker plays at 2 and 7, and the Topeka Zoo's lights stay on until 10."],
  stay: {"Wichita and South Central Kansas": "Wichita, Kansas", "Topeka, Lawrence and Manhattan": "Wichita, Kansas", "Overland Park and the Kansas City Side": "Wichita, Kansas"},
  stayCity: "Wichita, Kansas",
  around: "Getting around: Kansas is a driving state. I-70 runs from Kansas City through Lawrence, Topeka and Abilene, I-135 from Salina through McPherson and Newton to Wichita, and Hutchinson is about an hour northwest of Wichita.",
};
