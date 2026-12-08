// New York City this-weekend page settings (Dec 7 2026, the first city). One file per city: see
// docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
export default {
  base: "/christmas-events/new-york-ny",
  guide: "/new-york-events/new-york-city/best-christmas-activities",
  // Stay22 (loaded by the Worker on this page only): hotel map center, its area name and campaign
  stay22: { lat: "40.7587", lng: "-73.9787", v: "Midtown Manhattan", c: "nyc-this-weekend-map" },
  short: "NYC",
  // Dec 7 2026, Search Console (last 90 days, site-wide): the events people search by name in this city. They come
  // right after the landmark when the weekend page and the guide pick which events to name in their descriptions
  demand: /nostalgia train|holiday train show|grand central holiday fair|origami|santaland|lightscape/i,
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 3), l = String(loc || "").toLowerCase();
    if (/^10[012]$/.test(z) || (l === "new york" || l === "manhattan") && !z) return "Manhattan";
    if (z === "112" || l === "brooklyn") return "Brooklyn";
    if (z === "104" || l === "bronx" || l === "the bronx") return "The Bronx";
    if (z === "103" || l === "staten island") return "Staten Island";
    if (/^11[01346]$/.test(z) || /queens|flushing|jamaica|astoria|long island city|corona|forest hills/.test(l)) return "Queens";
    return "Beyond the five boroughs"; },
  order: ["Manhattan", "Brooklyn", "Queens", "The Bronx", "Staten Island", "Beyond the five boroughs"],
  unit: "borough",
  hub: "new-york-ny", lat: 40.7128, lng: -74.006, r: 0.35, city: "New York City", metro: "new-york-city", state: "/christmas-events/new-york",
  // Manhattan neighborhoods by ZIP, for the day plans (events close enough to do in one day)
  hood: (pc, area) => { const z = String(pc || "").slice(0, 5); if (area !== "Manhattan") return area;
    for (const [nm, zs] of [["Lower Manhattan", "10004 10005 10006 10007 10038 10280 10281 10282"], ["Downtown", "10002 10003 10009 10012 10013 10014"],
      ["Chelsea and Flatiron", "10010 10011 10016"], ["Midtown", "10001 10017 10018 10019 10020 10022 10036 10103 10104 10105 10106 10107 10110 10111 10112 10119 10121 10123 10152 10153 10154 10165 10166 10167 10168 10169 10170 10171 10172 10173 10174 10177"],
      ["the Upper East Side", "10021 10028 10044 10065 10075 10128 10162"], ["the Upper West Side", "10023 10024 10025 10069"], ["Harlem and Upper Manhattan", "10026 10027 10029 10030 10031 10032 10033 10034 10035 10037 10039 10040"]])
      if (zs.split(" ").includes(z)) return nm;
    return "Manhattan"; },
  // Dec 7 2026 (Matt: "match Matt and Kelsey's tone", and different from the NYC city page): the weekend page's own
  // first-person intro. Their rules: no visits claimed, no kids named or aged, no dashes or exclamation marks.
  // Dec 7 2026, second pass (Matt: "parents who want to help parents find the best Christmas events in NYC for their
  // kids, family outings and date night")
  intro: [`We're Matt and Kelsey Cecil, and we're parents first. Every December we end up asking what every parent asks: what's actually worth doing with the kids this weekend, and what's worth the trip into the city? We built this page to answer that for New York City. It lists every Christmas event we track for Saturday and Sunday, with times, prices and the weather.`,
    `Start with what the kids will love: Santa visits, holiday train shows, tree lightings and shows made for little ones. Going out as a whole family? Our day plans below keep everyone in one neighborhood from morning to evening, so nobody spends the afternoon on the subway. And if you have a sitter lined up, look at date night and after dark. Christmas lights, a skate and a show is our idea of a perfect night out together, and the best tickets go first, so book by Friday.`],
  // Dec 7 2026 (Stay22 on the NYC weekend page): hotel searches by neighborhood, for "make it a weekend". The Stay22
  // script on the page turns these Booking.com links into Stay22 affiliate links when the page loads.
  stay: { "Midtown": "Midtown Manhattan, New York", "Lower Manhattan": "Financial District, New York", "Downtown": "Greenwich Village, New York",
    "Chelsea and Flatiron": "Chelsea, New York", "the Upper East Side": "Upper East Side, New York", "the Upper West Side": "Upper West Side, New York",
    "Harlem and Upper Manhattan": "Harlem, New York", "Brooklyn": "Brooklyn, New York", "Queens": "Long Island City, New York", "Manhattan": "Manhattan, New York" },
  stayCity: "New York City, New York",
  // the landmark parents ask an AI about ("Is it worth going to <name> with kids this weekend?"): re finds its events
  // on the weekend list, main picks the one to lead with (here the tree)
  landmark: { name: "Rockefeller Center", re: /rockefeller/i, main: /tree/i },
  around: `Getting around: the subway is the easy way between boroughs, but planned work often changes weekend service, so check <a href="https://www.mta.info" rel="noopener">the MTA's service changes</a> for your line before you set out. Big shows sell out on weekends, so book the ones with a ticket link before Friday.`
};
