// Stockton this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/stockton-ca.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["95202", "95203", "95204", "95205"];
const A1 = ["95207", "95209", "95210", "95219"];
const A2 = ["95206"];
const A3 = ["95240", "95242"];
const A4 = ["95336", "95337", "95366"];
export default {
  base: "/christmas-events/stockton-ca",
  guide: "/california-events/stockton/best-christmas-activities",
  stay22: { lat: "37.9577", lng: "-121.2908", v: "Downtown Stockton", c: "stockton-this-weekend-map" },
  short: "Stockton",
  // Dec 7 2026, Search Console (last 90 days): "stockton christmas events" (29), "christmas events stockton" (22), "stockton boat parade" (15) and "boat parade stockton ca" (13), neither on the guide yet; "stockton christmas parade" (10)
  demand: /snowfall|chug-a-bug|santa sunday|christmas stroll|light parade|nutcracker|white christmas/i,
  // Stockton by ZIP (the guide's Events, Dec 7: Lincoln Center and the North 8 with the 2 that have no ZIP, Downtown and the Miracle Mile 3, Ripon, Manteca and Lodi 3 with the 2 that have no ZIP)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "stockton" ? "Downtown and the Miracle Mile" : /lodi/.test(l) ? "Lodi" : /manteca|ripon/.test(l) ? "Manteca and Ripon" : "Beyond Stockton";
    if (A0.includes(z)) return "Downtown and the Miracle Mile";
    if (A1.includes(z)) return "Lincoln Center and North Stockton";
    if (A2.includes(z)) return "South Stockton";
    if (A3.includes(z)) return "Lodi";
    if (A4.includes(z)) return "Manteca and Ripon";
    return "Beyond Stockton"; },
  order: ["Downtown and the Miracle Mile", "Lincoln Center and North Stockton", "South Stockton", "Lodi", "Manteca and Ripon", "Beyond Stockton"],
  unit: "area",
  // r 0.3 reaches Lodi, Manteca and Ripon. metro "sacramento" is the TR_METROS page for the Central Valley north of Modesto: 9 Christmas train rides within 100 miles
  hub: "stockton-ca", lat: 37.9577, lng: -121.2908, r: 0.3, city: "Stockton", metro: "sacramento", state: "/christmas-events/california",
  hood: (pc, area) => area,
  intro: [`Stockton's Christmas centers on Lincoln Center, where snow falls on the brick walk every evening and Santa rides the little Chug-a-Bug train, and we're Matt and Kelsey Cecil, two parents who keep track of San Joaquin County's December listings for families. Downtown, the Haggin Museum holds Santa Sunday and a downtown theater screens White Christmas, while the library branches host Mrs. Claus for cookies and storytime, Oak Farm Vineyards in Lodi lights up for its Christmas Stroll, Ripon holds its lighted parade and Manteca stages a Nutcracker. Every weekend event is listed below by area, with times, prices and the weather.`,
    `With kids, we'd spend a late afternoon at Lincoln Center for the snowfall and the Chug-a-Bug train, then save the second day for Santa at the Haggin and a drive out to Oak Farm for the lights. With grandparents along, the day plans below keep each day in Stockton or in Lodi, since the farm is about twenty minutes north. On a night out without the kids, a classic film downtown and dinner on the Miracle Mile make the evening; the Christmas Stroll's family nights sell first.`],
  stay: { "Downtown and the Miracle Mile": "Downtown Stockton, Stockton", "Lincoln Center and North Stockton": "Lincoln Village, Stockton", "South Stockton": "Stockton, California", "Lodi": "Lodi, California", "Manteca and Ripon": "Manteca, California", "Beyond Stockton": "Tracy, California" },
  stayCity: "Stockton, California",
  landmark: { name: "the daily snowfall at Lincoln Center", re: /snowfall/i, main: /daily snowfall/i, tip: "The snow falls at set times in the evening, so with kids we would arrive a few minutes early and stand near the middle of the brick walk" },
  around: `Getting around: Stockton is a driving city. Lincoln Center sits on Pacific Avenue in North Stockton, about ten minutes from the Miracle Mile, the Haggin Museum is in Victory Park west of the Miracle Mile, and downtown's theaters are near the waterfront. Lodi and Oak Farm Vineyards are about twenty minutes north on Highway 99, and Manteca and Ripon are twenty to thirty minutes south. RTD buses run the main corridors. Stockton's waterfront and Weber Point sit at the head of the Deep Water Channel downtown, and the Miracle Mile on Pacific Avenue has old storefronts and small restaurants between downtown and Lincoln Center. Winter fog can roll in from the Delta after dark, so allow extra time on Highway 99. Pixie Woods, the children's park in Louis Park near the Deep Water Channel, and the Children's Museum of Stockton on the waterfront are good stops for younger kids, and the University of the Pacific campus on the north side has a lit tower and wide lawns for a short walk. Check <a href="https://sanjoaquinrtd.com/" rel="noopener">San Joaquin RTD</a> before you set out.`
};
