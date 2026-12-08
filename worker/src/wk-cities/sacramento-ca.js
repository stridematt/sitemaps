// Sacramento this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/sacramento-ca.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["95811", "95814"];
const A1 = ["95816", "95817", "95818", "95819"];
const A2 = ["95820", "95822", "95823", "95824", "95828", "95831", "95832"];
const A3 = ["95815", "95833", "95834", "95835", "95838"];
const A4 = ["95821", "95825", "95826", "95827", "95864"];
const A5 = ["95605", "95691"];
const A6 = ["95630", "95661", "95678", "95747"];
export default {
  base: "/christmas-events/sacramento-ca",
  guide: "/california-events/sacramento/best-christmas-activities",
  stay22: { lat: "38.5816", lng: "-121.4944", v: "Old Sacramento", c: "sacramento-this-weekend-map" },
  short: "Sacramento",
  // Dec 7 2026, Search Console (last 90 days): "polar express sacramento" (7,220, 30 clicks), "polar express sacramento 2026 tickets" (1,486), "polar express train ride sacramento" (1,355), "christmas events sacramento 2026" (338, 11 clicks), "winter wonderland sacramento" (324)
  demand: /polar express|ice rink|winter wonderland|theatre of lights|nutcracker|imaginarium|tree lighting|christmas carol/i,
  // Sacramento by ZIP (the guide's Events, Dec 7: Downtown and Old Sacramento 13 with the 11 that have no ZIP, North Sacramento and Cal Expo 7, South Sacramento 5, Midtown and East Sacramento 3, Arden and the East 2, Folsom 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "sacramento" ? "Downtown and Old Sacramento" : /natomas/.test(l) ? "North Sacramento and Cal Expo" : /arden|carmichael/.test(l) ? "Arden and the East" : /west sacramento/.test(l) ? "West Sacramento" : /folsom|roseville/.test(l) ? "Folsom and Roseville" : "Beyond Sacramento";
    if (A0.includes(z)) return "Downtown and Old Sacramento";
    if (A1.includes(z)) return "Midtown and East Sacramento";
    if (A2.includes(z)) return "South Sacramento";
    if (A3.includes(z)) return "North Sacramento and Cal Expo";
    if (A4.includes(z)) return "Arden and the East";
    if (A5.includes(z)) return "West Sacramento";
    if (A6.includes(z)) return "Folsom and Roseville";
    return "Beyond Sacramento"; },
  order: ["Downtown and Old Sacramento", "Midtown and East Sacramento", "South Sacramento", "North Sacramento and Cal Expo", "Arden and the East", "West Sacramento", "Folsom and Roseville", "Beyond Sacramento"],
  unit: "area",
  // r 0.4 reaches Folsom, Roseville and West Sacramento; metro "sacramento" is a TR_METROS page
  hub: "sacramento-ca", lat: 38.5816, lng: -121.4944, r: 0.4, city: "Sacramento", metro: "sacramento", state: "/christmas-events/california",
  hood: (pc, area) => area,
  intro: [`In Sacramento, Christmas starts at the railroad: the Polar Express leaves from Old Sacramento, a few steps from the paddlewheeler where Santa serves breakfast. We're Matt and Kelsey Cecil, and we keep track of the capital's Christmas calendar for families, from the downtown ice rink and Holidays on K Street to the Theatre of Lights' show on the Old Sacramento boardwalk, the Imaginarium at Cal Expo and light rides at the car museum. Every Saturday and Sunday listing is below, grouped by neighborhood, with hours, ticket prices and the weekend's weather.`,
    `With kids, we'd give one day to Old Sacramento for the Polar Express and the Theatre of Lights, and the other to the ice rink and a museum visit, maybe the dinosaurs at Koobs. When grandparents come too, the day plans below keep each day downtown or out at Cal Expo rather than both. Kids at home? A Christmas Carol or the Nutcracker downtown and dinner on K Street fill the evening; the Polar Express is the first thing to sell out, so book it before planning anything else.`],
  stay: { "Downtown and Old Sacramento": "Old Sacramento, Sacramento", "Midtown and East Sacramento": "Midtown, Sacramento", "South Sacramento": "Pocket, Sacramento", "North Sacramento and Cal Expo": "Natomas, Sacramento", "Arden and the East": "Arden-Arcade, California", "West Sacramento": "West Sacramento, California", "Folsom and Roseville": "Folsom, California", "Beyond Sacramento": "Davis, California" },
  stayCity: "Sacramento, California",
  landmark: { name: "the Polar Express in Sacramento", re: /polar express/i, main: /polar express train ride/i, tip: "It sells out before anything else in town, so with kids we would book the earliest evening ride, come in pajamas and get to Old Sacramento early to park" },
  around: `Getting around: SacRT light rail runs into downtown from Folsom, the airport side and South Sacramento, and Old Sacramento, the rink and K Street are close enough to walk. Cal Expo, Natomas and Arden are short drives, and Old Sacramento's garages fill on Polar Express nights. Check <a href="https://www.sacrt.com/" rel="noopener">SacRT</a> before you set out.`
};
