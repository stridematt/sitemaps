// Fort Myers this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/fort-myers-fl.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["33901", "33916"];
const A1 = ["33907", "33908", "33912", "33913", "33919", "33966", "33967"];
const A2 = ["33904", "33909", "33914", "33990", "33991", "33993"];
const A3 = ["33905", "33971", "33972", "33973", "33974", "33976"];
const A4 = ["34134", "34135"];
const A5 = ["33948", "33950", "33952", "33953", "33954", "33955", "33980", "33982", "33983"];
export default {
  base: "/christmas-events/fort-myers-fl",
  guide: "/florida-events/fort-myers/best-christmas-activities",
  stay22: { lat: "26.6406", lng: "-81.8723", v: "Downtown Fort Myers", c: "fort-myers-this-weekend-map" },
  short: "Fort Myers",
  // Dec 7 2026, Search Console (last 90 days): "polar express fort myers" (201), "fort myers christmas events" (14), "holiday house fort myers"
  demand: /polar express|holiday house|boat parade|christmas parade|night lights|holiday nights/i,
  // Fort Myers by ZIP (the guide's Events, Dec 7: Downtown Fort Myers 7 with the one that has no ZIP, Naples and Bonita Springs 7, South Fort Myers 4, Punta Gorda and Port Charlotte 4, East Fort Myers and Lehigh 3, Cape Coral 2)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "fort myers" ? "Downtown Fort Myers" : /cape coral/.test(l) ? "Cape Coral" : /lehigh/.test(l) ? "East Fort Myers and Lehigh" : /naples|bonita/.test(l) ? "Naples and Bonita Springs" : /punta gorda|port charlotte/.test(l) ? "Punta Gorda and Port Charlotte" : "Beyond Fort Myers";
    if (A0.includes(z)) return "Downtown Fort Myers";
    if (A1.includes(z)) return "South Fort Myers";
    if (A2.includes(z)) return "Cape Coral";
    if (A3.includes(z)) return "East Fort Myers and Lehigh";
    if (A4.includes(z) || /^341\d\d$/.test(z)) return "Naples and Bonita Springs";
    if (A5.includes(z)) return "Punta Gorda and Port Charlotte";
    if (["33903", "33917", "33920"].includes(z)) return "North Fort Myers and Alva";   // Dec 10 2026, Florida finish
    return "Beyond Fort Myers"; },
  order: ["Downtown Fort Myers", "South Fort Myers", "Cape Coral", "East Fort Myers and Lehigh", "Naples and Bonita Springs", "Punta Gorda and Port Charlotte", "North Fort Myers and Alva", "Beyond Fort Myers"],
  unit: "area",
  // r 0.5 reaches Naples and Punta Gorda. metro "fort-myers" has no TR_METROS page on purpose: 3 Christmas train rides within 100 miles this season, under TR_METRO_MIN
  hub: "fort-myers-fl", lat: 26.6406, lng: -81.8723, r: 0.5, city: "Fort Myers", metro: "fort-myers", state: "/christmas-events/florida",
  hood: (pc, area) => area,
  intro: [`We're Matt and Kelsey Cecil, and each December we go through Southwest Florida's Christmas calendar for families, from Holiday House at the Edison and Ford Winter Estates to the boat parades in Punta Gorda and Cape Coral and the parade in Naples. Christmas here happens outside in the warm evening air, spread along the coast from Port Charlotte to Naples. We've put the whole Saturday and Sunday lineup below, by area, so you can see the hours, the prices and the forecast at a glance.`,
    `With kids, we would give one evening to Holiday House downtown and the river district, and the other to a boat parade or Naples' lights. Bringing grandparents? The day plans below keep each day in one part of the coast, so nobody spends the evening on I-75. For a night out for two, the Gulf Coast Symphony's Nutcracker or a dolphin cruise with Santa would top our list; the cruises fill up first.`],
  stay: { "Downtown Fort Myers": "Downtown Fort Myers, Fort Myers", "South Fort Myers": "South Fort Myers, Fort Myers", "Cape Coral": "Cape Coral, Florida", "East Fort Myers and Lehigh": "Lehigh Acres, Florida", "Naples and Bonita Springs": "Naples, Florida", "Punta Gorda and Port Charlotte": "Punta Gorda, Florida", "Beyond Fort Myers": "Sanibel, Florida" },
  stayCity: "Fort Myers, Florida",
  landmark: { name: "Holiday House at the Edison and Ford Winter Estates", re: /holiday house/i, main: /holiday house christmas stroll/i, tip: "Weekend evenings are the busiest time there, so with kids we would arrive at opening and walk the river district after" },
  around: `Getting around: Fort Myers is a driving city, and the bridges to Cape Coral back up on December evenings, so keep each day to one side of the river. LeeTran buses cover the main roads, while Naples and Punta Gorda are about forty minutes each way. Check <a href="https://www.leegov.com/leetran" rel="noopener">LeeTran</a> before you set out.`
};
