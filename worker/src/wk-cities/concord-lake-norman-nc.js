// Concord and Lake Norman this-weekend page settings (Dec 9 2026; docs/north-carolina-regions.md, docs/state-autopilot.md).
// Written by tools/regions/nc/mk_wk.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-NC/concord-lake-norman), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/concord-lake-norman-nc",
  guide: "/north-carolina-events/concord-lake-norman/best-christmas-activities",
  stay22: { lat: "35.4088", lng: "-80.5795", v: "Concord, North Carolina", c: "concord-lake-norman-nc-this-weekend-map" },
  short: "Concord",
  seo: "Concord",
  inName: "Concord and Lake Norman",
  say: "Concord and Lake Norman", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in Concord, near the speedway. From there Kannapolis is just north and Huntersville is a short drive west on NC 73.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Concord, North Carolina",
    state: "-nc", stateName: "North Carolina",
    links: [["/north-carolina-events/concord-lake-norman/best-christmas-activities/this-weekend", "Christmas events this weekend: Concord and Lake Norman", "Saturday and Sunday by area, with times and the forecast"], ["/north-carolina-events/charlotte/best-christmas-activities", "Christmas events in Charlotte", "Our city guide"], ["/north-carolina-events/winston-salem/best-christmas-activities", "Christmas events in Winston-Salem", "Our city guide"], ["/north-carolina-events/wake-county/best-christmas-activities", "Christmas events in Cary and Wake County", "Our region guide"], ["/north-carolina-events/best-christmas-activities", "Christmas events across North Carolina", "Our state guide"], ["/blog/christmas-train-ride-north-carolina", "Christmas train rides in North Carolina", "The Polar Express in Spencer, Tweetsie, Denton FarmPark and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 9 2026): see the R comment in tools/regions/nc/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /speedway|celebration of lights|boat parade|birkdale|christmas carol|snowland|model train|nutcracker/i,
  guideSkip: /polar express|lighting of birkdale|christmas in davidson|concord christmas parade/i,
  wkLandmark: { name: "Kannapolis Christmas Parade", re: /kannapolis christmas parade/i, main: /kannapolis christmas parade/i },
  landmark: { name: "Speedway Christmas Lights", re: /speedway christmas/i, main: /speedway christmas/i,
    tip: "Nightly 6 to 10 pm at Charlotte Motor Speedway; Sunday and Thursday nights have the shortest waits" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/concord|kannapolis|harrisburg/.test(l)) return "Concord and Kannapolis";
    if (/huntersville|cornelius|davidson|mooresville/.test(l)) return "Huntersville, Cornelius and Mooresville";
    if (/salisbury|spencer|china grove/.test(l)) return "Salisbury, Spencer and China Grove";
    return "Concord and Kannapolis"; },
  order: ["Concord and Kannapolis", "Huntersville, Cornelius and Mooresville", "Salisbury, Spencer and China Grove"],
  unit: "area",
  hub: "concord-nc", lat: 35.45, lng: -80.75, r: 0.35, city: "Concord and Lake Norman", metro: "charlotte", state: "/north-carolina-events/best-christmas-activities",
  hood: (pc, area) => area,
  intro: ["We're Matt and Kelsey Cecil, and this is our weekend list for Concord and Lake Norman, from Concord, Kannapolis and Harrisburg up I-85 to Salisbury, Spencer and China Grove, and along the lake in Huntersville, Cornelius and Mooresville. Every event below was checked on its host's own page, and Saturday and Sunday are laid out by area with start times, prices and the forecast.", "Saturday, December 12 is a Kannapolis day: free cookies with Santa in the morning, the model trains at the Swanee Theatre and the parade at 6, then the Village Park lights. For two of you, Speedway Christmas on a Sunday night is the easy pick. On the lake side we would skate at Birkdale."],
  stay: {"Concord and Kannapolis": "Concord, North Carolina", "Huntersville, Cornelius and Mooresville": "Concord, North Carolina", "Salisbury, Spencer and China Grove": "Concord, North Carolina"},
  stayCity: "Concord, North Carolina",
  around: "Getting around: this is a driving area. I-85 runs from Concord and Kannapolis to Salisbury and Spencer, and I-77 runs up the east side of Lake Norman through Huntersville, Cornelius and Mooresville.",
};
