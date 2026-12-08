// Lancaster this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/lancaster-pa.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["17601", "17602", "17603", "17604"];
const A1 = ["17505", "17529", "17534", "17535", "17562", "17572", "17579"];
const A2 = ["17520", "17522", "17543", "17545", "17578"];
const A3 = ["17022", "17501", "17512", "17538", "17552"];
const A4 = ["17033"];
const A5 = ["17532", "17563", "17565", "17566", "17584"];
export default {
  base: "/christmas-events/lancaster-pa",
  guide: "/pennsylvania-events/lancaster/best-christmas-activities",
  stay22: { lat: "40.0379", lng: "-76.3055", v: "Downtown Lancaster", c: "lancaster-this-weekend-map" },
  short: "Lancaster",
  // Dec 7 2026, Search Console: Lancaster, California and Lancaster, Ohio share the name, so titles and descriptions say Lancaster, PA (as the guide's own title does)
  seo: "Lancaster, PA",
  // Dec 7 2026, Search Console (last 90 days): "strasburg rail road tickets" (1,147), "strasburg christmas train" (150), "lancaster christmas train" (65), "lancaster christmas tree lighting" (44), "breakfast with santa lancaster pa"
  demand: /strasburg|christmas train|candylane|longwood|tree lighting|breakfast with santa|bird-in-hand/i,
  // Lancaster by ZIP (the guide's Events, Dec 7: Lancaster City and the Suburbs 9 with the one that has no ZIP, Strasburg and Amish Country 6, Columbia and Elizabethtown 4, Lititz, Ephrata and the North 3, Hershey and Harrisburg 3, Chester County 2, South County 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "lancaster" ? "Lancaster City and the Suburbs" : /strasburg|ronks|bird-in-hand|intercourse|paradise/.test(l) ? "Strasburg and Amish Country" : /lititz|ephrata|manheim|stevens/.test(l) ? "Lititz, Ephrata and the North" : /columbia|elizabethtown|mount joy/.test(l) ? "Columbia and Elizabethtown" : /hershey|harrisburg/.test(l) ? "Hershey and Harrisburg" : /quarryville|willow street/.test(l) ? "South County" : /west chester|kennett square/.test(l) ? "Chester County" : "Beyond Lancaster";
    if (A0.includes(z)) return "Lancaster City and the Suburbs";
    if (A1.includes(z)) return "Strasburg and Amish Country";
    if (A2.includes(z)) return "Lititz, Ephrata and the North";
    if (A3.includes(z)) return "Columbia and Elizabethtown";
    if (A4.includes(z) || /^171\d\d$/.test(z)) return "Hershey and Harrisburg";
    if (A5.includes(z)) return "South County";
    if (/^193\d\d$/.test(z)) return "Chester County";
    return "Beyond Lancaster"; },
  order: ["Lancaster City and the Suburbs", "Strasburg and Amish Country", "Lititz, Ephrata and the North", "Columbia and Elizabethtown", "Hershey and Harrisburg", "South County", "Chester County", "Beyond Lancaster"],
  unit: "area",
  // r 0.4 reaches Hershey and Elizabethtown. metro "lancaster": 38 Christmas train rides run within 100 miles this season, the most of any weekend city, so a Lancaster metro train page is worth adding (a trains.js PR); until then the weekend page links the Pennsylvania trains page
  hub: "lancaster-pa", lat: 40.0379, lng: -76.3055, r: 0.4, city: "Lancaster", metro: "lancaster", state: "/christmas-events/pennsylvania",
  hood: (pc, area) => area,
  intro: [`We're Matt and Kelsey Cecil, and every December we go through the Lancaster County Christmas calendar for families, which around here means steam trains as much as Santa. Strasburg Rail Road runs its Santa Claus Limited and Night Before Christmas trains through the farm fields, the Amish country villages light up Bird-in-Hand and Intercourse, and Hersheypark's Candylane and Longwood's gardens are each about an hour away. What follows is the whole weekend in Lancaster, Saturday then Sunday, with each event's hours, its price and the weather to expect.`,
    `Our pick with kids: a Strasburg train in the morning, lunch in Bird-in-Hand, and a farm's light drive or the Amish Farm and House's Santa after dark, with downtown Lancaster's tree and Penn Square on the other day. Grandparents along? The day plans below keep each day in the city or in Amish Country, not both. Without the kids, Dutch Apple's Christmas show or a stroll through Lititz's lit square makes the evening; Strasburg's weekend trains sell out weeks ahead, so book those first.`],
  stay: { "Lancaster City and the Suburbs": "Downtown Lancaster, Lancaster", "Strasburg and Amish Country": "Bird-in-Hand, Pennsylvania", "Lititz, Ephrata and the North": "Lititz, Pennsylvania", "Columbia and Elizabethtown": "Elizabethtown, Pennsylvania", "Hershey and Harrisburg": "Hershey, Pennsylvania", "South County": "Strasburg, Pennsylvania", "Chester County": "Kennett Square, Pennsylvania", "Beyond Lancaster": "York, Pennsylvania" },
  stayCity: "Lancaster, Pennsylvania",
  landmark: { name: "Strasburg Rail Road", re: /strasburg/i, main: /santa claus limited/i, tip: "Weekend trains go first, so with kids we would book the earliest ride we could get and leave time for the railroad museum across the road" },
  around: `Getting around: downtown Lancaster and Penn Square are walkable, and Red Rose Transit buses reach the suburbs, while Strasburg, Bird-in-Hand, Lititz and Hershey are a drive. Route 30 through Amish Country backs up on December Saturdays, and buggies share the back roads, so give yourself extra time. Check <a href="https://www.redrosetransit.com/" rel="noopener">Red Rose Transit</a> before you set out.`
};
