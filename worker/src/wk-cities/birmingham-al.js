// Birmingham this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/birmingham-al.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["35203", "35205", "35233", "35294"];
const A1 = ["35213", "35222", "35223", "35253"];
const A2 = ["35216", "35226", "35244"];
const A3 = ["35242", "35243"];
const A4 = ["35023", "35126", "35180", "35214", "35215"];
const A5 = ["35007", "35040", "35124"];
export default {
  base: "/christmas-events/birmingham-al",
  guide: "/alabama-events/birmingham/best-christmas-activities",
  // Dec 10 2026 (Matt: the Alabama SEO upgrade on every region and city guide; Search Console, 28 days): "christmas events / activities / things to do birmingham al" and the suburbs (Alabaster, Homewood, Trussville, Hoover); the title, best CTR on the site at 4.9%, stays.
  // Descriptions name only events on this guide that run well into the season (guideSeo descTpl).
  descTpl: ["{n} Christmas events in Birmingham, Hoover, Vestavia Hills, Homewood and Alabaster for {yr}{fr}, with the Lights of Noel drive-thru. Dates and prices.", "{n} Christmas events in Birmingham, Hoover, Vestavia Hills and Homewood for {yr}{fr}, with the Lights of Noel drive-thru. Dates and prices.", "{n} Christmas events in Birmingham, Hoover, Vestavia Hills and Homewood for {yr}{fr}, with dates and prices."],
  h1Things: "Activities and Things to Do with Hoover, Homewood and Vestavia Hills",
  foundLive: true,
  stay22: { lat: "33.5186", lng: "-86.8104", v: "Downtown Birmingham", c: "birmingham-this-weekend-map" },
  short: "Birmingham",
  // Dec 8 2026, Search Console: Birmingham, Michigan and Birmingham in England share the name ("birmingham mi christmas market 2026", "birmingham royal ballet nutcracker"), so titles and descriptions say Birmingham, AL
  seo: "Birmingham, AL",
  // Dec 7 2026, Search Console (last 90 days): "polar express birmingham al" (456, 5 clicks) and "polar express train ride birmingham al" (189), "birmingham tree lighting 2026" (318, 7 clicks), "christmas events birmingham al" (65), "north pole express birmingham al" (34)
  demand: /north pole express|santa train|glow wild|lights of noel|holiday spectacular|alabama theatre|nativity/i,
  // Birmingham by ZIP (the guide's Events, Dec 7: Hoover and Vestavia Hills 6, Downtown and Southside 3, the 280 Corridor 2, Mountain Brook and the East 3, the North and West 4, Calera 2)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "birmingham" ? "Downtown and Southside" : /mountain brook|irondale/.test(l) ? "Mountain Brook and the East" : /hoover|vestavia/.test(l) ? "Hoover and Vestavia Hills" : /pinson|warrior|hueytown/.test(l) ? "The North and West" : /calera|alabaster|pelham/.test(l) ? "Calera and the South" : "Beyond Birmingham";
    if (A0.includes(z)) return "Downtown and Southside";
    if (A1.includes(z)) return "Mountain Brook and the East";
    if (A2.includes(z)) return "Hoover and Vestavia Hills";
    if (A3.includes(z)) return "The 280 Corridor";
    if (A4.includes(z)) return "The North and West";
    if (A5.includes(z)) return "Calera and the South";
    return "Beyond Birmingham"; },
  order: ["Downtown and Southside", "Mountain Brook and the East", "Hoover and Vestavia Hills", "The 280 Corridor", "The North and West", "Calera and the South", "Beyond Birmingham"],
  unit: "area",
  // r 0.4 reaches Calera, Warrior and Hueytown. metro "birmingham" has no TR_METROS page on purpose: 4 Christmas train rides within 100 miles this season, under TR_METRO_MIN
  hub: "birmingham-al", lat: 33.5186, lng: -86.8104, r: 0.4, city: "Birmingham", metro: "birmingham", state: "/christmas-events/alabama",
  hood: (pc, area) => area,
  intro: [`Birmingham's best-known Christmas train runs south of town in Calera, where the Heart of Dixie Railroad Museum sends out the North Pole Express, and we're Matt and Kelsey Cecil, two parents who sort the metro's December listings for families each year. In the city, the Botanical Gardens hold Glow Wild's lantern festival, the Alabama Theatre screens holiday films under its old organ, Red Mountain Theatre puts on its Holiday Spectacular, and the Lights of Noel drive-through runs nightly, while Hoover and Vestavia libraries fill the weekends with Santa visits. Everything on this weekend is below, by area, with times, prices and weather.`,
    `We'd split a weekend with kids this way: the train in Calera one morning and an Alabama Theatre film that afternoon, then Glow Wild after dark on the second night. Bringing grandparents? The day plans below keep each day over the mountain or downtown, not both. For grown-ups, the Red Mountain Theatre show and dinner in Southside make a night; the North Pole Express sells its weekend seats long before the rest.`],
  stay: { "Downtown and Southside": "Downtown Birmingham, Birmingham", "Mountain Brook and the East": "Mountain Brook, Alabama", "Hoover and Vestavia Hills": "Hoover, Alabama", "The 280 Corridor": "Inverness, Birmingham", "The North and West": "Birmingham, Alabama", "Calera and the South": "Pelham, Alabama", "Beyond Birmingham": "Trussville, Alabama" },
  stayCity: "Birmingham, Alabama",
  landmark: { name: "the North Pole Express in Calera", re: /north pole express/i, main: /north pole express at the heart of dixie/i, tip: "It's about forty minutes south of downtown, so with kids we would book an early ride and look around the railroad museum before boarding" },
  around: `Getting around: Birmingham is a driving city, and I-65 and US 280 back up on December evenings, so keep each day to one side of Red Mountain. Downtown, the Alabama Theatre and Southside are close together, and MAX buses cover the main roads. Calera is about forty minutes south. Check <a href="https://www.maxtransit.org/" rel="noopener">MAX Transit</a> before you set out.`
};
