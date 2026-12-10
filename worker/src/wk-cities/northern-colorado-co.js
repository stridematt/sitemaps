// Fort Collins and Northern Colorado this-weekend page settings (Dec 9 2026; docs/colorado-regions.md, docs/state-autopilot.md).
// Written by tools/regions/co/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-CO/northern-colorado), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/northern-colorado-co",
  guide: "/colorado-events/northern-colorado/best-christmas-activities",
  stay22: { lat: "40.5853", lng: "-105.0844", v: "Fort Collins, Northern Colorado", c: "northern-colorado-co-this-weekend-map" },
  short: "Fort Collins",
  seo: "Fort Collins",
  inName: "Fort Collins and Northern Colorado",
  say: "Fort Collins and Northern Colorado", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Old Town Fort Collins. Loveland is 20 minutes south, Greeley about 30 minutes east, and Estes Park is a separate trip up the canyon.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Fort Collins, Colorado",
    state: "-co", stateName: "Colorado",
    links: [["/colorado-events/northern-colorado/best-christmas-activities/this-weekend", "Christmas events this weekend: Fort Collins and Northern Colorado", "Saturday and Sunday by area, with times and the forecast"], ["/colorado-events/denver/best-christmas-activities", "Christmas events in Denver", "Our city guide"], ["/colorado-events/boulder-county/best-christmas-activities", "Christmas events in Boulder and Longmont", "Our region guide"], ["/colorado-events/south-metro/best-christmas-activities", "Christmas events in Littleton and the South Metro", "Our region guide"], ["/colorado-events/west-metro/best-christmas-activities", "Christmas events in Golden and the West Metro", "Our region guide"], ["/colorado-events/best-christmas-activities", "Christmas events across Colorado", "Our Colorado state guide"], ["/blog/christmas-train-ride-colorado", "Christmas train rides in Colorado", "Santa trains in Georgetown, Leadville and Canon City, and the Polar Express"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/co/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /garden of lights|walk in the woods|winter wonderland|bond park|winter lights|12 days|all is bright|homesteader|nutcracker|holiday inn|reindeer|carolers/i,
  guideSkip: /santa.s workshop in old town|santa.s arrival|old town square skate|tuba christmas|snowman scavenger|festival of lights|catch the glow/i,
  wkLandmark: { name: "Christmas Walk in the Woods", re: /christmas walk in the woods/i, main: /christmas walk in the woods/i },
  landmark: { name: "Garden of Lights in Fort Collins", re: /garden of lights/i, main: /garden of lights/i,
    tip: "A half-mile path at The Gardens on Spring Creek, with Santa at Everitt Pavilion 5 to 8 pm; ages 2 and under free" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/fort collins|bellvue|wellington|laporte|timnath/.test(l)) return "Fort Collins";
    if (/loveland|johnstown|milliken|berthoud/.test(l)) return "Loveland and Johnstown";
    if (/greeley|windsor|severance|evans|eaton/.test(l)) return "Greeley and Windsor";
    if (/estes park/.test(l)) return "Estes Park";
    return "Fort Collins"; },
  order: ["Fort Collins", "Loveland and Johnstown", "Greeley and Windsor", "Estes Park"],
  unit: "area",
  hub: "fort-collins-co", lat: 40.45, lng: -105.0, r: 0.45, city: "Fort Collins and Northern Colorado", metro: "denver", state: "/colorado-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["Northern Colorado is the part of the Front Range where we, Matt and Kelsey, would spend the most time in the car, and that is a good thing in December: the 12 Days of Christmas on Highway 34 and NoCo Winter Wonderland's drive-thru are both seen from your seat, and the All is Bright route links Centerra's displays. Every event below was checked on its host's own page, set out by town with times, prices and the forecast.", "This Saturday, December 12, Loveland opens its Christmas Walk in the Woods at 5 pm, Greeley's Centennial Village decks its pioneer homes from noon to 6, and TUBA Christmas fills Oak Street Plaza in Fort Collins at 2. On Sunday we would drive up to Estes Park for the last day of the Quota Festival of Trees and the lit wildlife in Bond Park after dark."],
  stay: {"Fort Collins": "Fort Collins, Colorado", "Loveland and Johnstown": "Fort Collins, Colorado", "Greeley and Windsor": "Fort Collins, Colorado", "Estes Park": "Fort Collins, Colorado"},
  stayCity: "Fort Collins, Colorado",
  around: "Getting around: Northern Colorado is a driving area. I-25 runs past Fort Collins, Loveland and Windsor, US 34 links Loveland and Greeley, and the road up the Big Thompson Canyon to Estes Park can be icy, so check it first.",
};
