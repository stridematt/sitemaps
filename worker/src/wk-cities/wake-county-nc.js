// Cary and Wake County this-weekend page settings (Dec 9 2026; docs/north-carolina-regions.md, docs/state-autopilot.md).
// Written by tools/regions/nc/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-NC/wake-county), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/wake-county-nc",
  guide: "/north-carolina-events/wake-county/best-christmas-activities",
  stay22: { lat: "35.7915", lng: "-78.7811", v: "Cary, Wake County", c: "wake-county-nc-this-weekend-map" },
  short: "Cary",
  seo: "Cary",
  inName: "Cary and Wake County",
  say: "Cary and Wake County", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Cary, near downtown and the Cary Arts Center. From there Apex and Holly Springs are a short drive south, and Raleigh is just east.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Cary, North Carolina",
    state: "-nc", stateName: "North Carolina",
    links: [["/north-carolina-events/wake-county/best-christmas-activities/this-weekend", "Christmas events this weekend: Cary and Wake County", "Saturday and Sunday by area, with times and the forecast"], ["/north-carolina-events/raleigh/best-christmas-activities", "Christmas events in Raleigh", "Our city guide"], ["/north-carolina-events/durham/best-christmas-activities", "Christmas events in Durham", "Our city guide"], ["/north-carolina-events/concord-lake-norman/best-christmas-activities", "Christmas events in Concord and Lake Norman", "Our region guide"], ["/north-carolina-events/best-christmas-activities", "Christmas events across North Carolina", "Our state guide"], ["/blog/christmas-train-ride-north-carolina", "Christmas train rides in North Carolina", "The Polar Express in Spencer, Tweetsie, Denton FarmPark and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/nc/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /parade|santa express|lantern|naylor|nutcracker|umstead|carriage|santa train|neuse/i,
  guideSkip: /lantern festival|skate the square|joyner park/i,
  wkLandmark: { name: "Holly Springs Holly Days Parade", re: /happy holly days parade/i, main: /happy holly days parade/i },
  landmark: { name: "Cary Christmas Parade", re: /cary jaycees christmas parade/i, main: /cary jaycees christmas parade/i,
    tip: "Saturday, December 12, 2 to 4 pm downtown; roads on the route close at 1 pm" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/cary|apex|morrisville|new hill/.test(l)) return "Cary, Apex and Morrisville";
    if (/holly springs|fuquay/.test(l)) return "Holly Springs and Fuquay-Varina";
    if (/wake forest|knightdale|wendell|rolesville/.test(l)) return "Wake Forest and Knightdale";
    if (/clayton|smithfield|selma/.test(l)) return "Clayton, Smithfield and Selma";
    return "Cary, Apex and Morrisville"; },
  order: ["Cary, Apex and Morrisville", "Holly Springs and Fuquay-Varina", "Wake Forest and Knightdale", "Clayton, Smithfield and Selma"],
  unit: "area",
  hub: "cary-nc", lat: 35.72, lng: -78.75, r: 0.35, city: "Cary and Wake County", metro: "raleigh", state: "/north-carolina-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for Cary and the Wake County towns around Raleigh: Cary, Apex, Morrisville, Holly Springs and Fuquay-Varina, Wake Forest and Knightdale, and Clayton and Smithfield down I-40. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "Saturday, December 12 is parade day: Holly Springs and Knightdale in the morning, Clayton at 11 and the Cary Jaycees parade downtown at 2. For two of you, an evening at the NC Chinese Lantern Festival at Koka Booth is the easy pick. With the kids we would add the free Santa's Workshop in Cary between parades."],
  stay: {"Cary, Apex and Morrisville": "Cary, North Carolina", "Holly Springs and Fuquay-Varina": "Cary, North Carolina", "Wake Forest and Knightdale": "Cary, North Carolina", "Clayton, Smithfield and Selma": "Cary, North Carolina"},
  stayCity: "Cary, North Carolina",
  around: "Getting around: the Wake County towns are a driving area. I-40 runs from Cary toward Clayton and Smithfield, US 1 links Cary with Apex and Holly Springs, and GoTriangle buses connect Cary with Raleigh.",
};
