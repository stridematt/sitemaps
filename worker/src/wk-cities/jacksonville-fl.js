// Jacksonville this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/jacksonville-fl.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const CORE = ["32202", "32206", "32207", "32209"];
const RIVERSIDE = ["32204", "32205", "32210", "32212", "32244", "32254"];
const SOUTHSIDE = ["32211", "32216", "32217", "32223", "32224", "32225", "32246", "32256", "32257", "32258", "32277"];
const NORTHSIDE = ["32208", "32218", "32219", "32220", "32226"];
const BEACHES = ["32082", "32227", "32233", "32250", "32266"];
const AUGUSTINE = ["32080", "32084", "32086", "32092", "32095"];
export default {
  base: "/christmas-events/jacksonville-fl",
  guide: "/florida-events/jacksonville/best-christmas-activities",
  // Dec 10 2026 (Matt: fix the lowest-CTR big guides; Search Console 28 days): one-week test, landmark first, towns in the description.
  descTpl: ["{n} Christmas events in Jacksonville, the Beaches and Orange Park for {yr}{fr}, with Nights of Lights in St. Augustine nearby. Dates and prices.", "{n} Christmas events in Jacksonville and the Beaches for {yr}{fr}, with Nights of Lights in St. Augustine. Dates and prices."],
  needsLandmark: true,
  stay22: { lat: "30.3322", lng: "-81.6557", v: "Downtown Jacksonville", c: "jacksonville-this-weekend-map" },
  short: "Jacksonville",
  // Dec 7 2026, Search Console (last 90 days): "glowing gardens jacksonville", "polar express jacksonville fl",
  // "gingerbread extravaganza", "zoolights", "luminaria". They come right after the landmark in both descriptions
  demand: /glowing gardens|polar express|north pole express|gingerbread extravaganza|zoolights|luminaria/i,
  // Jacksonville by ZIP (the guide's Events, Dec 7: Riverside and Avondale 7, Downtown and San Marco 8 with the one that
  // has no ZIP, Arlington and the Southside 6, St. Augustine 3, the Beaches 3, Northside 2, Amelia Island 2)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "jacksonville" ? "Downtown and San Marco" : /st\.? augustine/.test(l) ? "St. Augustine" : /amelia|fernandina/.test(l) ? "Amelia Island" : /beach|ponte vedra/.test(l) ? "The Beaches" : "Beyond Jacksonville";
    if (CORE.includes(z)) return "Downtown and San Marco";
    if (RIVERSIDE.includes(z)) return "Riverside and Avondale";
    if (SOUTHSIDE.includes(z)) return "Arlington and the Southside";
    if (NORTHSIDE.includes(z)) return "Northside";
    if (BEACHES.includes(z)) return "The Beaches";
    if (AUGUSTINE.includes(z)) return "St. Augustine";
    if (["32034", "32097"].includes(z)) return "Amelia Island";
    if (["32003", "32043", "32065", "32068", "32073", "32656"].includes(z)) return "Orange Park and Clay County";   // Dec 10 2026, Florida finish
    if (["32081", "32082"].includes(z)) return "The Beaches";   // Ponte Vedra
    return "Beyond Jacksonville"; },
  order: ["Downtown and San Marco", "Riverside and Avondale", "Arlington and the Southside", "Northside", "The Beaches", "St. Augustine", "Amelia Island", "Orange Park and Clay County", "Beyond Jacksonville"],
  unit: "area",
  // r 0.45 reaches St. Augustine and Amelia Island. metro "jacksonville" has no TR_METROS page on purpose: 2 Christmas
  // train rides within 100 miles this season, under TR_METRO_MIN, so no thin metro page; the weekend page still lists them
  hub: "jacksonville-fl", lat: 30.3322, lng: -81.6557, r: 0.45, city: "Jacksonville", metro: "jacksonville", state: "/christmas-events/florida",
  // San Marco and the Southbank apart from downtown for day plans and hotels
  hood: (pc, area) => { const z = String(pc || "").slice(0, 5); if (area !== "Downtown and San Marco") return area;
    return z === "32207" ? "San Marco and the Southbank" : "Downtown Jacksonville"; },
  intro: [`We're Matt and Kelsey Cecil, and each December we go through the Jacksonville Christmas calendar for families, from the gardens and the zoo in town to the beaches and the old streets of St. Augustine down the coast. Jacksonville is big and spread along the river, so the season here is less one downtown and more a dozen small neighborhoods doing their own thing. Further down is every Christmas event we track for the weekend, Saturday first, with times, prices and the weather alongside.`,
    `With kids, we would give one day to the river, Riverside's luminaria and the Cummer Museum or a Nutcracker downtown, and the other to the beaches or St. Augustine's lights. With grandparents along, the day plans below keep every stop on one side of the St. Johns, which saves a lot of bridge traffic. For a night out for two, a trolley through St. Augustine's lights or a show downtown comes first for us; the popular tours sell their weekend seats first.`],
  stay: { "Downtown Jacksonville": "Downtown Jacksonville, Jacksonville", "San Marco and the Southbank": "San Marco, Jacksonville", "Downtown and San Marco": "Downtown Jacksonville, Jacksonville",
    "Riverside and Avondale": "Riverside, Jacksonville", "Arlington and the Southside": "Southside, Jacksonville", "Northside": "Jacksonville Airport, Jacksonville",
    "The Beaches": "Jacksonville Beach, Florida", "St. Augustine": "St. Augustine, Florida", "Amelia Island": "Amelia Island, Florida", "Beyond Jacksonville": "Ponte Vedra Beach, Florida" },
  stayCity: "Jacksonville, Florida",
  landmark: { name: "St. Augustine's Nights of Lights", re: /nights of lights/i, main: /st\.? augustine nights of lights/i, tip: "It's about an hour's drive from Jacksonville, so with kids we would arrive in the late afternoon, eat in town and stay for the lights after dark" },
  around: `Getting around: Jacksonville is a driving city, and the bridges over the St. Johns back up on December evenings, so keep each day to one side of the river. The Skyway and JTA buses cover downtown and San Marco, while the beaches, St. Augustine and Amelia Island need a car. Check <a href="https://www.jtafla.com/" rel="noopener">JTA</a> before you set out.`
};
