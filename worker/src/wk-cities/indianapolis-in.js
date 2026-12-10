// Indianapolis this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/indianapolis-in.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const CORE = ["46202", "46204", "46225"];
const MIDTOWN = ["46205", "46208", "46220", "46228", "46240"];
const SOUTH = ["46107", "46203", "46217", "46227", "46237", "46259"];
const WEST = ["46214", "46222", "46224", "46241", "46254"];
const NORTH = ["46250", "46256", "46260", "46268", "46278"];
const HAMILTON = ["46032", "46033", "46037", "46038", "46060", "46062", "46074", "46077", "46280", "46290"];
const HAMILTON_T = /carmel|fishers|noblesville|westfield|zionsville/;
// Dec 10 2026 (Indiana state autopilot, docs/indiana-regions.md): the guide took in its west, south and east suburbs' events
const HENDRICKS_T = /avon|plainfield|brownsburg|danville/;
const SOUTHSUB_T = /greenwood|franklin|martinsville|mooresville/;
const EASTSUB_T = /greenfield|new palestine|shelbyville|lawrence/;
const subArea = (l) => HENDRICKS_T.test(l) ? "Avon, Plainfield and Hendricks County" : SOUTHSUB_T.test(l) ? "Greenwood, Franklin and Martinsville" : EASTSUB_T.test(l) ? "Greenfield, Lawrence and Shelbyville" : "";
export default {
  base: "/christmas-events/indianapolis-in",
  guide: "/indiana-events/indianapolis/best-christmas-activities",
  stay22: { lat: "39.7684", lng: "-86.1581", v: "Downtown Indianapolis", c: "indianapolis-this-weekend-map" },
  short: "Indianapolis",
  // Dec 7 2026, Search Console (last 90 days): "christmas at the zoo indianapolis", "circle of lights", "yuletide",
  // "breakfast with santa indianapolis zoo". They come right after the landmark in both descriptions
  demand: /christmas at the zoo|circle of lights|yuletide|breakfast with santa|jingle rails|winterlights/i,
  // Indianapolis by ZIP (the guide's Events, Dec 7: Midtown and Broad Ripple 10, Hamilton County 6, Downtown 5, the North
  // Side 3, Fountain Square and the South Side 3, the Zoo and the West Side 1, Beyond 2)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "indianapolis" ? "Downtown" : HAMILTON_T.test(l) ? "Carmel, Fishers and Hamilton County" : subArea(l) || "Beyond Indianapolis";
    if (CORE.includes(z)) return "Downtown";
    if (MIDTOWN.includes(z)) return "Midtown and Broad Ripple";
    if (SOUTH.includes(z)) return "Fountain Square and the South Side";
    if (WEST.includes(z)) return "The Zoo and the West Side";
    if (NORTH.includes(z)) return "The North Side";
    if (HAMILTON.includes(z) || HAMILTON_T.test(l)) return "Carmel, Fishers and Hamilton County";
    return subArea(l) || "Beyond Indianapolis"; },
  order: ["Downtown", "Midtown and Broad Ripple", "Fountain Square and the South Side", "The Zoo and the West Side", "The North Side", "Carmel, Fishers and Hamilton County", "Avon, Plainfield and Hendricks County", "Greenwood, Franklin and Martinsville", "Greenfield, Lawrence and Shelbyville", "Beyond Indianapolis"],
  unit: "area",
  // r 0.35 reaches Noblesville, Danville and Shelbyville. metro "indianapolis" has no TR_METROS page on purpose: 3
  // Christmas train rides within 100 miles this season, under TR_METRO_MIN, so no thin metro page; the page still lists them
  hub: "indianapolis-in", lat: 39.7684, lng: -86.1581, r: 0.35, city: "Indianapolis", metro: "indianapolis", state: "/christmas-events/indiana",
  hood: (pc, area) => { const z = String(pc || "").slice(0, 5); if (area !== "Carmel, Fishers and Hamilton County") return area;
    return ["46032", "46033", "46280", "46290", "46074", "46077"].includes(z) ? "Carmel and Westfield" : "Fishers and Noblesville"; },
  intro: [`We're Matt and Kelsey Cecil, and every December we sort through the Indianapolis Christmas calendar for parents, from the zoo and the Children's Museum to the Christkindlmarkt in Carmel and the light trails up in Hamilton County. Indy's season sits close to downtown more than most cities, with the zoo, the museums and the canal all a short drive apart. Saturday and Sunday are laid out below by area, with every event's start time, ticket price and the day's forecast.`,
    `With kids, we would give one day to the Children's Museum and its trains and the other to the zoo's lights at White River State Park, with a Carmel market stop if the weather holds. If the grandparents are coming, the day plans below keep each day on one side of I-465, with short drives between stops. For a night with a sitter, a holiday show downtown and dinner on Mass Ave is an easy evening for two; the zoo's timed tickets go first on weekends.`],
  stay: { "Downtown": "Downtown Indianapolis, Indianapolis", "Midtown and Broad Ripple": "Broad Ripple, Indianapolis", "Fountain Square and the South Side": "Fountain Square, Indianapolis",
    "The Zoo and the West Side": "Downtown Indianapolis, Indianapolis", "The North Side": "Keystone at the Crossing, Indianapolis", "Carmel and Westfield": "Carmel, Indiana",
    "Fishers and Noblesville": "Fishers, Indiana", "Carmel, Fishers and Hamilton County": "Carmel, Indiana", "Avon, Plainfield and Hendricks County": "Plainfield, Indiana",
    "Greenwood, Franklin and Martinsville": "Greenwood, Indiana", "Greenfield, Lawrence and Shelbyville": "Greenfield, Indiana", "Beyond Indianapolis": "Plainfield, Indiana" },
  stayCity: "Indianapolis, Indiana",
  landmark: { name: "Christmas at the Zoo", re: /christmas at the zoo/i, main: /christmas at the zoo/i, tip: "Weekend evenings are the busiest time there, so with kids we would book the earliest entry and bundle up for the walk" },
  around: `Getting around: downtown, the canal, the zoo and White River State Park are close together, and the IndyGo Red Line runs from Broad Ripple through downtown to the south side. Carmel, Fishers and Noblesville are an easy drive north with free parking at most stops. Check <a href="https://www.indygo.net/" rel="noopener">IndyGo</a> before you set out, and dress for the cold.`
};
