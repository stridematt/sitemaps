// Alabama state guide this-weekend page settings (Dec 9 2026; docs/alabama-regions.md, docs/state-build-guide.md section 12).
// The state's own guide, not a city: its base is a placeholder address that never had a page (the D1 move row joins it to
// the guide by place_id US-AL/alabama). The guide covers Tuscaloosa, Opelika, Auburn, Dothan and Enterprise plus the
// biggest events of North Alabama, Birmingham, Montgomery and Mobile and the Gulf Coast; those keep their own guides.
const zip = (pc) => String(pc || "").slice(0, 5);
const inR = (z, a, b) => z >= a && z <= b;
export default {
  base: "/christmas-events/alabama-al",
  guide: "/alabama-events/best-christmas-activities",
  stay22: { lat: "32.3792", lng: "-86.3077", v: "Montgomery, Alabama", c: "alabama-this-weekend-map" },
  short: "Alabama",
  seo: "Alabama",
  inName: "Alabama",
  say: "Alabama", placeWord: "state",
  // Dec 10 2026 (Matt: "make the seo, title and description and the page seo perfect to rank"; Search Console, 28 days):
  // Alabama's event searches name its cities, most for Birmingham ("christmas events birmingham al" and its variants),
  // then the Montgomery and Huntsville parades and lights, Mobile's Nights of Lights, Tuscaloosa and Dothan. The H1 keeps
  // "Activities and Things to Do" and says the guide runs the length of the state.
  descCities: ["Birmingham", "Huntsville", "Montgomery", "Mobile", "Tuscaloosa", "Dothan"],
  h1Things: "Activities and Things to Do from Huntsville to Mobile",
  foundTop: true,
  // the shared-link picture (guideOgImage): Rally's Christmas train, the image the guide's structured data already uses
  ogImage: { url: "https://www.rallytakesthetrain.com/img/book/image/upload/c_fill,g_auto,w_1200,h_630/f_jpg,q_auto/v1791955374/Rally_Takes_The_Christmas_Train.png", w: 1200, h: 630, alt: "Rally the corgi on his Christmas train" },
  footer: {
    stayH: "Coming to Alabama for a Christmas weekend? Where we'd stay",
    // Dec 10 2026 (Matt: "more authentic", about the best Christmas events for kids, couples and families). Names only
    // events that run past the weekend: Glow Wild, Holidays on the Plaza, the Montgomery Zoo lights, Galaxy of Lights, Bellingrath.
    stayP: "If we had one weekend for Alabama's best Christmas nights, we'd stay in Birmingham. Glow Wild at the Birmingham Zoo is close by for the kids, Tuscaloosa's ice rink on Government Plaza is an hour west for a Saturday skate, and the Montgomery Zoo's Christmas lights are about an hour and a half south for a second night out. On a weekend for just the two of you, we'd stay in Huntsville for Galaxy of Lights at the botanical garden, or go down to Mobile for Magic Christmas in Lights at Bellingrath Gardens. Drag the map to stay near whichever you pick. Prices are for this coming Saturday night, for two adults.",
    todoH: "More to book with the family around Alabama",
    todoP: "A Christmas weekend in Alabama has a lot of daylight between the lights. These are the tours, tickets and rentals families book around Birmingham and the rest of the state, with reviews from other parents and free cancellation on many, so you can plan the hours in between.",
    todoTerm: "Birmingham, Alabama",
    state: "-al", stateName: "Alabama",
    links: [
      ["/alabama-events/best-christmas-activities/this-weekend", "Christmas events in Alabama this weekend", "Saturday and Sunday by area, with times and the forecast"],
      ["/alabama-events/north-alabama/best-christmas-activities", "Christmas events in North Alabama", "Our guide to Huntsville, Decatur and Gadsden"],
      ["/alabama-events/birmingham/best-christmas-activities", "Christmas events in Birmingham", "Our Birmingham guide"],
      ["/alabama-events/montgomery/best-christmas-activities", "Christmas events in Montgomery", "Our Montgomery guide"],
      ["/alabama-events/mobile-gulf-coast/best-christmas-activities", "Christmas events in Mobile and the Gulf Coast", "Our guide to Mobile, Daphne and Foley"],
      ["/blog/christmas-train-ride-alabama", "Christmas train rides in Alabama", "Santa trains and holiday rides across the state"],
      ["/museums/train-museums-alabama", "Train museums in Alabama", "Train museums around the state, good for a cold day"],
      ["/christmas-eve-services/birmingham-al", "Christmas Eve services in Birmingham", "Times and denominations side by side"],
      ["/christmas-events/alabama", "Christmas events across Alabama", "Every Alabama town we cover"],
    ],
  },
  // Dec 9 2026 (Search Console, 28 days): statewide queries are mostly Christmas trains (~2,500 impressions, the train
  // guide's) and parades that are past for 2026 (Auburn ~380, Tuscaloosa ~105), so no GUIDE_PARADE and no season word.
  // The well-known events already have pages that rank: Galaxy of Lights, the Tinsel Trail, Skating in the Park and the
  // Nutcracker on their own pages, Ballpark Lights (~100) on the Montgomery guide, Bellingrath and Nights in Lights on the
  // Gulf Coast guide. The state guide leads with what only it carries: Holidays on the Plaza in Tuscaloosa on the season
  // guide, and the Victorian Front Porch Christmas Tour in Opelika (December 9 to 13) on the weekend page.
  demand: /holidays on the plaza|victorian front porch|gardens aglow|north pole stroll|reindeer express|candlelight tours/i,
  guideSkip: /galaxy of lights|tinsel trail|skating in the park|nutcracker|ballpark lights|magic christmas in lights|nights in lights|glow wild|lights of noel|christmas lights festival|christmas at owa|coastal christmas walk|christmas at the falls/i,
  wkLandmark: { name: "Opelika Victorian Front Porch Tour", re: /victorian front porch christmas tour/i, main: /victorian front porch christmas tour/i },
  landmark: { name: "Tuscaloosa Holidays on the Plaza", re: /holidays on the plaza ice rink/i, main: /holidays on the plaza ice rink/i,
    tip: "A skate pass with skates is $15 for the whole day, $12 on Tuesdays, and Santa visits from 3 to 7 pm on December 12, 19, 20 and 21" },
  areas: (pc, loc) => { const z = zip(pc), l = String(loc || "").toLowerCase();
    if (inR(z, "35600", "35999")) return "North Alabama";
    if (inR(z, "35000", "35299") || inR(z, "35400", "35499")) return "Birmingham and Tuscaloosa";
    if (inR(z, "36500", "36699")) return "Mobile and the Gulf Coast";
    if (inR(z, "36300", "36399")) return "Dothan and the Wiregrass";
    if (inR(z, "36000", "36299") || inR(z, "36700", "36999")) return "Montgomery and East Alabama";
    return /huntsville|decatur|gadsden|athens|madison|albertville/.test(l) ? "North Alabama" : /mobile|daphne|foley|theodore|semmes|saraland/.test(l) ? "Mobile and the Gulf Coast"
      : /dothan|enterprise/.test(l) ? "Dothan and the Wiregrass" : /montgomery|opelika|auburn|prattville/.test(l) ? "Montgomery and East Alabama" : "Birmingham and Tuscaloosa"; },
  order: ["Birmingham and Tuscaloosa", "Montgomery and East Alabama", "North Alabama", "Mobile and the Gulf Coast", "Dothan and the Wiregrass"],
  unit: "area",
  // r 1 (the largest allowed) takes bookable offers around the middle of the state; the events themselves come from the guide
  // Dec 9 2026 (Matt): the state weekend page counts every Alabama event this weekend, so it takes in the cards of the
  // state's other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once
  // Dec 9 2026 (Matt: keep state weekend pages under 2 MB for indexing): the 50 biggest events, then a link to every
  // guide's own weekend page (wkPoolLinks), as California, Washington and Virginia
  poolTop: 50,
  pool: ["/christmas-events/north-alabama-al", "/christmas-events/birmingham-al", "/christmas-events/montgomery-al", "/christmas-events/gulf-coast-al"],
  hub: "birmingham-al", lat: 32.8, lng: -86.8, r: 1, city: "Alabama", metro: "birmingham", state: "/christmas-events/alabama",
  hood: (pc, area) => area,
  intro: [`Alabama's Christmas is spread over a long drive, from the rocket city in Huntsville down to the bay in Mobile, so this page keeps only the biggest events on our Alabama guides this weekend, from Birmingham and Montgomery to Opelika, Dothan and the Gulf Coast, and links every guide's full list at the bottom. We're Matt and Kelsey, and we sorted it the way we would for our own family: by part of the state, with times, prices and the forecast.`,
    `Alabama is too long for one day, so we would pick one area each day: Birmingham and Tuscaloosa one day, Montgomery and Opelika the other. Each area's own weekend page has more detail, and every guide is linked at the bottom. For two of you, the Victorian porches in Opelika are the easy pick this weekend.`],
  stay: { "Birmingham and Tuscaloosa": "Birmingham, Alabama", "Montgomery and East Alabama": "Montgomery, Alabama", "North Alabama": "Huntsville, Alabama",
    "Mobile and the Gulf Coast": "Mobile, Alabama", "Dothan and the Wiregrass": "Dothan, Alabama" },
  stayCity: "Birmingham, Alabama",
  around: `Getting around: Alabama is a driving state. I-65 runs from Huntsville through Birmingham and Montgomery to Mobile, Tuscaloosa is about an hour west of Birmingham on I-20/59, and Opelika is about an hour east of Montgomery on I-85.`,
};
