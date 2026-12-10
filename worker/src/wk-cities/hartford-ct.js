// Hartford this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/hartford-ct.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["06103", "06105"];
const A1 = ["06106", "06112", "06114", "06120"];
const A2 = ["06107", "06110", "06111", "06117", "06119"];
const A3 = ["06032", "06070", "06092"];
const A4 = ["06040", "06108", "06118"];
const A5 = ["06088", "06095"];
// Dec 10 2026 (Connecticut state autopilot, docs/connecticut-regions.md): Glastonbury and Somers events moved onto the guide
const A6 = ["06033", "06071"];
export default {
  base: "/christmas-events/hartford-ct",
  guide: "/connecticut-events/hartford/best-christmas-activities",
  stay22: { lat: "41.7658", lng: "-72.6734", v: "Downtown Hartford", c: "hartford-this-weekend-map" },
  short: "Hartford",
  // Dec 8 2026, Search Console: White River Junction's Hartford, Vermont runs a Polar Express ("hartford vt polar express 2026" 27) and Hartford, Wisconsin shows up too, so titles and descriptions say Hartford, CT
  seo: "Hartford, CT",
  // Dec 7 2026, Search Console (last 90 days): "hartford polar express" (17), "a christmas carol hartford stage" (6), "festival of trees hartford ct", "hartford christmas fair 2026"; most of the region's demand is for trains (15 Christmas train rides within 100 miles)
  demand: /magic of lights|glow gardens|winterfest|festival of trees|nutcracker|christmas carol|tunnel of lights|candlelight/i,
  // Hartford by ZIP (the guide's Events, Dec 7: Downtown and Bushnell Park 8, South and North Hartford 3, West Hartford and Newington 4, Manchester and East Hartford 3 with the one that has no ZIP, Farmington and Simsbury 2, East Windsor 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "hartford" ? "Downtown and Bushnell Park" : /west hartford|newington/.test(l) ? "West Hartford and Newington" : /farmington|simsbury/.test(l) ? "Farmington and Simsbury" : /east hartford|manchester/.test(l) ? "East Hartford and Manchester" : /windsor/.test(l) ? "Windsor and East Windsor" : /glastonbury|somers/.test(l) ? "Glastonbury and Somers" : "Beyond Hartford";
    if (A0.includes(z)) return "Downtown and Bushnell Park";
    if (A1.includes(z)) return "South and North Hartford";
    if (A2.includes(z)) return "West Hartford and Newington";
    if (A3.includes(z)) return "Farmington and Simsbury";
    if (A4.includes(z)) return "East Hartford and Manchester";
    if (A5.includes(z)) return "Windsor and East Windsor";
    if (A6.includes(z)) return "Glastonbury and Somers";
    return "Beyond Hartford"; },
  order: ["Downtown and Bushnell Park", "South and North Hartford", "West Hartford and Newington", "Farmington and Simsbury", "East Hartford and Manchester", "Windsor and East Windsor", "Glastonbury and Somers", "Beyond Hartford"],
  unit: "area",
  // r 0.25 reaches Farmington, Simsbury and East Windsor. metro "hartford": 15 Christmas train rides run within 100 miles this season, enough for a metro train page, but there is no TR_METROS entry yet (a trains.js PR)
  hub: "hartford-ct", lat: 41.7658, lng: -72.6734, r: 0.25, city: "Hartford", metro: "hartford", state: "/christmas-events/connecticut",
  hood: (pc, area) => area,
  intro: [`Hartford's Christmas gathers around Bushnell Park, where Winterfest puts a free skating rink beside the Capitol, and we're Matt and Kelsey Cecil, the parents who go through central Connecticut's December listings each year for families. Downtown, the Wadsworth hosts its Festival of Trees and Traditions, Winterfair fills the streets with a holiday market, Glow Gardens lights up and Hartford Stage plays A Christmas Carol, while East Hartford hosts a big drive-through light show, East Windsor runs a tunnel of lights and Farmington's Stanley-Whitman House gives candlelight tours. All of the weekend is below by area, with times, prices and weather.`,
    `With kids, we'd skate at Bushnell Park and see the Wadsworth's trees by day, take the drive-through lights in East Hartford after dark, and give the second morning to Santa at Wickham Park or a farm visit in Simsbury. With grandparents along, the day plans below keep each day in the city or on one side of the river. For a night out, Hartford Stage's A Christmas Carol and dinner downtown make the evening; the Bushnell's Nutcracker and the East Hartford light show's Saturday slots go first.`],
  stay: { "Downtown and Bushnell Park": "Downtown Hartford, Hartford", "South and North Hartford": "Hartford, Connecticut", "West Hartford and Newington": "West Hartford, Connecticut", "Farmington and Simsbury": "Farmington, Connecticut", "East Hartford and Manchester": "Manchester, Connecticut", "Windsor and East Windsor": "Windsor, Connecticut", "Glastonbury and Somers": "Glastonbury, Connecticut", "Beyond Hartford": "Glastonbury, Connecticut" },
  stayCity: "Hartford, Connecticut",
  landmark: { name: "Magic of Lights in East Hartford", re: /magic of lights/i, main: /magic of lights/i, tip: "It's a drive-through, and Saturday nights back up toward the highway, so with kids we would go on a Sunday or right at opening" },
  around: `Getting around: downtown Hartford is compact, with Bushnell Park, the Capitol, the Wadsworth and Hartford Stage all within a few blocks, and CTfastrak buses run west to New Britain. West Hartford Center and Westfarms are about ten minutes west, East Hartford is just across the Connecticut River, Manchester's Wickham Park is fifteen minutes east, and Farmington and Simsbury are twenty minutes west. Check <a href="https://www.cttransit.com/" rel="noopener">CTtransit</a> before you set out.`
};
