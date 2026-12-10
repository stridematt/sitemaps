// Connecticut this-weekend page settings (Dec 10 2026; docs/connecticut-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ct/mk_wk.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-CT/connecticut), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/connecticut-ct",
  guide: "/connecticut-events/best-christmas-activities",
  stay22: { lat: "41.3543", lng: "-71.9665", v: "Mystic, Connecticut", c: "connecticut-ct-this-weekend-map" },
  short: "Connecticut",
  seo: "Connecticut",
  inName: "Connecticut",
  say: "Connecticut", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base by where the weekend is: Mystic for the Seaport and the village lights, New Haven or Hartford for the middle of the state. Mystic is about an hour from both.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Connecticut",
    state: "-ct", stateName: "Connecticut",
    links: [["/connecticut-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Connecticut", "Saturday and Sunday by area, with times and the forecast"], ["/connecticut-events/fairfield-county/best-christmas-activities", "Christmas events in Stamford and Fairfield County", "Our region guide"], ["/connecticut-events/new-haven-shoreline/best-christmas-activities", "Christmas events in New Haven and the Shoreline", "Our region guide"], ["/connecticut-events/hartford/best-christmas-activities", "Christmas events in Hartford", "Our Hartford guide, with West Hartford and Glastonbury"], ["/blog/christmas-train-ride-connecticut", "Christmas train rides in Connecticut", "The North Pole Express, Santa trains and trolleys"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ct/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /lantern lights|holiday lights spectacular|paws|dashing through downtown|santa/i,
  guideSkip: /silver lights|festival of lights|meet santa in the meeting house|glow wild|holiday extravaganza|nutcracker|north pole express|winterfair|holiday wish|reindeer|magic of lights|tunnel of lights|winterfest|festival of trees|tree lighting|polar express|santa trains/i,
  wkLandmark: { name: "Olde Mistick Village Lights", re: /holiday lights spectacular/i, main: /holiday lights spectacular/i },
  landmark: { name: "Mystic Seaport Lantern Lights", re: /lantern lights/i, main: /lantern lights/i,
    tip: "Timed entry 2 to 7 pm on 15 dates to December 23; $42 adults and $30 youth on Thursdays and Sundays" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/hartford|west hartford|east hartford|manchester|newington|glastonbury|somers|windsor|east windsor|farmington|simsbury|cromwell|burlington/.test(l)) return "Hartford and nearby";
    if (/stamford|greenwich|old greenwich|darien|norwalk|westport|rowayton|fairfield|bridgeport|shelton|stratford|milford|danbury|newtown|ridgefield|bethel/.test(l)) return "Fairfield County";
    if (/new haven|east haven|west haven|hamden|wallingford|essex|branford|madison|guilford/.test(l)) return "New Haven and the Shoreline";
    if (/mystic|groton|new london|norwich|waterford|stonington/.test(l)) return "Mystic and the East";
    if (/meriden|middletown|woodbury|beacon falls/.test(l)) return "Central Connecticut";
    return "Central Connecticut"; },
  order: ["Hartford and nearby", "Fairfield County", "New Haven and the Shoreline", "Mystic and the East", "Central Connecticut"],
  unit: "area",
  // Dec 10 2026 (state autopilot): the state weekend page counts every Connecticut event this weekend, so it takes in the
  // cards of the state's other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once
  // Dec 10 2026 (Matt: keep state weekend pages under 2 MB): the 50 biggest events, then a link to every guide's own weekend page
  poolTop: 50,
  pool: ["/christmas-events/hartford-ct", "/christmas-events/fairfield-county-ct", "/christmas-events/new-haven-shoreline-ct"],
  // Dec 10 2026 (Search Console): Hartford's own weekend page ranks (1,016 impressions, 38 clicks at 7.0 in 28 days), so the state
  // page leaves Hartford's events to it, as Virginia does for Richmond
  wkLeave: { bases: ["/christmas-events/hartford-ct"], ids: /^ev-(?:hartford|east-hartford|west-hartford|manchester|newington|east-windsor|winterfest|glastonbury|somers)-/ },
  hub: "hartford-ct", lat: 41.55, lng: -72.75, r: 1, city: "Connecticut", metro: "hartford", state: "/christmas-events/connecticut",
  hood: (pc, area) => area,
  intro: ["Connecticut is small enough to cross in two hours, and its Christmas changes every half hour of the drive: a seafaring village by lantern light in Mystic, an old main street in Middletown, a lit park in Meriden, a zoo after dark in Bridgeport. Matt and Kelsey here, with the biggest Christmas events on every Connecticut guide this weekend (each guide's own weekend list is linked at the bottom), checked on the organizer's page and sorted by area with times, prices and the forecast.", "In Middletown, the Dashing Through Downtown parade comes down Main Street on Friday, December 11 at 7, and Paws and Claus Day follows on Saturday morning. Mystic Seaport opens Lantern Lights both days, Santa sits in Olde Mistick Village's Meeting House from noon, and the village lights stay on, free, every evening."],
  stay: {"Hartford and nearby": "Mystic, Connecticut", "Fairfield County": "Mystic, Connecticut", "New Haven and the Shoreline": "Mystic, Connecticut", "Mystic and the East": "Mystic, Connecticut", "Central Connecticut": "Mystic, Connecticut"},
  stayCity: "Mystic, Connecticut",
  around: "Getting around: Connecticut is a driving state with good trains. Metro-North runs the shore to New Haven, Shore Line East continues to New London, and the Hartford Line links New Haven, Meriden and Hartford. I-95, I-91 and I-84 tie the rest together.",
};
