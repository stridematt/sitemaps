// Aurora this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/aurora-co.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["80010", "80011", "80045"];
const A1 = ["80019", "80022", "80249"];
const A2 = ["80012", "80014", "80017", "80247"];
const A3 = ["80013", "80015", "80016", "80018"];
const A4 = ["80111", "80112", "80231"];
export default {
  base: "/christmas-events/aurora-co",
  guide: "/colorado-events/aurora/best-christmas-activities",
  stay22: { lat: "39.7294", lng: "-104.8319", v: "Aurora", c: "aurora-this-weekend-map" },
  short: "Aurora",
  // Dec 8 2026, Search Console: most Aurora Christmas searches are for Aurora, Illinois ("aurora kris kringle market" 916, "chris kringle market aurora" 608), so titles and descriptions say Aurora, CO
  seo: "Aurora, CO",
  // Dec 7 2026, Search Console (last 90 days): "aurora christmas lights" (70), "aurora christmas parade 2026" (41), "aurora tree lighting 2026" (25), "aurora co christmas events" (18); the Kris Kringle searches are for Aurora, Illinois
  demand: /gaylord|ice!|tree lighting|delaney farm|cherry creek|christmas carol|santa/i,
  // Aurora by ZIP (the guide's Events, Dec 7: Gaylord Rockies and the Northeast 7, Original Aurora 5 with the one that has no ZIP, Southeast Aurora and Southlands 6, Central Aurora 3, Cherry Creek 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "aurora" ? "Original Aurora" : /greenwood village|centennial/.test(l) ? "Cherry Creek and the Southwest" : "Beyond Aurora";
    if (A0.includes(z)) return "Original Aurora";
    if (A1.includes(z)) return "Gaylord Rockies and the Northeast";
    if (A2.includes(z)) return "Central Aurora";
    if (A3.includes(z)) return "Southeast Aurora and Southlands";
    if (A4.includes(z)) return "Cherry Creek and the Southwest";
    return "Beyond Aurora"; },
  order: ["Original Aurora", "Gaylord Rockies and the Northeast", "Central Aurora", "Southeast Aurora and Southlands", "Cherry Creek and the Southwest", "Beyond Aurora"],
  unit: "area",
  // r 0.25 keeps the page to Aurora, Cherry Creek and the airport side. metro "denver" is the TR_METROS page for the Front Range: 6 Christmas train rides within 100 miles
  hub: "aurora-co", lat: 39.7294, lng: -104.8319, r: 0.25, city: "Aurora", metro: "denver", state: "/christmas-events/colorado",
  hood: (pc, area) => area,
  intro: [`Aurora's biggest Christmas event sits out by the airport, where Gaylord Rockies carves ICE and fills its atrium with character breakfasts, gingerbread and an Elf Training Academy, and we're Matt and Kelsey Cecil, two parents who sort the city's holiday listings for families each year. Closer in, the city lights its tree, the Aurora Fox stages a Christmas Carol as a live radio play, DeLaney Farm opens its barns, and libraries and rec centers host Santa visits in English, Spanish and ASL. The weekend is laid out below by part of town, with times, prices and the Front Range forecast.`,
    `Our split with kids: a morning craft or Santa visit at a rec center or library, then Gaylord Rockies in the late afternoon for ICE and the lights, and Cherry Creek State Park's party the next day. With grandparents along, the day plans below keep each day on one side of I-225. Without the kids, the Fox's radio play and dinner on East Colfax make a good night; Gaylord's weekend ICE tickets are the first to sell out.`],
  stay: { "Original Aurora": "Aurora, Colorado", "Gaylord Rockies and the Northeast": "Gaylord Rockies, Aurora", "Central Aurora": "Town Center at Aurora, Aurora", "Southeast Aurora and Southlands": "Southlands, Aurora", "Cherry Creek and the Southwest": "Greenwood Village, Colorado", "Beyond Aurora": "Denver, Colorado" },
  stayCity: "Aurora, Colorado",
  landmark: { name: "Christmas at Gaylord Rockies", re: /gaylord rockies/i, main: /christmas at gaylord rockies/i, tip: "Weekends are its busiest days, so with kids we would book ICE for the first time slot of the day and explore the atrium after" },
  around: `Getting around: RTD's R Line light rail runs north and south through Aurora, and the A Line to the airport stops near Gaylord Rockies, where a shuttle covers the rest. Cherry Creek State Park, Southlands and DeLaney Farm are drives, and I-225 slows on December weekend evenings. Check <a href="https://www.rtd-denver.com/" rel="noopener">RTD</a> before you set out.`
};
