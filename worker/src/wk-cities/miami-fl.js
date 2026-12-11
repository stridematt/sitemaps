// Miami this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/miami-fl.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["33127", "33128", "33130", "33131", "33132", "33136", "33137"];
const A1 = ["33133", "33134", "33143", "33146", "33156"];
const A2 = ["33125", "33135", "33144", "33145", "33155", "33165", "33174", "33175", "33185"];
const A3 = ["33157", "33158", "33170", "33176", "33177", "33183", "33186", "33187", "33189", "33190", "33030", "33031", "33032", "33033", "33034", "33035"];
const A4 = ["33109", "33139", "33140", "33141", "33149", "33154"];
const A5 = ["33138", "33150", "33160", "33161", "33162", "33167", "33168", "33169", "33179", "33180", "33181"];
const A6 = ["33010", "33012", "33013", "33014", "33015", "33016", "33018", "33122", "33126", "33166", "33172", "33178", "33182"];
export default {
  base: "/christmas-events/miami-fl",
  guide: "/florida-events/miami/best-christmas-activities",
  // Dec 10 2026 (Matt: fix the lowest-CTR big guides; Search Console 28 days): one-week test, landmark first, towns in the description.
  titleTpl: ["Miami Christmas Events {yr}: NightGarden and {n1} More"],
  descTpl: ["{n} Christmas events in Miami, Miami Beach, Coral Gables and Doral for {yr}{fr}, with NightGarden at Fairchild. Dates and prices.", "{n} Christmas events in Miami and Coral Gables for {yr}{fr}, with NightGarden at Fairchild. Dates and prices."],
  needsLandmark: true,
  stay22: { lat: "25.7617", lng: "-80.1918", v: "Downtown Miami and Brickell", c: "miami-this-weekend-map" },
  short: "Miami",
  // Dec 7 2026, Search Console (last 90 days): "polar express miami 2026" (393, 17 clicks), "polar express miami" (266), "winter wonderland miami" (19), "miami christmas events"
  demand: /polar express|elf express|winter wonderland|nightgarden|luminosa|nutcracker|festival of lights/i,
  // Miami by ZIP (the guide's Events, Dec 7: Downtown, Brickell and Wynwood 12, Coral Gables and the Grove 5, Little Havana and Westchester 5, South Dade 5, North Miami and Aventura 4, Doral and Hialeah 3, Miami Beach and the Islands 3)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "miami" ? "Downtown, Brickell and Wynwood" : /coral gables|pinecrest/.test(l) ? "Coral Gables and the Grove" : /westchester/.test(l) ? "Little Havana and Westchester" : /palmetto bay|homestead|cutler bay/.test(l) ? "South Dade" : /miami beach|key biscayne|bay harbor|surfside/.test(l) ? "Miami Beach and the Islands" : /aventura|north miami/.test(l) ? "North Miami and Aventura" : /doral|hialeah/.test(l) ? "Doral and Hialeah" : "Beyond Miami";
    if (A0.includes(z)) return "Downtown, Brickell and Wynwood";
    if (A1.includes(z)) return "Coral Gables and the Grove";
    if (A2.includes(z)) return "Little Havana and Westchester";
    if (A3.includes(z)) return "South Dade";
    if (A4.includes(z)) return "Miami Beach and the Islands";
    if (A5.includes(z)) return "North Miami and Aventura";
    if (A6.includes(z)) return "Doral and Hialeah";
    if (["33196", "33186", "33183"].includes(z)) return "South Dade";   // Dec 10 2026, Florida finish: Kendall
    if (["33054", "33055", "33056"].includes(z)) return "North Miami and Aventura";   // Miami Gardens
    return "Beyond Miami"; },
  order: ["Downtown, Brickell and Wynwood", "Coral Gables and the Grove", "Little Havana and Westchester", "South Dade", "Miami Beach and the Islands", "North Miami and Aventura", "Doral and Hialeah", "Beyond Miami"],
  unit: "area",
  // r 0.4 reaches Homestead and Aventura. metro "miami" has no TR_METROS page on purpose: 1 Christmas train ride within 100 miles this season, under TR_METRO_MIN
  hub: "miami-fl", lat: 25.7617, lng: -80.1918, r: 0.4, city: "Miami", metro: "miami", state: "/christmas-events/florida",
  hood: (pc, area) => area,
  intro: [`We're Matt and Kelsey Cecil, two parents who comb through Miami's Christmas calendar every December, where the season comes with palm trees and a warm night breeze. Miami's family events are spread from Brickell and the Children's Museum to Fairchild's NightGarden in Coral Gables, Pinecrest's lights and the Santa train at the Gold Coast Railroad Museum. Below, the weekend is split by area, with every event's hours, ticket price and the weather we expect.`,
    `With kids, we would keep one day near downtown and the bay, a Santa breakfast and the museum, and give the other to NightGarden, Jungle Island's lights or the train down south. With grandparents in the group, the day plans below keep each day on the mainland or on the beach side, so the causeway traffic stays out of it. For a night out for two, Vizcaya's holiday evening or the Nutcracker is what we would book first; timed entries sell out first.`],
  stay: { "Downtown, Brickell and Wynwood": "Brickell, Miami", "Coral Gables and the Grove": "Coconut Grove, Miami", "Little Havana and Westchester": "Coral Gables, Florida", "South Dade": "Kendall, Miami", "Miami Beach and the Islands": "Miami Beach, Florida", "North Miami and Aventura": "Aventura, Florida", "Doral and Hialeah": "Doral, Florida", "Beyond Miami": "Fort Lauderdale, Florida" },
  stayCity: "Miami, Florida",
  landmark: { name: "NightGarden at Fairchild", re: /nightgarden/i, main: /nightgarden/i, tip: "Weekend evenings are the busiest time there, so with kids we would book the first entry time and bring bug spray for the garden paths" },
  around: `Getting around: Metrorail and the free Metromover cover downtown and Brickell, and Coral Gables runs its own free trolley. Fairchild, Pinecrest, the beaches and the railroad museum are easiest by car, and the causeways slow down on weekend evenings. Check <a href="https://www.miamidade.gov/transit/" rel="noopener">Miami-Dade Transit</a> before you set out.`
};
