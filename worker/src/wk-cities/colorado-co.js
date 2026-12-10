// Colorado this-weekend page settings (Dec 9 2026; docs/colorado-regions.md, docs/state-autopilot.md).
// Written by tools/regions/co/mk_wk.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-CO/colorado), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/colorado-co",
  guide: "/colorado-events/best-christmas-activities",
  stay22: { lat: "38.2544", lng: "-104.6091", v: "Pueblo, Colorado", c: "colorado-co-this-weekend-map" },
  short: "Colorado",
  seo: "Colorado",
  inName: "Colorado",
  say: "Colorado", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base by the part of the state we are visiting. Pueblo sits an hour south of Colorado Springs on I-25, and Grand Junction is its own trip over the mountains.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Colorado",
    state: "-co", stateName: "Colorado",
    links: [["/colorado-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Colorado", "Saturday and Sunday by area, with times and the forecast"], ["/colorado-events/denver/best-christmas-activities/this-weekend", "Christmas events this weekend: Denver", "Our Denver weekend list"], ["/colorado-events/denver/best-christmas-activities", "Christmas events in Denver", "Our Denver city guide"], ["/colorado-events/aurora/best-christmas-activities", "Christmas events in Aurora", "Our Aurora city guide"], ["/colorado-events/boulder-county/best-christmas-activities", "Christmas events in Boulder and Longmont", "Our region guide"], ["/colorado-events/northern-colorado/best-christmas-activities", "Christmas events in Fort Collins and Northern Colorado", "Our region guide"], ["/colorado-events/south-metro/best-christmas-activities", "Christmas events in Littleton and the South Metro", "Our region guide"], ["/colorado-events/west-metro/best-christmas-activities", "Christmas events in Golden and the West Metro", "Our region guide"], ["/colorado-events/pikes-peak/best-christmas-activities", "Christmas events in Colorado Springs and Pikes Peak", "Our region guide"], ["/blog/christmas-train-ride-colorado", "Christmas train rides in Colorado", "Santa trains in Georgetown, Leadville and Canon City, and the Polar Express"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/co/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /electricritters|christmas at cross|model train open house|jeep tours|grinchmas|estes park winter lights|garden of lights|electric safari|christkindlmarket/i,
  guideSkip: /santa express|pueblo express|lights of december|longmont lights|golden holiday parade|thornton winterfest|dickens carolers|hometown holiday|walk in the woods|magic of lights|zoo lights/i,
  wkLandmark: { name: "Estes Park Winter Lights", re: /estes park winter lights/i, main: /estes park winter lights/i },
  landmark: { name: "ElectriCritters at the Pueblo Zoo", re: /electricritters/i, main: /electricritters/i,
    tip: "Weekends to December 13, then daily December 17 to 23 and December 26 and 27, 5:30 to 8:30 pm; $7.50 to $9.50 online" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/denver|aurora|lakewood|wheat ridge|englewood|commerce city|centennial|brighton|littleton|highlands ranch|lone tree|parker|castle rock|castle pines|golden|evergreen|arvada|westminster|thornton|northglenn|georgetown|edgewater|greenwood village/.test(l)) return "Denver and the suburbs";
    if (/boulder|longmont|louisville|lafayette|superior|erie|broomfield|firestone|frederick|berthoud|fort collins|loveland|greeley|windsor|estes park|johnstown|milliken|severance|wellington|bellvue/.test(l)) return "Boulder and Northern Colorado";
    if (/colorado springs|manitou springs|fountain|monument|palmer lake|cascade|cripple creek|pueblo|pueblo west|colorado city|florence/.test(l)) return "Colorado Springs and Pueblo";
    if (/grand junction|leadville|durango|granby|antonito/.test(l)) return "Mountains and the Western Slope";
    return "Denver and the suburbs"; },
  order: ["Denver and the suburbs", "Boulder and Northern Colorado", "Colorado Springs and Pueblo", "Mountains and the Western Slope"],
  unit: "area",
  // Dec 9 2026 (state autopilot): the state weekend page counts every Colorado event this weekend, so it takes in the
  // cards of the state's other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once
  // The 50 biggest events this weekend, then links to every guide's own weekend page (as Washington and Virginia)
  poolTop: 50,
  pool: ["/christmas-events/denver-co", "/christmas-events/aurora-co", "/christmas-events/boulder-county-co", "/christmas-events/northern-colorado-co", "/christmas-events/south-metro-co", "/christmas-events/west-metro-co", "/christmas-events/pikes-peak-co"],
  // Search Console (28 days to Dec 9 2026): Denver's own weekend page ranks (889 impressions, 31 clicks at 8.5) while this
  // page is new, so Denver's events stay on Denver's weekend page, linked in the footer, and this page doesn't repeat them
  wkLeave: { bases: ["/christmas-events/denver-co"], ids: /^ev-denver-/ },
  hub: "pueblo-co", lat: 39.0, lng: -105.5, r: 1, city: "Colorado", metro: "denver", state: "/colorado-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["Colorado's biggest Christmas events this weekend, from Boulder and Fort Collins to Colorado Springs, Pueblo and the Western Slope, in one list from Matt and Kelsey Cecil. Denver has its own weekend list, linked at the bottom with every other guide. We checked each event on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "Colorado is too big for one day, so we would pick one part of the state each day. Down south, the Pueblo Zoo's ElectriCritters lights up Friday to Sunday and the Pueblo Railway Museum runs its Christmas trains on Friday and Saturday evening. Up north, Estes Park's Bond Park glows with lit elk and bears every night, free."],
  stay: {"Denver and the suburbs": "Pueblo, Colorado", "Boulder and Northern Colorado": "Pueblo, Colorado", "Colorado Springs and Pueblo": "Pueblo, Colorado", "Mountains and the Western Slope": "Pueblo, Colorado"},
  stayCity: "Pueblo, Colorado",
  around: "Getting around: Colorado is a driving state. I-25 runs from Fort Collins through Denver and Colorado Springs to Pueblo, and I-70 crosses the mountains to Grand Junction; check mountain roads before you go.",
};
