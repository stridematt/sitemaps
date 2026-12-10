/* Dec 8 2026 (Matt): events the Worker adds to a city guide, with their own page at the new event address
   (<guide>/<event-name>, see evmove.js). First one: Wollman Rink in Central Park on the NYC guide, booked through our
   Viator affiliate link. Facts come from the host's own site (wollmanrinknyc.com, read Dec 8 2026); the Viator link is
   used exactly as Viator gave it (pid, mcid, medium), and nothing from Viator's page (description, reviews, photos) is
   copied onto our pages or into the structured data. */

export const SITE = "https://www.rallytakesthetrain.com";
export const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const EXTRA_EVENTS = [{
  guide: "/new-york-events/new-york-city/best-christmas-activities",
  oldBase: "/christmas-events/new-york-ny",
  slug: "wollman-rink-ice-skating-in-central-park",
  index: false,   // Dec 9 2026 (Matt): every event page is noindex and out of the sitemap, this one too (it was released Dec 8)
  id: "ev-new-york-wollman-rink-ice-skating-in-central-park",
  after: "ev-new-york-the-rink-at-rockefeller-center-ice-skating",
  name: "Wollman Rink Ice Skating in Central Park",
  short: "Wollman Rink",
  town: "New York",
  from: "2026-10-28", to: "2027-03-16",
  whenText: "Daily, Wednesday, October 28, 2026 to Tuesday, March 16, 2027",
  hours: [["Monday and Tuesday", "10 am to 2:30 pm"], ["Wednesday and Thursday", "10 am to 9 pm"], ["Friday and Saturday", "9 am to 10 pm"], ["Sunday", "9 am to 9 pm"]],
  place: "Wollman Rink, Central Park",
  where: "Wollman Rink, Central Park, New York, NY (enter at 59th Street and Sixth Avenue)",
  mapQ: "Wollman Rink, Central Park, New York, NY",
  lat: 40.7678, lng: -73.9746,
  cost: "On Viator: adults $40; kids 4 to 12 and seniors $28; kids 3 and under free",
  ages: "All ages; kids under 16 skate with an adult 21 or older",
  host: { name: "Wollman Rink NYC", url: "https://wollmanrinknyc.com/plan/" },
  checked: "2026-12-08",
  viator: "https://www.viator.com/tours/New-York-City/Central-Park-Ice-Skating-Ticket-at-Wollman-Rink-NYC/d687-5603772P1?pid=P00336553&mcid=42383&medium=link",
  lowPrice: 28, highPrice: 40,   // Viator's prices (Matt, Dec 8): adults $40, kids and seniors $28
  // Dec 8 2026: Matt's Viator widget of New York Christmas experiences, exactly as he gave it (partner dashboard code)
  widget: '<div data-vi-partner-id="P00336553" data-vi-widget-ref="W-8eacb85f-3783-4a0f-b552-455b3caaaf23"></div>\n<script async src="https://www.viator.com/orion/partner/widget.js"></script>',
  // Dec 8 2026: Matt's Viator banner, exactly as he gave it (partner dashboard code)
  banner: '<div data-id=viator-banner data-partner-id=P00336553 data-url="https://www.viator.com/" data-banner-width=728 data-banner-height=90 data-banner-language=en data-banner-selection=banner1  ></div>\n<script async src="https://partners.vtrcdn.com/static/scripts/banners/banners.js"></script>',
  intro: [
    "Wollman Rink sits at the southeast corner of Central Park, with the Midtown towers rising over the trees, and it stays open every day from October 28 through March 16, long after the Rockefeller tree comes down.",
    "Kids 3 and under skate free, and each child ticket comes with one non-skating adult chaperone, so a parent can watch from the rail.",
  ],
  tip: "Buy your tickets online and sign the waiver before you go, so you skip both lines, and leave home at least an hour early. Then save time after skating for a walk through Central Park on the well-lit paths.",
  /* Dec 8 2026: Matt and Kelsey's own night at Wollman, in Matt's words to us (a date night for the two of them; Matt is
     not much of a skater; huge lines without tickets; good ice; no set session; a walk in the lit parts of the park
     after; the rink lights). Nothing here is added beyond what they told us. */
  ours: [
    "If you want a Christmas date night in New York, this is the one we would send you to. We went to Wollman Rink as a date night, just the two of us, and it turned into one of our favorite moments together.",
    "Matt is not a good skater. Kelsey will tell you that watching him struggle around the rink was a big part of the fun. The ice was in good shape, though, which made it a lot easier for him to stay on his feet.",
    "What made it relaxing was that we were not rushed. Our ticket was not tied to a set amount of time, so we stayed out on the ice as long as we wanted, and with the lights on the rink all around us, it felt like Christmas in New York the way you picture it.",
  ],
  tickets: "If you show up without tickets, the lines are huge. Buy your tickets online before you go.",
  afterSkate: "When we were done skating, we took a walk through Central Park, just the two of us, staying in the well-lit areas. Skating and then that walk made for a special night and a wonderful Christmas night out. If you go after dark, stick to the lit main paths too.",
  // Dec 8 2026 (Matt): what the Viator ticket says, put in our own words (never Viator's text), and its price that day
  viatorFrom: 28, viatorChecked: "2026-12-08",
  ticket: [
    "Viator confirms your booking within 48 hours, depending on availability.",
    "You can arrive up to 30 minutes before your entry time. Use that time to get through the door, pick up skates and get on the ice.",
    "Your whole group has to check in together, so meet up before you walk in.",
    "Kids 3 and under skate free and kids 4 to 12 need a child ticket; both come with one non-skating adult chaperone ticket.",
    "The rink is wheelchair and stroller accessible, service animals are allowed, and there are infant seats.",
    "Skating isn't recommended if you're pregnant or have back problems.",
  ],
  // Dec 8 2026 (Matt): the photo from Viator's listing, the Igloo Village (facts from wollmanrinknyc.com/host-your-event,
  // Dec 8) and their Instagram post
  // stored in R2 (rally-event-images, key extra/wollman-rink-night.webp), served by the Worker at /rtt/img/...
  img: { key: "extra/wollman-rink-night.webp", w: 1200, h: 857, alt: "Wollman Rink at night, skaters on the lit ice with the Midtown skyline rising over Central Park", credit: "Photo: Viator" },
  igloo: {
    ours: "Wollman also has an Igloo Village, and it is super fun to book with friends.",
    facts: "The igloos are heated and see-through, right beside the rink, each with an electric fireplace, soft lighting and seating for eight, plus food and drinks. They take groups of 8 to 40 during the holiday season, in 90-minute reservations.",
    book: "https://tickets.wollmanrinknyc.com/overview/4630",
    more: "https://wollmanrinknyc.com/host-your-event/#igloos",
    insta: "https://www.instagram.com/p/DgdFRDlJN77/",
  },
  // Dec 8 2026 (Matt): the guide's "Biggest Christmas events" top picks get this event, and its "Just the two of us"
  // date plan starts with our Wollman Rink night, linking here (authority from the guide to this page)
  featured: true,
  big: { mon: "Oct", day: "28", sub: "to Mar 16", kind: "Ice skating" },
  datePlan: {
    title: "Skating in Central Park, lights and a Christmas Carol",
    lede: "Book the sitter. Our favorite Christmas date in the city starts at Wollman Rink in Central Park, where we skated as long as we liked under the rink lights. There\u2019s a free version below it.",
    skate: ["4 pm", "Skate at Wollman Rink", "Buy tickets online before you go, because the walk-up lines are huge. There is no set time on the ice, so it never feels rushed. Wednesday to Sunday it is open into the evening; Monday and Tuesday it closes at 2:30.", "Our Wollman Rink date night guide"],
    walk: ["5:15 pm", "Walk through Central Park", "Just the two of us, on the well-lit paths. Leave the park at Fifth Avenue and walk down to the lights."],
    times: [["5:15 pm", "6 pm"], ["5:45 pm", "6:30 pm"]],
  },
  // Dec 8 2026 (Matt): bringing kids, and the rink's skate school (programs from wollmanrinknyc.com/skate-school, Dec 8)
  kids: {
    ours: "If you are bringing kids, it is very fun, and there are lots of kids on the ice too.",
    lessons: "Wollman Rink also runs a skating school, with group classes you sign up for ahead of time and private lessons with a coach.",
    programs: [
      ["Ice Explorers", "ages 3 and 4, a gentle first look at the ice that starts off the ice, walking in skates"],
      ["First Steps", "ages 4 to 6 and ages 7 and up, for first-time skaters: balance, falling and getting up, skating forward"],
      ["Skating Skills", "levels 2 to 4: backward skating, stops, then crossovers and turns"],
      ["Teen Skillz", "ages 13 and up, a social class for teens"],
      ["Adult classes", "First Steps for adult beginners, and Adult Foundation Skills for skaters who are already steady"],
      ["Private lessons", "one coach for any level, plus PODS, an after-school class for your child and their friends"],
    ],
    url: "https://wollmanrinknyc.com/skate-school/",
  },
  // Dec 8 2026 (Matt): our Stay22 hotel map (same as the weekend pages), centered on the rink
  stay22: { lat: "40.7678", lng: "-73.9746", v: "Central Park", c: "nyc-wollman-rink-map" },
  movies: { text: "Wollman hosts free holiday movie nights on a big inflatable screen at the rink: The Nightmare Before Christmas on Thursday, December 10 and The Polar Express on Thursday, December 17, both at 5 pm.", insta: "https://www.instagram.com/p/DgsaPSjl84U/" },
  // day by day, for the hours table (today's row is marked in the browser, New York time) and the structured data
  week: [["Monday", "10:00", "14:30", "11:30 am, 2:30 pm, 5:30 pm"], ["Tuesday", "10:00", "14:30", "11:30 am, 2:30 pm, 5:30 pm"], ["Wednesday", "10:00", "21:00", "11:30 am, 2:30 pm, 6 pm"], ["Thursday", "10:00", "21:00", "11:30 am, 2:30 pm, 6 pm"], ["Friday", "09:00", "22:00", "11:30 am, 2:30 pm, 6 pm, 8 pm"], ["Saturday", "09:00", "22:00", "11:30 am, 1:30 pm, 3:30 pm, 5:30 pm, 7:30 pm"], ["Sunday", "09:00", "21:00", "11:30 am, 1:30 pm, 3:30 pm, 5:30 pm, 7:30 pm"]],
  // getting there, by kind (Matt, Dec 8)
  gates: [["Artists' Gate", "6th Avenue and Central Park South (West 59th Street)", "The closest entrance to the rink."], ["Scholars' Gate", "5th Avenue and 60th Street", "By the 5 Av/59 St subway and the 5th Avenue bus stops."]],
  subway: [
    [["F", "M"], "57 St", "On 6th Avenue at 57th Street. Walk two blocks north on 6th Avenue to Artists' Gate. The M stops here weekdays 6 am to 9:30 pm; the F stops here nights and weekends. Step-free: the street elevator is at the southwest corner of 56th Street and 6th Avenue, three blocks from Artists' Gate."],
    [["N", "R", "W"], "5 Av/59 St", "Entrances on 5th Avenue at 60th Street and on Central Park South near 5th Avenue. Walk in at Scholars' Gate. The W runs weekdays only. No step-free access."],
  ],
  bus: [[["M5", "M7"], "Central Park South and 6th Avenue", "A few steps from Artists' Gate."], [["M1", "M2", "M3", "M4"], "5th Avenue and 61st Street", "Downtown buses stop here, a short walk from Scholars' Gate. Uptown, they run a block away on Madison Avenue."]],
  // Matt's internal links for this page (Dec 8)
  links: [
    ["/new-york-events/new-york-city/best-christmas-activities/this-weekend", "What is happening in New York City today and this weekend", "Every Christmas event on today, Saturday and Sunday, with day plans"],
    ["/new-york-events/new-york-city/best-christmas-activities", "Our Christmas in New York City guide", "Every event we researched for the season, free ones included"],
    ["/christmas-live-around-the-world?city=new-york-ny", "Watch Christmas happen live in New York City", "Videos from the tree lightings, markets and rinks, as they are posted"],
    ["/blog/christmas-train-ride-new-york", "Christmas train rides in New York", "The Polar Express and 12 more New York Christmas trains for 2026"],
  ],
  waiver: "https://waiver.smartwaiver.com/w/cnw1l2xmcba9ntyt2593mc/web/",
  // Dec 8 2026: Matt and Kelsey's own advice for before you go, getting there, the ice cuts and food (Matt, Dec 8)
  prep: [
    ["Sign the waiver at home", "Everyone has to sign a waiver before going in, skating or not. Do it before you arrive so you don't get stuck waiting in another line, and you can just enjoy the night."],
    ["Leave at least an hour early", "Budget at least an hour from home to get there, pick up your skates and get on the ice."],
    ["There is no re-entry", "Once you leave the rink, you can't come back in on the same ticket. Once you are on the ice, you are on the ice."],
    ["Check the ice cuts when you book", "The rink closes the ice for resurfacing several times a day. Keep them in mind when you choose your ticket time."],
  ],
  getting: [
    ["Artists' Gate", "Park entrance at 6th Avenue and Central Park South (West 59th Street). The closest entrance to the rink."],
    ["Scholars' Gate", "Park entrance at 5th Avenue and 60th Street, by the 5 Av/59 St subway and the 5th Avenue bus stops."],
    ["57 St station (F, M)", "On 6th Avenue at 57th Street. The M stops here weekdays 6 am to 9:30 pm; the F stops here nights and weekends. Walk two blocks north on 6th Avenue to Artists' Gate. Step-free: the street elevator is at the southwest corner of 56th Street and 6th Avenue, three blocks from Artists' Gate."],
    ["5 Av/59 St station (N, R, W)", "Entrances on 5th Avenue at 60th Street and on Central Park South near 5th Avenue; walk in at Scholars' Gate. The W runs weekdays only. No step-free access."],
    ["Bus: M5, M7", "Stop on Central Park South at 6th Avenue, a few steps from Artists' Gate."],
    ["Bus: M1, M2, M3, M4", "Downtown buses stop on 5th Avenue at 61st Street, a short walk from Scholars' Gate. Uptown, they run a block away on Madison Avenue."],
  ],
  cuts: [["Monday and Tuesday", "11:30 am, 2:30 pm, 5:30 pm"], ["Wednesday and Thursday", "11:30 am, 2:30 pm, 6 pm"], ["Friday", "11:30 am, 2:30 pm, 6 pm, 8 pm"], ["Saturday and Sunday", "11:30 am, 1:30 pm, 3:30 pm, 5:30 pm, 7:30 pm"]],
  addons: [["Skate aid rental (4 feet tall and under; buy inside or on the patio)", "$25"], ["Skate sharpening (clubhouse shop: Monday, Tuesday and Friday 9 am to 5 pm, Saturday and Sunday 8:30 am to 6 pm)", "$20"], ["Locker (clubhouse terminals)", "$8"]],
  food: "Melba's on the Overlook, Harlem's Melba's up above the rink, serves southern fried chicken, eggnog waffles and comfort food with real Harlem hospitality. The oxtails are amazing, and so are the dry rub wings. We would recommend making a reservation before you go.",
  extras: [
    ["Food", "The Café on site has hot food, grab and go snacks, vegan choices, coffee and kids' favorites. Outside food and drinks are not allowed."],
    ["Bags and strollers", "Strollers are fine. Bags are discouraged and none are allowed on the ice, so use a locker for $8. Tickets are final."],
  ],
  faq: [
    ["Is Wollman Rink good for a date night?", "We think it is the best Christmas date night in New York. We went just the two of us, skated as long as we liked under the rink lights, then walked through the lit paths of Central Park afterward. Buy tickets online first, because the walk-up lines are huge."],
    ["Do you need to buy Wollman Rink tickets in advance?", "We would. If you show up without tickets, the lines are huge. You can buy online before you go, and the rink's box office also sells tickets on site."],
    ["When is Wollman Rink open for the 2026 to 2027 season?", "Every day from Wednesday, October 28, 2026 through Tuesday, March 16, 2027. Monday and Tuesday 10 am to 2:30 pm, Wednesday and Thursday 10 am to 9 pm, Friday and Saturday 9 am to 10 pm, and Sunday 9 am to 9 pm."],
    ["How much does skating at Wollman Rink cost?", "On Viator, adult tickets are $40 and kids 4 to 12 and seniors are $28. Kids 3 and under skate free, and each child ticket includes one non-skating adult chaperone."],
    ["Is Wollman Rink open on Christmas Eve and Christmas Day?", "Yes, it is open every day of the season, Christmas Eve and Christmas Day included. They are busy days, so buy tickets before you go."],
    ["Is Wollman Rink good for kids?", "Yes. If you are bringing kids, it is very fun, and there are lots of kids there too. Kids 3 and under skate free, and each child ticket includes one non-skating adult."],
    ["Does Wollman Rink offer ice skating lessons?", "Yes. The rink's skating school has group classes for ages 3 and up, teens and adults, plus private lessons with a coach. Sign up on the skate school page at wollmanrinknyc.com/skate-school."],
    ["Can a parent watch without skating?", "Yes. Each child ticket includes one non-skating chaperone age 21 or older at no charge, and kids under 16 need an adult 21 or older with them."],
    ["How do you get to Wollman Rink?", "Walk in at Artists' Gate, where 6th Avenue meets Central Park South, the closest entrance. The F and M stop at 57 St on 6th Avenue, two blocks south, and the N, R and W stop at 5 Av/59 St by Scholars' Gate. The M5 and M7 buses stop at Central Park South and 6th Avenue."],
    ["Do you have to sign a waiver at Wollman Rink?", "Yes, everyone signs one, skating or not. Sign it online before you arrive so you don't wait in another line."],
    ["Can you leave and come back?", "No. There is no re-entry once you leave the rink, so once you are on the ice, plan to stay until you are done."],
  ],
  related: [
    ["/christmas-events/the-rink-at-rockefeller-center-ice-skating-new-york-ny", "The Rink at Rockefeller Center", "Skating under the tree, through January 3"],
    ["/christmas-events/bank-of-america-winter-village-at-bryant-park-new-york-ny", "Bank of America Winter Village at Bryant Park", "Free skating with the holiday shops around the rink"],
  ],
}, {
  // Dec 8 2026 (Matt): the Rockettes, the same page design as Wollman Rink. Our words: Matt and Kelsey went with their
  // son (no age or name on the page). Facts from rockettes.com (calendar, FAQ, plan your visit, checked Dec 8) and the
  // Viator listing, in our own words. The guide already has its own card for this show, so no card is added (card: false).
  tpl: "show",
  guide: "/new-york-events/new-york-city/best-christmas-activities",
  oldBase: "/christmas-events/new-york-ny",
  slug: "christmas-spectacular-starring-the-radio-city-rockettes",
  index: false,   // new page: noindex and out of the sitemap until Matt reviews it (AGENTS.md rule 8); set true to release
  card: false,
  id: "ev-new-york-christmas-spectacular-starring-the",
  name: "Christmas Spectacular Starring the Radio City Rockettes",
  short: "Radio City Rockettes",
  town: "New York",
  from: "2026-11-04", to: "2027-01-04",
  place: "Radio City Music Hall",
  where: "Radio City Music Hall, 1260 Avenue of the Americas (6th Avenue at 50th Street), New York, NY 10020",
  mapQ: "Radio City Music Hall, 1260 Avenue of the Americas, New York, NY 10020",
  lat: 40.7600, lng: -73.9799,
  host: { name: "The Rockettes", url: "https://www.rockettes.com/christmas/faq/" },
  calendar: "https://www.rockettes.com/christmas/calendar/",
  checked: "2026-12-08",
  viator: "https://www.viator.com/tours/New-York-City/Radio-City-Rockettes-Ticket-and-Self-Guided-NYC-Holiday-Tour/d687-15081P412?pid=P00336553&mcid=42383&medium=link",
  viatorFrom: 95,
  img: { key: "extra/radio-city-rockettes-reindeer.webp", w: 1200, h: 857, alt: "The Radio City Rockettes in reindeer costumes and antler hats, kicking in a line in front of a snowy forest", credit: "" },
  video: { id: "RCdpAgxdKkw", title: "Before the Curtain: The Making of a New Scene | The Choreography", by: "The Rockettes", uploaded: "2026-10-15T21:31:51Z", seconds: 145 },
  stay22: { lat: "40.7600", lng: "-73.9799", v: "Radio City Music Hall", c: "nyc-radio-city-rockettes-map" },
  related: [
    ["/new-york-events/new-york-city/best-christmas-activities/wollman-rink-ice-skating-in-central-park", "Ice skating at Wollman Rink in Central Park", "Our date night guide, a short walk up 6th Avenue"],
  ],
}, {
  // Dec 8 2026 (Matt): a private Christmas walking tour in Chicago that ends at Christkindlmarket, sold on Viator. We have
  // not taken it, and the page says so. Facts from the Viator listing (in our own words) and the market's dates from our
  // Chicago guide (Daley Plaza, Nov 20 to Dec 24). Featured: gold card on the guide, top pick, gold box on the weekend page.
  tpl: "tour",
  guide: "/illinois-events/chicago/best-christmas-activities",
  oldBase: "/christmas-events/chicago-il",
  slug: "private-christmas-walking-tour-with-christkindlmarket",
  index: false,   // new page: noindex and out of the sitemap until Matt reviews it (AGENTS.md rule 8); set true to release
  featured: true,
  id: "ev-chicago-private-christmas-walking-tour-with-christkindlmarket",
  after: "ev-chicago-christkindlmarket-chicago",
  name: "Private Christmas Walking Tour with Christkindlmarket",
  short: "Christmas walking tour",
  town: "Chicago", cityState: "Chicago, IL", tz: "America/Chicago",
  from: "2026-11-20", to: "2026-12-24",
  whenText: "While Christkindlmarket is open, November 20 to December 24, 2026; about 2 hours, at a time you pick",
  place: "American Girl Place Chicago (meeting point)",
  where: "Meet at the entrance of American Girl Place, 835 N Michigan Ave, Chicago, IL 60611. Ends at Christkindlmarket, Daley Plaza, 50 W Washington St",
  mapQ: "American Girl Place Chicago, 835 N Michigan Ave, Chicago, IL 60611",
  lat: 41.8977, lng: -87.6244,
  addr: { "@type": "PostalAddress", streetAddress: "835 N Michigan Ave", addressLocality: "Chicago", addressRegion: "IL", postalCode: "60611", addressCountry: "US" },
  cost: "On Viator from $1,029 (private tour for your group, checked Dec 8, 2026)",
  ages: "Most travelers can take part; not wheelchair accessible",
  host: { name: "Viator", url: "https://www.viator.com/tours/Chicago/Magic-Christmas-Tour-in-Chicago-Illinois-city/d673-209615P2" },
  market: { name: "Christkindlmarket Chicago", url: "https://www.christkindlmarket.com/", where: "Daley Plaza, 50 W Washington St", from: "2026-11-20", to: "2026-12-24" },
  checked: "2026-12-08",
  viator: "https://www.viator.com/tours/Chicago/Magic-Christmas-Tour-in-Chicago-Illinois-city/d673-209615P2?pid=P00336553&mcid=42383&medium=link",
  viatorFrom: 1029,
  cardTag: "Featured tour",
  cta: "Book the private tour on Viator",
  bookLabel: "See the route, what's included and how to book",
  ours: ["A private guide walks just your group from Michigan Avenue, down State Street and into Christkindlmarket, in about two hours."],
  intro: ["You meet at American Girl Place on Michigan Avenue and end at the market in Daley Plaza, with stories along the way about how European Christmas traditions came to Chicago."],
  tip: "Book a late afternoon start so the Michigan Avenue and State Street lights are on by the time you walk them, and bring money for the market: food and gifts are not included.",
  ldDesc: "A private, guided Christmas walk in Chicago for your group only: Michigan Avenue, State Street and Christkindlmarket at Daley Plaza, about two hours, booked on Viator.",
  big: { mon: "Nov", day: "20", sub: "to Dec 24", kind: "Private tour" },
  feature: {
    text: "We spent Christmas 2021 touring Europe's Christmas markets, and Christkindlmarket feels like the real thing. This private tour walks just your group from Michigan Avenue to State Street and into the market in about two hours, in English, Chinese, Spanish or French. Free cancellation up to 24 hours before.",
    price: "On Viator from $1,029 for a private tour.",
    guide: "See the route and what's included",
  },
  stay22: { lat: "41.8920", lng: "-87.6262", v: "Michigan Avenue", c: "chi-christmas-walking-tour-map" },
  links: [
    ["/illinois-events/chicago/best-christmas-activities/this-weekend", "What is happening in Chicago today and this weekend", "Every Christmas event on today, Saturday and Sunday, with day plans"],
    ["/illinois-events/chicago/best-christmas-activities", "Our Christmas in Chicago guide", "Every event we researched for the season, free ones included"],
    ["/christmas-live-around-the-world?city=chicago-il", "Watch Christmas happen live in Chicago", "Videos from the markets, lights and tree lightings, as they are posted"],
    ["/blog/christmas-train-ride-illinois", "Christmas train rides in Illinois", "Polar Express rides and more Christmas trains near Chicago"],
  ],
  related: [
    ["/christmas-events/christkindlmarket-chicago-il", "Christkindlmarket Chicago", "Daley Plaza, November 20 to December 24, where the tour ends"],
  ],
}, {
  // Dec 8 2026 (Matt): Bank of America Winter Village at Bryant Park, the first "visit" page. Matt's own words (festive,
  // free skating, weekdays beat weekend crowds, pricey food, the Lodge bar and food bar, watching from the balcony,
  // wandering the shops after) plus facts from bryantpark.org (checked Dec 8). Rally on the train as the hero art.
  tpl: "visit",
  guide: "/new-york-events/new-york-city/best-christmas-activities", guideName: "New York City",
  oldBase: "/christmas-events/new-york-ny",
  slug: "bank-of-america-winter-village-at-bryant-park",
  index: false,   // new page: noindex and out of the sitemap until Matt reviews it (AGENTS.md rule 8); set true to release
  card: false,
  id: "ev-new-york-bank-of-america-winter",
  name: "Bank of America Winter Village at Bryant Park",
  short: "Bryant Park Winter Village",
  town: "New York",
  from: "2026-10-28", to: "2027-02-28",
  place: "Bryant Park",
  mapQ: "Bryant Park, New York, NY 10018",
  lat: 40.7536, lng: -73.9832,
  host: { name: "Bryant Park Corporation", url: "https://bryantpark.org/activities/the-rink", home: "https://bryantpark.org/" },
  checked: "2026-12-08",
  hero: "night",   // Matt: the guide's own header, Rally's train under the night sky (no event photo)
  stay22: { lat: "40.7536", lng: "-73.9832", v: "Bryant Park", c: "nyc-bryant-park-map" },
  related: [
    ["/new-york-events/new-york-city/best-christmas-activities/wollman-rink-ice-skating-in-central-park", "Ice skating at Wollman Rink in Central Park", "Our date night guide, if you want skating with a park around it"],
    ["/new-york-events/new-york-city/best-christmas-activities/christmas-spectacular-starring-the-radio-city-rockettes", "The Radio City Rockettes Christmas Spectacular", "Our family's guide to the show, ten blocks north"],
  ],
  page: {
    title: "Bryant Park Winter Village 2026: Free Skating, Shops & Tips",
    desc: "Our tips for Bryant Park's Winter Village: free ice skating, how to beat the crowds, the Lodge, Holiday Shops hours and skate rental prices.",
    h1: ["Bank of America Winter Village at Bryant Park", "Free Skating, the Shops and Our Tips"],
    deck: "Free ice skating in the middle of Manhattan, holiday music, lights, and a village of little shops around the rink. This is how we would plan your visit.",
    by: "who love it here",
    colors: "--n:#152033;--d:#22324a;--i:#eef2f8",
    section: "Christmas in New York City",
    short: [
      ["Best for", "Families with kids who skate, and anyone who wants a festive night in Midtown without spending much."],
      ["Open", "The rink runs daily, October 28, 2026 to February 28, 2027. The Holiday Shops close January 3."],
      ["Where", "Bryant Park, between 40th and 42nd Streets and 5th and 6th Avenues, behind the New York Public Library."],
      ["Skating", "Free with your own skates and a free reserved entry time. Rentals run $18.72 to $64.48."],
      ["Our one tip", "Go on a weekday. Weekends get very crowded."],
      ["Know this", "Food and drinks can be a bit expensive, and bags are not allowed on the ice."],
    ],
    booking: {
      label: "Reserve your skate time", kicker: "Skate time", name: "The Rink at Bryant Park",
      rows: [["Admission", "Free"], ["Skate rentals", "$18.72 to $64.48"], ["Session", "50 minutes"], ["Open", "Daily to Feb 28"]],
      note: "From bryantpark.org, checked December 8, 2026. Prices before tax.",
      cta: "Reserve on Bryant Park's site", url: "https://bryantpark.org/activities/the-rink",
      small: "Free skate times open daily, one week ahead.", barB: "Free skating", barT: "at Bryant Park",
    },
    storyH: "Our take on Winter Village",
    ours: [
      "Winter Village has a festive holiday vibe from the moment you walk in: lights everywhere, holiday music over the rink, and skaters of every level going around and around. It is an absolute blast.",
      "The skating is free, which is rare in New York. Bring your own skates and reserve a free entry time, or rent skates at the rink.",
      "It can be very crowded on the weekend, so we would go on a weekday. If your kids are old enough to skate on their own, you can watch them from the balcony, as long as it isn't too crowded up there.",
      "We highly recommend the Lodge bar and food bar for warming up. The food and drinks can be a bit expensive, so plan for that. And the best thing to do after skating is to get lost wandering through the shops nearby.",
    ],
    loved: ["Free ice skating in the middle of Midtown.", "The lights and the holiday music.", "The Lodge bar and food bar.", "Watching the kids skate from the balcony.", "Wandering the shops afterward."],
    know: ["Weekends get very crowded; weekdays and mornings are calmer.", "Food and drinks can be a bit expensive.", "Bags are not allowed on the ice, and coats must be worn or checked.", "Kids under 14 need an adult with them."],
    stepsH: "Plan your visit, step by step", stepsJump: "Plan it",
    steps: [
      ["Reserve your skate time", "Bringing your own skates? Reserve a free entry time on Bryant Park's site; new times open each day, one week ahead. Renting? Book rental skates the same way."],
      ["Pick a weekday, and early if you can", "Weekdays and mornings are the calmest. Before 10:30 am, skate aids for little beginners are free when available."],
      ["Arrive at your ticket time", "Your ice time starts 20 minutes after your ticket time, so you have time to get skates and lace up. Most sessions are 50 minutes."],
      ["Check your bag, then skate", "Bags can't go on the ice. Shoe check is free, bag check costs $6.24 an item, and a limited number of lockers take your own lock."],
      ["Warm up at the Lodge", "Head to the Lodge bar and food bar after skating. If the kids are still on the ice, watch from the balcony when it isn't crowded."],
      ["Wander the Holiday Shops", "Get lost in the little shops around the rink, then keep going through the shops nearby."],
    ],
    howto: "How to plan a visit to Bank of America Winter Village at Bryant Park",
    sections: [
      { id: "the-rink", jump: "Skating prices", h: "Skating: free, or pay for extras", ps: ["Admission to the 17,000 square foot rink is free. You pay only if you rent skates or want extras like a shorter line."],
        table: [["Option", "Price"], ["Admission", "Free"], ["Skate rentals", "$18.72 to $64.48"], ["Express Skate with rental skates", "$87.52"], ["Express Skate with your own skates", "$18.42 to $36.86"], ["Premium Skate", "$156 to $182"], ["Skate aid", "$26, free before 10:30 am when available"], ["Helmet", "Free"]],
        small: "Prices from bryantpark.org, checked December 8, 2026. They include the rink's administrative fee and are before tax. Rental prices are lower at off-peak times.",
        link: ["Reserve skating on Bryant Park's site", "https://bryantpark.org/activities/the-rink"] },
      { id: "hours", jump: "Hours", h: "Hours for the rink, the Lodge and the shops",
        table: [["Place", "Dates", "Hours"], ["The Rink", "Oct 28 to Feb 28", "8 am to 10 pm daily; until midnight Nov 19 to Jan 3"], ["The Lodge", "Oct 28 to Feb 28", "10 am to 10 pm; until midnight Nov 19 to Jan 3"], ["Holiday Shops", "Oct 28 to Jan 3", "11 am to 8 pm weekdays; 10 am to 8 pm weekends"]],
        small: "The rink is open rain or shine but can close for heavy rain or severe weather; Bryant Park emails you if your session is cancelled." },
      { id: "shops-and-lodge", jump: "Shops and the Lodge", h: "The Holiday Shops and the Lodge",
        ps: ["The Holiday Shops are a village of little kiosks around the rink, open through January 3. After skating, this is where we would wander, and then keep going through the shops nearby.",
          "The Lodge is the bar and food hall beside the rink, open until midnight through January 3. We highly recommend the bar and the food bar there. It is a bit expensive, but it is the best spot to warm up, and the balcony is where you can watch older kids skate."],
        insta: ["https://www.instagram.com/p/Df-KngtxHOI/", "https://www.instagram.com/p/DgiALushBIi/"] },
      { id: "kids", jump: "With kids", h: "Bringing kids",
        list: [["Who needs an adult", "Children under 14 must have an adult with them."], ["One free chaperone", "One non-skating chaperone is free for every two skaters under 14, when no parent is skating."], ["More chaperones", "$11.29 each, up to three per booking."], ["Rental sizes", "Kids 6T to 7T, big kids 1 to 4, adults 5 to 14."], ["Little beginners", "Skate aids are free before 10:30 am when available, and helmets are always free."], ["Strollers", "First come, first served stroller parking near the info kiosk on the fountain terrace."]] },
      { id: "getting-there", jump: "Getting there", h: "Getting there",
        list: [["Subway", "B, D, F and M trains to 42 St-Bryant Park, right at the park. The 7 stops at 5 Av, at the park's northeast corner."], ["On foot", "The park fills the block between 40th and 42nd Streets and 5th and 6th Avenues, behind the New York Public Library's main building."], ["The rink", "In the middle of the park's lawn, with the Holiday Shops and the Lodge around it."]] },
    ],
    hotelsH: "Traveling to New York City for the holidays? Here are the best hotels for families",
    hotels: "Stay in Midtown and Bryant Park is a short walk, with Rockefeller Center, the Fifth Avenue windows and Times Square close by. The map shows hotels around the park with prices for your dates.",
    widgetH: "More Christmas experiences in New York City", widgetP: "Making a trip of it? These are more New York Christmas tours and tickets you can book on Viator.",
    good: [
      ["Bags and coats", "No bags on the ice, and coats must be worn or checked. Bag check is $6.24 an item, shoe check is free, and lockers are limited, so bring a lock or buy one for $6.24."],
      ["Refunds", "No refunds, but paid rental tickets can be rescheduled or turned into store credit up to an hour before your time."],
      ["Weather", "Open rain or shine; heavy rain or severe weather can close the rink, and you get an email if your session is cancelled."],
      ["Bank of America cards", "10% off eligible skate rentals when you pay online with a Bank of America card."],
      ["More on the ice", "Bumper Cars on Ice and Cozy Igloos are separate bookings on Bryant Park's site."],
      ["Lessons", "Group classes and private lessons for all ages and levels."],
    ],
    faq: [
      ["Is ice skating at Bryant Park free?", "Yes. Admission to the rink is free. Bring your own skates and reserve a free entry time on Bryant Park's site, or rent skates for $18.72 to $64.48."],
      ["Do you need a reservation to skate at Bryant Park?", "Yes, reserve an entry time before you go, even for free skating. Times for skaters with their own skates open each day, one week ahead."],
      ["When is the Bryant Park rink open?", "Daily from October 28, 2026 through February 28, 2027, 8 am to 10 pm, and until midnight from November 19 to January 3."],
      ["When is the best time to go?", "On a weekday. Weekends get very crowded. Mornings are calmer too, and skate aids for little ones are free before 10:30 am when available."],
      ["How long is a skating session?", "Most sessions are 50 minutes of ice time, starting 20 minutes after your ticket time. Express Skate stretches it to 75 minutes."],
      ["When are the Bryant Park Holiday Shops open?", "Through January 3, 2027: 11 am to 8 pm on weekdays and 10 am to 8 pm on weekends."],
      ["Where should we eat at Winter Village?", "We highly recommend the Lodge bar and food bar. It is a bit expensive, but it is the best place to warm up, and the balcony looks over the rink."],
      ["Can parents watch without skating?", "Yes. You can watch from the balcony when it isn't crowded. In the skating areas, one non-skating chaperone is free per two skaters under 14; more are $11.29 each."],
      ["Can you bring a bag on the ice?", "No. Bags aren't allowed on the ice. Use bag check ($6.24 an item), a locker with a lock, or leave bags at home."],
      ["How do you get to Bryant Park?", "Take the B, D, F or M to 42 St-Bryant Park, or the 7 to 5 Av. The park is between 40th and 42nd Streets and 5th and 6th Avenues."],
    ],
    moreH: "More Christmas in New York City",
    whoP: "The story and tips on this page are ours.",
    who: [["Dates, hours, prices, the reservation rules, chaperone policy and storage come from Bryant Park's own site, checked December 8, 2026.", "https://bryantpark.org/activities/the-rink"], ["The Holiday Shops and Lodge hours come from the Winter Village page on the same site.", "https://bryantpark.org/activities/bank-of-america-winter-village-at-bryant-park"], ["We earn a commission if you book through the hotel map or Viator on this page, at no cost to you.", ""]],
    venue: { types: ["TouristAttraction", "Park"], name: "Bryant Park", url: "https://bryantpark.org/", address: { streetAddress: "Between 40th and 42nd Streets and 5th and 6th Avenues", addressLocality: "New York", addressRegion: "NY", postalCode: "10018" },
      hours: [[["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], "08:00", "22:00", "2026-10-28", "2027-02-28"]] },
    evDesc: "Free ice skating on Bryant Park's 17,000 square foot rink, with the Holiday Shops and the Lodge around it. Our tip: go on a weekday, when it is far less crowded.",
    free: true,
    offers: [["Skate rental", "18.72", "https://bryantpark.org/activities/the-rink"]],
  },
}, {
  // Dec 8 2026 (Matt): the Origami Holiday Tree at the American Museum of Natural History. Matt's words: you have to
  // see it at least once, absolutely beautiful; this year's theme is animal athletes; open until 8 pm on Saturdays
  // through January 30 except December 12. Facts from amnh.org (checked Dec 8). The guide's night header.
  tpl: "visit", hero: "night",
  guide: "/new-york-events/new-york-city/best-christmas-activities", guideName: "New York City",
  oldBase: "/christmas-events/new-york-ny",
  slug: "the-origami-holiday-tree",
  index: false,   // new page: noindex and out of the sitemap until Matt reviews it (AGENTS.md rule 8); set true to release
  card: false,
  id: "ev-new-york-the-origami-holiday-tree",
  name: "The Origami Holiday Tree at the American Museum of Natural History",
  short: "The Origami Holiday Tree",
  town: "New York",
  from: "2026-11-23", to: "2027-01-20",
  place: "American Museum of Natural History",
  mapQ: "American Museum of Natural History, 200 Central Park West, New York, NY 10024",
  lat: 40.7813, lng: -73.9740,
  host: { name: "American Museum of Natural History", url: "https://www.amnh.org/exhibitions/origami-holiday-tree", home: "https://www.amnh.org/" },
  checked: "2026-12-08",
  stay22: { lat: "40.7813", lng: "-73.9740", v: "the Upper West Side", c: "nyc-origami-tree-map" },
  related: [
    ["/new-york-events/new-york-city/best-christmas-activities/wollman-rink-ice-skating-in-central-park", "Ice skating at Wollman Rink in Central Park", "Across the park, for a skate after the museum"],
    ["/new-york-events/new-york-city/best-christmas-activities/bank-of-america-winter-village-at-bryant-park", "Bank of America Winter Village at Bryant Park", "Free skating and the Holiday Shops in Midtown"],
  ],
  page: {
    title: "AMNH Origami Holiday Tree 2026: Animal Athletes & Tips",
    desc: "The Natural History Museum's 13-foot Origami Holiday Tree, with animal athletes this year. Where it is, tickets, late Saturdays and our tips.",
    h1: ["The Origami Holiday Tree at the American Museum of Natural History", "Something You Have to See at Least Once"],
    deck: "A 13-foot tree covered in more than 1,000 folded paper models, from a T. rex to this year's animal athletes. This is how we would plan your visit.",
    by: "who think every family should see it once",
    colors: "--n:#152033;--d:#22324a;--i:#eef2f8",
    section: "Christmas in New York City",
    short: [
      ["Best for", "Families with kids who love animals, dinosaurs or making things, and anyone in New York for the holidays."],
      ["On view", "November 23, 2026 to January 20, 2027."],
      ["Where", "Floor 1, Ellen V. Futter Gallery, American Museum of Natural History, 200 Central Park West."],
      ["Cost", "Included with any museum admission. General admission is $37 for adults and $22 for kids; New York State residents pay less."],
      ["Our one tip", "Make a Saturday evening of it: through January 30 the museum stays open until 8 pm on Saturdays, except December 12."],
      ["This year", "The theme is animal athletes: hummingbirds, cheetahs, ants, flying fish and more."],
    ],
    booking: {
      label: "Museum tickets", kicker: "Museum ticket", name: "American Museum of Natural History",
      rows: [["The tree", "Included"], ["Adults", "$37"], ["Kids", "$22"], ["NY residents", "From $14"]],
      note: "General admission prices from amnh.org, checked December 8, 2026.",
      cta: "Get tickets on the museum's site", url: "https://tickets.amnh.org/select",
      small: "The tree is included with any admission; no separate ticket.", barB: "Origami Holiday Tree", barT: "included with admission",
    },
    storyH: "Why we think it's a must",
    ours: [
      "The Origami Holiday Tree is something you have to see at least once. It is absolutely beautiful.",
      "Up close, every ornament is a folded paper animal or museum favorite, more than 1,000 of them, from a T. rex to the blue whale. Give the kids a list of animals to find.",
      "This year's theme is animal athletes, so look for the hummingbirds, cheetahs, ants and flying fish, all folded for the tree.",
    ],
    loved: ["How beautiful the whole tree is.", "Finding favorite animals in paper.", "This year's animal athletes.", "That it comes with regular admission."],
    know: ["The tree is inside the museum, so you need museum admission.", "The museum closes on Christmas Day.", "After 5 pm, enter at Central Park West and 81st Street.", "Extended holiday hours run on select dates through January 30."],
    stepsH: "Plan your visit, step by step", stepsJump: "Plan it",
    steps: [
      ["Buy general admission online", "The tree is included with any admission, so general admission is all you need. Book on the museum's own site."],
      ["Pick your time", "The museum is open daily from 10 am to 5:30 pm. Through January 30, it stays open until 8 pm on Saturdays, except December 12, and there are more extended hours on select holiday dates."],
      ["Use the right entrance", "Before 10 am or after 5 pm, use the entrance at Central Park West and 81st Street, by the Rose Center."],
      ["Head to the Futter Gallery", "The tree is on Floor 1 in the Ellen V. Futter Gallery."],
      ["Hunt for the animal athletes", "Look for this year's hummingbirds, cheetahs, ants and flying fish, then the classic museum models like the T. rex and the blue whale."],
      ["Fold one at home", "The museum posts origami how-to videos and diagrams, so kids can fold their own animal after the visit."],
    ],
    howto: "How to visit the Origami Holiday Tree at the American Museum of Natural History",
    sections: [
      { id: "the-tree", jump: "The tree", h: "About the tree",
        ps: ["The Origami Holiday Tree has been a holiday tradition at the museum for decades. The 13-foot tree is covered with more than 1,000 hand-folded models by local, national and international origami artists, made with OrigamiUSA.",
          "Each year has a theme. For 2026 it is animal athletes, celebrating a big year in sports, with new models of animals known for their feats: hummingbirds, cheetahs, ants, flying fish and others."],
        insta: ["https://www.instagram.com/p/DgGUdtkKTmY/"],
        link: ["See the tree on the museum's site", "https://www.amnh.org/exhibitions/origami-holiday-tree"] },
      { id: "tickets", jump: "Tickets", h: "Tickets and prices",
        ps: ["There is no separate ticket for the tree. It is included with any museum admission."],
        table: [["Ticket", "Adult", "Senior or student", "Child"], ["General admission", "$37", "$30", "$22"], ["General admission, New York State residents", "$25", "$20", "$14"], ["General admission plus all ticketed exhibitions", "$48", "$39", "$30"]],
        small: "Prices from amnh.org, checked December 8, 2026. Museum members get in free.",
        link: ["Buy tickets on the museum's site", "https://tickets.amnh.org/select"] },
      { id: "hours", jump: "Hours", h: "Hours over the holidays",
        list: [["Every day", "10 am to 5:30 pm."], ["Saturdays", "Open until 8 pm through January 30, except December 12."], ["Extended holiday hours", "On select dates from December 5 to January 30."], ["Closed", "Thanksgiving Day and Christmas Day."]],
        link: ["Check the museum's hours", "https://www.amnh.org/plan-your-visit"] },
      { id: "pair-it", jump: "Make a day of it", h: "Make a day of it",
        ps: ["The animal athletes theme pairs with For the Win: Objects of Sports Excellence, a sports exhibition in the Meister Gallery inside the Halls of Gems and Minerals, on view through January 3 and included with admission.",
          "Central Park is right across Central Park West, and Wollman Rink is a walk across the park if you want to skate after."] },
      { id: "getting-there", jump: "Getting there", h: "Getting there",
        list: [["Subway", "B and C trains to 81 St-Museum of Natural History, which connects to the museum. The 1 train stops at 79 St, two blocks west."], ["Address", "200 Central Park West at 79th Street, on the Upper West Side."], ["Late entrance", "Before 10 am or after 5 pm, use the entrance at Central Park West and 81st Street."]] },
    ],
    hotelsH: "Traveling to New York City for the holidays? Here are the best hotels for families",
    hotels: "Stay on the Upper West Side and the museum and Central Park are on your doorstep. The map shows hotels around the museum with prices for your dates.",
    widgetH: "More Christmas experiences in New York City", widgetP: "Making a trip of it? These are more New York Christmas tours and tickets you can book on Viator.",
    good: [
      ["Tickets", "Buy general admission online; the tree needs no separate ticket."],
      ["Late Saturdays", "Open until 8 pm through January 30, except December 12."],
      ["Closed days", "Thanksgiving Day and Christmas Day."],
      ["Members", "Museum members get in free."],
      ["At home", "The museum's origami how-to videos and diagrams let kids fold their own models."],
    ],
    faq: [
      ["When is the Origami Holiday Tree on view?", "From November 23, 2026 through January 20, 2027."],
      ["Where is the Origami Holiday Tree in the museum?", "On Floor 1, in the Ellen V. Futter Gallery."],
      ["Do you need a separate ticket to see the origami tree?", "No. It is included with any museum admission. General admission is $37 for adults and $22 for kids, and New York State residents pay less."],
      ["What is the theme of the 2026 origami tree?", "Animal athletes: new models of animals known for athletic feats, like hummingbirds, cheetahs, ants and flying fish."],
      ["How many origami models are on the tree?", "More than 1,000 hand-folded models on a 13-foot tree, including museum favorites like the T. rex and the blue whale."],
      ["Is the museum open late for the holidays?", "Yes. Through January 30 it stays open until 8 pm on Saturdays, except December 12, with more extended hours on select dates from December 5."],
      ["Is the museum open on Christmas Day?", "No. It is closed on Thanksgiving Day and Christmas Day."],
      ["Is the origami tree worth seeing with kids?", "We think it is something you have to see at least once. It is absolutely beautiful, and finding the paper animals turns it into a game for kids."],
      ["How do you get to the American Museum of Natural History?", "Take the B or C to 81 St-Museum of Natural History, or the 1 to 79 St. The museum is at 200 Central Park West."],
      ["Can kids make their own origami?", "Yes. The museum posts origami how-to videos and diagrams online for folding at home."],
    ],
    moreH: "More Christmas in New York City",
    whoP: "The take on this page is ours.",
    who: [["Dates, location, the theme and the number of models come from the museum's page for the tree, checked December 8, 2026.", "https://www.amnh.org/exhibitions/origami-holiday-tree"], ["Hours, entrances and ticket prices come from the museum's Plan Your Visit page, checked the same day.", "https://www.amnh.org/plan-your-visit"], ["We earn a commission if you book through the hotel map or Viator on this page, at no cost to you.", ""]],
    venue: { types: ["Museum", "TouristAttraction"], name: "American Museum of Natural History", url: "https://www.amnh.org/", address: { streetAddress: "200 Central Park West", addressLocality: "New York", addressRegion: "NY", postalCode: "10024" },
      hours: [[["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], "10:00", "17:30", "2026-11-23", "2027-01-20"]] },
    evType: "ExhibitionEvent",
    evDesc: "The museum's 13-foot Origami Holiday Tree, covered with more than 1,000 folded models; the 2026 theme is animal athletes. Included with museum admission.",
    free: false,
    offers: [["General admission, adult", "37", "https://tickets.amnh.org/select"], ["General admission, child", "22", "https://tickets.amnh.org/select"]],
  },
}];

const ICON = {
  when: '<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  where: '<path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>',
  cost: '<path d="M4 8h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z"/><path d="M14 8v10" stroke-dasharray="2 2"/>',
  ages: '<circle cx="12" cy="7" r="3"/><path d="M6 20c0-4 2.7-6.5 6-6.5s6 2.5 6 6.5"/>',
};
const icon = (k) => `<svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICON[k]}</g></svg>`;
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONL = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const md = (d) => `${MON[+d.slice(5, 7) - 1]} ${+d.slice(8, 10)}`;
export const longDate = (d) => `${MONL[+d.slice(5, 7) - 1]} ${+d.slice(8, 10)}, ${d.slice(0, 4)}`;
export const mapUrl = (E) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(E.mapQ);
export const extraUrl = (E) => `${E.guide}/${E.slug}`;
// pictures for these pages live in R2 (TR_PHOTOS, bucket rally-event-images) under extra/, served at this path
export const EXTRA_IMG_PATH = "/rtt/img/";
export const VIATOR_ATTRS = 'target="_blank" rel="sponsored nofollow noopener" data-partner="viator"';

// the card, in the stored card's own markup (the Worker's card features, explorer, agenda and counts all read it)
export function extraCard(E) {
  const cal = { n: E.name, l: E.where, u: E.host.url, m: mapUrl(E), d: [[E.from, "", "", E.to]] };
  const li = (k, label, v) => `<li><span class="rtt-xc__i" title="${label}">${icon(k)}</span><span class="rtt-xc__sr">${label}: </span><span class="rtt-xc__v">${v}</span></li>`;
  const page = SITE + extraUrl(E);
  return `<section class="rtt-pe-ride${E.featured ? " rtt-feat" : ""}" id="${E.id}" aria-labelledby="${E.id}-h" data-xf-ty="outing" data-xf-fl="" data-xf-town="${esc(E.town)}" data-cal="${esc(JSON.stringify(cal))}" data-rtt-extra="${esc(E.slug)}">
  ${E.featured ? `<p class="rtt-feat__k">Featured</p>` : ""}<div class="rtt-xh"><a class="rtt-xt-go" href="${page}" tabindex="-1" aria-hidden="true"><div class="rtt-xt" aria-hidden="true"><span class="rtt-xt__m">${MON[+E.from.slice(5, 7) - 1]}</span><span class="rtt-xt__d">${+E.from.slice(8, 10)}</span><span class="rtt-xt__s">to ${md(E.to)}</span></div></a><div><p class="rtt-pe-ride__op"><span class="rtt-pe-tag rtt-pe-tag--lic">${esc(E.cardTag || "Christmas event")}</span></p>
  <h3 id="${E.id}-h"><a class="rtt-evp-h" href="${page}" data-rtt-evp="${esc(E.slug)}">${esc(E.name)}</a></h3></div></div>
  <ul class="rtt-xc" role="list">${li("when", "When", esc(E.whenText) + ". " + (E.hours || []).map((h) => esc(h[0] + " " + h[1])).join(", ") + (E.hours ? "." : ""))}${li("where", "Where", `<a class="rtt-map" href="${esc(mapUrl(E))}" target="_blank" rel="noopener" data-map data-ke-skip data-map-n="${esc(E.name)}">${esc(E.where)}<span class="rtt-map__sr"> (opens in maps)</span></a>`)}${li("cost", "Cost", esc(E.cost))}${li("ages", "Ages", esc(E.ages))}</ul>
  <p class="rtt-vt"><a class="rtt-vt__go" href="${esc(E.viator)}" ${VIATOR_ATTRS}>${esc(E.cta || "Get skating tickets on Viator")}<span class="rtt-sr"> (opens in a new tab)</span></a><span class="rtt-vt__n">Viator link: we may earn a commission, at no cost to you.</span></p>
  <details class="rtt-xd rtt-xd--tip"><summary><span class="rtt-xd__sp" aria-hidden="true">&#10022;</span><span>Expand to see the parent tip</span><span class="rtt-xd__sp rtt-xd__sp--2" aria-hidden="true">&#10022;</span></summary><div class="rtt-xd__b"><p>${esc(E.ours[0])}</p>${E.intro.map((p) => `<p>${esc(p)}</p>`).join("")}<p class="rtt-ev__tip"><b>Our tip:</b> ${esc(E.tip)}</p><dl><dt>Host</dt><dd><a href="${esc(E.host.url)}" target="_blank" rel="noopener">${esc(E.host.name)}<span class="rtt-sr"> (opens in a new tab)</span></a></dd><dt>Address</dt><dd>${esc(E.where)}</dd><dt>Tickets</dt><dd><a href="${esc(E.viator)}" ${VIATOR_ATTRS}>Viator<span class="rtt-sr"> (opens in a new tab)</span></a></dd><dt>Confirmed</dt><dd>On the host&rsquo;s page, checked <time datetime="${E.checked}">${longDate(E.checked)}</time></dd></dl></div></details>
  <a class="rtt-pe-ride__book" href="${page}" data-rtt-evp="${esc(E.slug)}">${esc(E.bookLabel || "See hours, prices and tickets")}</a>
</section>`;
}

/* Dec 8 2026 (Matt): featured events get a gold box, on the guide card, in the top picks and on the weekend page */
const FEAT_CSS = `.rtt-post section.rtt-pe-ride.rtt-feat{border:2px solid #c99a1e!important;background:#fffaee!important;box-shadow:0 0 0 4px rgba(233,190,72,.22)!important;position:relative}
.rtt-post .rtt-feat__k,#rtt-big .rb-fk,.rtt-wkf__k{display:inline-block;margin:0 0 8px!important;padding:3px 10px!important;border-radius:999px;background:#e9be48;color:#2b2622!important;font:800 12px/1.4 Nunito,sans-serif!important;letter-spacing:.04em;text-transform:uppercase}
#rtt-big li.rb-feat>a{border:2px solid #c99a1e!important;background:#fffaee!important;box-shadow:0 0 0 3px rgba(233,190,72,.22)}
#rtt-big .rb-fk{margin:0 6px 0 0!important;padding:1px 8px!important;font-size:10px!important}`;
export const EXTRA_CSS = `<style id="rtt-vt-css">${FEAT_CSS}.rtt-post p.rtt-vt{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;margin:12px 0 4px!important}
.rtt-post a.rtt-vt__go{display:inline-flex;align-items:center;min-height:44px;padding:0 18px!important;border-radius:999px;background:#24392f!important;color:#fff!important;font:800 15px/1 Nunito,sans-serif!important;text-decoration:none!important}
.rtt-post a.rtt-vt__go:hover{background:#18291f!important}.rtt-post a.rtt-vt__go:focus-visible{outline:3px solid #b3262d;outline-offset:2px}
.rtt-post .rtt-vt__n{font:600 12px/1.4 Nunito,sans-serif!important;color:#6b625b!important}</style>`;

// the Event for the guide's structured data (our own words; the offer links to Viator for tickets)
export function extraEventLd(E, guideUrl) {
  return {
    "@type": "Event", "@id": `${guideUrl}#event-${E.id.replace(/^ev-/, "")}`, name: `${E.name} in ${E.cityState || "New York, NY"}`, alternateName: E.name,
    description: E.ldDesc || `Ice skating in Central Park. ${E.ours[0]} ${E.intro.join(" ")} Our tip: ${E.tip}`,
    startDate: E.from, endDate: E.to, eventStatus: "https://schema.org/EventScheduled", eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventSchedule: { "@type": "Schedule", startDate: E.from, endDate: E.to, repeatFrequency: "P1D", scheduleTimezone: E.tz || "America/New_York" },
    location: { "@type": "Place", name: E.place, geo: { "@type": "GeoCoordinates", latitude: E.lat, longitude: E.lng }, address: E.addr || { "@type": "PostalAddress", streetAddress: "Central Park, enter at 59th Street and Sixth Avenue", addressLocality: "New York", addressRegion: "NY", addressCountry: "US" } },
    organizer: { "@type": "Organization", name: E.host.name, url: E.host.url },
    offers: E.lowPrice ? { "@type": "AggregateOffer", url: E.viator, priceCurrency: "USD", lowPrice: String(E.lowPrice), highPrice: String(E.highPrice), availability: "https://schema.org/InStock" } : { "@type": "Offer", url: E.viator, priceCurrency: "USD", price: String(E.viatorFrom), availability: "https://schema.org/InStock" },
    url: SITE + extraUrl(E), mainEntityOfPage: SITE + extraUrl(E), inLanguage: "en-US", isAccessibleForFree: false,
    audience: { "@type": "PeopleAudience", audienceType: "Families with children" },
  };
}

/* Dec 8 2026 (Matt): the event in the guide's top picks (#rtt-big) and as the first stop of its date plan */
function bigPick(E) {
  const b = E.big;
  return `<li${E.featured ? ' class="rb-feat"' : ""}><a href="${esc(extraUrl(E))}"><span class="rb-d"><i>${esc(b.mon)}</i><b>${esc(b.day)}</b><em>${esc(b.sub)}</em></span><span class="rb-t"><strong>${esc(E.name)}</strong><span class="rb-m">${E.featured ? `<span class="rb-fk">Featured</span>` : ""}<span class="rb-k"><span aria-hidden="true">\u2713 </span>Confirmed</span>${esc(b.kind)} \u00b7 ${esc(E.town)}</span></span></a></li>`;
}
function addBigPick(html, E) {
  if (!E.big || html.includes(`data-xbig="${E.id}"`)) return html;
  const n = html.indexOf('<nav id="rtt-big"'); if (n < 0) return html;
  const u = html.indexOf("<ul", n); const end = html.indexOf("</nav>", n);
  if (u < 0 || (end > 0 && u > end)) return html;
  const ue = html.indexOf(">", u) + 1;
  const li = bigPick(E).replace(/^<li/, `<li data-xbig="${E.id}"`);
  let out = html.slice(0, ue) + li + html.slice(ue);
  // the lede counts the picks: "The 8 events ..." becomes "The 9 events ..."
  const e2 = out.indexOf("</nav>", n);
  const seg = out.slice(n, e2).replace(/\bThe (\d+) events\b/, (m, k) => `The ${Number(k) + 1} events`);
  return out.slice(0, n) + seg + out.slice(e2);
}
function addDatePlan(html, E) {
  const P = E.datePlan; if (!P || html.includes('data-xplan="')) return html;
  const s = html.indexOf('data-plan="date"'); if (s < 0) return html;
  const d0 = html.lastIndexOf("<details", s), d1 = html.indexOf("</details>", s);
  if (d0 < 0 || d1 < 0) return html;
  let d = html.slice(d0, d1);
  d = d.replace(/(<span class="rtt-pl__ti">)[^<]*(<\/span>)/, `$1${esc(P.title)}$2`)
       .replace(/(<p class="rtt-pl__lede">)[\s\S]*?(<\/p>)/, `$1${esc(P.lede)}$2`);
  const li = ([t, n, x, more], link) => `<li><span class="rtt-pl__t">${esc(t)}</span><div><b>${link ? `<a href="${esc(extraUrl(E))}">${esc(n)}</a>` : esc(n)}</b><p>${esc(x)}${more ? ` <a href="${esc(extraUrl(E))}">${esc(more)}</a>.` : ""}</p></div></li>`;
  // the old first stop (skating at Rockefeller Center) becomes our Wollman night and the park walk
  const ol = d.indexOf('<ol class="rtt-pl__l">'); if (ol < 0) return html;
  const l0 = d.indexOf("<li", ol), l1 = d.indexOf("</li>", l0);
  if (l0 < 0 || l1 < 0) return html;
  let rest = d.slice(l1 + 5);
  for (const [a, b] of P.times) rest = rest.replace(`<span class="rtt-pl__t">${a}</span>`, `<span class="rtt-pl__t">${b}</span>`);
  d = d.slice(0, l0) + li(P.skate, true) + li(P.walk, false) + rest;
  d = d.replace("<details", '<details data-xplan="' + E.id + '"');
  return html.slice(0, d0) + d + html.slice(d1);
}

/* a guide gets its extra cards (after the named card, else first among the events) and their Events */
// the Rockettes page shares the Viator banner, the widget and Matt's links with the first event
EXTRA_EVENTS.slice(1).forEach((E) => { for (const k of E.guide === EXTRA_EVENTS[0].guide ? ["banner", "widget", "links"] : ["banner"]) if (E[k] === undefined) E[k] = EXTRA_EVENTS[0][k]; });

export function extraCards(html, path) {
  const list = EXTRA_EVENTS.filter((E) => path === E.guide || path === E.oldBase);
  if (!list.length || !html) return html;
  let out = html;
  for (const E of list) {
    if (path === E.guide) { try { out = addDatePlan(addBigPick(out, E), E); } catch (e) { } }
    if (E.card === false || out.includes(`id="${E.id}"`)) continue;
    const card = extraCard(E);
    let at = -1;
    const a = out.indexOf(`id="${E.after}"`);
    if (a > 0) { const s = out.lastIndexOf("<section", a); at = sectionClose(out, s); }
    if (at < 0) { const f = out.search(/<section class="rtt-pe-ride\b/); at = f; }
    if (at < 0) continue;
    out = out.slice(0, at) + "\n" + card + "\n" + out.slice(at);
    // its Event in the guide's own graph (the one holding the other Events)
    let done = false;
    out = out.replace(/(<script type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g, (m, x, j, y) => {
      if (done || !/"@type":\s*"Event"/.test(j) || !/"@graph"/.test(j)) return m;
      try { const o = JSON.parse(j); if (!Array.isArray(o["@graph"])) return m; o["@graph"].push(extraEventLd(E, SITE + E.guide)); done = true; return x + JSON.stringify(o).replace(/</g, "\\u003c") + y; } catch (e) { return m; }
    });
  }
  if (out !== html && !out.includes('id="rtt-vt-css"')) out = out.replace("</head>", EXTRA_CSS + "</head>");
  return out;
}
function sectionClose(h, s) {
  if (s < 0) return -1;
  const re = /<(\/?)section\b[^>]*>/g; re.lastIndex = s; let d = 0, t;
  while ((t = re.exec(h))) { d += t[1] ? -1 : 1; if (!d) return t.index + t[0].length; }
  return -1;
}

export function extraByPath(path) { const p = String(path || "").replace(/\/+$/, ""); return EXTRA_EVENTS.find((E) => extraUrl(E) === p) || null; }

/* Dec 8 2026 (Matt): the weekend page opens with a gold "Featured" box for an extra event of its city that is on
   today or this weekend: our story line, the prices, our guide and the Viator tickets */
export function extraWeekendFeature(base, newBase, day, lastDay) {
  const list = EXTRA_EVENTS.filter((E) => E.featured && (E.oldBase === base || E.guide === base || (newBase && E.guide === newBase)) && E.from <= (lastDay || day) && E.to >= day);
  if (!list.length) return "";
  const css = `<style id="rtt-wkf-css">${FEAT_CSS}
.rtt-wkf{margin:0 0 28px;padding:20px;border:2px solid #c99a1e;border-radius:20px;background:#fffaee;box-shadow:0 0 0 5px rgba(233,190,72,.2)}
.rtt-wkf__in{display:grid;gap:18px;align-items:center}@media(min-width:720px){.rtt-wkf__in{grid-template-columns:240px 1fr}}
.rtt-wkf img{display:block;width:100%;height:auto;aspect-ratio:1200/857;object-fit:cover;border-radius:14px}
.rtt-wkf h2{margin:0 0 6px!important;font-size:1.35em!important;line-height:1.25!important}.rtt-wkf h2 a{color:inherit!important;text-decoration:none!important}
.rtt-wkf p{margin:0 0 10px!important}.rtt-wkf__p{font-weight:700}
.rtt-wkf__go{display:flex;flex-wrap:wrap;gap:10px;margin-top:6px}
.rtt-wkf__go a{display:inline-block;padding:10px 16px;border-radius:999px;font-weight:800;text-decoration:none!important}
.rtt-wkf__go a.rtt-wkf__v{background:#2b2622;color:#fff!important}.rtt-wkf__go a.rtt-wkf__g{border:2px solid #2b2622;color:#2b2622!important}</style>`;
  return css + list.map((E) => `<section class="rtt-wkf" id="featured" aria-labelledby="wkf-h" data-xf-feat="${esc(E.slug)}">
<div class="rtt-wkf__in">${E.img ? `<a href="${esc(extraUrl(E))}" tabindex="-1" aria-hidden="true"><img src="${EXTRA_IMG_PATH}${E.img.key}" width="${E.img.w}" height="${E.img.h}" alt="" loading="lazy" decoding="async"></a>` : ""}
<div><p class="rtt-wkf__k">Featured</p><h2 id="wkf-h"><a href="${esc(extraUrl(E))}">${esc(E.name)}</a></h2>
<p>${E.feature ? esc(E.feature.text) : `Open every day through ${esc(longDate(E.to))}. We skated here on a date night, just the two of us, and stayed as long as we liked under the rink lights. Buy tickets before you go: the walk-up lines are huge.`}</p>
<p class="rtt-wkf__p">${esc(E.feature ? E.feature.price : "On Viator: adults $40, kids 4 to 12 and seniors $28.")}</p>
<p class="rtt-wkf__go"><a class="rtt-wkf__v" href="${esc(E.viator)}" ${VIATOR_ATTRS} data-place="weekend_featured">${esc(E.cta || "Get skating tickets on Viator")}<span class="rtt-sr"> (opens in a new tab)</span></a><a class="rtt-wkf__g" href="${esc(extraUrl(E))}">${esc(E.feature ? E.feature.guide : "Read our date night guide")}</a></p>
<p class="rtt-vt__n">We earn a commission if you book through this link, at no cost to you.</p></div></div></section>`).join("");
}
