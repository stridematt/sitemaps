// St. Petersburg this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/st-petersburg-fl.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["33701", "33704"];
const A1 = ["33705", "33711", "33712"];
const A2 = ["33707", "33709", "33710", "33713", "33714"];
const A3 = ["33702", "33703", "33716"];
const A4 = ["33706", "33708", "33785", "33786", "33767"];
export default {
  base: "/christmas-events/st-petersburg-fl",
  guide: "/florida-events/st-petersburg/best-christmas-activities",
  stay22: { lat: "27.7709", lng: "-82.6363", v: "Downtown St. Pete", c: "st-petersburg-this-weekend-map" },
  short: "St. Pete",
  // Dec 7 2026, Search Console (last 90 days): "st pete christmas parade 2026" (448), "st pete santa parade" (258), "st pete tree lighting" (190), "st pete boat parade" (56). People type St. Pete, the short name
  demand: /christmas parade|santa parade|boat parade|tree lighting|polar express|rudolph limited|holiday lights in the gardens|enchant/i,
  // St. Petersburg by ZIP (the guide's Events, Dec 7: Downtown and the Old Northeast 12 with the 3 that have no ZIP, South St. Pete 7, West St. Pete and Gulfport 6, the Gulf Beaches 6, Clearwater and Largo 3, Tampa 3, Northeast 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "st. petersburg" ? "Downtown and the Old Northeast" : /gulfport/.test(l) ? "West St. Pete and Gulfport" : /treasure island|madeira|st\.? pete beach|indian rocks|redington/.test(l) ? "The Gulf Beaches" : /clearwater|largo|dunedin|seminole/.test(l) ? "Clearwater and Largo" : /tampa/.test(l) ? "Tampa" : "Beyond St. Pete";
    if (A0.includes(z)) return "Downtown and the Old Northeast";
    if (A1.includes(z)) return "South St. Pete";
    if (A2.includes(z)) return "West St. Pete and Gulfport";
    if (A3.includes(z)) return "Northeast and Gateway";
    if (A4.includes(z)) return "The Gulf Beaches";
    if (/^337[5-7]\d$/.test(z)) return "Clearwater and Largo";
    if (/^336\d\d$/.test(z)) return "Tampa";
    if (/^346\d\d$/.test(z)) return "Dunedin, Tarpon Springs and North Pinellas";   // Dec 10 2026, Florida finish
    if (/^3378[0-2]$/.test(z)) return "Clearwater and Largo";   // Pinellas Park
    return "Beyond St. Pete"; },
  order: ["Downtown and the Old Northeast", "South St. Pete", "West St. Pete and Gulfport", "Northeast and Gateway", "The Gulf Beaches", "Clearwater and Largo", "Tampa", "Dunedin, Tarpon Springs and North Pinellas", "Beyond St. Pete"],
  unit: "area",
  // r 0.35 reaches Clearwater, Largo and downtown Tampa. metro "st-petersburg" has no TR_METROS page on purpose: 2 Christmas train rides within 100 miles this season, under TR_METRO_MIN
  hub: "st-petersburg-fl", lat: 27.7676, lng: -82.6403, r: 0.35, city: "St. Petersburg", metro: "st-petersburg", state: "/christmas-events/florida",
  hood: (pc, area) => area,
  intro: [`We're Matt and Kelsey Cecil, two parents who go through the St. Pete Christmas calendar every December, which here means boat parades as much as Santa visits. St. Pete's season runs along the water: the lighted boat parade downtown, the beach towns' own parades and festivals of lights, and the gardens in Largo just up the road. All of Saturday and Sunday is listed below by part of town, each event with its times, its cost and the forecast.`,
    `With kids, we would spend one evening downtown on the waterfront and the pier and give the other to a beach town's parade or the train in Largo. Coming with grandparents? The day plans below keep each day on the bay side or the Gulf side, so nobody crosses the county twice. For a night out for two, a boat parade from a waterfront table or Enchant's light maze would top our list, and the timed tickets go first.`],
  stay: { "Downtown and the Old Northeast": "Downtown St. Petersburg, St. Petersburg", "South St. Pete": "Downtown St. Petersburg, St. Petersburg", "West St. Pete and Gulfport": "Gulfport, Florida", "Northeast and Gateway": "Gateway, St. Petersburg", "The Gulf Beaches": "St. Pete Beach, Florida", "Clearwater and Largo": "Clearwater Beach, Florida", "Tampa": "Downtown Tampa, Tampa", "Beyond St. Pete": "Clearwater, Florida" },
  stayCity: "St. Petersburg, Florida",
  landmark: { name: "Enchant St. Petersburg", re: /enchant/i, main: /enchant st\.? petersburg/i, tip: "Weekend evenings are the busiest time there, so with kids we would book the earliest entry and walk the maze before the late crowd" },
  around: `Getting around: downtown St. Pete and the pier are easy on foot, the Looper trolley loops downtown, and the SunRunner runs from downtown out to St. Pete Beach. Clearwater, Largo and Tampa are a drive over the causeways and bridges. Check <a href="https://www.psta.net/" rel="noopener">PSTA</a> before you set out.`
};
