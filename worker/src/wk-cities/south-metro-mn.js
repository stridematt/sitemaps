// Eagan, Bloomington and the South Metro this-weekend page settings (Dec 10 2026; docs/minnesota-regions.md, docs/state-autopilot.md).
// Written by tools/regions/mn/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-MN/south-metro), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/south-metro-mn",
  guide: "/minnesota-events/south-metro/best-christmas-activities",
  stay22: { lat: "44.8041", lng: "-93.1669", v: "Eagan, South Metro", c: "south-metro-mn-this-weekend-map" },
  short: "Eagan",
  seo: "Eagan",
  inName: "Eagan, Bloomington and the South Metro",
  say: "Eagan, Bloomington and the South Metro", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Eagan or near the Mall of America in Bloomington. Burnsville and Apple Valley are 15 minutes south, Shakopee about 20 west, and Hastings 30 minutes southeast.",
    todoH: "More to book with the family nearby",
    todoP: "A Minnesota December has short days and cold ones, so we like a booked indoor stop between the light shows. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Bloomington, Minnesota",
    state: "-mn", stateName: "Minnesota",
    links: [["/minnesota-events/south-metro/best-christmas-activities/this-weekend", "Christmas events this weekend: Eagan, Bloomington and the South Metro", "Saturday and Sunday by area, with times and the forecast"], ["/minnesota-events/saint-paul/best-christmas-activities", "Christmas events in Saint Paul", "Our city guide"], ["/minnesota-events/west-metro/best-christmas-activities", "Christmas events in Minnetonka, Chaska and the West Metro", "Our region guide"], ["/minnesota-events/best-christmas-activities", "Christmas events across Minnesota", "Our Minnesota state guide"], ["/blog/christmas-train-ride-minnesota", "Christmas train rides in Minnesota", "The Christmas City Express in Duluth, Santa's Train Shop in St. Paul and the Holiday Train"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/mn/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /trista lights|magic of lights|christmas in the village|holiday train|pond house|nutcracker|mall of america|santa tour|breakfast with santa|skate with santa|tru180/i,
  guideSkip: /santa claus is coming to the zoo|farmington community lighted|holiday on main|northern lights|black family|north pole express|holly trolley|christkindl/i,
  wkLandmark: { name: "Christmas in the Village at Dakota City", re: /christmas in the village/i, main: /christmas in the village/i },
  landmark: { name: "Trista Lights in Shakopee", re: /trista lights/i, main: /trista lights/i,
    tip: "Nightly to January 3, 5 to 10 pm, last car in at 9; tickets by the vehicle, $15 on Tuesdays" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/bloomington|richfield|edina/.test(l)) return "Bloomington and Richfield";
    if (/eagan|burnsville|apple valley|lakeville|rosemount|inver grove heights|south st. paul|west st. paul|mendota/.test(l)) return "Eagan, Burnsville and Apple Valley";
    if (/shakopee|savage|prior lake/.test(l)) return "Shakopee and Prior Lake";
    if (/farmington|hastings|cottage grove/.test(l)) return "Farmington, Hastings and Cottage Grove";
    return "Bloomington and Richfield"; },
  order: ["Bloomington and Richfield", "Eagan, Burnsville and Apple Valley", "Shakopee and Prior Lake", "Farmington, Hastings and Cottage Grove"],
  unit: "area",
  hub: "eagan-mn", lat: 44.75, lng: -93.2, r: 0.3, city: "Eagan, Bloomington and the South Metro", metro: "minneapolis-st-paul", state: "/christmas-events/minnesota",
  hood: (pc, area) => area,
  intro: ["South of the Minnesota River the light shows are drive-thrus, which suits a family that wants the heater on and the kids in pajamas. That is how we, Matt and Kelsey, would spend a south metro December night, with daytime Santa stops in between. Every event below was checked on its host's own page, set out by area with times, prices and the forecast.", "Saturday, December 12 is packed: Santa breakfasts in Lakeville at 8, South St. Paul at 9 and Inver Grove Heights at 10, Santa riding a Rosemount fire truck from 10 to 2, the Pond House open free from 1 to 4, Dakota City's village from 3, and the Holiday Train in Hastings at 8:45 pm. Sunday brings Skate with Santa in South St. Paul and the train in Cottage Grove at 5:15."],
  stay: {"Bloomington and Richfield": "Eagan, Minnesota", "Eagan, Burnsville and Apple Valley": "Eagan, Minnesota", "Shakopee and Prior Lake": "Eagan, Minnesota", "Farmington, Hastings and Cottage Grove": "Eagan, Minnesota"},
  stayCity: "Eagan, Minnesota",
  around: "Getting around: the south metro is a driving area. I-35W and I-35E run south through Bloomington, Burnsville and Eagan toward Lakeville, Highway 169 follows the river to Shakopee, and Highway 61 heads southeast to Cottage Grove and Hastings.",
};
