// New Braunfels, San Marcos and Boerne this-weekend page settings (Dec 10 2026; docs/texas-regions.md, docs/state-autopilot.md).
// Written by tools/regions/tx/fin/mk_wk2.py. A region guide: its base is a placeholder address that never had a page (the D1
// move row joins it to the guide by place_id US-TX/new-braunfels-san-marcos), so the weekend machinery works as for every other guide.
export default {
  base: "/christmas-events/new-braunfels-san-marcos-tx",
  guide: "/texas-events/new-braunfels-san-marcos/best-christmas-activities",
  stay22: { lat: "29.7030", lng: "-98.1245", v: "New Braunfels", c: "new-braunfels-san-marcos-tx-this-weekend-map" },
  short: "New Braunfels",
  seo: "New Braunfels",
  inName: "New Braunfels, San Marcos and Boerne",
  say: "New Braunfels, San Marcos and Boerne", placeWord: "region",
  footer: {
    stayH: "Coming for a Christmas weekend? Where we would stay",
    stayP: "We would pick a base in New Braunfels, near Gruene. San Marcos is twenty minutes north, Seguin twenty minutes east, and Boerne about forty minutes west.",
    todoH: "More to book with the family nearby",
    todoP: "A Christmas weekend has a lot of daylight between the lights. These are the tours and tickets families book nearby, with reviews from other parents and free cancellation on many.",
    todoTerm: "New Braunfels, Texas",
    state: "-tx", stateName: "Texas",
    links: [["/texas-events/new-braunfels-san-marcos/best-christmas-activities/this-weekend", "Christmas events this weekend: New Braunfels, San Marcos and Boerne", "Saturday and Sunday by area, with times and the forecast"], ["/texas-events/san-antonio/best-christmas-activities", "Christmas events in San Antonio", "Our city guide"], ["/texas-events/best-christmas-activities", "Christmas events across Texas", "Our state guide, with every city and region guide"], ["/texas-events/woodlands-katy/best-christmas-activities", "Christmas events in The Woodlands, Katy and Spring", "Our region guide"], ["/texas-events/galveston-pearland/best-christmas-activities", "Christmas events in Galveston, Pearland and Sugar Land", "Our region guide"], ["/texas-events/round-rock-georgetown/best-christmas-activities", "Christmas events in Round Rock, Georgetown and Cedar Park", "Our region guide"], ["/blog/christmas-train-ride-texas", "Christmas train rides in Texas", "The Polar Express in Galveston and Palestine, the North Pole Flyer from Bertram and more"], ["/christmas-eve-tracker", "Rally's Christmas Eve Express", "Follow Santa live on Christmas Eve"]],
  },
  // Search Console (GW, 28 days to Dec 10 2026): see the R comment in tools/regions/tx/reg_*.py. The guide and the weekend
  // page lead with different events; names a page of ours already wins stay out of the guide's description (guideSkip).
  demand: /santa.{1,7}s ranch|gruene ice|sights .{1,6} sounds|jones christmas ranch|northern lights|old west christmas|sundrop springs|kinder fest|bethlehem|helotes/i,
  guideSkip: /buda holiday lights|wassail|cowboy kringle|sip .n stroll|budafest/i,
  wkLandmark: { name: "Boerne Kinder Fest", re: /kinder fest/i, main: /kinder fest/i },
  landmark: { name: "Gruene Ice Rink", re: /gruene ice rink/i, main: /gruene ice rink/i,
    tip: "Open to January 4; $18 a skater, skates included" },
  areas: (pc, loc) => { const l = String(loc || "").toLowerCase();
    if (/new braunfels|gruene|canyon lake|sattler/.test(l)) return "New Braunfels, Gruene and Canyon Lake";
    if (/san marcos|kyle|buda/.test(l)) return "San Marcos, Kyle and Buda";
    if (/seguin|schertz|cibolo|universal city|converse/.test(l)) return "Seguin, Schertz and Cibolo";
    if (/boerne|helotes/.test(l)) return "Boerne and Helotes";
    return "New Braunfels, Gruene and Canyon Lake"; },
  order: ["New Braunfels, Gruene and Canyon Lake", "San Marcos, Kyle and Buda", "Seguin, Schertz and Cibolo", "Boerne and Helotes"],
  unit: "area",
  hub: "new-braunfels-tx", lat: 29.75, lng: -98.1, r: 0.5, city: "New Braunfels, San Marcos and Boerne", metro: "san-antonio", state: "/christmas-events/texas",
  hood: (pc, area) => area,
  intro: ["Between Austin and San Antonio the Christmas weekend runs down I-35 from Buda to Seguin and out into Boerne, and Matt and Kelsey grouped it by stretch of road so a family can stay on their side of the Hill Country. Each event was read on the organizer's own page, then Saturday and Sunday were set out by area with start times, prices and the forecast.", "Saturday, December 12 is the last night of Sights and Sounds in San Marcos and the night of the Helotes parade, with Boerne's Santa scavenger hunt on the Hill Country Mile all day. Fischer Park in New Braunfels has Santa's Holiday Garden and an Elf movie. Santa's Ranch, Northern Lights in Seguin and the Jones CHRISTmas Ranch are open every evening."],
  stay: {"New Braunfels, Gruene and Canyon Lake": "New Braunfels, Texas", "San Marcos, Kyle and Buda": "New Braunfels, Texas", "Seguin, Schertz and Cibolo": "New Braunfels, Texas", "Boerne and Helotes": "New Braunfels, Texas"},
  stayCity: "New Braunfels, Texas",
  around: "Getting around: this is a driving area. I-35 links Buda, Kyle, San Marcos, New Braunfels and Schertz, the I-10 runs east to Seguin and northwest to Boerne, and Canyon Lake is up Highway 306 from New Braunfels.",
};
