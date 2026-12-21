// North Alabama this-weekend page settings (Dec 9 2026; docs/alabama-regions.md, docs/state-build-guide.md).
// A region guide, not a city: its base is a placeholder address that never had a page (the region's D1 move row joins it
// to the guide by place_id US-AL/north-alabama), so the weekend machinery works as for every other guide. It takes in
// Huntsville, Madison, Decatur, Athens, Albertville and Gadsden; Birmingham keeps its own guide.
const zip = (pc) => String(pc || "").slice(0, 5);
const inR = (z, a, b) => z >= a && z <= b;
export default {
  base: "/christmas-events/north-alabama-al",
  guide: "/alabama-events/north-alabama/best-christmas-activities",
  stay22: { lat: "34.7304", lng: "-86.5861", v: "Huntsville, North Alabama", c: "north-alabama-this-weekend-map" },
  short: "North Alabama",       // FAQ questions: "in North Alabama this weekend" (13 characters)
  seo: "Huntsville",            // Dec 9 2026 (Search Console, 90 days): nobody searches "north alabama"; Huntsville is the searched name
  inName: "Huntsville and North Alabama",   // Dec 9 2026: the weekend H1 names both; too long for the title, which then says "Huntsville" with the dates
  say: "North Alabama", placeWord: "region",
  // Dec 10 2026 (Matt: the Alabama SEO upgrade on every region and city guide; Search Console, 28 days): Huntsville searches name the events first (Galaxy of Lights, the Tinsel Trail, Skating in the Park, the Nutcracker), then Huntsville and Decatur parades.
  // Descriptions name only events on this guide that run well into the season (guideSeo descTpl).
  descTpl: ["{n} Christmas events in Huntsville, Madison, Decatur, Athens and Gadsden for {yr}{fr}, from Skating in the Park to Christmas at the Falls. Dates and prices.", "{n} Christmas events in Huntsville, Madison, Decatur and Gadsden for {yr}{fr}, with Skating in the Park and Christmas at the Falls. Dates and prices.", "{n} Christmas events in Huntsville, Madison, Decatur and Gadsden for {yr}{fr}, with dates and prices."],
  h1Things: "Activities and Things to Do in Huntsville, Madison and Decatur",
  foundLive: true,
  ogImage: { url: "https://www.rallytakesthetrain.com/img/book/image/upload/c_fill,g_auto,w_1200,h_630/f_jpg,q_auto/v1791955374/Rally_Takes_The_Christmas_Train.png", w: 1200, h: 630, alt: "Rally the corgi on his Christmas train" },
  // the bottom of the guide: hotels (Stay22 map), things to book (Viator) and links to the rest of Alabama on the site
  // (region-footer.js). Every link checked live Dec 9 2026.
  footer: {
    stayH: "Coming to North Alabama for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Huntsville, near downtown or Bridge Street. From either one, Galaxy of Lights, the rink at the Museum of Art and the Tinsel Trail are a short drive, and Decatur and Athens are about half an hour west. Planning a Gadsden night at the falls instead? Drag the map southeast. Prices are for the coming Saturday night, for two adults.",
    todoH: "More to book with the family around North Alabama",
    todoP: "A Christmas weekend around Huntsville has a lot of daylight between the lights. These are the tours, tickets and rentals families book around Huntsville and the Tennessee Valley, with reviews from other parents and free cancellation on many, so you can plan the hours in between.",
    todoTerm: "Huntsville, Alabama",
    state: "-al", stateName: "Alabama",
    links: [
      ["/alabama-events/north-alabama/best-christmas-activities/this-weekend", "Christmas events in North Alabama this weekend", "Saturday and Sunday by area, with times and the forecast"],
      ["/alabama-events/birmingham/best-christmas-activities", "Christmas events in Birmingham", "Our Birmingham guide, about 90 minutes south"],
      ["/alabama-events/montgomery/best-christmas-activities", "Christmas events in Montgomery", "Our Montgomery guide"],
      ["/blog/christmas-train-ride-alabama", "Christmas train rides in Alabama", "Santa trains and holiday rides across the state"],
      ["/christmas-train-rides/alabama/north-star-limited-huntsville", "North Star Limited in Huntsville", "The North Alabama Railroad Museum's Santa train"],
      ["/museums/train-museums-alabama", "Train museums in Alabama", "Train museums around the state, good for a cold day"],
      ["/christmas-eve-services/huntsville-al", "Christmas Eve services in Huntsville", "Times and denominations side by side"],
      ["/christmas-eve-services/decatur-al", "Christmas Eve services in Decatur", "Times and denominations side by side"],
      ["/christmas-events/alabama", "Christmas events across Alabama", "Every Alabama town we cover"],
    ],
  },
  // Dec 9 2026 (Search Console, 28 days): Christmas trains lead Alabama; in North Alabama the lights come next (Galaxy of
  // Lights ~220 impressions, Tinsel Trail ~120), then Skating in the Park (~50) and The Nutcracker (~45). Huntsville's and
  // Decatur's parades (~370 together) are past for 2026, so no GUIDE_PARADE and the season word is "Lights". Galaxy of
  // Lights, the Tinsel Trail, the rink and The Nutcracker already rank on their own event pages (positions 8 to 10), so
  // the guide's description leaves them out (guideSkip) and leads with Christmas at the Falls in Gadsden, which no page of
  // ours ranks for; the weekend page leads with Santa at Bridge Street, so the two snippets name different events first.
  demand: /galaxy of lights|tinsel trail|skating in the park|nutcracker|christmas at the falls|christmas on the coosa|decatur christmas tour|bridge street/i,
  guideWord: "Lights",
  guideSkip: /tinsel trail|skating in the park|nutcracker/i,
  wkLandmark: { name: "Bridge Street Santa", re: /santa and the holiday light shows at bridge street/i, main: /santa and the holiday light shows at bridge street/i },
  // Dec 9 2026 (Search Console, second pass): "galaxy of lights huntsville al" is the region's most-searched event (~95
  // impressions in 90 days) and its own event page sits at position 9.6 with no clicks, so the guide leads with it now
  landmark: { name: "Galaxy of Lights Huntsville", re: /galaxy of lights at huntsville botanical garden/i, main: /galaxy of lights at huntsville botanical garden/i,
    tip: "Walking nights take timed entry from 4:30 pm and driving nights let the whole family stay in one $40 car" },
  areas: (pc, loc) => { const z = zip(pc), l = String(loc || "").toLowerCase();
    if (!z) return /decatur|athens|priceville|moulton/.test(l) ? "Decatur and Athens" : /gadsden|albertville|guntersville|arab/.test(l) ? "Gadsden and Albertville" : "Huntsville and Madison";
    if (inR(z, "35601", "35603") || inR(z, "35611", "35614") || ["35622", "35650", "35670", "35673"].includes(z)) return "Decatur and Athens";
    if (inR(z, "35901", "35907") || inR(z, "35950", "35957") || ["35016", "35976"].includes(z)) return "Gadsden and Albertville";
    return "Huntsville and Madison"; },
  order: ["Huntsville and Madison", "Decatur and Athens", "Gadsden and Albertville"],
  unit: "area",
  // r 0.75 from the middle of the region reaches Athens and Gadsden (about 0.63 degrees each way)
  hub: "huntsville-al", lat: 34.45, lng: -86.45, r: 0.75, city: "North Alabama", metro: "huntsville", state: "/christmas-events/alabama",
  hood: (pc, area) => area,
  intro: [`In North Alabama the weekend spreads from Huntsville and Madison across the Tennessee River to Decatur and Athens, and over Sand Mountain to Albertville and Gadsden. We're Matt and Kelsey, and these are the events we would choose from as parents, grouped by area with times, prices and the forecast. Birmingham has its own weekend page.`,
    `The towns are spread out, so we would keep each day to one area: Huntsville's lights, rink and Santa one day, Gadsden's falls and riverfront the other. For two of you, a walking night at Galaxy of Lights is the easy pick.`],
  stay: { "Huntsville and Madison": "Huntsville, Alabama", "Decatur and Athens": "Decatur, Alabama", "Gadsden and Albertville": "Gadsden, Alabama" },
  stayCity: "Huntsville, Alabama",
  around: `Getting around: North Alabama is a driving region. I-565 links Huntsville and Madison to I-65 toward Decatur and Athens, and Gadsden is about an hour and a half southeast of Huntsville by US-431.`,
};
