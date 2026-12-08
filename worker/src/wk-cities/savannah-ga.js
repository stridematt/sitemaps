// Savannah this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/savannah-ga.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["31401"];
const A1 = ["31404", "31405", "31406", "31419"];
const A2 = ["31407", "31408", "31415"];
const A3 = ["31328", "31410", "31411"];
const A4 = ["31322", "31324"];
export default {
  base: "/christmas-events/savannah-ga",
  guide: "/georgia-events/savannah/best-christmas-activities",
  stay22: { lat: "32.0809", lng: "-81.0912", v: "the Historic District", c: "savannah-this-weekend-map" },
  short: "Savannah",
  // Dec 7 2026, Search Console (last 90 days): "savannah christmas parade 2026" (267), "savannah tree lighting 2026" (204), "boat parade savannah" (31), "savannah santa train" (13)
  demand: /santa train|street parade|parade of lights|tree lighting|wild lights|christmas market|festival of trees/i,
  // Savannah by ZIP (the guide's Events, Dec 7: the Historic District and River Street 16 with the one that has no ZIP, Pooler 2, Tybee and the islands 3, the Southside and the West 2)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "savannah" ? "The Historic District and River Street" : /garden city|port wentworth/.test(l) ? "West Savannah and Garden City" : /tybee|wilmington island|skidaway/.test(l) ? "Tybee and the Islands" : /pooler|richmond hill/.test(l) ? "Pooler and Richmond Hill" : "Beyond Savannah";
    if (A0.includes(z)) return "The Historic District and River Street";
    if (A1.includes(z)) return "Midtown and the Southside";
    if (A2.includes(z)) return "West Savannah and Garden City";
    if (A3.includes(z)) return "Tybee and the Islands";
    if (A4.includes(z)) return "Pooler and Richmond Hill";
    return "Beyond Savannah"; },
  order: ["The Historic District and River Street", "Midtown and the Southside", "West Savannah and Garden City", "Tybee and the Islands", "Pooler and Richmond Hill", "Beyond Savannah"],
  unit: "area",
  // r 0.35 reaches Pooler, Richmond Hill and Tybee. metro "savannah" has no TR_METROS page on purpose: 2 Christmas train rides within 100 miles this season, under TR_METRO_MIN
  hub: "savannah-ga", lat: 32.0809, lng: -81.0912, r: 0.35, city: "Savannah", metro: "savannah", state: "/christmas-events/georgia",
  hood: (pc, area) => area,
  intro: [`Savannah's squares get wreaths on every lamppost in December, and we're Matt and Kelsey Cecil, a husband and wife who go through the city's Christmas calendar to pull out what works for families. Most of it sits within walking distance of River Street: the Santa Train at the old railroad shops, the lighted street parade, the Festival of Trees, maritime parties at Ships of the Sea and a Christmas market by the river, with Oatland Island's lit trail, Pooler's ice rink and Tybee's parade a short drive out. The weekend is listed below by area, each with its time, price and forecast.`,
    `With kids, we would plan one day on foot in the Historic District, with the Santa Train in the morning and the Davenport House or Ships of the Sea after lunch, and give the other evening to Wild Lights on Oatland Island. With grandparents along, the day plans below keep the walking to a few squares at a time. For a night without the kids, a riverfront dinner after the market works well; the Santa Train's weekend times are the first to go.`],
  stay: { "The Historic District and River Street": "Historic District, Savannah", "Midtown and the Southside": "Midtown, Savannah", "West Savannah and Garden City": "Savannah, Georgia", "Tybee and the Islands": "Tybee Island, Georgia", "Pooler and Richmond Hill": "Pooler, Georgia", "Beyond Savannah": "Richmond Hill, Georgia" },
  stayCity: "Savannah, Georgia",
  landmark: { name: "the Savannah Santa Train", re: /santa train/i, main: /savannah santa train/i, tip: "The rides are short and the weekend times go quickly, so with kids we would book the first morning ride and walk to River Street after" },
  around: `Getting around: the Historic District is best on foot, and Chatham Area Transit runs the free DOT shuttle around the squares and the ferry across the river. Oatland Island, Pooler and Tybee are a drive, and the Tybee road slows on parade nights. Check <a href="https://www.catchacat.org/" rel="noopener">Chatham Area Transit</a> before you set out, and plan to park once and walk downtown.`
};
