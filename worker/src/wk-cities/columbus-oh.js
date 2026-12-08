// Columbus this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/columbus-oh.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const CORE = ["43201", "43206", "43215"];
const EAST = ["43203", "43205", "43209", "43213", "43219", "43227", "43230", "43232", "43068", "43004", "43110"];
const NORTH = ["43202", "43214", "43224", "43229", "43231", "43235", "43240"];
const WEST = ["43204", "43212", "43221", "43222", "43223", "43228", "43123"];
const SUBURBS = ["43016", "43017", "43065", "43085", "43081", "43082", "43054", "43026", "43015", "43035", "43021"];
const SUBURB_T = /dublin|worthington|powell|westerville|new albany|hilliard|delaware|lewis center|galena/;
export default {
  base: "/christmas-events/columbus-oh",
  guide: "/ohio-events/columbus/best-christmas-activities",
  stay22: { lat: "39.9612", lng: "-82.9988", v: "Downtown Columbus", c: "columbus-this-weekend-map" },
  short: "Columbus",
  // Dec 7 2026, Search Console: people type "columbus ohio" as often as "columbus", and Columbus, Georgia and Wisconsin
  // share the name, so titles and descriptions say Columbus, OH (as the guide's own title does)
  seo: "Columbus, OH",
  // Dec 7 2026, Search Console (last 90 days): "winterfest columbus", "wanderlights columbus", "columbus christmas
  // parade", "conservatory aglow", "holiday pops", "german village", "drone show"
  demand: /winterfest|wanderlights|christmas parade|conservatory aglow|holiday pops|german village|drone show/i,
  // Columbus by ZIP (the guide's Events, Dec 7: Downtown 8 with the 5 that have no ZIP, the Northern Suburbs 7, the
  // East Side 5, North Columbus 1, West Side 1, Beyond 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "columbus" ? "Downtown and the Short North" : SUBURB_T.test(l) ? "Northern Suburbs" : "Beyond Columbus";
    if (CORE.includes(z)) return "Downtown and the Short North";
    if (EAST.includes(z)) return "Franklin Park and the East Side";
    if (NORTH.includes(z)) return "Clintonville and North Columbus";
    if (WEST.includes(z)) return "West Side and Grandview";
    if (SUBURBS.includes(z) || SUBURB_T.test(l)) return "Northern Suburbs";
    return "Beyond Columbus"; },
  order: ["Downtown and the Short North", "Franklin Park and the East Side", "Clintonville and North Columbus", "West Side and Grandview", "Northern Suburbs", "Beyond Columbus"],
  unit: "area",
  // r 0.35 reaches the zoo in Powell and Granville; metro "columbus" is a TR_METROS page
  hub: "columbus-oh", lat: 39.9612, lng: -82.9988, r: 0.35, city: "Columbus", metro: "columbus", state: "/christmas-events/ohio",
  // German Village and the Short North apart from downtown for day plans and hotels
  hood: (pc, area) => { const z = String(pc || "").slice(0, 5); if (area !== "Downtown and the Short North") return area;
    return z === "43206" ? "German Village" : z === "43201" ? "the Short North" : "Downtown Columbus"; },
  intro: [`We're Matt and Kelsey Cecil, two parents who read through the Columbus Christmas calendar every December to find what's worth bundling the kids up for. Columbus splits its season between the light walks downtown and along the Scioto, the zoo's Wildlights up in Powell, and a ring of suburbs, Dublin, Worthington, Hilliard and New Albany, that each throw their own Christkindlmarkt or Santa morning. Everything we track for Saturday and Sunday is below, grouped by part of central Ohio, with start times, ticket prices and the forecast.`,
    `Our pick with kids: the Franklin Park Conservatory's glass houses and COSI by day, Wanderlights downtown after dark, and the zoo's reindeer and lights on the other evening. Grandma and Grandpa joining for the weekend? The day plans lower on this page keep each outing to a single part of the metro, so the car rides stay short. Without the kids, German Village's brick streets and a BalletMet Nutcracker make a good night out; Wildlights' Saturday tickets are the first to go.`],
  stay: { "Downtown Columbus": "Downtown Columbus, Columbus", "the Short North": "Short North, Columbus", "German Village": "German Village, Columbus",
    "Downtown and the Short North": "Short North, Columbus", "Franklin Park and the East Side": "Easton, Columbus", "Clintonville and North Columbus": "Clintonville, Columbus",
    "West Side and Grandview": "Grandview Heights, Ohio", "Northern Suburbs": "Dublin, Ohio", "Beyond Columbus": "Granville, Ohio" },
  stayCity: "Columbus, Ohio",
  landmark: { name: "Wildlights at the Columbus Zoo", re: /wildlights/i, main: /wildlights/i, tip: "The zoo is up in Powell, about half an hour north of downtown, so with kids we would go for the first entry, see the reindeer early and be home before the late crowd" },
  around: `Getting around: downtown, the Short North and German Village are close enough to walk between, and COTA buses run the length of High Street. The zoo in Powell, Easton and the suburbs are easiest by car, with free parking at most of them. Check <a href="https://www.cota.com/" rel="noopener">COTA</a> before you set out, and dress for an Ohio December evening.`
};
