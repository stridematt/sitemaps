// Virginia Beach this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/virginia-beach-va.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["23451"];
const A1 = ["23452", "23462"];
const A2 = ["23454", "23455"];
const A3 = ["23463", "23464"];
const A4 = ["23453", "23456", "23457"];
export default {
  base: "/christmas-events/virginia-beach-va",
  guide: "/virginia-events/virginia-beach/best-christmas-activities",
  stay22: { lat: "36.8529", lng: "-75.9780", v: "the Oceanfront", c: "virginia-beach-this-weekend-map" },
  short: "Virginia Beach",
  // Dec 7 2026, Search Console (last 90 days): "virginia beach christmas parade 2026" (470, not on the guide yet), "polar express train ride virginia beach" (281), "christmas things to do virginia beach" (6)
  demand: /trail of lights|boat parade|christmas village|snow globe|nutcracker|seaside cinema|last night on the town/i,
  // Virginia Beach by ZIP (the guide's Events, Dec 7: the Oceanfront 11 with the 7 that have no ZIP, Town Center and Pembroke 4, Kempsville and Regent 3, Great Neck and Shore Drive 2, Princess Anne 2)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "virginia beach" ? "The Oceanfront" : "Beyond Virginia Beach";
    if (A0.includes(z)) return "The Oceanfront";
    if (A1.includes(z)) return "Town Center and Pembroke";
    if (A2.includes(z)) return "Great Neck and Shore Drive";
    if (A3.includes(z)) return "Kempsville and Regent";
    if (A4.includes(z)) return "Princess Anne and Pungo";
    return "Beyond Virginia Beach"; },
  order: ["The Oceanfront", "Town Center and Pembroke", "Great Neck and Shore Drive", "Kempsville and Regent", "Princess Anne and Pungo", "Beyond Virginia Beach"],
  unit: "area",
  // r 0.2 keeps the page to Virginia Beach (Norfolk has its own page). metro "virginia-beach" has no TR_METROS page on purpose: no Christmas train rides within 100 miles this season
  hub: "virginia-beach-va", lat: 36.8529, lng: -75.978, r: 0.2, city: "Virginia Beach", metro: "virginia-beach", state: "/christmas-events/virginia",
  hood: (pc, area) => area,
  intro: [`Virginia Beach does Christmas by the ocean, with lights strung along the boardwalk and holiday movies by the ocean, and we're Matt and Kelsey Cecil, a husband and wife who read through the city's December listings every year for families. The Oceanfront's Holiday Trail of Lights is the big one, boats light up for the Lynnhaven Inlet parade, Town Center puts on a Snow Globe Spectacular, CBN and Regent University build a Christmas Village, Hunt Club Farm hosts Santa and s'mores, and the Cavalier serves breakfast with Santa. Saturday and Sunday follow below by part of the city, each event with its time, price and the forecast.`,
    `With kids, we'd do a library storytime or the farm in the morning, Town Center's snow globe in the afternoon, and the Trail of Lights by car after dark, then catch the boat parade from Lynnhaven if it falls on the weekend. Grandparents with you? Each day plan below stays at the Oceanfront or inland, never both. For grown-ups, Ballet Virginia's Nutcracker and a late dinner at the Oceanfront make a night; the Trail of Lights backs up on Saturdays, so go early.`],
  stay: { "The Oceanfront": "Oceanfront, Virginia Beach", "Town Center and Pembroke": "Town Center, Virginia Beach", "Great Neck and Shore Drive": "Shore Drive, Virginia Beach", "Kempsville and Regent": "Kempsville, Virginia Beach", "Princess Anne and Pungo": "Virginia Beach, Virginia", "Beyond Virginia Beach": "Norfolk, Virginia" },
  stayCity: "Virginia Beach, Virginia",
  landmark: { name: "the Holiday Trail of Lights at the Oceanfront", re: /trail of lights/i, main: /holiday trail of lights/i, tip: "It's a drive along the boardwalk, and Saturday nights back up onto Pacific Avenue, so with kids we would go on a Sunday or right at opening" },
  around: `Getting around: Virginia Beach is spread out, so plan on driving. The Oceanfront's lights, the boardwalk and the Cavalier sit along Atlantic Avenue at the north end of the resort area, Town Center is about twenty minutes inland off I-264, and Lynnhaven Inlet, Shore Drive and Great Neck are north toward the bay. Hunt Club Farm is down in the rural south near Princess Anne Road. HRT buses run the main corridors. Check <a href="https://gohrt.com/" rel="noopener">HRT</a> before you set out.`
};
