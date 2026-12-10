// Saint Paul this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/saint-paul-mn.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["55101", "55102"];
const A1 = ["55103", "55104", "55108", "55114"];
const A2 = ["55105", "55116"];
const A3 = ["55106", "55117", "55130"];
const A4 = ["55109", "55110", "55127"];
const A5 = ["55118", "55120"];
// Dec 10 2026 (Minnesota state autopilot; docs/minnesota-regions.md): the guide took in its northern and eastern suburbs
const A6 = ["55113", "55126", "55112", "55449", "55014", "55434"];
const A7 = ["55125", "55129", "55128", "55082", "55042", "55043"];
export default {
  base: "/christmas-events/saint-paul-mn",
  guide: "/minnesota-events/saint-paul/best-christmas-activities",
  stay22: { lat: "44.9537", lng: "-93.0900", v: "Downtown Saint Paul", c: "saint-paul-this-weekend-map" },
  short: "Saint Paul",
  // Dec 7 2026, Search Console (last 90 days): "north pole express st paul" (205), "santa train st paul" (35), "santas train shop st paul" (13, 3 clicks), "st paul christmas" (11), "night trains st paul"
  demand: /north pole express|santa's train shop|night trains|holiday train|european christmas market|glow|flower show|grand meander/i,
  // Saint Paul by ZIP (the guide's Events, Dec 7: Downtown Saint Paul 10, Como and Midway 3, Grand Avenue and Highland 3, the East Side 2, the north suburbs 2, Mendota Heights 1, the State Fairgrounds 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "saint paul" ? "Downtown Saint Paul" : /falcon heights/.test(l) ? "Como and Midway" : /maplewood|vadnais|white bear/.test(l) ? "Maplewood and the North Suburbs" : /roseville|shoreview|blaine|lino lakes|new brighton/.test(l) ? "Roseville, Shoreview and Blaine" : /woodbury|oakdale|stillwater|lake elmo/.test(l) ? "Woodbury, Oakdale and Stillwater" : /mendota|west saint paul/.test(l) ? "Mendota Heights and West Saint Paul" : "Beyond Saint Paul";
    if (A0.includes(z)) return "Downtown Saint Paul";
    if (A1.includes(z)) return "Como and Midway";
    if (A2.includes(z)) return "Grand Avenue and Highland";
    if (A3.includes(z)) return "The East Side and Payne-Phalen";
    if (A4.includes(z)) return "Maplewood and the North Suburbs";
    if (A5.includes(z)) return "Mendota Heights and West Saint Paul";
    if (A6.includes(z)) return "Roseville, Shoreview and Blaine";
    if (A7.includes(z)) return "Woodbury, Oakdale and Stillwater";
    return "Beyond Saint Paul"; },
  order: ["Downtown Saint Paul", "Como and Midway", "Grand Avenue and Highland", "The East Side and Payne-Phalen", "Maplewood and the North Suburbs", "Mendota Heights and West Saint Paul", "Roseville, Shoreview and Blaine", "Woodbury, Oakdale and Stillwater", "Beyond Saint Paul"],
  unit: "area",
  // r 0.15 keeps the page to Saint Paul and its first-ring suburbs (Minneapolis has its own page); metro "minneapolis-st-paul" is a TR_METROS page. The old /christmas-events/saint-paul-mn row has no place_id, so its 301 needs Matt's D1 fix before this page goes live at the new address
  hub: "saint-paul-mn", lat: 44.9537, lng: -93.09, r: 0.15, city: "Saint Paul", metro: "minneapolis-st-paul", state: "/christmas-events/minnesota",
  hood: (pc, area) => area,
  intro: [`Saint Paul might be the best train city in the Upper Midwest at Christmas, and we're Matt and Kelsey Cecil, the two parents behind a picture book about a train-loving corgi, and we sort the capital's December listings for families. The North Pole Express and the Holiday Train stop at Union Depot, the Jackson Street Roundhouse runs Santa's Train Shop and caboose rides, and the model railroad museum holds its Santa Night Trains, while Rice Park hosts the European Christmas Market, Como's conservatory blooms with its holiday flower show and the Landmark Center opens Santa's Workshop on Sundays. Every weekend event is listed below, with hours, prices and weather.`,
    `With kids, we'd spend one day on trains, the Roundhouse in the morning and the model railroad's Night Trains after dark, and the other at Rice Park's market and Como's flower show. With grandparents in the group, the day plans below keep each day downtown or around Como, never both. For a grown-up evening, the Saint Paul Hotel and a walk through the lit Rice Park make a good night; the North Pole Express sells out long before the weekend.`],
  stay: { "Downtown Saint Paul": "Downtown Saint Paul, Saint Paul", "Como and Midway": "Como Park, Saint Paul", "Grand Avenue and Highland": "Summit Hill, Saint Paul", "The East Side and Payne-Phalen": "Saint Paul, Minnesota", "Maplewood and the North Suburbs": "Maplewood, Minnesota", "Mendota Heights and West Saint Paul": "Mendota Heights, Minnesota", "Beyond Saint Paul": "Roseville, Minnesota" , "Roseville, Shoreview and Blaine": "Roseville, Minnesota", "Woodbury, Oakdale and Stillwater": "Woodbury, Minnesota" },
  stayCity: "Saint Paul, Minnesota",
  landmark: { name: "the North Pole Express in Saint Paul", re: /north pole express/i, main: /north pole express in saint paul/i, tip: "It leaves from Union Depot and sells out early, so with kids we would book as soon as tickets open and arrive in pajamas" },
  around: `Getting around: the Green Line light rail runs from Union Depot through downtown and along University Avenue to the Midway and Minneapolis, and downtown's skyway links Rice Park, the Landmark Center and the Saint Paul Hotel. Como Park is about ten minutes northwest, Grand Avenue and Summit Hill sit just west of downtown, and the Jackson Street Roundhouse is a few minutes north. Metro Transit runs the trains and buses; dress for real cold.`
};
