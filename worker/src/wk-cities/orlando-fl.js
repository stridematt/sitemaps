// Orlando this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/orlando-fl.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const CORE = ["32801", "32803", "32804", "32806"];
const DISNEY = ["32830", "32836", "34747"];
const IDRIVE = ["32811", "32819", "32821", "32839"];
const EAST = ["32807", "32817", "32822", "32825", "32826", "32828", "32829"];
const SOUTH = ["32809", "32812", "32824", "32827", "32832", "32837"];
const NORTH = ["32701", "32707", "32708", "32714", "32746", "32750", "32751", "32771", "32773", "32789", "32792"];
const WEST = ["32808", "32810", "32818", "32835", "34786", "34787"];
export default {
  base: "/christmas-events/orlando-fl",
  guide: "/florida-events/orlando/best-christmas-activities",
  stay22: { lat: "28.5383", lng: "-81.3792", v: "Downtown Orlando", c: "orlando-this-weekend-map" },
  short: "Orlando",
  // Dec 7 2026, Search Console (last 90 days): few Orlando searches reach us yet ("orlando christmas train", "christmas
  // events orlando 2026"), so the names follow the guide's best-known events
  demand: /polar express|ice!? featuring|epcot|universal|seaworld|lake eola|dazzling nights|nutcracker/i,
  // Orlando by ZIP (the guide's Events, Dec 7: Downtown and Lake Eola 19 with the one that has no ZIP, South Orlando 7,
  // International Drive 6, East Orlando 5, Disney 4, Kissimmee 3, Sanford and the North 2, West Orlando 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "orlando" ? "Downtown and Lake Eola" : /lake buena vista|celebration/.test(l) ? "Disney and Celebration" : l === "kissimmee" ? "Kissimmee" : /winter park|sanford|maitland|altamonte|oviedo/.test(l) ? "Winter Park, Sanford and the North" : "Beyond Orlando";
    if (CORE.includes(z)) return "Downtown and Lake Eola";
    if (DISNEY.includes(z)) return "Disney and Celebration";
    if (IDRIVE.includes(z)) return "International Drive and Universal";
    if (EAST.includes(z)) return "East Orlando";
    if (SOUTH.includes(z)) return "South Orlando and the Airport";
    if (NORTH.includes(z)) return "Winter Park, Sanford and the North";
    if (WEST.includes(z)) return "West Orlando and Winter Garden";
    if (/^347\d\d$/.test(z)) return "Kissimmee";
    return "Beyond Orlando"; },
  order: ["Downtown and Lake Eola", "Disney and Celebration", "International Drive and Universal", "East Orlando", "South Orlando and the Airport", "Kissimmee", "Winter Park, Sanford and the North", "West Orlando and Winter Garden", "Beyond Orlando"],
  unit: "area",
  // r 0.4 reaches Sanford and Kissimmee. metro "orlando" has no TR_METROS page on purpose: 3 Christmas train rides within
  // 100 miles this season, under TR_METRO_MIN, so no thin metro page; the weekend page still lists them
  hub: "orlando-fl", lat: 28.5383, lng: -81.3792, r: 0.4, city: "Orlando", metro: "orlando", state: "/christmas-events/florida",
  hood: (pc, area) => { const z = String(pc || "").slice(0, 5); if (area !== "Disney and Celebration") return area;
    return z === "34747" ? "Celebration" : "Lake Buena Vista"; },
  intro: [`We're Matt and Kelsey Cecil, two parents who go through the Orlando Christmas calendar every December, the theme parks and everything that happens outside them. The parks get the attention, but Orlando's own season is easy to miss and easier on the budget: a holiday train and tree show at Lake Eola, the lights at Leu Gardens, snow every night in Celebration and the parade in Sanford. This page lists every Christmas event we track in and around Orlando for Saturday and Sunday, with times, prices and the weather.`,
    `With kids, we would spend one day at a park and keep the other local, Lake Eola's train and movies, Leu Gardens' lights or the Science Center's glowing dinosaurs, so nobody is worn out by Sunday. Bringing grandparents? The day plans below keep each day near the parks or near downtown, so nobody spends the evening on I-4. For a night out for two, a holiday show downtown or the lights at Leu Gardens is where we would start; park evenings and timed tickets sell out first.`],
  stay: { "Downtown and Lake Eola": "Downtown Orlando, Orlando", "Lake Buena Vista": "Lake Buena Vista, Florida", "Celebration": "Celebration, Florida", "Disney and Celebration": "Lake Buena Vista, Florida",
    "International Drive and Universal": "International Drive, Orlando", "East Orlando": "Waterford Lakes, Orlando", "South Orlando and the Airport": "Orlando International Airport, Orlando",
    "Kissimmee": "Kissimmee, Florida", "Winter Park, Sanford and the North": "Winter Park, Florida", "West Orlando and Winter Garden": "Winter Garden, Florida", "Beyond Orlando": "Kissimmee, Florida" },
  stayCity: "Orlando, Florida",
  landmark: { name: "the holidays at Walt Disney World", re: /walt disney world|epcot|disney springs/i, main: /holidays at walt disney world/i, tip: "December weekends there are busy, so with kids we would arrive at opening and take a midday break at the hotel before the evening shows" },
  around: `Getting around: Orlando is a driving city, and I-4 slows to a crawl on December weekends, so plan one side of town per day. LYNX buses and SunRail cover downtown and the north, and the I-Ride Trolley runs International Drive. Check <a href="https://www.golynx.com/" rel="noopener">LYNX</a> before you set out.`
};
