// Durham this-weekend page settings (Dec 7 2026; how it was built: docs/weekend-cities/durham-nc.md).
// One file per city: see docs/weekend-page-playbook.md section 0. Every field is checked by worker/test/wkcity.test.mjs.
const A0 = ["27701", "27702"];
const A1 = ["27705", "27708"];
const A2 = ["27704", "27712"];
const A3 = ["27703"];
const A4 = ["27707", "27709", "27713"];
export default {
  base: "/christmas-events/durham-nc",
  guide: "/north-carolina-events/durham/best-christmas-activities",
  stay22: { lat: "35.9940", lng: "-78.8986", v: "Downtown and American Tobacco", c: "durham-this-weekend-map" },
  short: "Durham",
  // Dec 7 2026, Search Console (last 90 days): "durham christmas parade 2026" (335), "festibull of lights durham nc" (109), "durham tower lighting 2026" (88), "durham christmas tree lighting 2026"
  demand: /festibull|holiday parade|nutcracker|christmas carol|candlelight|santa on the roof|holidays in the park/i,
  // Durham by ZIP (the guide's Events, Dec 7: Downtown Durham 9 with the one that has no ZIP, South Durham and Southpoint 3, North Durham 2, East Durham 2, Duke and the West 1, the Southwest 1)
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return l === "durham" ? "Downtown and American Tobacco" : "Beyond Durham";
    if (A0.includes(z)) return "Downtown and American Tobacco";
    if (A1.includes(z)) return "Duke and the West";
    if (A2.includes(z)) return "North Durham";
    if (A3.includes(z)) return "East Durham";
    if (A4.includes(z)) return "South Durham and Southpoint";
    return "Beyond Durham"; },
  order: ["Downtown and American Tobacco", "Duke and the West", "North Durham", "East Durham", "South Durham and Southpoint", "Beyond Durham"],
  unit: "area",
  // r 0.25 keeps the page to Durham and Southpoint. metro "durham" has no TR_METROS page on purpose: 4 Christmas train rides within 100 miles this season, under TR_METRO_MIN
  hub: "durham-nc", lat: 35.994, lng: -78.8986, r: 0.25, city: "Durham", metro: "durham", state: "/christmas-events/north-carolina",
  hood: (pc, area) => area,
  intro: [`Durham's December is compact and walkable, centered on the old tobacco warehouses downtown, and we're Matt and Kelsey Cecil, the parents who go through the city's Christmas listings every year for families. The Bulls' ballpark turns into the FestiBull of Lights, Santa climbs onto the roof of The Durham Hotel, DPAC stages A Christmas Carol and two Nutcrackers including a hip hop one, the holiday parade comes down Main Street, and Duke Homestead lights its farm buildings by candle. Saturday's and Sunday's events are listed below by part of town, with hours, ticket prices and the forecast. Durham's events sit close together, so one parking spot covers most of a day.`,
    `Here's how we'd plan a weekend with kids: FestiBull at the ballpark one evening, then a Southpoint craft morning and Duke Homestead's candlelight tour the next day. If grandparents are along, the day plans below keep each day downtown or on the south side, so nobody needs a long walk. For a night out on your own, A Christmas Carol at DPAC and dinner around the American Tobacco Campus make the evening; DPAC's weekend shows and the ballpark's Saturday nights sell first. On a rainy Saturday, the Museum of Life and Science in North Durham and the craft workshops at the Southpoint library branch make good indoor backups,.`],
  stay: { "Downtown and American Tobacco": "Downtown Durham, Durham", "Duke and the West": "Duke University, Durham", "North Durham": "Durham, North Carolina", "East Durham": "Downtown Durham, Durham", "South Durham and Southpoint": "Southpoint, Durham", "Beyond Durham": "Chapel Hill, North Carolina" },
  stayCity: "Durham, North Carolina",
  landmark: { name: "the FestiBull of Lights", re: /festibull/i, main: /festibull of lights/i, tip: "It's at the ballpark downtown, so with kids we would go right at opening, walk the lit concourse before the crowd builds, then cross to dinner on the American Tobacco Campus next door" },
  around: `Getting around: downtown Durham, the ballpark, DPAC and the American Tobacco Campus are all within a few blocks, and GoDurham buses run from the downtown station to Duke, Southpoint and North Durham. Duke Homestead and Southpoint are short drives, and parking decks downtown fill on DPAC nights. The Durham Bulls Athletic Park sits at the south edge of downtown beside the American Tobacco Campus, where the lawn and the old water tower make an easy meeting point, and Duke Homestead is about ten minutes north up Guess Road. Southpoint's mall and the libraries on the south side are closest to I-40, which helps if you are coming from Raleigh or Chapel Hill. Brightleaf Square and the Durham Hotel are a short walk from DPAC along Main Street, and the Durham Central Park area hosts the Saturday farmers market, so a downtown morning can start there before the shows and the rooftop Santa. If you drive in from Raleigh, the Durham Freeway drops you at the ballpark in about half an hour outside rush hour. Duke Gardens and the Duke Chapel quad are on West Campus, a short drive or bus ride from downtown, and make a quiet walk between a morning event and an evening show; Duke Homestead's candlelight evening is on the north side, about ten minutes from either. Bull City kids tend to know the bronze bull statue in CCB Plaza, which makes a handy landmark for meeting up after the parade, and the Durham Hotel's rooftop is about a block away. Cold nights here are mild by northern standards but damp, so a rain shell matters more than a heavy coat. Check <a href="https://godurhamtransit.org/" rel="noopener">GoDurham</a> before you set out.`
};
