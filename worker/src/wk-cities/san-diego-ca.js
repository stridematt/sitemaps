// San Diego this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/san-diego-ca.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const DOWNTOWN = ["92101", "92102"];
const OLDTOWN = ["92108", "92110"];
const BEACH = ["92106", "92107", "92109", "92118"];
const MIDCITY = ["92103", "92104", "92105", "92115", "92116"];
const SOUTHEAST = ["92113", "92114", "92139"];
const INLAND = ["92111", "92117", "92119", "92120", "92121", "92122", "92123", "92124", "92126", "92127", "92128", "92129", "92130", "92131"];
const SOUTH_BAY = ["91902", "91910", "91911", "91913", "91914", "91915", "91932", "91950", "92154", "92173"];   // Chula Vista, Bonita, National City, Imperial Beach, San Ysidro
const NORTH_COUNTY = /^920(0[789]|1[0-1]|2[4-9]|5[4-8]|6[459]|7[5-9]|8[1-4])$/;
export default {
  base: "/christmas-events/san-diego-ca",
  guide: "/california-events/san-diego/best-christmas-activities",
  stay22: { lat: "32.7157", lng: "-117.1611", v: "Downtown San Diego", c: "san-diego-this-weekend-map" },
  short: "San Diego",
  // Dec 7 2026, Search Console (last 90 days): "polar express san diego", "breakfast with santa san diego", "free
  // christmas events san diego", "parade of lights". They come right after the landmark in both descriptions
  demand: /polar express|breakfast with santa|parade of lights|december nights|jungle bells|nutcracker/i,
  // San Diego by ZIP (the guide's Events, Dec 7: Downtown 15 with the 4 that have no ZIP, Mission Bay and the beaches 9,
  // Old Town and Mission Valley 6, North Park and Mid City 6, Inland 6, South Bay 5, Southeast 4, North County 3)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "san diego" ? "Downtown and Balboa Park" : /chula vista|bonita|national city|imperial beach/.test(l) ? "South Bay" : /carlsbad|encinitas|escondido|oceanside|del mar|vista|san marcos/.test(l) ? "North County" : l === "coronado" ? "Mission Bay and the Beaches" : "Beyond San Diego";
    if (DOWNTOWN.includes(z)) return "Downtown and Balboa Park";
    if (OLDTOWN.includes(z)) return "Old Town and Mission Valley";
    if (BEACH.includes(z)) return "Mission Bay and the Beaches";
    if (MIDCITY.includes(z)) return "North Park and Mid City";
    if (SOUTHEAST.includes(z)) return "Southeast San Diego";
    if (INLAND.includes(z)) return "Inland San Diego";
    if (SOUTH_BAY.includes(z)) return "South Bay";
    if (NORTH_COUNTY.test(z)) return "North County";
    return "Beyond San Diego"; },
  order: ["Downtown and Balboa Park", "Old Town and Mission Valley", "Mission Bay and the Beaches", "North Park and Mid City", "Southeast San Diego", "Inland San Diego", "South Bay", "North County", "Beyond San Diego"],
  unit: "area",
  // r 0.4 reaches LEGOLAND and the Safari Park. metro "san-diego" has no TR_METROS page on purpose: 3 Christmas train
  // rides within 100 miles this season, under TR_METRO_MIN, so no thin metro page; the weekend page still lists them
  hub: "san-diego-ca", lat: 32.7157, lng: -117.1611, r: 0.4, city: "San Diego", metro: "san-diego", state: "/christmas-events/california",
  // Coronado and Point Loma apart from Mission Bay for day plans and hotels
  hood: (pc, area) => { const z = String(pc || "").slice(0, 5); if (area !== "Mission Bay and the Beaches") return area;
    return z === "92118" ? "Coronado" : z === "92106" ? "Point Loma and Liberty Station" : "Mission Bay and Pacific Beach"; },
  intro: [`We're Matt and Kelsey Cecil, and every December we read through San Diego's Christmas calendar looking for what's worth a trip with kids. Christmas here happens in shorts as often as sweaters: boat parades on the bay, snow play in a park, Santa at the rec center and a Nutcracker almost every weekend. This page lists every Christmas event we track in and around San Diego for Saturday and Sunday, with times, prices and the weather, so you can settle the weekend in a few minutes.`,
    `With kids, we would pair a morning at Balboa Park or Old Town with an evening on the water, and save LEGOLAND or the Safari Park for a full day of its own. If grandparents are joining, the day plans below pair stops that sit near each other, from Balboa Park to the bay. On a night with a sitter, a holiday show downtown or a harbor cruise to see the lights makes an easy evening for two; book the shows a few days ahead.`],
  stay: { "Downtown and Balboa Park": "Gaslamp Quarter, San Diego", "Old Town and Mission Valley": "Old Town, San Diego", "Mission Bay and Pacific Beach": "Mission Bay, San Diego",
    "Coronado": "Coronado, California", "Point Loma and Liberty Station": "Point Loma, San Diego", "Mission Bay and the Beaches": "Mission Bay, San Diego",
    "North Park and Mid City": "North Park, San Diego", "Southeast San Diego": "Downtown San Diego, San Diego", "Inland San Diego": "Mission Valley, San Diego",
    "South Bay": "Chula Vista, California", "North County": "Carlsbad, California", "Beyond San Diego": "Escondido, California" },
  stayCity: "San Diego, California",
  landmark: { name: "the San Diego Bay Parade of Lights", re: /parade of lights/i, main: /san diego bay parade of lights/i, tip: "It draws a crowd along the waterfront, so with kids we would get there early for a spot near the front and bring a blanket for the wait" },
  around: `Getting around: the Trolley runs from downtown to Old Town, Mission Valley and the border, and Balboa Park is a short ride or a long walk from the Gaslamp. The beaches, LEGOLAND and the Safari Park are easiest by car, and the Coaster train reaches the North County coast. Check <a href="https://www.sdmts.com/" rel="noopener">MTS</a> before you set out.`
};
