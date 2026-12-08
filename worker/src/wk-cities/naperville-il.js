// Naperville this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/naperville-il.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["60540", "60563"];
const A1 = ["60564", "60565"];
const A2 = ["60187", "60189", "60532"];
const A3 = ["60440", "60490", "60544", "60586"];
const A4 = ["60502", "60504", "60505", "60506"];
const A5 = ["60513", "60521", "60527"];
export default {
  base: "/christmas-events/naperville-il",
  guide: "/illinois-events/naperville/best-christmas-activities",
  stay22: { lat: "41.7508", lng: "-88.1535", v: "Downtown Naperville", c: "naperville-this-weekend-map" },
  short: "Naperville",
  // Dec 7 2026, Search Console (last 90 days): "naperville christmas" (29), "christmas activities naperville" (11), "naperville christmas activities" (8), "christmas in naperville il" (7), "breakfast with santa naperville" (2, 1 click)
  demand: /naper lights|holly jolly|trolley|cantigny|brookfield|illumination|santa's naperville workshop/i,
  // Naperville by ZIP (the guide's Events, Dec 7: Downtown Naperville and Naper Settlement 9, South Naperville 1, Bolingbrook 3, Brookfield 2, Wheaton 1, Lisle 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "naperville" ? "Downtown and Naper Settlement" : /lisle|wheaton/.test(l) ? "Lisle and Wheaton" : /bolingbrook|plainfield/.test(l) ? "Bolingbrook and Plainfield" : /aurora/.test(l) ? "Aurora" : /brookfield/.test(l) ? "Brookfield and the East" : "Beyond Naperville";
    if (A0.includes(z)) return "Downtown and Naper Settlement";
    if (A1.includes(z)) return "South Naperville";
    if (A2.includes(z)) return "Lisle and Wheaton";
    if (A3.includes(z)) return "Bolingbrook and Plainfield";
    if (A4.includes(z)) return "Aurora";
    if (A5.includes(z)) return "Brookfield and the East";
    return "Beyond Naperville"; },
  order: ["Downtown and Naper Settlement", "South Naperville", "Lisle and Wheaton", "Bolingbrook and Plainfield", "Aurora", "Brookfield and the East", "Beyond Naperville"],
  unit: "area",
  // r 0.25 reaches Wheaton, Lisle and Brookfield; metro "chicago" is the TR_METROS page for the area
  hub: "naperville-il", lat: 41.7508, lng: -88.1535, r: 0.25, city: "Naperville", metro: "chicago", state: "/christmas-events/illinois",
  hood: (pc, area) => area,
  intro: [`Naperville spends December along its Riverwalk, where downtown lights up for the holidays and Naper Settlement turns into Holly Jolly Days, and we're Matt and Kelsey Cecil, two parents who sort the western suburbs' holiday listings for families. A trolley runs holiday lights tours through the neighborhoods, Naper Lights glows after dark, Santa's Naperville Workshop and holiday teas fill downtown, and the park district throws a gingerbread hunt, while Cantigny in Wheaton holds Marvelous Christmas Sundays, Lisle lights its Illumination tree walk, Brookfield Zoo hosts its holiday light nights and Bolingbrook's library adds cocoa and crafts. All of it is below, with times, prices and weather.`,
    `With kids, we'd spend a morning at Naper Settlement and walk the Riverwalk downtown, ride the trolley lights tour at dusk, and drive to Brookfield Zoo or Cantigny on the second day. With grandparents in the group, the day plans below keep each day in Naperville or in one nearby suburb. For a night out, a holiday tea or dinner on Washington Street and the lit Riverwalk make a good evening; the trolley tours sell out on weekends.`],
  stay: { "Downtown and Naper Settlement": "Downtown Naperville, Naperville", "South Naperville": "Naperville, Illinois", "Lisle and Wheaton": "Lisle, Illinois", "Bolingbrook and Plainfield": "Bolingbrook, Illinois", "Aurora": "Aurora, Illinois", "Brookfield and the East": "Oak Brook, Illinois", "Beyond Naperville": "Oak Brook, Illinois" },
  stayCity: "Naperville, Illinois",
  landmark: { name: "the Naperville Trolley Holiday Lights Tour", re: /trolley holiday lights/i, main: /naperville trolley/i, tip: "The tours sell out on weekends, so with kids we would book an early one and eat downtown before boarding" },
  around: `Getting around: Metra's BNSF line stops at downtown Naperville, a short walk from the Riverwalk, Naper Settlement and Washington Street, and continues east to Lisle and Chicago. South Naperville and Bolingbrook are fifteen minutes south on Route 59 and I-55, Cantigny in Wheaton is about twenty minutes north, and Brookfield Zoo is about thirty minutes east on I-88 and I-294. Check <a href="https://www.pacebus.com/" rel="noopener">Pace</a> buses before you set out, and dress for the wind.`
};
