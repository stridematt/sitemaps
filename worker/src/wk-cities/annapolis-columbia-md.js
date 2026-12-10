// Annapolis and Columbia this-weekend page settings (Dec 10 2026; docs/maryland-regions.md, docs/state-autopilot.md).
// Written by tools/regions/md/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-MD/annapolis-columbia), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/annapolis-columbia-md",
  guide: "/maryland-events/annapolis-columbia/best-christmas-activities",
  stay22: { lat: "38.9784", lng: "-76.4922", v: "Annapolis", c: "annapolis-columbia-md-this-weekend-map" },
  short: "Annapolis",
  seo: "Annapolis",
  inName: "Annapolis and Columbia",
  say: "Annapolis and Columbia", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Annapolis for parade weekend, or Columbia for the rest of December. The two are about 30 minutes apart, and Savage Mill sits between Columbia and the Baltimore Washington Parkway.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Annapolis, Maryland",
    state: "-md", stateName: "Maryland",
    links: [["/maryland-events/annapolis-columbia/best-christmas-activities/this-weekend", "Christmas events this weekend: Annapolis and Columbia", "Saturday and Sunday by area, with times and the forecast"], ["/maryland-events/dc-suburbs/best-christmas-activities", "Christmas events in Bethesda, Rockville and the DC Suburbs", "Our region guide"], ["/maryland-events/baltimore/best-christmas-activities", "Christmas events in Baltimore", "Our Baltimore guide, with Towson and Catonsville"], ["/maryland-events/best-christmas-activities", "Christmas events across Maryland", "Our state guide, with Frederick, Hagerstown and Bel Air"], ["/blog/christmas-train-ride-maryland", "Christmas train rides in Maryland", "The Polar Express, Santa trains and trolleys"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/md/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /yuletide|savage mill|frosty follies|saturday with santa|cookies|gingerbread|climbing with santa|swim with santa|breakfast|santa/i,
  guideSkip: /eastport|lights parade|merriweather|north pole lights walk|train garden|midnight madness|tree lighting/i,
  wkLandmark: { name: "Savage Mill Yuletide", re: /yuletide at savage mill/i, main: /yuletide at savage mill/i },
  landmark: { name: "Frosty Follies in Gambrills", re: /frosty follies/i, main: /frosty follies/i,
    tip: "The Talent Machine, December 17 to 20 at Arundel High School; $20, and the Sunday 11 am show suits little ones best" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/annapolis|crownsville|stevensville/.test(l)) return "Annapolis and the Broadneck";
    if (/severna park|severn|glen burnie|hanover|gambrills|odenton|crofton|pasadena/.test(l)) return "Severna Park and Glen Burnie";
    if (/columbia|savage|ellicott city|elkridge|clarksville/.test(l)) return "Columbia and Ellicott City";
    return "Annapolis and the Broadneck"; },
  order: ["Annapolis and the Broadneck", "Severna Park and Glen Burnie", "Columbia and Ellicott City"],
  unit: "area",
  hub: "annapolis-md", lat: 39.1, lng: -76.68, r: 0.3, city: "Annapolis and Columbia", metro: "baltimore", state: "/maryland-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["Around Annapolis, December happens on the water, and around Columbia it happens in the village centers; the two are half an hour apart on Route 32. Matt and Kelsey here with every Christmas event on our Annapolis and Columbia guide this weekend, from Severna Park and Glen Burnie to Savage and Ellicott City, each checked on its host's own page and sorted by area with start times, prices and the forecast.", "Saturday, December 12 is parade day: the Eastport Yacht Club's lit boats circle Annapolis Harbor from 6 pm, and earlier there is a timed Santa morning at St. Stephen's in Crownsville and Brunch with Santa at Kahler Hall in Columbia. Savage Mill has Santa and Mrs. Claus both days, and the Merriweather lights are on every night."],
  stay: {"Annapolis and the Broadneck": "Annapolis, Maryland", "Severna Park and Glen Burnie": "Annapolis, Maryland", "Columbia and Ellicott City": "Annapolis, Maryland"},
  stayCity: "Annapolis, Maryland",
  around: "Getting around: this is driving country. Route 32 links Columbia with Annapolis in about 30 minutes, Route 2 runs from Glen Burnie through Severna Park to Annapolis, and on parade night the downtown Annapolis garages fill early.",
};
