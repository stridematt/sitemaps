// Hampton Roads this-weekend page settings (Dec 9 2026; docs/virginia-regions.md, docs/region-guide-playbook.md).
// A region guide, not a city: its base is a placeholder address that never had a page (the region's D1 move row joins it
// to the guide by place_id US-VA/hampton-roads), so the weekend machinery works as for every other guide. Norfolk and
// Virginia Beach keep their own guides and weekend pages.
const zip = (pc) => String(pc || "").slice(0, 5);
const inR = (z, a, b) => z >= a && z <= b;
export default {
  base: "/christmas-events/hampton-roads-va",
  guide: "/virginia-events/hampton-roads/best-christmas-activities",
  stay22: { lat: "37.0871", lng: "-76.4730", v: "Newport News, Hampton Roads", c: "hampton-roads-this-weekend-map" },
  short: "Hampton Roads",       // FAQ questions: "in Hampton Roads this weekend" (13 characters)
  seo: "Hampton Roads",
  inName: "Hampton Roads",
  say: "Hampton Roads", placeWord: "region",
  // the bottom of the guide: hotels (Stay22 map), things to book (Viator) and links to the rest of Virginia on the site
  // (region-footer.js). Every link checked live Dec 9 2026.
  footer: {
    stayH: "Coming to Hampton Roads for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Williamsburg or near City Center in Newport News. From either one, Christmas Town, Grand Illumination and the Newport News Park lights are a short drive, and you stay on the Peninsula side of the tunnels with sleepy kids. Planning a Suffolk or Chesapeake day instead? Drag the map south. Prices are for the coming Saturday night, for two adults.",
    todoH: "More to book with the family around Hampton Roads",
    todoP: "A Christmas weekend around Williamsburg has a lot of daylight between the lights. These are the tours, tickets and rentals families book around Williamsburg and the Peninsula, with reviews from other parents and free cancellation on many, so you can plan the hours in between.",
    todoTerm: "Williamsburg, Virginia",
    state: "-va", stateName: "Virginia",
    links: [
      ["/virginia-events/hampton-roads/best-christmas-activities/this-weekend", "Christmas events in Hampton Roads this weekend", "Saturday and Sunday by area, with times and the forecast"],
      ["/virginia-events/norfolk/best-christmas-activities", "Christmas events in Norfolk", "Our Norfolk guide, across the water"],
      ["/virginia-events/virginia-beach/best-christmas-activities", "Christmas events in Virginia Beach", "Our Virginia Beach guide"],
      ["/blog/christmas-train-ride-virginia", "Christmas train rides in Virginia", "Santa trains and holiday rides across the state"],
      ["/museums/train-museums-virginia", "Train museums in Virginia", "Train museums around the state, good for a cold day"],
      ["/christmas-eve-services/williamsburg-va", "Christmas Eve services in Williamsburg", "Times and denominations side by side"],
      ["/christmas-events/virginia", "Christmas events across Virginia", "Every Virginia town we cover"],
      ["/virginia-events/richmond/best-christmas-activities", "Christmas events in Richmond", "Our Richmond guide"],
      ["/virginia-events/northern-virginia/best-christmas-activities", "Christmas events in Northern Virginia", "Our Northern Virginia guide"],
    ],
  },
  // Dec 9 2026 (Search Console, 28 days): parade searches lead the area (Chesapeake ~480 impressions, Portsmouth ~240,
  // Smithfield ~190, Yorktown ~100, Suffolk ~70, Hampton ~70); then Christmas Town (~140), the Newport News lights
  // (~100) and Deck the Hall in Chesapeake (~35). Chesapeake's and Portsmouth's parades are past for 2026. While a parade
  // is still to come the season guide names it (GUIDE_PARADE, Suffolk and Smithfield first); after December 13 the title
  // says "Lights". The weekend page leads with Celebration in Lights, open every weekend night, so the two snippets name
  // different events first.
  demand: /parade|grand illumination|celebration in lights|lights at the fountain|deck the hall|sleepy hole|christmas town/i,
  guideWord: "Lights",
  paradeLocal: /williamsburg|yorktown|poquoson|newport news|hampton|chesapeake|portsmouth|suffolk|smithfield|franklin|boykins|newsoms/,
  paradeFirst: [/suffolk/i, /smithfield/i],   // the guide names Suffolk's evening parade, then Smithfield's; the weekend page leads with the Newport News Park lights
  wkLandmark: { name: "Newport News Park Lights", re: /celebration in lights/i, main: /celebration in lights/i },
  areas: (pc, loc) => { const z = zip(pc), l = String(loc || "").toLowerCase();
    if (!z) return /williamsburg|yorktown|poquoson/.test(l) ? "Williamsburg, Yorktown and Poquoson" : /newport news|hampton/.test(l) ? "Newport News and Hampton" : /chesapeake|portsmouth/.test(l) ? "Chesapeake and Portsmouth" : /suffolk|smithfield/.test(l) ? "Suffolk and Smithfield" : /franklin|boykins|newsoms|courtland/.test(l) ? "Franklin and Southampton County" : "Newport News and Hampton";
    if (inR(z, "23185", "23188") || inR(z, "23690", "23693") || z === "23662") return "Williamsburg, Yorktown and Poquoson";
    if (inR(z, "23601", "23612") || inR(z, "23630", "23669")) return "Newport News and Hampton";
    if (inR(z, "23320", "23328") || inR(z, "23701", "23709")) return "Chesapeake and Portsmouth";
    if (inR(z, "23430", "23439")) return "Suffolk and Smithfield";
    if (["23851", "23874", "23827", "23837", "23866", "23878"].includes(z)) return "Franklin and Southampton County";
    return /williamsburg|yorktown/.test(l) ? "Williamsburg, Yorktown and Poquoson" : "Newport News and Hampton"; },
  order: ["Williamsburg, Yorktown and Poquoson", "Newport News and Hampton", "Chesapeake and Portsmouth", "Suffolk and Smithfield", "Franklin and Southampton County"],
  unit: "area",
  // r 0.75 reaches Williamsburg, Franklin and Boykins (about 50 miles from the center); Norfolk and Virginia Beach offers
  // inside that circle are shared with their own pages
  hub: "suffolk-va", lat: 36.95, lng: -76.55, r: 0.75, city: "Hampton Roads", metro: "norfolk", state: "/christmas-events/virginia",
  hood: (pc, area) => area,
  intro: [`We're Matt and Kelsey Cecil, and this is our weekend list for Hampton Roads, from Williamsburg and Yorktown across the Peninsula to Chesapeake, Portsmouth, Suffolk and Franklin. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast. Norfolk and Virginia Beach have their own weekend pages.`,
    `The tunnels are slow on December weekends, so we would keep each day on one side of the water: Williamsburg and the Peninsula one day, Suffolk and Chesapeake the other. For two of you, an evening at Christmas Town is the easy pick.`],
  stay: { "Williamsburg, Yorktown and Poquoson": "Williamsburg, Virginia", "Newport News and Hampton": "Newport News, Virginia", "Chesapeake and Portsmouth": "Chesapeake, Virginia",
    "Suffolk and Smithfield": "Suffolk, Virginia", "Franklin and Southampton County": "Franklin, Virginia" },
  stayCity: "Williamsburg, Virginia",
  landmark: { name: "Busch Gardens Christmas Town", re: /christmas town at busch gardens williamsburg/i, main: /christmas town at busch gardens williamsburg/i, tip: "Busch Gardens opens Christmas Town at noon on Saturdays and later on weekdays, and it posts the day's show times on its park calendar about a week ahead" },
  around: `Getting around: Hampton Roads is split by water. The Hampton Roads Bridge-Tunnel (I-64) and the Monitor-Merrimac (I-664) link the Peninsula to Chesapeake, Portsmouth and Suffolk, and both back up on December weekends, so plan one side per day. Williamsburg's Historic Area runs free WATA buses from the Colonial Williamsburg Regional Visitor Center. Check <a href="https://www.gohrt.com/" rel="noopener">Hampton Roads Transit</a> for buses and the ferry.`,
};
