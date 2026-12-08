// Raleigh this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/raleigh-nc.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["27601", "27603", "27605", "27607", "27608"];
const A1 = ["27604", "27609", "27610", "27612", "27613", "27614", "27615", "27616"];
const A3 = ["27502", "27511", "27513", "27518", "27519", "27523", "27539"];
const A4 = ["27545", "27571", "27587", "27588", "27591", "27596", "27597"];
const A5 = ["27520", "27527", "27529", "27577"];
export default {
  base: "/christmas-events/raleigh-nc",
  guide: "/north-carolina-events/raleigh/best-christmas-activities",
  stay22: { lat: "35.7796", lng: "-78.6382", v: "Downtown Raleigh", c: "raleigh-this-weekend-map" },
  short: "Raleigh",
  // Dec 7 2026, Search Console (last 90 days): "christmas train ride raleigh nc" (22), "train rides raleigh nc", "christmas tree lighting raleigh nc", "chinese lantern festival raleigh", "st nicholas european christmas market"
  demand: /holiday express|lantern festival|christmas train|nutcracker|tree lighting|winterfaire|holiday parade/i,
  // Raleigh by ZIP (the guide's Events, Dec 7: Downtown 11 with the 4 that have no ZIP, North and East Raleigh 5, Durham 4, Wake Forest and East Wake 3, Garner and Johnston County 3, Cary 2)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "raleigh" ? "Downtown Raleigh" : /durham/.test(l) ? "Durham" : /cary|apex|morrisville/.test(l) ? "Cary and Apex" : /wake forest|knightdale|wendell|rolesville|zebulon/.test(l) ? "Wake Forest and East Wake" : /garner|clayton|smithfield/.test(l) ? "Garner and Johnston County" : "Beyond Raleigh";
    if (A0.includes(z)) return "Downtown Raleigh";
    if (A1.includes(z)) return "North and East Raleigh";
    if (/^277\d\d$/.test(z)) return "Durham";
    if (A3.includes(z)) return "Cary and Apex";
    if (A4.includes(z)) return "Wake Forest and East Wake";
    if (A5.includes(z)) return "Garner and Johnston County";
    return "Beyond Raleigh"; },
  order: ["Downtown Raleigh", "North and East Raleigh", "Durham", "Cary and Apex", "Wake Forest and East Wake", "Garner and Johnston County", "Beyond Raleigh"],
  unit: "area",
  // r 0.35 reaches Durham, Cary and Clayton. metro "raleigh" has no TR_METROS page on purpose: 4 Christmas train rides within 100 miles this season, under TR_METRO_MIN
  hub: "raleigh-nc", lat: 35.7796, lng: -78.6382, r: 0.35, city: "Raleigh", metro: "raleigh", state: "/christmas-events/north-carolina",
  hood: (pc, area) => area,
  intro: [`We're Matt and Kelsey Cecil, two parents who read through the Raleigh and Triangle Christmas calendar every December so families can plan without the guesswork. Raleigh's season centers on downtown, the Holiday Express at Pullen Park, the Nutcracker and Moore Square's winter fair, and then Cary's lantern festival and Durham's ballpark lights fill out the region. Below is our complete weekend list for Raleigh, Saturday and Sunday, with what each event costs, when it runs and what to wear.`,
    `With kids, we would give one day to downtown and Pullen Park's train and carousel, and the other to the lantern festival in Cary or a farm's light hayride. Grandparents coming along? The day plans below keep each day in one corner of the Triangle, so the drives stay short. For a night out for two, the Carolina Ballet or the symphony's Holiday Pops would be our first choice; the Pullen Park train's weekend times go first.`],
  stay: { "Downtown Raleigh": "Downtown Raleigh, Raleigh", "North and East Raleigh": "North Hills, Raleigh", "Durham": "Downtown Durham, Durham", "Cary and Apex": "Cary, North Carolina", "Wake Forest and East Wake": "Wake Forest, North Carolina", "Garner and Johnston County": "Garner, North Carolina", "Beyond Raleigh": "Chapel Hill, North Carolina" },
  stayCity: "Raleigh, North Carolina",
  landmark: { name: "the Holiday Express at Pullen Park", re: /holiday express at pullen park/i, main: /holiday express at pullen park/i, tip: "Weekend evenings are the busiest time there, so with kids we would book the earliest train and ride the carousel while we wait" },
  around: `Getting around: downtown Raleigh is walkable, and GoRaleigh buses reach most neighborhoods. Pullen Park is a short drive west of downtown, and Cary, Durham and the farms are easiest by car. Check <a href="https://goraleigh.org/" rel="noopener">GoRaleigh</a> before you set out.`
};
