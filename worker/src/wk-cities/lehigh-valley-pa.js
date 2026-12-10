// Allentown and the Lehigh Valley this-weekend page settings (Dec 9 2026; docs/pennsylvania-regions.md, docs/state-autopilot.md).
// Written by tools/regions/pa/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-PA/lehigh-valley), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/lehigh-valley-pa",
  guide: "/pennsylvania-events/lehigh-valley/best-christmas-activities",
  stay22: { lat: "40.6259", lng: "-75.3705", v: "Bethlehem, Pennsylvania", c: "lehigh-valley-pa-this-weekend-map" },
  short: "Lehigh Valley",
  seo: "Lehigh Valley",
  inName: "Allentown and the Lehigh Valley",
  say: "Allentown and the Lehigh Valley", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Bethlehem, close to SteelStacks and the historic district. From there Allentown is ten minutes west and Easton fifteen minutes east.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Bethlehem, Pennsylvania",
    state: "-pa", stateName: "Pennsylvania",
    links: [["/pennsylvania-events/lehigh-valley/best-christmas-activities/this-weekend", "Christmas events this weekend: Allentown and the Lehigh Valley", "Saturday and Sunday by area, with times and the forecast"], ["/pennsylvania-events/philadelphia/best-christmas-activities", "Christmas events in Philadelphia", "Our city guide"], ["/pennsylvania-events/philadelphia-suburbs/best-christmas-activities", "Christmas events in the Philadelphia Suburbs", "Our region guide"], ["/christmas-events/pennsylvania", "Christmas events across Pennsylvania", "Our Pennsylvania events page"], ["/blog/christmas-train-ride-pennsylvania", "Christmas train rides in Pennsylvania", "Strasburg, New Hope, Jim Thorpe and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/pa/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /christkindlmarkt|winter village|lights in the parkway|winter light spectacular|trees of historic bethlehem|advent calendar|crayola|olde time christmas|cookie party/i,
  guideSkip: /illumination|coca.cola park|lehigh gorge|santa claus specials|tree lighting|peace candle/i,
  wkLandmark: { name: "Easton Winter Village", re: /easton winter village/i, main: /easton winter village/i },
  landmark: { name: "Allentown Lights in the Parkway", re: /lights in the parkway/i, main: /lights in the parkway/i,
    tip: "November 27 to January 6, closed Christmas Eve, Christmas Day, New Year&rsquo;s Eve and New Year&rsquo;s Day" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/allentown|schnecksville|whitehall|emmaus/.test(l)) return "Allentown";
    if (/bethlehem|hellertown/.test(l)) return "Bethlehem";
    if (/easton|forks/.test(l)) return "Easton";
    if (/jim thorpe|lehighton/.test(l)) return "Jim Thorpe";
    return "Allentown"; },
  order: ["Allentown", "Bethlehem", "Easton", "Jim Thorpe"],
  unit: "area",
  hub: "allentown-pa", lat: 40.62, lng: -75.45, r: 0.35, city: "Allentown and the Lehigh Valley", metro: "philadelphia", state: "/christmas-events/pennsylvania",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for Allentown and the Lehigh Valley: Allentown and Schnecksville, Bethlehem and its historic district, Easton on the Delaware, and Jim Thorpe up the Lehigh River to the north. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "Saturday, December 12 has Breakfast with St. Nick at Christkindlmarkt, the cookie party at the Da Vinci Science Center and the free Easton Winter Village from noon. For two of you, a Friday night at Christkindlmarkt is the easy pick. With the grandparents we would ride the Santa train out of Jim Thorpe."],
  stay: {"Allentown": "Bethlehem, Pennsylvania", "Bethlehem": "Bethlehem, Pennsylvania", "Easton": "Bethlehem, Pennsylvania", "Jim Thorpe": "Bethlehem, Pennsylvania"},
  stayCity: "Bethlehem, Pennsylvania",
  around: "Getting around: the Lehigh Valley is a driving area. US 22 and I-78 link Allentown, Bethlehem and Easton, and the Northeast Extension of the Turnpike runs north to Jim Thorpe. LANTA buses connect the three cities.",
};
