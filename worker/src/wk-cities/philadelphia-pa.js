// Philadelphia this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/philadelphia-pa.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const CORE = ["19102", "19103", "19106", "19107", "19109", "19110", "19123", "19147"];
const ART = ["19104", "19121", "19130", "19131", "19139", "19143"];
const NW = ["19118", "19119", "19128", "19138", "19144", "19150"];
// Bucks and Montgomery counties outside the 189 and 194 prefixes (Langhorne, Yardley, Bensalem, Abington, Jenkintown)
const BUCKS_MONT = ["19001", "19002", "19006", "19007", "19012", "19020", "19021", "19025", "19027", "19030", "19031", "19034", "19035", "19038", "19044", "19046", "19047", "19053", "19054", "19055", "19056", "19057", "19067", "19075", "19090", "19095", "19096"];
export default {
  base: "/christmas-events/philadelphia-pa",
  guide: "/pennsylvania-events/philadelphia/best-christmas-activities",
  stay22: { lat: "39.9526", lng: "-75.1652", v: "Center City Philadelphia", c: "philadelphia-this-weekend-map" },
  short: "Philly",
  // Dec 7 2026, Search Console: people type "philadelphia" (titles and descriptions), the body says Philly
  seo: "Philadelphia",
  // Dec 7 2026, Search Console (last 90 days): "christmas village", "luminature philadelphia zoo", "a philly holiday
  // spectacular", "polar express philadelphia", "nutcracker", "tree lighting"
  demand: /christmas village|luminature|holiday spectacular|polar express|nutcracker|tree lighting/i,
  // Philadelphia by ZIP (the guide's Events, Dec 7: Center City and Old City 9 with the 4 that have no ZIP, Delaware and
  // Chester Counties 6, Bucks and Montgomery Counties 5, Fairmount and University City 3, Chestnut Hill 2, Beyond 3)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "philadelphia" ? "Center City and Old City" : "Beyond Philadelphia";
    if (CORE.includes(z)) return "Center City and Old City";
    if (ART.includes(z)) return "Fairmount and University City";
    if (NW.includes(z)) return "Chestnut Hill and Northwest";
    if (/^191\d\d$/.test(z)) return "Elsewhere in Philadelphia";
    if (/^18(9\d\d)$/.test(z) || /^194\d\d$/.test(z) || BUCKS_MONT.includes(z)) return "Bucks and Montgomery Counties";
    if (/^19[03]\d\d$/.test(z)) return "Delaware and Chester Counties";
    return "Beyond Philadelphia"; },
  order: ["Center City and Old City", "Fairmount and University City", "Chestnut Hill and Northwest", "Elsewhere in Philadelphia", "Bucks and Montgomery Counties", "Delaware and Chester Counties", "Beyond Philadelphia"],
  unit: "area",
  // r 0.45 reaches Peddler's Village and Longwood; metro "philadelphia" is a TR_METROS page
  hub: "philadelphia-pa", lat: 39.9526, lng: -75.1652, r: 0.45, city: "Philadelphia", metro: "philadelphia", state: "/christmas-events/pennsylvania",
  // finer places for day plans and hotels
  hood: (pc, area) => { const z = String(pc || "").slice(0, 5);
    if (area === "Center City and Old City") return ["19106", "19123", "19147"].includes(z) ? "Old City and Society Hill" : "Center City";
    if (area === "Bucks and Montgomery Counties") return /^189/.test(z) || ["19007", "19020", "19047", "19053", "19054", "19055", "19056", "19057", "19067"].includes(z) ? "Bucks County" : "Montgomery County";
    if (area === "Delaware and Chester Counties") return /^193/.test(z) ? "Chester County" : "Delaware County";
    return area; },
  intro: [`We're Matt and Kelsey Cecil, two parents who go through Philadelphia's Christmas calendar every December so other families don't have to. Philly packs a lot into a few blocks, the Christmas Village by City Hall, the light show in Franklin Square and the rink on the river, and then the big gardens and farms wait out in the suburbs. This page lists every Christmas event we track in and around Philadelphia for Saturday and Sunday, with times, prices and the weather, so you can decide in one sitting.`,
    `With kids, we would spend one day in Center City on foot, the market, Franklin Square and a show, and save the drive to Longwood, Peddler's Village or Linvilla for the other. Planning with grandparents in tow? Each of the day plans below stays in one corner of the region, so the walking stays reasonable. For a night out without the kids, Boathouse Row lit up and a holiday show in Center City make an easy evening; timed tickets for the gardens go first.`],
  stay: { "Old City and Society Hill": "Old City, Philadelphia", "Center City": "Center City, Philadelphia", "Center City and Old City": "Center City, Philadelphia",
    "Fairmount and University City": "University City, Philadelphia", "Chestnut Hill and Northwest": "Chestnut Hill, Philadelphia", "Elsewhere in Philadelphia": "Fishtown, Philadelphia",
    "Bucks County": "New Hope, Pennsylvania", "Montgomery County": "King of Prussia, Pennsylvania", "Chester County": "West Chester, Pennsylvania",
    "Delaware County": "Media, Pennsylvania", "Beyond Philadelphia": "Cherry Hill, New Jersey" },
  stayCity: "Philadelphia, Pennsylvania",
  landmark: { name: "the Christmas Village by City Hall", re: /christmas village/i, main: /christmas village in philadelphia/i, tip: "Weekend afternoons are the busiest time there, so with kids we would go when it opens and walk to the Franklin Square light show after dark" },
  around: `Getting around: Center City, Old City and Franklin Square are close enough to walk, and the Market-Frankford and Broad Street lines cover the rest of the city. Regional Rail reaches Media, West Chester and the suburbs, while Longwood, Peddler's Village and Sesame Place are easiest by car. Check <a href="https://www.septa.org/" rel="noopener">SEPTA</a> before you set out.`
};
