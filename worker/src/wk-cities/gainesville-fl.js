// Gainesville this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/gainesville-fl.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["32601", "32603", "32605", "32606", "32607", "32608", "32609", "32641", "32653"];
const A1 = ["32619", "32669", "32696"];
const A2 = ["32615", "32616", "32643"];
const A3 = ["32640", "32667"];
const A4 = ["32694"];
export default {
  base: "/christmas-events/gainesville-fl",
  guide: "/florida-events/gainesville/best-christmas-activities",
  stay22: { lat: "29.6516", lng: "-82.3248", v: "Downtown Gainesville", c: "gainesville-this-weekend-map" },
  short: "Gainesville",
  // Dec 8 2026, Search Console: Gainesville, Georgia shares the name ("christmas in gainesville ga", "jingle mingle gainesville ga"), so titles and descriptions say Gainesville, FL
  seo: "Gainesville, FL",
  // Dec 7 2026, Search Console (last 90 days): few Gainesville searches reach us yet ("christmas in gainesville fl", "gainesville christmas market"), so the names follow the guide's small-town parades and the farm train in Williston
  demand: /christmas train|christmas parade|twilight|light up micanopy|tree lighting|christmas on the square|christmas in the quarry/i,
  // Gainesville by ZIP (the guide's Events, Dec 7: Newberry and the West 8 with the 2 that have no ZIP, Gainesville 4, High Springs and Alachua 3 with the one that has no ZIP, Micanopy and Cross Creek 3 with the one that has no ZIP, Waldo 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "gainesville" ? "Gainesville" : /newberry|williston|bell|archer/.test(l) ? "Newberry, Williston and the West" : /high springs|alachua/.test(l) ? "High Springs and Alachua" : /micanopy|cross creek/.test(l) ? "Micanopy and Cross Creek" : /waldo|hawthorne/.test(l) ? "Waldo and the East" : "Beyond Gainesville";
    if (A0.includes(z)) return "Gainesville";
    if (A1.includes(z)) return "Newberry, Williston and the West";
    if (A2.includes(z)) return "High Springs and Alachua";
    if (A3.includes(z)) return "Micanopy and Cross Creek";
    if (A4.includes(z)) return "Waldo and the East";
    return "Beyond Gainesville"; },
  order: ["Gainesville", "Newberry, Williston and the West", "High Springs and Alachua", "Micanopy and Cross Creek", "Waldo and the East", "Beyond Gainesville"],
  unit: "area",
  // r 0.4 reaches Williston, High Springs and Micanopy. metro "gainesville" has no TR_METROS page on purpose: 2 Christmas train rides within 100 miles this season, under TR_METRO_MIN. No Christmas Live hub yet, so that section stays hidden
  hub: "gainesville-fl", lat: 29.6516, lng: -82.3248, r: 0.4, city: "Gainesville", metro: "gainesville", state: "/christmas-events/florida",
  hood: (pc, area) => area,
  intro: [`Gainesville's Christmas season mostly happens in the small towns around it, and we're Matt and Kelsey Cecil, two parents who read through all of Alachua County's December listings so families can see them in one place. High Springs lights its tree before a twilight parade, Newberry builds gingerbread and closes the square for a block party, Micanopy lights up its old main street, and out in Williston a farm runs its own Christmas train while a quarry garden fills with lights. All of Saturday and Sunday is set out below by town, each event with hours, a price and a forecast.`,
    `If you only have one evening, we'd go to Williston for the farm train and Cedar Lakes, then save the next day for a Newberry or Micanopy afternoon and a craft at one of the county library branches. Traveling with grandparents? Each day plan below stays on one side of I-75, so nobody spends the weekend in the car. Without the kids, Marjorie Kinnan Rawlings' old farmhouse at Cross Creek and a holiday evening at Butler Town Center make a slower day; the farm train's weekend rides sell first.`],
  stay: { "Gainesville": "Downtown Gainesville, Gainesville", "Newberry, Williston and the West": "Newberry, Florida", "High Springs and Alachua": "High Springs, Florida", "Micanopy and Cross Creek": "Micanopy, Florida", "Waldo and the East": "Gainesville, Florida", "Beyond Gainesville": "Ocala, Florida" },
  stayCity: "Gainesville, Florida",
  landmark: { name: "the Christmas Train at Kirby Family Farm", re: /kirby|christmas train/i, main: /christmas train at kirby/i, tip: "It's about half an hour west of Gainesville, so with kids we would book an early ride and bring jackets, since the farm gets cold after dark" },
  around: `Getting around: RTS buses cover Gainesville and the university, but the parades, the farm train and the quarry garden are out in the small towns, so plan on driving. Newberry and Williston sit west on State Road 26, High Springs and Alachua are north up US 441, and Micanopy and Cross Creek are south. Check <a href="https://go-rts.com/" rel="noopener">RTS</a> for in-town trips.`
};
