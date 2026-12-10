// New Haven and the Shoreline this-weekend page settings (Dec 10 2026; docs/connecticut-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ct/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-CT/new-haven-shoreline), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/new-haven-shoreline-ct",
  guide: "/connecticut-events/new-haven-shoreline/best-christmas-activities",
  stay22: { lat: "41.3083", lng: "-72.9279", v: "New Haven", c: "new-haven-shoreline-ct-this-weekend-map" },
  short: "New Haven",
  seo: "New Haven",
  inName: "New Haven and the Shoreline",
  say: "New Haven and the Shoreline", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base downtown near the Green. The Shubert and Chapel Street are a walk, the trolley museum and the Eli Whitney Museum are 15 minutes, and Essex is about 40 minutes east.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "New Haven, Connecticut",
    state: "-ct", stateName: "Connecticut",
    links: [["/connecticut-events/new-haven-shoreline/best-christmas-activities/this-weekend", "Christmas events this weekend: New Haven and the Shoreline", "Saturday and Sunday by area, with times and the forecast"], ["/connecticut-events/fairfield-county/best-christmas-activities", "Christmas events in Stamford and Fairfield County", "Our region guide"], ["/connecticut-events/hartford/best-christmas-activities", "Christmas events in Hartford", "Our Hartford guide, with West Hartford and Glastonbury"], ["/connecticut-events/best-christmas-activities", "Christmas events across Connecticut", "Our state guide, with Mystic, Middletown and Meriden"], ["/blog/christmas-train-ride-connecticut", "Christmas train rides in Connecticut", "The North Pole Express, Santa trains and trolleys"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ct/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /nutcracker|holiday extravaganza|twas the night|holiday cheer|carolers|storytelling|santa/i,
  guideSkip: /north pole express|winterfair|american flyer|ice carving|next stop/i,
  wkLandmark: { name: "New Haven Ballet Nutcracker", re: /nutcracker by new haven ballet/i, main: /nutcracker by new haven ballet/i },
  landmark: { name: "New Haven Symphony Holiday Extravaganza", re: /symphony orchestra holiday extravaganza/i, main: /symphony orchestra holiday extravaganza/i,
    tip: "Sunday, December 20 at 3 pm at Woolsey Hall, a holiday matinee with sing-alongs" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/new haven/.test(l)) return "Downtown New Haven";
    if (/east haven|branford|madison|guilford|essex/.test(l)) return "East Haven and the Shoreline";
    if (/west haven|hamden|wallingford|shelton/.test(l)) return "West Haven, Hamden and Wallingford";
    return "Downtown New Haven"; },
  order: ["Downtown New Haven", "East Haven and the Shoreline", "West Haven, Hamden and Wallingford"],
  unit: "area",
  hub: "new-haven-ct", lat: 41.32, lng: -72.85, r: 0.35, city: "New Haven and the Shoreline", metro: "new-haven-ct", state: "/christmas-events/connecticut",
  hood: (pc, area) => area,
  intro: ["New Haven's December fits in a few walkable blocks: the Shubert on College Street, Woolsey Hall, and Chapel Street and Broadway, where The Shops at Yale put on free Saturdays all month. Matt and Kelsey here, with every Christmas event on our New Haven and Shoreline guide this weekend, from the trolley line in East Haven to the theater in Wallingford, each checked on its host's page and sorted by area with times, prices and the forecast.", "On Saturday, December 12, Santa and Mrs. Claus pose for free photos on Broadway Island from noon, ice carvers work Chapel Street from 1, and the Shore Line Trolley Museum serves pancakes with Santa at 8:30. New Haven Ballet dances The Nutcracker at the Shubert all weekend, and Cirque du Soleil's 'Twas the Night Before closes in Wallingford on Sunday."],
  stay: {"Downtown New Haven": "New Haven, Connecticut", "East Haven and the Shoreline": "New Haven, Connecticut", "West Haven, Hamden and Wallingford": "New Haven, Connecticut"},
  stayCity: "New Haven, Connecticut",
  around: "Getting around: Union Station has Metro-North, Shore Line East and the Hartford Line, and CTtransit buses reach East Haven, West Haven and Hamden. Downtown, the Shubert, Woolsey Hall and Chapel Street are a short walk apart; Essex and Wallingford are a drive.",
};
