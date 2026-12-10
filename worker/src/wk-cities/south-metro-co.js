// Littleton and the South Metro this-weekend page settings (Dec 9 2026; docs/colorado-regions.md, docs/state-autopilot.md).
// Written by tools/regions/co/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-CO/south-metro), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/south-metro-co",
  guide: "/colorado-events/south-metro/best-christmas-activities",
  stay22: { lat: "39.6133", lng: "-105.0166", v: "Littleton, South Metro", c: "south-metro-co-this-weekend-map" },
  short: "Littleton",
  seo: "Littleton",
  inName: "Littleton and the South Metro",
  say: "Littleton and the South Metro", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base near Lone Tree, where I-25 meets C-470. Littleton and Highlands Ranch are west, Parker east, and Castle Rock a short run down I-25.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Littleton, Colorado",
    state: "-co", stateName: "Colorado",
    links: [["/colorado-events/south-metro/best-christmas-activities/this-weekend", "Christmas events this weekend: Littleton and the South Metro", "Saturday and Sunday by area, with times and the forecast"], ["/colorado-events/denver/best-christmas-activities", "Christmas events in Denver", "Our city guide"], ["/colorado-events/boulder-county/best-christmas-activities", "Christmas events in Boulder and Longmont", "Our region guide"], ["/colorado-events/northern-colorado/best-christmas-activities", "Christmas events in Fort Collins and Northern Colorado", "Our region guide"], ["/colorado-events/west-metro/best-christmas-activities", "Christmas events in Golden and the West Metro", "Our region guide"], ["/colorado-events/best-christmas-activities", "Christmas events across Colorado", "Our Colorado state guide"], ["/blog/christmas-train-ride-colorado", "Christmas train rides in Colorado", "Santa trains in Georgetown, Leadville and Canon City, and the Polar Express"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/co/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /dickens carolers|hometown holiday|holiday.s evening|nutcracker|storytellers|milk and cookies|merry .amp; bright|holiday hi-fi|swingles|santa cares/i,
  guideSkip: /candlelight walk|trail of lights|hudson holidays|reindeer games|littleton christmas parade/i,
  wkLandmark: { name: "Highlands Ranch Hometown Holiday", re: /highlands ranch hometown holiday/i, main: /highlands ranch hometown holiday/i },
  landmark: { name: "Dickens Carolers on Main Street in Littleton", re: /original dickens carolers/i, main: /original dickens carolers/i,
    tip: "Free, weekends 11 am to 2 pm through December 20, with Santa along for photos" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/littleton|highlands ranch/.test(l)) return "Littleton and Highlands Ranch";
    if (/lone tree|parker|castle pines/.test(l)) return "Lone Tree and Parker";
    if (/castle rock|sedalia|larkspur/.test(l)) return "Castle Rock";
    return "Littleton and Highlands Ranch"; },
  order: ["Littleton and Highlands Ranch", "Lone Tree and Parker", "Castle Rock"],
  unit: "area",
  hub: "littleton-co", lat: 39.5, lng: -104.9, r: 0.3, city: "Littleton and the South Metro", metro: "denver", state: "/colorado-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["South of Denver, the old main streets do the work. For us, Matt and Kelsey, a December Saturday here means Santa walking Downtown Littleton with the Dickens carolers, then a free afternoon at a town center. Every event below was checked on its host's own page and is laid out by town with start times, prices and the forecast for Saturday and Sunday.", "On Saturday, December 12, Highlands Ranch Town Center holds its free Hometown Holiday from noon to 5, Santa sits in the Castle Rock Museum from 10 to noon, and Festival Park has stories and s'mores at 5. On Sunday the Littleton Museum's farms go back to the 1890s for Holiday's Evening, 5 to 8 pm, and Parker Fieldhouse serves milk and cookies with Santa."],
  stay: {"Littleton and Highlands Ranch": "Littleton, Colorado", "Lone Tree and Parker": "Littleton, Colorado", "Castle Rock": "Littleton, Colorado"},
  stayCity: "Littleton, Colorado",
  around: "Getting around: the south metro is a driving area. I-25 and C-470 link Lone Tree, Highlands Ranch and Littleton, Parker is east on E-470, and Castle Rock is about 20 minutes south on I-25. RTD light rail reaches Littleton and Lone Tree.",
};
