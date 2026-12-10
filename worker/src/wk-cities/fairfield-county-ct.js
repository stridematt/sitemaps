// Stamford and Fairfield County this-weekend page settings (Dec 10 2026; docs/connecticut-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ct/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-CT/fairfield-county), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/fairfield-county-ct",
  guide: "/connecticut-events/fairfield-county/best-christmas-activities",
  stay22: { lat: "41.0534", lng: "-73.5387", v: "Stamford", c: "fairfield-county-ct-this-weekend-map" },
  short: "Stamford",
  seo: "Stamford",
  inName: "Stamford and Fairfield County",
  say: "Stamford and Fairfield County", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Stamford, near the train. From there Greenwich is 15 minutes, Norwalk 20, the Beardsley Zoo about 35, and Danbury 45 up Route 7.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Stamford, Connecticut",
    state: "-ct", stateName: "Connecticut",
    links: [["/connecticut-events/fairfield-county/best-christmas-activities/this-weekend", "Christmas events this weekend: Stamford and Fairfield County", "Saturday and Sunday by area, with times and the forecast"], ["/connecticut-events/new-haven-shoreline/best-christmas-activities", "Christmas events in New Haven and the Shoreline", "Our region guide"], ["/connecticut-events/hartford/best-christmas-activities", "Christmas events in Hartford", "Our Hartford guide, with West Hartford and Glastonbury"], ["/connecticut-events/best-christmas-activities", "Christmas events across Connecticut", "Our state guide, with Mystic, Middletown and Meriden"], ["/blog/christmas-train-ride-connecticut", "Christmas train rides in Connecticut", "The North Pole Express, Santa trains and trolleys"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ct/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /glow wild|reindeer|nutcracker|christmas carol|shark diving santa|holiday market|grinchmas|breakfast with santa|santa/i,
  guideSkip: /holiday wish|santa trains|first gift express|christmas express|heights and lights|tree lighting|polar express/i,
  wkLandmark: { name: "Greenwich Reindeer Festival", re: /greenwich reindeer festival/i, main: /greenwich reindeer festival/i },
  landmark: { name: "Beardsley Zoo GLOW Wild", re: /glow wild/i, main: /glow wild/i,
    tip: "Thursday to Sunday evenings to December 20, 5:30 to 9:30 pm; timed tickets, $25 for ages 12 to 64 and $23 for ages 3 to 11" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/stamford|greenwich|old greenwich|darien/.test(l)) return "Stamford and Greenwich";
    if (/norwalk|westport|rowayton/.test(l)) return "Norwalk and Westport";
    if (/fairfield|bridgeport|shelton|stratford|milford/.test(l)) return "Fairfield and Bridgeport";
    if (/danbury|newtown|ridgefield|bethel/.test(l)) return "Danbury and Newtown";
    return "Stamford and Greenwich"; },
  order: ["Stamford and Greenwich", "Norwalk and Westport", "Fairfield and Bridgeport", "Danbury and Newtown"],
  unit: "area",
  hub: "stamford-ct", lat: 41.2, lng: -73.3, r: 0.4, city: "Stamford and Fairfield County", metro: "stamford-ct", state: "/christmas-events/connecticut",
  hood: (pc, area) => area,
  intro: ["Fairfield County at Christmas is a train line of towns, Greenwich to Bridgeport along the shore and Danbury up Route 7, and each one does its own thing: live reindeer at a Greenwich nursery, Santa in the shark tank at Norwalk's aquarium, a zoo lit after dark in Bridgeport. Matt and Kelsey here with every Christmas event on our Stamford and Fairfield County guide this weekend, checked on its organizer's page and sorted by area, with start times, prices and the forecast.", "Saturday, December 12 starts early with breakfast with Santa at Stew Leonard's in Danbury, then a Grinch party at Bridgeport's North Branch Library and GLOW Wild at the Beardsley Zoo from 5:30. On Sunday, Santa dives at the Maritime Aquarium at 10:30 and 12:30, Mill River Park holds its holiday market, and Connecticut Ballet closes its Nutcracker at the Palace Theatre."],
  stay: {"Stamford and Greenwich": "Stamford, Connecticut", "Norwalk and Westport": "Stamford, Connecticut", "Fairfield and Bridgeport": "Stamford, Connecticut", "Danbury and Newtown": "Stamford, Connecticut"},
  stayCity: "Stamford, Connecticut",
  around: "Getting around: Metro-North's New Haven Line stops in Greenwich, Stamford, Norwalk, Westport, Fairfield and Bridgeport, and the Danbury branch runs up from Norwalk. The zoo, the nursery in Greenwich and Newtown are easiest by car, and I-95 is slow on December Saturdays.",
};
