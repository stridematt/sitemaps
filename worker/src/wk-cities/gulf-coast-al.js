// Mobile and the Gulf Coast this-weekend page settings (Dec 9 2026; docs/alabama-regions.md, docs/state-build-guide.md).
// A region guide, not a city: its base is a placeholder address that never had a page (the region's D1 move row joins it
// to the guide by place_id US-AL/gulf-coast), so the weekend machinery works as for every other guide. It takes in
// Mobile, Daphne, Saraland and Foley, with Theodore, Grand Bay, Semmes and Citronelle around them.
const zip = (pc) => String(pc || "").slice(0, 5);
const NORTH = ["36505", "36512", "36521", "36522", "36525", "36571", "36572", "36575", "36587", "36610", "36611", "36613"];
export default {
  base: "/christmas-events/gulf-coast-al",
  guide: "/alabama-events/mobile-gulf-coast/best-christmas-activities",
  // Dec 10 2026 (Matt: the Alabama SEO upgrade on every region and city guide; Search Console, 28 days): Christmas Nights in Lights, drive-through lights in Mobile, and Daphne and Saraland parades and tree lightings.
  // Descriptions name only events on this guide that run well into the season (guideSeo descTpl).
  descTpl: ["{n} Christmas events in Mobile, Daphne, Saraland and Foley for {yr}{fr}, from Christmas Nights in Lights to Bellingrath Gardens. Dates and prices.", "{n} Christmas events in Mobile, Daphne, Saraland and Foley for {yr}{fr}, with dates and prices."],
  h1Things: "Activities and Things to Do from Mobile to Foley",
  foundLive: true,
  ogImage: { url: "https://www.rallytakesthetrain.com/img/book/image/upload/c_fill,g_auto,w_1200,h_630/f_jpg,q_auto/v1791955374/Rally_Takes_The_Christmas_Train.png", w: 1200, h: 630, alt: "Rally the corgi on his Christmas train" },
  stay22: { lat: "30.6913", lng: "-88.0437", v: "Mobile, Gulf Coast", c: "gulf-coast-this-weekend-map" },
  short: "Mobile",              // FAQ questions: "in Mobile this weekend" (Mobile is how the area is searched)
  seo: "Mobile",               // titles: "Mobile" is how people search the area, and the full name leaves no room for the count
  inName: "Mobile and the Gulf Coast",
  say: "Mobile and the Gulf Coast", placeWord: "region",
  // the bottom of the guide: hotels (Stay22 map), things to book (Viator) and links to the rest of Alabama on the site
  // (region-footer.js). Every link checked live Dec 9 2026.
  footer: {
    stayH: "Coming to Mobile for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in downtown Mobile, near the Saenger and Dauphin Street. From there Bellingrath is about 30 minutes south, the Dauphin Way lights are ten minutes west, and Daphne is across the bay on I-10. Planning a day at OWA in Foley instead? Drag the map east toward the beaches. Prices are for the coming Saturday night, for two adults.",
    todoH: "More to book with the family around Mobile Bay",
    todoP: "A Christmas weekend on the Gulf Coast has a lot of daylight between the lights. These are the tours, tickets and boat trips families book around Mobile and the bay, with reviews from other parents and free cancellation on many, so you can plan the hours in between.",
    todoTerm: "Mobile, Alabama",
    state: "-al", stateName: "Alabama",
    links: [
      ["/alabama-events/mobile-gulf-coast/best-christmas-activities/this-weekend", "Christmas events in Mobile and the Gulf Coast this weekend", "Saturday and Sunday by area, with times and the forecast"],
      ["/alabama-events/north-alabama/best-christmas-activities", "Christmas events in North Alabama", "Our guide to Huntsville, Decatur and Gadsden"],
      ["/alabama-events/birmingham/best-christmas-activities", "Christmas events in Birmingham", "Our Birmingham guide"],
      ["/alabama-events/montgomery/best-christmas-activities", "Christmas events in Montgomery", "Our Montgomery guide, about three hours north"],
      ["/blog/christmas-train-ride-alabama", "Christmas train rides in Alabama", "Santa trains and holiday rides across the state"],
      ["/christmas-train-rides/alabama/arctic-express-silverhill", "Arctic Express in Silverhill", "Wales West Light Railway's Christmas train across the bay"],
      ["/museums/train-museums-alabama", "Train museums in Alabama", "Train museums around the state, good for a cold day"],
      ["/christmas-eve-services/mobile-al", "Christmas Eve services in Mobile", "Times and denominations side by side"],
      ["/christmas-eve-services/daphne-al", "Christmas Eve services in Daphne", "Times and denominations side by side"],
      ["/christmas-events/alabama", "Christmas events across Alabama", "Every Alabama town we cover"],
    ],
  },
  // Dec 9 2026 (Search Console, 28 days): the area's own searches are Christmas Nights in Lights (~180 impressions; its event
  // page sits at position 9.5), "polar express mobile al" (111; the library's Polar Express Experience page holds position 2
  // and is past after Dec 9), the Semmes parade (104; its event page holds position 4) and Daphne's and Saraland's parades
  // and tree lightings (~260, all past). One parade is still to come and ranks on its own page, so no GUIDE_PARADE; the season
  // word is "Lights". The guide's description leads with Bellingrath, which no page of ours ranks for, and leaves out the
  // Semmes parade and the Polar Express (guideSkip); the weekend page leads with the Dauphin Way drive-through, so the two
  // snippets name different events first.
  demand: /nights in lights|magic christmas in lights|christmas at owa|coastal christmas walk|nutcracker|semmes christmas parade|swing into the holidays|mistletoe market/i,
  guideWord: "Lights",
  guideSkip: /semmes christmas parade|polar express/i,
  // Dec 9 2026 (Search Console, second pass): the area searches Christmas Nights in Lights by name ("christmas nights of
  // lights mobile al", "drive through christmas lights mobile al", ~100 impressions at position 10; its event page has a
  // 0.7% click rate), and Bellingrath almost not at all, so the season guide leads with Nights in Lights and the weekend
  // page with Bellingrath, still two different events first
  wkLandmark: { name: "Bellingrath Christmas Lights", re: /magic christmas in lights at bellingrath/i, main: /magic christmas in lights at bellingrath/i },
  landmark: { name: "Christmas Nights in Lights Mobile", re: /christmas nights in lights at dauphin way/i, main: /christmas nights in lights at dauphin way/i,
    tip: "The drive-through at Dauphin Way Baptist Church is open every night from 6 to 9 pm through December 27, priced per person, with children 3 and under free" },
  areas: (pc, loc) => { const z = zip(pc), l = String(loc || "").toLowerCase();
    if (!z) return /semmes|saraland|citronelle|satsuma|chickasaw|creola/.test(l) ? "Saraland, Semmes and Citronelle"
      : /daphne|fairhope|foley|spanish fort|gulf shores|orange beach|silverhill|point clear|robertsdale/.test(l) ? "The Eastern Shore and Foley" : "Mobile, Theodore and Grand Bay";
    if (NORTH.includes(z)) return "Saraland, Semmes and Citronelle";
    if (z >= "36500" && z <= "36599" && !["36541", "36544", "36582"].includes(z)) return "The Eastern Shore and Foley";
    return "Mobile, Theodore and Grand Bay"; },
  order: ["Mobile, Theodore and Grand Bay", "The Eastern Shore and Foley", "Saraland, Semmes and Citronelle"],
  unit: "area",
  // r 0.7 from the middle of the region reaches Citronelle (about 0.5 degrees north) and Foley (about 0.35 east)
  hub: "mobile-al", lat: 30.65, lng: -88.0, r: 0.7, city: "Mobile and the Gulf Coast", metro: "mobile", state: "/christmas-events/alabama",
  hood: (pc, area) => area,
  intro: [`Christmas this weekend around Mobile Bay, from downtown Mobile and Bellingrath Gardens to Daphne and Foley on the Eastern Shore and Saraland and Semmes up the road. Matt and Kelsey Cecil read each host's page for these, and each day is grouped by side of the bay with start times, prices and the weather.`,
    `The bay splits the area in two, so we would keep each day to one side: Mobile's Saenger, Dauphin Street and Bellingrath one day, OWA and the Daphne walk-through the other. For two of you, a night in the gardens at Bellingrath is the easy pick.`],
  stay: { "Mobile, Theodore and Grand Bay": "Mobile, Alabama", "The Eastern Shore and Foley": "Foley, Alabama", "Saraland, Semmes and Citronelle": "Mobile, Alabama" },
  stayCity: "Mobile, Alabama",
  around: `Getting around: the Gulf Coast is a driving region. I-10 crosses the bay from downtown Mobile to Daphne, I-65 runs north past Saraland, and Foley is about 45 minutes southeast of Daphne.`,
};
