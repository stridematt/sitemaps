// Northern Virginia this-weekend page settings (Dec 9 2026; docs/virginia-regions.md, docs/region-guide-playbook.md).
// A region guide, not a city: its base is a placeholder address that never had a page (the region's D1 move row joins it
// to the guide by place_id US-VA/northern-virginia), so the weekend machinery works as for every other guide.
const zip = (pc) => String(pc || "").slice(0, 5);
const inR = (z, a, b) => z >= a && z <= b;
export default {
  base: "/christmas-events/northern-virginia-va",
  guide: "/virginia-events/northern-virginia/best-christmas-activities",
  stay22: { lat: "38.8462", lng: "-77.3064", v: "Fairfax, Northern Virginia", c: "northern-virginia-this-weekend-map" },
  short: "NoVA",                // FAQ questions: "in NoVA this weekend" (14 characters at most)
  seo: "Northern Virginia",     // titles keep the full name; it still fits 60 characters with the count
  inName: "Northern Virginia",
  say: "Northern Virginia", placeWord: "region",
  // the bottom of the guide: hotels (Stay22 map), things to book (Viator) and links to the rest of Virginia on the site
  // (region-footer.js). Every link checked live Dec 9 2026.
  footer: {
    stayH: "Coming to Northern Virginia for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base near Fairfax or Old Town Alexandria. From either one, Mount Vernon, Bull Run, Cameron Run and Burke Lake are each a short drive, and you skip the Beltway at rush hour coming back with sleepy kids. Planning a Loudoun or Stafford day instead? Drag the map west or south. Prices are for the coming Saturday night, for two adults.",
    todoH: "More to book with the family around Northern Virginia",
    todoP: "A Christmas weekend near Washington has a lot of daylight between the lights. These are the tours, tickets and rentals families book around Alexandria and Washington, with reviews from other parents and free cancellation on many, so you can plan the hours in between.",
    todoTerm: "Alexandria, Virginia",
    state: "-va", stateName: "Virginia",
    links: [
      ["/virginia-events/northern-virginia/best-christmas-activities/this-weekend", "Christmas events in Northern Virginia this weekend", "Saturday and Sunday by area, with times and the forecast"],
      ["/christmas-train-rides/virginia/santa-railway-express-alexandria", "Santa Railway Express from Alexandria", "Santa on the train from King Street Station to Manassas"],
      ["/blog/christmas-train-ride-virginia", "Christmas train rides in Virginia", "Santa trains and holiday rides across the state"],
      ["/museums/train-museums-virginia", "Train museums in Virginia", "Train museums around the state, good for a cold day"],
      ["/christmas-eve-services/alexandria-va", "Christmas Eve services in Alexandria", "Times and denominations side by side"],
      ["/christmas-events/washington-dc", "Christmas events in Washington, DC", "Across the river"],
      ["/christmas-events/virginia", "Christmas events across Virginia", "Every Virginia town we cover"],
      ["/virginia-events/richmond/best-christmas-activities", "Christmas events in Richmond", "Our Richmond guide"],
      ["/virginia-events/roanoke-blue-ridge/best-christmas-activities", "Christmas events around Roanoke", "Roanoke and the Blue Ridge"],
    ],
  },
  // Dec 9 2026 (Search Console, 28 days): Neabsco boardwalk Christmas lights ~435 impressions, Bull Run ~37, Mount Vernon
  // Illuminations ~21, Meadowlark ~17, the Manassas Ballet Nutcracker ~43; the area's parades are past for 2026. The season
  // guide leads with Bull Run and names the lights ("Christmas Lights and Events"); the weekend page leads with the free
  // Neabsco walk, which is open on weekend nights, so the two snippets name different events first.
  demand: /walk of lights|illuminations|meadowlark|bright nights|nutcracker/i,
  guideWord: "Lights",
  wkLandmark: { name: "Neabsco Boardwalk Christmas Lights", re: /walk of lights at neabsco/i, main: /walk of lights at neabsco/i },
  areas: (pc, loc) => { const z = zip(pc), l = String(loc || "").toLowerCase();
    if (!z) return /alexandria|mount vernon/.test(l) ? "Alexandria and Mount Vernon" : /arlington/.test(l) ? "Arlington" : /manassas|bristow/.test(l) ? "Manassas and Bristow" : /woodbridge|dale city|triangle|occoquan/.test(l) ? "Woodbridge, Dale City and Triangle" : /stafford|fredericksburg/.test(l) ? "Stafford" : /sterling|south riding|middleburg|purcellville|leesburg|ashburn/.test(l) ? "Loudoun" : /reston|herndon|chantilly|centreville/.test(l) ? "Reston, Herndon and Centreville" : "Fairfax, Springfield and McLean";
    if (z === "22121" || inR(z, "22301", "22315")) return "Alexandria and Mount Vernon";
    if (inR(z, "22201", "22246")) return "Arlington";
    if (["20170", "20171", "20190", "20191", "20194", "20151", "20120", "20121"].includes(z)) return "Reston, Herndon and Centreville";
    if (inR(z, "20147", "20148") || inR(z, "20164", "20166") || ["20152", "20105", "20117", "20132", "20175", "20176"].includes(z)) return "Loudoun";
    if (inR(z, "20109", "20112") || ["20136", "20155", "20169"].includes(z)) return "Manassas and Bristow";
    if (inR(z, "22191", "22193") || ["22172", "22125", "22026"].includes(z)) return "Woodbridge, Dale City and Triangle";
    if (["22554", "22556", "22405", "22406"].includes(z)) return "Stafford";
    if (inR(z, "20186", "20188")) return "Warrenton";
    return "Fairfax, Springfield and McLean"; },
  order: ["Alexandria and Mount Vernon", "Arlington", "Fairfax, Springfield and McLean", "Reston, Herndon and Centreville", "Loudoun", "Manassas and Bristow", "Woodbridge, Dale City and Triangle", "Stafford", "Warrenton"],
  unit: "area",
  // r 0.6 reaches Stafford and Purcellville (about 45 miles from Fairfax); offers beyond that belong to other guides
  hub: "alexandria-va", lat: 38.8462, lng: -77.3064, r: 0.6, city: "Northern Virginia", metro: "washington-dc", state: "/christmas-events/virginia",
  hood: (pc, area) => area,
  intro: [`We're Matt and Kelsey Cecil, and this is our weekend list for Northern Virginia, from Mount Vernon and Old Town Alexandria out to Loudoun, Manassas and Stafford. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.`,
    `Northern Virginia is big and the roads are slow in December, so we would keep each day to one part of it: Mount Vernon and Alexandria one day, Fairfax and the county parks the other. For two of you, an evening at Mount Vernon is the easy pick.`],
  stay: { "Alexandria and Mount Vernon": "Old Town Alexandria, Alexandria", "Arlington": "Arlington, Virginia", "Fairfax, Springfield and McLean": "Fairfax, Virginia", "Reston, Herndon and Centreville": "Reston, Virginia",
    "Loudoun": "Leesburg, Virginia", "Manassas and Bristow": "Manassas, Virginia", "Woodbridge, Dale City and Triangle": "Woodbridge, Virginia", "Stafford": "Stafford, Virginia", "Warrenton": "Warrenton, Virginia" },
  stayCity: "Alexandria, Virginia",
  landmark: { name: "Bull Run Festival of Lights", re: /bull run festival of lights/i, main: /bull run festival of lights/i, tip: "Monday to Thursday is the quiet time at Bull Run, NOVA Parks says, and tickets bought online cost less than at the gate" },
  around: `Getting around: Old Town Alexandria and Ballston are on Metro, and the Silver Line reaches Herndon. Mount Vernon is at the south end of the George Washington Memorial Parkway, Bull Run is off I-66 in Centreville, and Stafford is about 40 minutes down I-95 from Alexandria, so plan one area per day. Check <a href="https://www.wmata.com/" rel="noopener">Metro</a> and <a href="https://www.vre.org/" rel="noopener">VRE</a> for trains.`,
};
