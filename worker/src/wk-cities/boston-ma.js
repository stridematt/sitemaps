// Boston this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/boston-ma.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const CORE = ["02108", "02109", "02110", "02111", "02113", "02114", "02210", "02222"];
const BACKBAY = ["02115", "02116", "02118", "02199", "02215"];
const CAMBRIDGE = ["02138", "02139", "02140", "02141", "02142", "02143", "02144", "02145"];
const NEIGHBORHOODS = ["02119", "02120", "02121", "02122", "02124", "02125", "02126", "02127", "02128", "02129", "02130", "02131", "02132", "02134", "02135", "02136"];
const NORTH = /^01[89]\d\d$|^0214[89]$|^0215[0-6]$|^02176$|^02180$/;   // North Shore, Medford, Malden, Melrose, Stoneham
const WEST = /^024\d\d$|^017\d\d$/;                                     // Newton, Wellesley, Waltham, Framingham
const SOUTH = /^020\d\d$|^021[6-9]\d$|^023\d\d$|^027\d\d$/;            // Quincy, Canton, Plymouth, Carver, Attleboro
export default {
  base: "/christmas-events/boston-ma",
  guide: "/massachusetts-events/boston/best-christmas-activities",
  stay22: { lat: "42.3551", lng: "-71.0657", v: "Boston Common", c: "boston-this-weekend-map" },
  short: "Boston",
  // Dec 7 2026, Search Console (last 90 days): "polar express boston" (669), "boston tree lighting 2026" (196), "boston
  // common tree lighting" (163), "snowport boston", "boston nutcracker", "black nativity boston", "holiday pops"
  demand: /polar express|tree lighting|snowport|holiday pops|nutcracker|black nativity/i,
  // Boston by ZIP (the guide's Events, Dec 7: Downtown and the Seaport 6 with the one that has no ZIP, Back Bay and the
  // South End 6, South of Boston 4, the neighborhoods 3, Cambridge 2, North of Boston 2, West Suburbs 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5).padStart(5, "0"), l = String(loc || "").toLowerCase();
    if (!String(pc || "").trim()) return l === "boston" ? "Downtown and the Seaport" : l === "cambridge" || l === "somerville" ? "Cambridge and Somerville" : "Beyond Boston";
    if (CORE.includes(z)) return "Downtown and the Seaport";
    if (BACKBAY.includes(z)) return "Back Bay and the South End";
    if (CAMBRIDGE.includes(z)) return "Cambridge and Somerville";
    if (NEIGHBORHOODS.includes(z)) return "Dorchester, Southie and JP";
    if (NORTH.test(z)) return "North of Boston";
    if (WEST.test(z)) return "West Suburbs";
    if (SOUTH.test(z)) return "South of Boston";
    return "Beyond Boston"; },
  order: ["Downtown and the Seaport", "Back Bay and the South End", "Cambridge and Somerville", "Dorchester, Southie and JP", "North of Boston", "West Suburbs", "South of Boston", "Beyond Boston"],
  unit: "area",
  // r 0.45 reaches Plymouth, Carver and Ipswich; metro "boston" is a TR_METROS page
  hub: "boston-ma", lat: 42.3601, lng: -71.0589, r: 0.45, city: "Boston", metro: "boston", state: "/christmas-events/massachusetts",
  hood: (pc, area) => { const z = String(pc || "").slice(0, 5).padStart(5, "0"); if (area !== "Downtown and the Seaport") return area;
    return ["02210", "02222"].includes(z) ? "the Seaport" : "Downtown and Beacon Hill"; },
  intro: [`We're Matt and Kelsey Cecil, two parents who comb through Boston's Christmas calendar every December so families can plan a weekend without twenty open tabs. Boston keeps a lot of its season walkable: the Common and the Public Garden, the Pops at Symphony Hall, Snowport down in the Seaport and a Nutcracker or two in the Theater District. Scroll down for the full Saturday and Sunday list, grouped by neighborhood, with hours, ticket prices and the forecast next to each one.`,
    `With kids, we would ride the T into town one day, the Common, a Santa brunch and Snowport, and give the other day to something bigger outside the city like Edaville in Carver or the lights at La Salette. Coming with grandparents? Each day plan below stays near one T line or one suburb, so there is less walking between stops. On a night with a sitter, the Holiday Pops or a walk through the lit Back Bay is the easy pick; book the Pops early.`],
  stay: { "the Seaport": "Seaport, Boston", "Downtown and Beacon Hill": "Downtown Boston, Boston", "Downtown and the Seaport": "Downtown Boston, Boston",
    "Back Bay and the South End": "Back Bay, Boston", "Cambridge and Somerville": "Cambridge, Massachusetts", "Dorchester, Southie and JP": "South Boston, Boston",
    "North of Boston": "Salem, Massachusetts", "West Suburbs": "Newton, Massachusetts", "South of Boston": "Quincy, Massachusetts", "Beyond Boston": "Worcester, Massachusetts" },
  stayCity: "Boston, Massachusetts",
  landmark: { name: "Snowport in the Seaport", re: /snowport/i, main: /snowport/i, tip: "Weekend afternoons are the busiest time there, so with kids we would go when it opens and warm up with cocoa before the crowd arrives" },
  around: `Getting around: Boston is best on the T, with the Red, Green and Orange lines downtown and the Silver Line out to the Seaport. Commuter rail reaches Plymouth and the North Shore, while Edaville, Ipswich and La Salette are easiest by car. The Public Garden and Boston Common sit side by side downtown, with the Frog Pond rink on the Common, and the Christmas tree from Nova Scotia stands nearby each December. Faneuil Hall's marketplace and the waterfront are a ten-minute walk east, and the Prudential Center and Copley Square are a short Green Line ride west. Check <a href="https://www.mbta.com/" rel="noopener">the MBTA</a> before you set out, and dress for a New England December.`
};
