// Albuquerque this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/albuquerque-nm.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["87102", "87104"];
const A1 = ["87106", "87108"];
const A2 = ["87109", "87110", "87111", "87112", "87113", "87122", "87123"];
const A3 = ["87105", "87107", "87114", "87120", "87121"];
// Dec 10 2026 (New Mexico state autopilot, docs/new-mexico-regions.md): the suburb town pages now go to this guide
const A4 = ["87124", "87144", "87048", "87004"];
const A5 = ["87031", "87002", "87015", "87068", "87042"];
export default {
  base: "/christmas-events/albuquerque-nm",
  guide: "/new-mexico-events/albuquerque/best-christmas-activities",
  stay22: { lat: "35.0961", lng: "-106.6697", v: "Old Town Albuquerque", c: "albuquerque-this-weekend-map" },
  short: "Albuquerque",
  // Dec 7 2026, Search Console (last 90 days): "polar express albuquerque" (204, 18 clicks), "albuquerque luminaria tour" (44 and "abq luminaria tour" 28), "albuquerque twinkle light parade" (38), "albuquerque christmas parade" (37)
  demand: /polar express|luminaria|twinkle light parade|river of lights|christmas parade|trolley of lights|holiday express/i,
  // Albuquerque by ZIP (the guide's Events, Dec 7: Downtown and Old Town 13, Nob Hill and the University 5, the Northeast Heights 4, Santa Fe 4, the Westside and North Valley 2, Beyond 2)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "albuquerque" ? "Downtown and Old Town" : /rio rancho/.test(l) ? "The Westside and North Valley" : /santa fe|lamy/.test(l) ? "Santa Fe" : "Beyond Albuquerque";
    if (A0.includes(z)) return "Downtown and Old Town";
    if (A1.includes(z)) return "Nob Hill and the University";
    if (A2.includes(z)) return "The Northeast Heights";
    if (A3.includes(z)) return "The Westside and North Valley";
    if (A4.includes(z)) return "Rio Rancho, Corrales and Bernalillo";
    if (A5.includes(z)) return "Los Lunas, Belen and Edgewood";
    if (/^875\d\d$/.test(z)) return "Santa Fe";
    return "Beyond Albuquerque"; },
  order: ["Downtown and Old Town", "Nob Hill and the University", "The Northeast Heights", "The Westside and North Valley", "Santa Fe", "Rio Rancho, Corrales and Bernalillo", "Los Lunas, Belen and Edgewood", "Beyond Albuquerque"],
  unit: "area",
  // r 0.45 reaches Belen and Rio Rancho (Santa Fe is farther). metro "albuquerque" has no TR_METROS page on purpose: 1 Christmas train ride within 100 miles this season, under TR_METRO_MIN
  hub: "albuquerque-nm", lat: 35.0844, lng: -106.6504, r: 0.45, city: "Albuquerque", metro: "albuquerque", state: "/christmas-events/new-mexico",
  hood: (pc, area) => area,
  intro: [`We're Matt and Kelsey Cecil, and every December we sort through Albuquerque's Christmas calendar for families, where luminarias line the paths and the air smells like piñon smoke. The traditions here are New Mexico's own: River of Lights at the BioPark, a luminaria bus tour through the old neighborhoods, the Twinkle Light Parade on Route 66 and the farolitos around Old Town's plaza, with Santa Fe's Canyon Road an hour up the interstate. Below is everything we track for Saturday and Sunday, sorted by part of town, with start times, ticket prices and the forecast.`,
    `Our pick with kids: an afternoon of cookies and small shops in Old Town, then River of Lights after dark, and on the other day a museum, a Santa photo or the train ride north to Santa Fe. Bringing grandparents? The day plans below keep each day in Albuquerque or in Santa Fe, never both. Without the kids, a Mariachi Christmas concert and a slow loop around the lit plaza make a good evening; the BioPark's weekend tickets are the first to go.`],
  stay: { "Downtown and Old Town": "Old Town, Albuquerque", "Nob Hill and the University": "Nob Hill, Albuquerque", "The Northeast Heights": "Uptown, Albuquerque", "The Westside and North Valley": "North Valley, Albuquerque", "Santa Fe": "Santa Fe, New Mexico", "Rio Rancho, Corrales and Bernalillo": "Rio Rancho, New Mexico", "Los Lunas, Belen and Edgewood": "Los Lunas, New Mexico", "Beyond Albuquerque": "Rio Rancho, New Mexico" },
  stayCity: "Albuquerque, New Mexico",
  landmark: { name: "River of Lights at the BioPark", re: /river of lights/i, main: /river of lights/i, tip: "Weekend nights are the busiest time there, so with kids we would book the earliest entry and dress for a cold desert night" },
  around: `Getting around: Old Town, downtown and Nob Hill sit along Central Avenue, where ABQ RIDE's ART buses run every few minutes. The BioPark is a short drive from Old Town, and the Rail Runner train reaches Santa Fe. Check <a href="https://www.cabq.gov/transit" rel="noopener">ABQ RIDE</a> before you set out.`
};
