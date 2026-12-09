// Roanoke and the Blue Ridge this-weekend page settings (Dec 8 2026; docs/virginia-regions.md). A region guide, not a
// city: its base is a placeholder address that never had a page (the region's D1 move row joins it to the guide by
// place_id US-VA/roanoke-blue-ridge), so the weekend machinery works as for every other guide.
const A0 = ["24011", "24016"];
const A1 = ["24012", "24013", "24014", "24015", "24017", "24018", "24019", "24059", "24153", "24179"];
const A2 = ["24060", "24061", "24073", "24162"];
const A3 = ["24501", "24502", "24503", "24504", "24514", "24551"];
const A4 = ["24121", "24523", "24526"];
const A5 = ["24085", "24151"];
export default {
  base: "/christmas-events/roanoke-blue-ridge-va",
  guide: "/virginia-events/roanoke-blue-ridge/best-christmas-activities",
  stay22: { lat: "37.2710", lng: "-79.9414", v: "Downtown Roanoke", c: "roanoke-blue-ridge-this-weekend-map" },
  short: "Roanoke",   // Dec 9 2026: FAQ questions read "in Roanoke this weekend", not "in Roanoke Area"
  // the title holds a count and "Today & This Weekend" within 60 characters, so the shorter name
  seo: "Roanoke Area",
  // Dec 9 2026 (Search Console): the weekend heading and "in ..." titles say "the Roanoke Area"; the full region name made
  // the heading four lines on a phone
  inName: "the Roanoke Area",
  say: "Roanoke", placeWord: "region",
  // Dec 9 2026 (Matt): the bottom of the guide, as on the event pages: hotels (Stay22 map), things to book (Viator) and
  // links to the rest of Virginia on the site (region-footer.js). Every link checked live Dec 9.
  footer: {
    stayH: "Coming to Roanoke for a Christmas weekend? Where we would stay",
    stayP: "We would sleep downtown. The Dickens of a Christmas Fridays, the City of Roanoke Christmas Parade on Jefferson Street and the s&rsquo;mores fire behind the City Market are all close by, so the walk back is short and nobody falls asleep in a car seat on the way. Planning a Lynchburg or Blacksburg day instead? Drag the map east or west. Prices are for the coming Saturday night, for two adults.",
    todoH: "More to book with the family around Roanoke",
    todoP: "A Christmas weekend has a lot of daylight between the parade and the lights. These are the tours, tickets and rentals families book around Roanoke, with reviews from other parents and free cancellation on many, so you can plan the hours in between.",
    todoTerm: "Roanoke, Virginia",
    state: "-va", stateName: "Virginia",
    links: [
      ["/virginia-events/roanoke-blue-ridge/best-christmas-activities/this-weekend", "Christmas events around Roanoke this weekend", "Saturday and Sunday by area, with times and the forecast"],
      ["/blog/christmas-train-ride-virginia", "Christmas train rides in Virginia", "Santa trains and holiday rides across the state"],
      ["/museums/virginia-museum-of-transportation-roanoke", "Virginia Museum of Transportation", "Roanoke's train museum, downtown"],
      ["/museums/train-museums-virginia", "Train museums in Virginia", "Train museums around the state, good for a cold day"],
      ["/christmas-eve-services/roanoke-va", "Christmas Eve services in Roanoke", "Times and denominations side by side"],
      ["/christmas-events/virginia", "Christmas events across Virginia", "Every Virginia town we cover"],
      ["/virginia-events/richmond/best-christmas-activities", "Christmas events in Richmond", "Our Richmond guide"],
      ["/virginia-events/norfolk/best-christmas-activities", "Christmas events in Norfolk", "Our Norfolk guide"],
      ["/virginia-events/virginia-beach/best-christmas-activities", "Christmas events in Virginia Beach", "Our Virginia Beach guide"],
    ],
  },
  demand: /christmas parade|dickens|illuminights|land of lights|salem holiday market|nutcracker|santa/i,
  areas: (pc, loc) => { const z = String(pc || "").slice(0, 5), l = String(loc || "").toLowerCase();
    if (!z) return /blacksburg|christiansburg|shawsville/.test(l) ? "Blacksburg and Christiansburg" : /lynchburg|forest/.test(l) ? "Lynchburg and Forest" : /bedford|moneta|big island/.test(l) ? "Bedford County" : /salem|vinton|roanoke/.test(l) ? "Roanoke, Salem and Vinton" : "Beyond Roanoke";
    if (A0.includes(z)) return "Downtown Roanoke";
    if (A1.includes(z)) return "Roanoke, Salem and Vinton";
    if (A2.includes(z)) return "Blacksburg and Christiansburg";
    if (A3.includes(z)) return "Lynchburg and Forest";
    if (A4.includes(z)) return "Bedford County";
    if (A5.includes(z)) return "Botetourt and Franklin County";
    return "Beyond Roanoke"; },
  order: ["Downtown Roanoke", "Roanoke, Salem and Vinton", "Botetourt and Franklin County", "Blacksburg and Christiansburg", "Lynchburg and Forest", "Bedford County", "Beyond Roanoke"],
  unit: "area",
  // r 0.75 reaches Lynchburg and Blacksburg (about 50 miles); offers beyond that belong to other guides
  hub: "roanoke-va", lat: 37.271, lng: -79.9414, r: 0.75, city: "Roanoke and the Blue Ridge", metro: "roanoke", state: "/christmas-events/virginia",
  hood: (pc, area) => area,
  intro: [`We're Matt and Kelsey Cecil, and this is our weekend list for Roanoke and the towns around it, from the Dickens of a Christmas Fridays downtown to the libraries in Salem, Bedford and the New River Valley. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.`,
    `The region is wide, an hour from Lynchburg to Blacksburg, so we would keep each day to one part of it: downtown Roanoke and Salem one day, Lynchburg or Bedford the other. For two of you, a Dickens Friday in the Market or s'mores on the Hotel Roanoke courtyard is the easy pick.`],
  stay: { "Downtown Roanoke": "Downtown Roanoke, Roanoke", "Roanoke, Salem and Vinton": "Salem, Virginia", "Botetourt and Franklin County": "Roanoke, Virginia", "Blacksburg and Christiansburg": "Blacksburg, Virginia", "Lynchburg and Forest": "Lynchburg, Virginia", "Bedford County": "Bedford, Virginia", "Beyond Roanoke": "Roanoke, Virginia" },
  stayCity: "Roanoke, Virginia",
  // named for the parade, not Dickens of a Christmas: Franklin, TN has its own Dickens of a Christmas on the Nashville page
  landmark: { name: "City of Roanoke Christmas Parade", re: /roanoke christmas parade/i, main: /roanoke christmas parade/i, tip: "Downtown parking fills early on Dickens Fridays, so with kids we would come in before 6 pm and stand near the Main Library on Jefferson Street" },
  around: `Getting around: downtown Roanoke and the Market are walkable, and Salem and Vinton are fifteen minutes away by car. Explore Park is off the Blue Ridge Parkway east of the city, Lynchburg is about an hour east and Blacksburg about forty-five minutes west, so plan one area per day. Check <a href="https://www.valleymetro.com/" rel="noopener">Valley Metro</a> for buses in the Roanoke Valley.`,
};
