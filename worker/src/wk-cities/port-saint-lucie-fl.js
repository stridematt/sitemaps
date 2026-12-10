// Port St. Lucie this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/port-saint-lucie-fl.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["34952", "34983"];
const A1 = ["34984", "34986", "34987", "34953"];
const A2 = ["34946", "34947", "34949", "34950", "34951", "34981", "34982"];
const A3 = ["34957", "34994", "34996", "34997"];
export default {
  base: "/christmas-events/port-saint-lucie-fl",
  guide: "/florida-events/port-saint-lucie/best-christmas-activities",
  stay22: { lat: "27.2730", lng: "-80.3582", v: "Port St. Lucie", c: "port-saint-lucie-this-weekend-map" },
  short: "Port St. Lucie",
  // Dec 7 2026, Search Console (last 90 days): few Port St. Lucie searches reach us yet, so the names follow the guide: PSLinLights at The Port District, the Garden of Lights at Heathcote Botanical Gardens, the Sunrise Theatre's Nutcracker
  demand: /pslinlights|garden of lights|boat parade|nutcracker|cirque musica|christmas at the museum|winter wonderland/i,
  // Port St. Lucie by ZIP (the guide's Events, Dec 7: The Port District and the East 5, St. Lucie West and Tradition 3 (one with no ZIP), Fort Pierce 8 with the boat parade's no ZIP, Treasure Coast fairs 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "port st. lucie" ? "The Port District and the East Side" : /tradition/.test(l) ? "St. Lucie West and Tradition" : /fort pierce/.test(l) ? "Fort Pierce" : /stuart|jensen beach/.test(l) ? "Stuart and Jensen Beach" : "Beyond Port St. Lucie";
    if (A0.includes(z)) return "The Port District and the East Side";
    if (A1.includes(z)) return "St. Lucie West and Tradition";
    if (A2.includes(z)) return "Fort Pierce";
    if (A3.includes(z)) return "Stuart and Jensen Beach";
    if (["34945", "34946", "34947", "34949", "34950", "34951", "34981", "34982"].includes(z)) return "Fort Pierce";   // Dec 10 2026, Florida finish
    if (["34990", "34991"].includes(z)) return "Stuart and Jensen Beach";   // Palm City
    return "Beyond Port St. Lucie"; },
  order: ["The Port District and the East Side", "St. Lucie West and Tradition", "Fort Pierce", "Stuart and Jensen Beach", "Beyond Port St. Lucie"],
  unit: "area",
  // r 0.3 reaches Fort Pierce and Stuart. metro "port-saint-lucie" has no TR_METROS page on purpose: 2 Christmas train rides within 100 miles this season, under TR_METRO_MIN
  hub: "port-saint-lucie-fl", lat: 27.273, lng: -80.3582, r: 0.5, // Dec 8 2026 audit: 0.3 reached no FareHarbor offer; 0.5 reaches the Jupiter holiday cruises and Vero Beach
  city: "Port St. Lucie", metro: "port-saint-lucie", state: "/christmas-events/florida",
  hood: (pc, area) => area,
  intro: [`Port St. Lucie's Christmas runs along the St. Lucie River, where The Port District hangs PSLinLights, and we're Matt and Kelsey Cecil, a husband and wife who sort the Treasure Coast's December listings for families each year. The city's community centers hold a Winter Wonderland and pancakes with Santa, the historical museum puts on Christmas at the Museum, Noche Buena brings a Latin Christmas Eve celebration, and up in Fort Pierce the Sunrise Theatre stages the Nutcracker and Cirque Musica, Heathcote Botanical Gardens glows with its Garden of Lights and the boats light up for the county's Christmas boat parade. The weekend is listed below by area, with times, prices and weather.`,
    `With kids, we'd spend an afternoon at a community center Santa event and walk PSLinLights after dark, then drive up to Fort Pierce for Heathcote's lights and a show at the Sunrise the next day. If grandparents are joining, the day plans below keep each day in Port St. Lucie or in Fort Pierce. Without the kids, the Nutcracker at the Sunrise and dinner along the downtown Fort Pierce waterfront make a good night; the theater's weekend seats go first.`],
  stay: { "The Port District and the East Side": "Port St. Lucie, Florida", "St. Lucie West and Tradition": "St. Lucie West, Port St. Lucie", "Fort Pierce": "Fort Pierce, Florida", "Stuart and Jensen Beach": "Stuart, Florida", "Beyond Port St. Lucie": "Vero Beach, Florida" },
  stayCity: "Port St. Lucie, Florida",
  landmark: { name: "PSLinLights at The Port District", re: /pslinlights/i, main: /pslinlights at the port/i, tip: "It's along the river walk, and weekend evenings are busiest, so with kids we would go right after sunset and bring bug spray" },
  around: `Getting around: Port St. Lucie is a driving city. The Port District and the river walk are on the east side off Port St. Lucie Boulevard, St. Lucie West and Tradition are about fifteen minutes west along I-95, and downtown Fort Pierce, with the Sunrise Theatre and Heathcote Botanical Gardens, is about twenty minutes north on US 1. Area Regional Transit buses run the main corridors, and Florida evenings are mild, so outdoor lights are comfortable most nights.`
};
