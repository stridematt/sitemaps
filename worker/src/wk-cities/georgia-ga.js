// Georgia this-weekend page settings (Dec 10 2026; docs/georgia-regions.md, docs/state-autopilot.md).
// Written by tools/regions/ga/mk_wk.py. A state guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-GA/georgia), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/georgia-ga",
  guide: "/georgia-events/best-christmas-activities",
  stay22: { lat: "32.4609", lng: "-84.9877", v: "Columbus, Georgia", c: "georgia-ga-this-weekend-map" },
  short: "Georgia",
  seo: "Georgia",
  inName: "Georgia",
  say: "Georgia", placeWord: "state",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base by the part of the state we are visiting: Augusta or Columbus for a weekend on the state line, Macon for the middle, and Valdosta for the south.",
    todoH: "More to book with the family nearby",
    todoP: "A Georgia Christmas weekend leaves plenty of daylight between the parades and the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "Georgia",
    state: "-ga", stateName: "Georgia",
    links: [["/georgia-events/best-christmas-activities/this-weekend", "Christmas events this weekend: Georgia", "Saturday and Sunday by area, with times and the forecast"], ["/georgia-events/atlanta/best-christmas-activities/this-weekend", "Christmas events this weekend: Atlanta", "Our Atlanta weekend list"], ["/georgia-events/atlanta/best-christmas-activities", "Christmas events in Atlanta", "Our city guide"], ["/georgia-events/savannah/best-christmas-activities", "Christmas events in Savannah", "Our city guide"], ["/georgia-events/athens/best-christmas-activities", "Christmas events in Athens", "Our city guide"], ["/georgia-events/north-metro/best-christmas-activities", "Christmas events in Roswell, Alpharetta and Cumming", "Our region guide"], ["/georgia-events/northwest-metro/best-christmas-activities", "Christmas events in Marietta, Kennesaw and Canton", "Our region guide"], ["/georgia-events/middle-georgia/best-christmas-activities", "Christmas events in Macon, Warner Robins and Middle Georgia", "Our region guide"], ["/blog/christmas-train-ride-georgia", "Christmas train rides in Georgia", "The Blue Ridge Holiday Express, Stone Mountain and the SAM Shortline"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/ga/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /gingerbread village|henry county christmas festival|festival of trees|morris|cirque musica|grinch|sing-along|braindeer|santa at the library/i,
  guideSkip: /a christmas carol|holiday market at the marina|magic forest|light extravaganza|lights of life|cumming christmas parade|deck the square|christkindl|canton christmas parade|glimmer|lockerly|garden lights|savannah|athens|winter wonderlights/i,
  wkLandmark: { name: "Newnan Christmas Parade", re: /newnan christmas parade/i, main: /newnan christmas parade/i },
  landmark: { name: "Wild Adventures Christmas in Valdosta", re: /wild adventures christmas/i, main: /wild adventures christmas/i,
    tip: "Select dates through December 31 at the Valdosta theme park, with Santa&rsquo;s Outpost and a tree lighting every night" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/augusta|hephzibah/.test(l)) return "Augusta";
    if (/columbus|buena vista|cusseta/.test(l)) return "Columbus";
    if (/macon|milledgeville|robins afb|warner robins|perry|dublin|eatonton|forsyth|hawkinsville/.test(l)) return "Middle Georgia";
    if (/valdosta|hahira/.test(l)) return "South Georgia";
    if (/savannah|pooler|tybee|richmond hill|garden city|kingsland|brunswick/.test(l)) return "Savannah and the coast";
    if (/athens|bogart|lexington|watkinsville|commerce|gainesville|helen/.test(l)) return "Athens and the northeast";
    if (/newnan|mcdonough|hampton|stockbridge|conyers|cumming|roswell|alpharetta|milton|johns creek|dunwoody|duluth|norcross|lilburn|peachtree corners|sugar hill|canton|marietta|kennesaw|hiram|villa rica|decatur|sandy springs|stone mountain|austell|buford|college park|lawrenceville/.test(l)) return "The Atlanta suburbs";
    return "Around Georgia"; },
  order: ["Augusta", "Columbus", "Middle Georgia", "South Georgia", "Savannah and the coast", "Athens and the northeast", "The Atlanta suburbs", "Around Georgia"],
  unit: "area",
  // Dec 10 2026 (state autopilot): the state weekend page counts every Georgia event this weekend, so it takes in the
  // cards of the state's other guides (serveWeekend, wkPoolMerge); an event on two guides is kept once
  // The 50 biggest events this weekend, then links to every guide's own weekend page (as Washington and Virginia)
  poolTop: 50,
  pool: ["/christmas-events/atlanta-ga", "/christmas-events/savannah-ga", "/christmas-events/athens-ga", "/christmas-events/north-metro-ga", "/christmas-events/northwest-metro-ga", "/christmas-events/middle-georgia-ga"],
  // Search Console (28 days to Dec 10 2026): Atlanta's own weekend pages rank (the old address 1,401 impressions, 35 clicks;
  // the guide's 698, 23 at 9.6) while this page is new, so Atlanta's events stay on its weekend page, linked in the footer
  wkLeave: { bases: ["/christmas-events/atlanta-ga"] },
  hub: "columbus-ga", lat: 32.9, lng: -83.4, r: 1, city: "Georgia", metro: "atlanta", state: "/christmas-events/georgia",
  hood: (pc, area) => area,
  intro: ["Georgia's Christmas weekends stretch from the Savannah River in Augusta to the Florida line in Valdosta, and we, Matt and Kelsey, would keep each day to one corner of the state. Atlanta keeps its own weekend list, linked at the bottom. Every event here was checked on its host's own page, laid out by area with start times, prices and the forecast.", "This weekend, Newnan's parade rolls through downtown at 6 pm on Saturday, December 12, while Henry County's Christmas Festival at Nash Farm Park ends with a drone show at 7:45. Augusta's Morris Museum holds a free family afternoon on Sunday, the Columbus Gingerbread Village is open on weekdays, and Wild Adventures runs its Christmas nights in Valdosta."],
  stay: {"Augusta": "Macon, Georgia", "Columbus": "Macon, Georgia", "Middle Georgia": "Macon, Georgia", "South Georgia": "Macon, Georgia", "Savannah and the coast": "Macon, Georgia", "Athens and the northeast": "Macon, Georgia", "The Atlanta suburbs": "Macon, Georgia", "Around Georgia": "Macon, Georgia"},
  stayCity: "Macon, Georgia",
  around: "Getting around: Georgia is a driving state. I-75 runs from Atlanta through Macon to Valdosta, I-20 heads east to Augusta, I-185 goes south to Columbus, and I-85 passes Newnan on the way to Alabama.",
};
