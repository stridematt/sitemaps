// Port Orange this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/port-orange-fl.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["32127", "32128", "32129"];
const A1 = ["32114", "32117", "32118", "32119", "32124"];
const A2 = ["32174", "32176"];
const A3 = ["32168", "32169"];
export default {
  base: "/christmas-events/port-orange-fl",
  guide: "/florida-events/port-orange/best-christmas-activities",
  stay22: { lat: "29.1383", lng: "-80.9956", v: "Port Orange", c: "port-orange-this-weekend-map" },
  short: "Port Orange",
  // Dec 7 2026, Search Console (last 90 days): few Port Orange searches reach us yet ("christmas in the park port orange" 1); the guide covers Daytona Beach, Ormond Beach and New Smyrna Beach too
  demand: /speedway|lights|christmas parade|tree lighting|casements|nutcracker|polar express|under the mistletoe/i,
  // Port Orange by ZIP (the guide's Events, Dec 7: Ormond Beach 8, Daytona Beach 4 (2 with no ZIP), New Smyrna Beach 2, Port Orange 2 (one with no ZIP))
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "port orange" ? "Port Orange" : /port orange/.test(l) ? "Port Orange" : /daytona/.test(l) ? "Daytona Beach" : /ormond/.test(l) ? "Ormond Beach" : /new smyrna/.test(l) ? "New Smyrna Beach" : "Beyond Port Orange";
    if (A0.includes(z)) return "Port Orange";
    if (A1.includes(z)) return "Daytona Beach";
    if (A2.includes(z)) return "Ormond Beach";
    if (A3.includes(z)) return "New Smyrna Beach";
    return "Beyond Port Orange"; },
  order: ["Port Orange", "Daytona Beach", "Ormond Beach", "New Smyrna Beach", "Beyond Port Orange"],
  unit: "area",
  // r 0.25 reaches Daytona Beach, Ormond Beach and New Smyrna Beach. metro "port-orange" has no TR_METROS page on purpose: 1 Christmas train ride within 100 miles this season, under TR_METRO_MIN
  hub: "port-orange-fl", lat: 29.1383, lng: -80.9956, r: 0.25, city: "Port Orange", metro: "port-orange", state: "/christmas-events/florida",
  hood: (pc, area) => area,
  intro: [`Port Orange sits just south of Daytona Beach, and most of its Christmas weekend happens up and down that stretch of the Halifax River, and we're Matt and Kelsey Cecil, two parents who sort Volusia County's December listings for families. Daytona International Speedway turns into a drive-through light show and Daytona Beach holds its Christmas parade, Ormond Beach lights its tree with a nighttime parade, serves breakfast with Santa at The Casements and stages the Ormond Ballet's Under the Mistletoe, and New Smyrna Beach shows The Polar Express in the park, while Port Orange's library throws a pajama party. The weekend is below by town, with times, prices and weather.`,
    `With kids, we'd start at the Port Orange library's PJ party or breakfast at The Casements, spend the afternoon on the beach if the weather is kind, and drive through the Speedway lights after dark. With grandparents along, the day plans below keep each day in one town, since Ormond and New Smyrna are about twenty minutes in opposite directions. For a night out, the Ormond Ballet and dinner on Granada Boulevard make the evening; the Speedway's weekend nights back up early.`],
  stay: { "Port Orange": "Port Orange, Florida", "Daytona Beach": "Daytona Beach Shores, Florida", "Ormond Beach": "Ormond Beach, Florida", "New Smyrna Beach": "New Smyrna Beach, Florida", "Beyond Port Orange": "DeLand, Florida" },
  stayCity: "Port Orange, Florida",
  landmark: { name: "the holiday lights at Daytona International Speedway", re: /speedway|magic of lights daytona/i, main: /magic of lights daytona/i, tip: "It's a drive-through on the speedway grounds, and Saturday nights back up onto International Speedway Boulevard, so with kids we would go on a Sunday or right at opening" },
  around: `Getting around: Port Orange is a driving town on the Halifax River, with the Dunlawton Bridge crossing to Daytona Beach Shores. Daytona International Speedway is about fifteen minutes northwest on Nova Road or Clyde Morris Boulevard, Ormond Beach and The Casements are twenty minutes north along Beach Street and US 1, and New Smyrna Beach is about twenty minutes south. Votran buses run the main roads. The Port Orange library and City Center sit along Dunlawton Avenue, a few minutes from the river, and Riverwalk Park by the bridge is an easy place to watch boats and sunset before heading to the lights. The beach is about ten minutes east, and on a warm December afternoon it is often quiet enough for a walk before an evening event. Check <a href="https://www.votran.org/" rel="noopener">Votran</a> before you set out.`
};
