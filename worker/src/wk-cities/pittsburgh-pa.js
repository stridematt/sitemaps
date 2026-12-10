// Pittsburgh this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/pittsburgh-pa.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["15212", "15219", "15222", "15233"];
const A1 = ["15201", "15206", "15208", "15213", "15217", "15224", "15232"];
const A2 = ["15122", "15132", "15210", "15216", "15227", "15234", "15236"];
const A3 = ["15071", "15106", "15108", "15205", "15220"];
const A4 = ["15090", "15101", "15237", "15229"];
export default {
  base: "/christmas-events/pittsburgh-pa",
  guide: "/pennsylvania-events/pittsburgh/best-christmas-activities",
  stay22: { lat: "40.4406", lng: "-79.9959", v: "Downtown Pittsburgh", c: "pittsburgh-this-weekend-map" },
  short: "Pittsburgh",
  // Dec 7 2026, Search Console (last 90 days): "polar express train ride pittsburgh" (358, not on the guide), "christmas train rides near pittsburgh pa" (138), "pittsburgh zoo christmas lights 2026" (135), "pittsburgh christmas events 2026" (98), "pittsburgh botanic garden christmas" (43)
  demand: /zoo lights|winter wonderlights|holiday lights at kennywood|holiday magic|rink at ppg|holiday market|santa's house|christmas carol/i,
  // Pittsburgh by ZIP (the guide's Events, Dec 7: Downtown and the North Shore 9, Oakland and the East End 4, the South Hills and the Mon Valley 4, the West and the Airport 3 with the one that has no ZIP)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "pittsburgh" ? "Downtown and the North Shore" : /mckeesport|west mifflin/.test(l) ? "The South Hills and the Mon Valley" : /coraopolis|oakdale|clinton/.test(l) ? "The West and the Airport" : /wexford|cranberry/.test(l) ? "The North Hills" : "Beyond Pittsburgh";
    if (A0.includes(z)) return "Downtown and the North Shore";
    if (A1.includes(z)) return "Oakland and the East End";
    if (A2.includes(z)) return "The South Hills and the Mon Valley";
    if (A3.includes(z)) return "The West and the Airport";
    if (A4.includes(z)) return "The North Hills";
    // Dec 10 2026 (Pennsylvania pass 2): the suburb cards the guide took in from the Bethel Park, Mount Lebanon, Bridgeville,
    // Dormont, Cranberry Township, Hampton, Sewickley and Monroeville town pages
    if (/bethel park|south park|bridgeville|upper st\. clair|mount lebanon|dormont|jefferson hills/.test(l)) return "The South Hills and the Mon Valley";
    if (/cranberry|freedom|sewickley|wexford|allison park|glenshaw|hampton|zelienople/.test(l)) return "The North Hills";
    if (/monroeville|murrysville|plum/.test(l)) return "Monroeville and the East Suburbs";
    return "Beyond Pittsburgh"; },
  order: ["Downtown and the North Shore", "Oakland and the East End", "The South Hills and the Mon Valley", "The West and the Airport", "The North Hills", "Monroeville and the East Suburbs", "Beyond Pittsburgh"],
  unit: "area",
  // r 0.35 reaches McKeesport, Coraopolis and Oakdale; metro "pittsburgh" is a TR_METROS page (8 Christmas train rides within 100 miles)
  hub: "pittsburgh-pa", lat: 40.4406, lng: -79.9959, r: 0.35, city: "Pittsburgh", metro: "pittsburgh", state: "/christmas-events/pennsylvania",
  hood: (pc, area) => area,
  intro: [`Pittsburgh at Christmas is a skating city, with the rink circling the tree at PPG Place, and we're Matt and Kelsey Cecil, the two parents who go through the region's December listings to find what families can do. Santa keeps a house in the Heinz Hall courtyard, the Peoples Gas market fills Market Square, Phipps opens its winter flower show and light garden, and the zoo runs its lights as a drive-through, with Kennywood's Holiday Lights and the Botanic Garden's Winter Wonderlights a short drive out. Each Saturday and Sunday event is below by area, with its hours, cost and forecast.`,
    `A weekend with kids, the way we'd plan it: downtown on foot one day for the rink, Santa's House and the market, then Zoo Lights or Kennywood after dark on the other. Grandparents with you? Each day plan below stays downtown and in Oakland, or out at one park, never both. For an evening without the kids, the Byham's musical Christmas Carol and dinner in the Cultural District work well; Phipps and Kennywood's weekend nights are the busiest.`],
  stay: { "Downtown and the North Shore": "Downtown Pittsburgh, Pittsburgh", "Oakland and the East End": "Shadyside, Pittsburgh", "The South Hills and the Mon Valley": "West Mifflin, Pennsylvania", "The West and the Airport": "Robinson Township, Pennsylvania", "The North Hills": "Wexford, Pennsylvania", "Beyond Pittsburgh": "Cranberry Township, Pennsylvania", "Monroeville and the East Suburbs": "Monroeville, Pennsylvania" },
  stayCity: "Pittsburgh, Pennsylvania",
  landmark: { name: "Zoo Lights at the Pittsburgh Zoo", re: /zoo lights/i, main: /zoo lights drive-thru/i, tip: "It's a drive-through, and the line is longest right after dark on weekends, so with kids we would book a later time slot and have dinner first" },
  around: `Getting around: the T light rail is free between downtown stops and the North Shore, and PRT buses run out to Oakland. The zoo, Kennywood and the Botanic Garden in Oakdale are drives, and the tunnels back up on weekend evenings, so allow extra time. Check <a href="https://www.rideprt.org/" rel="noopener">PRT</a> before you set out.`
};
