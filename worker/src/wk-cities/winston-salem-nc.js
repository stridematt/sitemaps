// Winston-Salem this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/winston-salem-nc.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["27101", "27127"];
const A1 = ["27104", "27106"];
const A2 = ["27103"];
const A3 = ["27012", "27023", "27040"];
const A4 = ["27045", "27051", "27105", "27107"];
const A5 = ["27284", "27285"];
export default {
  base: "/christmas-events/winston-salem-nc",
  guide: "/north-carolina-events/winston-salem/best-christmas-activities",
  stay22: { lat: "36.0999", lng: "-80.2442", v: "Downtown Winston-Salem", c: "winston-salem-this-weekend-map" },
  short: "Winston-Salem",
  // Dec 7 2026, Search Console (last 90 days): few Winston-Salem searches reach us yet, so the names follow the guide's best-known events: Tanglewood's Festival of Lights, Old Salem's candle tea and Christmas tours, Reynolda's Enchanted Christmas
  demand: /tanglewood|candle tea|old salem|enchanted christmas|christmasfest|santaboose|christmas parade/i,
  // Winston-Salem by ZIP (the guide's Events, Dec 7: Downtown and Old Salem 10 with the one that has no ZIP, Reynolda 5, Clemmons and Lewisville 5, the North and East 4, Kernersville 3, Hanes Mall and the Southwest 2)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "winston-salem" ? "Downtown and Old Salem" : /clemmons|lewisville|pfafftown/.test(l) ? "Clemmons and Lewisville" : /rural hall|walkertown/.test(l) ? "The North and East" : /kernersville/.test(l) ? "Kernersville" : "Beyond Winston-Salem";
    if (A0.includes(z)) return "Downtown and Old Salem";
    if (A1.includes(z)) return "Reynolda and the Northwest";
    if (A2.includes(z)) return "Hanes Mall and the Southwest";
    if (A3.includes(z)) return "Clemmons and Lewisville";
    if (A4.includes(z)) return "The North and East";
    if (A5.includes(z)) return "Kernersville";
    return "Beyond Winston-Salem"; },
  order: ["Downtown and Old Salem", "Reynolda and the Northwest", "Hanes Mall and the Southwest", "Clemmons and Lewisville", "The North and East", "Kernersville", "Beyond Winston-Salem"],
  unit: "area",
  // r 0.3 reaches Clemmons and Kernersville. metro "winston-salem": 5 Christmas train rides run within 100 miles this season, enough for a metro train page, but there is no TR_METROS entry yet (a trains.js PR), so the weekend page links the North Carolina trains page
  hub: "winston-salem-nc", lat: 36.0999, lng: -80.2442, r: 0.3, city: "Winston-Salem", metro: "winston-salem", state: "/christmas-events/north-carolina",
  hood: (pc, area) => area,
  intro: [`We're Matt and Kelsey Cecil, two parents who read through the Winston-Salem Christmas calendar every December, where the season still smells of beeswax candles and Moravian sugar cake. Old Salem's candle teas and evening tours, Reynolda's Enchanted Christmas in the Reynolds mansion and Tanglewood's drive-through Festival of Lights carry the city's traditions, with Clemmons, Lewisville and Kernersville adding parades and Yuletide nights. All of Saturday and Sunday is listed below by part of town, each event with its times, its cost and the forecast.`,
    `Our pick with kids: Old Salem's lantern-lit streets and a candle tea by day, and the drive through Tanglewood's lights after dark, with Reynolda's family workshops on the other day. With grandparents in the group, the day plans below keep each day downtown or out west by Clemmons, so the stops sit close together. Without the kids, a Christmas Carol downtown or Körner's Folly by candlelight makes the evening; Tanglewood's road in backs up on weekend nights, so go early.`],
  stay: { "Downtown and Old Salem": "Downtown Winston-Salem, Winston-Salem", "Reynolda and the Northwest": "Reynolda Village, Winston-Salem", "Hanes Mall and the Southwest": "Hanes Mall, Winston-Salem", "Clemmons and Lewisville": "Clemmons, North Carolina", "The North and East": "Winston-Salem, North Carolina", "Kernersville": "Kernersville, North Carolina", "Beyond Winston-Salem": "Greensboro, North Carolina" },
  stayCity: "Winston-Salem, North Carolina",
  landmark: { name: "Tanglewood's Festival of Lights", re: /tanglewood/i, main: /tanglewood festival of lights/i, tip: "It's a drive through the park, and the road in backs up on weekend nights, so with kids we would go early in the evening with snacks in the car" },
  around: `Getting around: downtown and Old Salem are a short walk apart, and WSTA buses run the main corridors. Reynolda, Tanglewood in Clemmons and Kernersville are a drive, and Tanglewood's entrance line can stretch onto the highway on Saturday nights. Check <a href="https://www.wstransit.com/" rel="noopener">WSTA</a> before you set out.`
};
