// Detroit this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/detroit-mi.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const CORE = ["48201", "48202", "48207", "48216", "48226"];
const OAKLAND_T = /royal oak|rochester|lake orion|commerce|birmingham|troy|novi|ferndale|southfield|auburn hills|clarkston|pontiac/;
const MACOMB_T = /ray|sterling heights|warren|macomb|shelby|clinton township|mount clemens|utica/;
const WEST_T = /livonia|westland|northville|plymouth|canton|lincoln park|wyandotte|taylor|southgate|trenton/;
export default {
  base: "/christmas-events/detroit-mi",
  guide: "/michigan-events/detroit/best-christmas-activities",
  stay22: { lat: "42.3314", lng: "-83.0458", v: "Downtown Detroit", c: "detroit-this-weekend-map" },
  short: "Detroit",
  // Dec 7 2026, Search Console (last 90 days): "winter at the station detroit" (180), "polar express detroit" (75 and
  // 48), "detroit zoo wild lights", "noel night", "winter wonders"
  demand: /winter at the station|wild lights|greenfield village|polar express|winter wonders|nutcracker|noel night/i,
  // Detroit by ZIP (the guide's Events, Dec 7: Downtown, Midtown and Corktown 13, Detroit's neighborhoods 7, Oakland
  // County 5, Dearborn 4, Western Wayne and Downriver 4, Macomb 1, Ann Arbor 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "detroit" ? "Downtown, Midtown and Corktown" : l === "dearborn" ? "Dearborn" : OAKLAND_T.test(l) ? "Oakland County" : MACOMB_T.test(l) ? "Macomb County" : WEST_T.test(l) ? "Western Wayne and Downriver" : l === "ann arbor" ? "Ann Arbor" : "Beyond Detroit";
    if (CORE.includes(z)) return "Downtown, Midtown and Corktown";
    if (/^482\d\d$/.test(z)) return "Detroit Neighborhoods";
    if (/^4812[0-8]$/.test(z)) return "Dearborn";
    if (/^481(0[3-9]|1[0-8])$/.test(z)) return "Ann Arbor";
    if (/^48(1[3-9]\d|0[0-2]\d)$/.test(z) || WEST_T.test(l)) return "Western Wayne and Downriver";
    if (/^483\d\d$/.test(z) || ["48009", "48067", "48073", "48075", "48076", "48083", "48084", "48098", "48220", "48237"].includes(z) || OAKLAND_T.test(l)) return "Oakland County";
    if (/^480(3[5-9]|4[0-8]|8[0-2]|8[8-9]|9[0-6])$/.test(z) || MACOMB_T.test(l)) return "Macomb County";
    return "Beyond Detroit"; },
  order: ["Downtown, Midtown and Corktown", "Detroit Neighborhoods", "Dearborn", "Western Wayne and Downriver", "Oakland County", "Macomb County", "Ann Arbor", "Beyond Detroit"],
  unit: "area",
  // r 0.45 reaches Lake Orion and Ann Arbor's edge; metro "detroit" is a TR_METROS page
  hub: "detroit-mi", lat: 42.3314, lng: -83.0458, r: 0.45, city: "Detroit", metro: "detroit", state: "/christmas-events/michigan",
  hood: (pc, area) => { const z = String(pc || "").slice(0, 5); if (area !== "Downtown, Midtown and Corktown") return area;
    return z === "48216" ? "Corktown" : ["48201", "48202"].includes(z) ? "Midtown" : "Downtown Detroit"; },
  intro: [`We're Matt and Kelsey Cecil, two parents who work through the Detroit Christmas calendar every December so families can see the weekend in one place. Detroit's season has a strong center, Michigan Central's winter festival in Corktown, the rink and market downtown, Hudson's and the symphony, and then it spreads out to Greenfield Village, the zoo's lights in Royal Oak and the big drive-through shows in the suburbs. This page lists every Christmas event we track in and around Detroit for Saturday and Sunday, with times, prices and the weather.`,
    `With kids, we would keep one day in the city, a Santa visit at a branch library, the Station and a skate downtown, and give the other to Greenfield Village or Wild Lights. With grandparents coming along, the day plans below keep each day inside the city or in one suburb, never both. For a night with a sitter, the symphony's holiday concert or a walk through Holiday Nights is where we would start; Greenfield Village's evenings go first.`],
  stay: { "Downtown Detroit": "Downtown Detroit, Detroit", "Corktown": "Corktown, Detroit", "Midtown": "Midtown, Detroit", "Downtown, Midtown and Corktown": "Downtown Detroit, Detroit",
    "Detroit Neighborhoods": "Downtown Detroit, Detroit", "Dearborn": "Dearborn, Michigan", "Western Wayne and Downriver": "Livonia, Michigan", "Oakland County": "Royal Oak, Michigan",
    "Macomb County": "Sterling Heights, Michigan", "Ann Arbor": "Ann Arbor, Michigan", "Beyond Detroit": "Troy, Michigan" },
  stayCity: "Detroit, Michigan",
  landmark: { name: "Winter at the Station", re: /winter at the station/i, main: /winter at the station/i, tip: "Weekend afternoons are the busiest time there, so with kids we would go in the morning and walk over to Corktown for lunch" },
  around: `Getting around: the QLine streetcar runs up Woodward from downtown to Midtown and the People Mover loops downtown, so a city day needs little driving. Greenfield Village, the zoo in Royal Oak and the light shows in the suburbs are a drive, often a long one on a December weekend. Check <a href="https://detroitmi.gov/departments/detroit-department-transportation" rel="noopener">DDOT</a> before you set out.`
};
