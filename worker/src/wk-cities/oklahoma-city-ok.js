// Oklahoma City this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/oklahoma-city-ok.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const CORE = ["73102", "73103", "73104", "73106", "73109"];
const NE = ["73105", "73111", "73117", "73121", "73131"];
const NORTH = ["73112", "73114", "73116", "73118", "73120", "73132", "73134", "73142", "73162"];
const SOUTH = ["73119", "73129", "73135", "73139", "73149", "73159", "73160", "73170"];
const EDMOND = ["73003", "73012", "73013", "73025", "73034"];
const WEST = ["73008", "73036", "73064", "73099", "73127", "73128"];
const EAST = ["73110", "73115", "73130", "73141", "73145"];
export default {
  base: "/christmas-events/oklahoma-city-ok",
  guide: "/oklahoma-events/oklahoma-city/best-christmas-activities",
  stay22: { lat: "35.4634", lng: "-97.5151", v: "Bricktown", c: "oklahoma-city-this-weekend-map" },
  // Dec 7 2026, Search Console (last 90 days): people type OKC ("polar express okc" 4,856 impressions, "christmas
  // events okc 2026" 54 with 7 clicks), so the short name is OKC in titles, descriptions and the guide's title
  short: "OKC",
  demand: /polar express|christmas train|safari lights|lights on broadway|sparkle|nutcracker|luminance/i,
  // Oklahoma City by ZIP (the guide's Events, Dec 7: Downtown and Bricktown 8 with the one that has no ZIP, Yukon and
  // the West 5, the Zoo and Northeast 4, Edmond 4, South OKC and Moore 3, Beyond 3, Midwest City 2, North OKC 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "oklahoma city" ? "Downtown and Bricktown" : l === "edmond" ? "Edmond" : /yukon|bethany|mustang|el reno/.test(l) ? "Yukon and the West" : "Beyond OKC";
    if (CORE.includes(z)) return "Downtown and Bricktown";
    if (NE.includes(z)) return "The Zoo and Northeast OKC";
    if (NORTH.includes(z)) return "North OKC and Nichols Hills";
    if (SOUTH.includes(z)) return "South OKC and Moore";
    if (EDMOND.includes(z)) return "Edmond";
    if (WEST.includes(z)) return "Yukon and the West";
    if (EAST.includes(z)) return "Midwest City and Del City";
    return "Beyond OKC"; },
  order: ["Downtown and Bricktown", "The Zoo and Northeast OKC", "North OKC and Nichols Hills", "South OKC and Moore", "Edmond", "Yukon and the West", "Midwest City and Del City", "Beyond OKC"],
  unit: "area",
  // r 0.45 reaches Shawnee and El Reno. metro "oklahoma-city" has no TR_METROS page on purpose: 2 Christmas train rides
  // within 100 miles this season, under TR_METRO_MIN, so no thin metro page; the weekend page still lists them
  hub: "oklahoma-city-ok", lat: 35.4676, lng: -97.5164, r: 0.45, city: "Oklahoma City", metro: "oklahoma-city", state: "/christmas-events/oklahoma",
  hood: (pc, area) => { const z = String(pc || "").slice(0, 5); if (area !== "Downtown and Bricktown") return area;
    return z === "73106" ? "Midtown and the Plaza District" : "Downtown and Bricktown"; },
  intro: [`We're Matt and Kelsey Cecil, two parents who go through the OKC Christmas calendar every December so you can see the whole weekend in one place. Oklahoma City does a lot of its season downtown, the rink and the lights at Scissortail Park, the ballet and the theater, and then the zoo, the railway museum and Edmond and Yukon's own traditions fill in around it. This page lists every Christmas event we track in and around Oklahoma City for Saturday and Sunday, with times, prices and the weather.`,
    `With kids, we would give one day to downtown and Bricktown, a skate at Devon Ice Rink and the walk through Scissortail, and the other to the zoo's Safari Lights or the Polar Express train. Bringing grandparents? The day plans below keep each day around one part of the metro, so the drives between stops stay short. For a night out for two, the Nutcracker or a Christmas Carol downtown is where we would start, and the train's weekend seats go first.`],
  stay: { "Downtown and Bricktown": "Bricktown, Oklahoma City", "Midtown and the Plaza District": "Midtown, Oklahoma City", "The Zoo and Northeast OKC": "Bricktown, Oklahoma City",
    "North OKC and Nichols Hills": "Quail Springs, Oklahoma City", "South OKC and Moore": "Moore, Oklahoma", "Edmond": "Edmond, Oklahoma", "Yukon and the West": "Yukon, Oklahoma",
    "Midwest City and Del City": "Midwest City, Oklahoma", "Beyond OKC": "Norman, Oklahoma" },
  stayCity: "Oklahoma City, Oklahoma",
  landmark: { name: "the Polar Express train ride in OKC", re: /polar express train ride/i, main: /polar express train ride/i, tip: "Weekend rides are the first to go, so with kids we would book the earliest ride we could find and come in pajamas" },
  around: `Getting around: the OKC Streetcar loops through downtown, Bricktown, Midtown and Scissortail Park, so a downtown day needs no car. The zoo, the railway museum, Edmond and Yukon are an easy drive with free parking at most stops. Check <a href="https://embarkok.com/" rel="noopener">EMBARK</a> before you set out, and dress for an Oklahoma wind.`
};
