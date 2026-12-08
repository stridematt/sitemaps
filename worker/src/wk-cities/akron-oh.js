// Akron this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/akron-oh.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["44302", "44304", "44307", "44308", "44311", "44326"];
const A1 = ["44303", "44313", "44320", "44321"];
const A2 = ["44301", "44305", "44306", "44312", "44314", "44319"];
const A3 = ["44087", "44221", "44223", "44224", "44236", "44264"];
const A4 = ["44210", "44286", "44333"];
const A5 = ["44256", "44258"];
export default {
  base: "/christmas-events/akron-oh",
  guide: "/ohio-events/akron/best-christmas-activities",
  stay22: { lat: "41.0814", lng: "-81.5190", v: "Downtown Akron", c: "akron-this-weekend-map" },
  short: "Akron",
  // Dec 7 2026, Search Console (last 90 days): "akron children's tree festival 2026" (210), "akron tree festival 2026" (203), "polar express akron ohio" (150), "polar express akron" (114), "akron zoo lights"
  demand: /polar express|tree festival|deck the hall|castle noel|wild lights|winterblast|christmas carol/i,
  // Akron by ZIP (the guide's Events, Dec 7: Downtown and the Zoo 7 with the one that has no ZIP, South and East Akron 6, West Akron 5, Medina 3, Cuyahoga Falls and the North 2, Fairlawn and Bath 2, the Cleveland side 2, Canton 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "akron" ? "Downtown and the Zoo" : /cuyahoga falls|stow|hudson|twinsburg|peninsula/.test(l) ? "Cuyahoga Falls and the North" : /fairlawn|bath/.test(l) ? "Fairlawn and Bath" : /medina/.test(l) ? "Medina" : /canton|north canton|massillon/.test(l) ? "Canton" : /cleveland|independence/.test(l) ? "The Cleveland Side" : "Beyond Akron";
    if (A0.includes(z)) return "Downtown and the Zoo";
    if (A1.includes(z)) return "West Akron and Highland Square";
    if (A2.includes(z)) return "South and East Akron";
    if (A3.includes(z)) return "Cuyahoga Falls and the North";
    if (A4.includes(z)) return "Fairlawn and Bath";
    if (A5.includes(z)) return "Medina";
    if (/^447\d\d$/.test(z)) return "Canton";
    if (/^441\d\d$/.test(z)) return "The Cleveland Side";
    return "Beyond Akron"; },
  order: ["Downtown and the Zoo", "West Akron and Highland Square", "South and East Akron", "Cuyahoga Falls and the North", "Fairlawn and Bath", "Medina", "Canton", "The Cleveland Side", "Beyond Akron"],
  unit: "area",
  // r 0.35 reaches Medina, Canton and Independence. metro "cleveland" is the TR_METROS page for northeast Ohio: 8 Christmas train rides within 100 miles of Akron, all on the Cleveland page
  hub: "akron-oh", lat: 41.0814, lng: -81.519, r: 0.35, city: "Akron", metro: "cleveland", state: "/christmas-events/ohio",
  hood: (pc, area) => area,
  intro: [`We're Matt and Kelsey Cecil, and every December we sort through the Akron Christmas calendar for families, from Stan Hywet's Deck the Hall and the zoo's Wild Lights to Lock 3's Winterblast and Castle Noel's movie displays out in Medina. Akron's season leans on its old landmarks and its parks, with the Cuyahoga Valley, Medina's square and Canton close enough to add on. Below is our complete weekend list for Akron, Saturday and Sunday, with what each event costs, when it runs and what to wear.`,
    `Our pick with kids: a skate at Lock 3 and a Santa visit downtown one day, and Stan Hywet's lit gardens or the zoo after dark the next. Grandparents coming along? The day plans below keep each day in Akron or in one nearby town, so the drives stay short. Without the kids, Weathervane's Christmas Carol or an evening tour of Stan Hywet's manor makes a good night; the Polar Express train in the valley sells out first, so book it before anything else.`],
  stay: { "Downtown and the Zoo": "Downtown Akron, Akron", "West Akron and Highland Square": "Fairlawn, Ohio", "South and East Akron": "Firestone Park, Akron", "Cuyahoga Falls and the North": "Cuyahoga Falls, Ohio", "Fairlawn and Bath": "Fairlawn, Ohio", "Medina": "Medina, Ohio", "Canton": "Canton, Ohio", "The Cleveland Side": "Independence, Ohio", "Beyond Akron": "Hudson, Ohio" },
  stayCity: "Akron, Ohio",
  landmark: { name: "Deck the Hall at Stan Hywet", re: /deck the hall/i, main: /deck the hall/i, tip: "Weekend evenings are the busiest time there, so with kids we would take the first entry, see the manor first and walk the lit gardens after" },
  around: `Getting around: downtown Akron and Lock 3 are walkable, and METRO RTA buses reach most neighborhoods. Stan Hywet, the zoo, Medina, the Cuyahoga Valley and Canton are a drive, and winter roads around here can turn quickly. Check <a href="https://www.akronmetro.org/" rel="noopener">METRO RTA</a> before you set out, and dress for an Ohio December night.`
};
