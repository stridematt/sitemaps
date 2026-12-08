/* Dec 8 2026 (Matt): events the Worker adds to a city guide, with their own page at the new event address
   (<guide>/<event-name>, see evmove.js). First one: Wollman Rink in Central Park on the NYC guide, booked through our
   Viator affiliate link. Facts come from the host's own site (wollmanrinknyc.com, read Dec 8 2026); the Viator link is
   used exactly as Viator gave it (pid, mcid, medium), and nothing from Viator's page (description, reviews, photos) is
   copied onto our pages or into the structured data. */

const SITE = "https://www.rallytakesthetrain.com";
const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const EXTRA_EVENTS = [{
  guide: "/new-york-events/new-york-city/best-christmas-activities",
  oldBase: "/christmas-events/new-york-ny",
  slug: "wollman-rink-ice-skating-in-central-park",
  index: false,   // new page: noindex and out of the sitemap until Matt reviews it (AGENTS.md rule 8); set true to release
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
  cost: "Adults $16 off-peak, $28 peak and $40 prime days; kids 4 to 12 and seniors $12; 3 and under free; skate rental $12",
  prices: [["Adults (13 to 64)", "$16", "$28", "$40"], ["Kids (4 to 12), with 1 free non-skating chaperone", "$12", "$12", "$12"], ["Kids 3 and under", "Free", "Free", "Free"], ["Seniors (65 and up)", "$12", "$12", "$12"], ["Skate rental", "$12", "$12", "$12"]],
  ages: "All ages; kids under 16 skate with an adult 21 or older",
  host: { name: "Wollman Rink NYC", url: "https://wollmanrinknyc.com/plan/" },
  checked: "2026-12-08",
  viator: "https://www.viator.com/tours/New-York-City/Central-Park-Ice-Skating-Ticket-at-Wollman-Rink-NYC/d687-5603772P1?pid=P00336553&mcid=42383&medium=link",
  lowPrice: 12, highPrice: 40,
  // Dec 8 2026: Matt's Viator banner, exactly as he gave it (partner dashboard code)
  banner: '<div data-id=viator-banner data-partner-id=P00336553 data-url="https://www.viator.com/" data-banner-width=728 data-banner-height=90 data-banner-language=en data-banner-selection=banner1  ></div>\n<script async src="https://partners.vtrcdn.com/static/scripts/banners/banners.js"></script>',
  intro: [
    "Wollman Rink sits at the southeast corner of Central Park, with the Midtown towers rising over the trees, and it stays open every day from October 28 through March 16, long after the Rockefeller tree comes down.",
    "Prices follow the calendar. Adults pay $16 on off-peak days, $28 on peak days and $40 on prime days such as December 5, 24, 25 and 30, while kids 4 to 12 are $12 any day and one non-skating chaperone gets in free with each child. Skates rent for $12, and skate aids for kids 12 and under who are under 4 feet tall are $25.",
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
  // Dec 8 2026 (Matt): our Stay22 hotel map (same as the weekend pages), centered on the rink
  stay22: { lat: "40.7678", lng: "-73.9746", v: "Central Park", c: "nyc-wollman-rink-map" },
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
  addons: [["Skate aid rental (4 feet tall and under; buy inside or on the patio)", "$25"], ["Skate sharpening (clubhouse shop: Monday, Tuesday and Friday 9 am to 5 pm, Saturday and Sunday 8:30 am to 6 pm)", "$20"], ["Locker (clubhouse terminals)", "$8"], ["WRAP: admission, skates and cocoa with a physical IDNYC or NY Public Library card plus a valid ID (walk-up only, any day during public skating)", "$16"], ["Community Days: free for the community served that day; other tickets at peak prices", "Free"]],
  food: "Melba's on the Overlook, Harlem's Melba's up above the rink, serves southern fried chicken, eggnog waffles and comfort food with real Harlem hospitality. The oxtails are amazing, and so are the dry rub wings. We would recommend making a reservation before you go.",
  extras: [
    ["Free movie nights", "The Nightmare Before Christmas on Thursday, December 10 and The Polar Express on Thursday, December 17, both at 5 pm on the rink's big inflatable screen."],
    ["Food", "The Café on site has hot food, grab and go snacks, vegan choices, coffee and kids' favorites. Outside food and drinks are not allowed."],
    ["Bags and strollers", "Strollers are fine. Bags are discouraged and none are allowed on the ice, so use a locker for $8. Tickets are final."],
  ],
  faq: [
    ["Is Wollman Rink good for a date night?", "We think it is the best Christmas date night in New York. We went just the two of us, skated as long as we liked under the rink lights, then walked through the lit paths of Central Park afterward. Buy tickets online first, because the walk-up lines are huge."],
    ["Do you need to buy Wollman Rink tickets in advance?", "We would. If you show up without tickets, the lines are huge. You can buy online before you go, and the rink's box office also sells tickets on site."],
    ["When is Wollman Rink open for the 2026 to 2027 season?", "Every day from Wednesday, October 28, 2026 through Tuesday, March 16, 2027. Monday and Tuesday 10 am to 2:30 pm, Wednesday and Thursday 10 am to 9 pm, Friday and Saturday 9 am to 10 pm, and Sunday 9 am to 9 pm."],
    ["How much does skating at Wollman Rink cost?", "Adults are $16 on off-peak days, $28 on peak days and $40 on prime days. Kids 4 to 12 and seniors are $12 any day, kids 3 and under are free, and skate rental is $12. All prices include tax."],
    ["Is Wollman Rink open on Christmas Eve and Christmas Day?", "Yes. December 24 and 25 are prime days on the rink's calendar, so adult tickets are $40 and kids 4 to 12 are $12."],
    ["Can a parent watch without skating?", "Yes. Each child ticket includes one non-skating chaperone age 21 or older at no charge, and kids under 16 need an adult 21 or older with them."],
    ["How do you get to Wollman Rink?", "Walk in at Artists' Gate, where 6th Avenue meets Central Park South, the closest entrance. The F and M stop at 57 St on 6th Avenue, two blocks south, and the N, R and W stop at 5 Av/59 St by Scholars' Gate. The M5 and M7 buses stop at Central Park South and 6th Avenue."],
    ["Do you have to sign a waiver at Wollman Rink?", "Yes, everyone signs one, skating or not. Sign it online before you arrive so you don't wait in another line."],
    ["Can you leave and come back?", "No. There is no re-entry once you leave the rink, so once you are on the ice, plan to stay until you are done."],
  ],
  related: [
    ["/christmas-events/the-rink-at-rockefeller-center-ice-skating-new-york-ny", "The Rink at Rockefeller Center", "Skating under the tree, through January 3"],
    ["/christmas-events/bank-of-america-winter-village-at-bryant-park-new-york-ny", "Bank of America Winter Village at Bryant Park", "Free skating with the holiday shops around the rink"],
  ],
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
const longDate = (d) => `${MONL[+d.slice(5, 7) - 1]} ${+d.slice(8, 10)}, ${d.slice(0, 4)}`;
const mapUrl = (E) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(E.mapQ);
export const extraUrl = (E) => `${E.guide}/${E.slug}`;
// pictures for these pages live in R2 (TR_PHOTOS, bucket rally-event-images) under extra/, served at this path
export const EXTRA_IMG_PATH = "/rtt/img/";
const VIATOR_ATTRS = 'target="_blank" rel="sponsored nofollow noopener" data-partner="viator"';

// the card, in the stored card's own markup (the Worker's card features, explorer, agenda and counts all read it)
export function extraCard(E) {
  const cal = { n: E.name, l: E.where, u: E.host.url, m: mapUrl(E), d: [[E.from, "", "", E.to]] };
  const li = (k, label, v) => `<li><span class="rtt-xc__i" title="${label}">${icon(k)}</span><span class="rtt-xc__sr">${label}: </span><span class="rtt-xc__v">${v}</span></li>`;
  const page = SITE + extraUrl(E);
  return `<section class="rtt-pe-ride" id="${E.id}" aria-labelledby="${E.id}-h" data-xf-ty="outing" data-xf-fl="" data-xf-town="${esc(E.town)}" data-cal="${esc(JSON.stringify(cal))}" data-rtt-extra="${esc(E.slug)}">
  <div class="rtt-xh"><a class="rtt-xt-go" href="${page}" tabindex="-1" aria-hidden="true"><div class="rtt-xt" aria-hidden="true"><span class="rtt-xt__m">${MON[+E.from.slice(5, 7) - 1]}</span><span class="rtt-xt__d">${+E.from.slice(8, 10)}</span><span class="rtt-xt__s">to ${md(E.to)}</span></div></a><div><p class="rtt-pe-ride__op"><span class="rtt-pe-tag rtt-pe-tag--lic">Christmas event</span></p>
  <h3 id="${E.id}-h"><a class="rtt-evp-h" href="${page}" data-rtt-evp="${esc(E.slug)}">${esc(E.name)}</a></h3></div></div>
  <ul class="rtt-xc" role="list">${li("when", "When", esc(E.whenText) + ". " + E.hours.map((h) => esc(h[0] + " " + h[1])).join(", ") + ".")}${li("where", "Where", `<a class="rtt-map" href="${esc(mapUrl(E))}" target="_blank" rel="noopener" data-map data-ke-skip data-map-n="${esc(E.name)}">${esc(E.where)}<span class="rtt-map__sr"> (opens in maps)</span></a>`)}${li("cost", "Cost", esc(E.cost))}${li("ages", "Ages", esc(E.ages))}</ul>
  <p class="rtt-vt"><a class="rtt-vt__go" href="${esc(E.viator)}" ${VIATOR_ATTRS}>Get skating tickets on Viator<span class="rtt-sr"> (opens in a new tab)</span></a><span class="rtt-vt__n">Viator link: we may earn a commission, at no cost to you.</span></p>
  <details class="rtt-xd rtt-xd--tip"><summary><span class="rtt-xd__sp" aria-hidden="true">&#10022;</span><span>Expand to see the parent tip</span><span class="rtt-xd__sp rtt-xd__sp--2" aria-hidden="true">&#10022;</span></summary><div class="rtt-xd__b"><p>${esc(E.ours[0])}</p>${E.intro.map((p) => `<p>${esc(p)}</p>`).join("")}<p class="rtt-ev__tip"><b>Our tip:</b> ${esc(E.tip)}</p><dl><dt>Host</dt><dd><a href="${esc(E.host.url)}" target="_blank" rel="noopener">${esc(E.host.name)}<span class="rtt-sr"> (opens in a new tab)</span></a></dd><dt>Address</dt><dd>${esc(E.where)}</dd><dt>Tickets</dt><dd><a href="${esc(E.viator)}" ${VIATOR_ATTRS}>Viator<span class="rtt-sr"> (opens in a new tab)</span></a></dd><dt>Confirmed</dt><dd>On the host&rsquo;s page, checked <time datetime="${E.checked}">${longDate(E.checked)}</time></dd></dl></div></details>
  <a class="rtt-pe-ride__book" href="${page}" data-rtt-evp="${esc(E.slug)}">See hours, prices and tickets</a>
</section>`;
}

export const EXTRA_CSS = `<style id="rtt-vt-css">.rtt-post p.rtt-vt{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;margin:12px 0 4px!important}
.rtt-post a.rtt-vt__go{display:inline-flex;align-items:center;min-height:44px;padding:0 18px!important;border-radius:999px;background:#24392f!important;color:#fff!important;font:800 15px/1 Nunito,sans-serif!important;text-decoration:none!important}
.rtt-post a.rtt-vt__go:hover{background:#18291f!important}.rtt-post a.rtt-vt__go:focus-visible{outline:3px solid #b3262d;outline-offset:2px}
.rtt-post .rtt-vt__n{font:600 12px/1.4 Nunito,sans-serif!important;color:#6b625b!important}</style>`;

// the Event for the guide's structured data (our own words; the offer links to Viator for tickets)
export function extraEventLd(E, guideUrl) {
  return {
    "@type": "Event", "@id": `${guideUrl}#event-${E.id.replace(/^ev-/, "")}`, name: `${E.name} in New York, NY`, alternateName: E.name,
    description: `Ice skating in Central Park. ${E.ours[0]} ${E.intro.join(" ")} Our tip: ${E.tip}`,
    startDate: E.from, endDate: E.to, eventStatus: "https://schema.org/EventScheduled", eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventSchedule: { "@type": "Schedule", startDate: E.from, endDate: E.to, repeatFrequency: "P1D", scheduleTimezone: "America/New_York" },
    location: { "@type": "Place", name: E.place, geo: { "@type": "GeoCoordinates", latitude: E.lat, longitude: E.lng }, address: { "@type": "PostalAddress", streetAddress: "Central Park, enter at 59th Street and Sixth Avenue", addressLocality: "New York", addressRegion: "NY", addressCountry: "US" } },
    organizer: { "@type": "Organization", name: E.host.name, url: E.host.url },
    offers: { "@type": "AggregateOffer", url: E.viator, priceCurrency: "USD", lowPrice: String(E.lowPrice), highPrice: String(E.highPrice), availability: "https://schema.org/InStock" },
    url: SITE + extraUrl(E), mainEntityOfPage: SITE + extraUrl(E), inLanguage: "en-US", isAccessibleForFree: false,
    audience: { "@type": "PeopleAudience", audienceType: "Families with children" },
  };
}

/* a guide gets its extra cards (after the named card, else first among the events) and their Events */
export function extraCards(html, path) {
  const list = EXTRA_EVENTS.filter((E) => path === E.guide || path === E.oldBase);
  if (!list.length || !html) return html;
  let out = html;
  for (const E of list) {
    if (out.includes(`id="${E.id}"`)) continue;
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

/* the event's own page: the site's header and footer from the guide (mdShell), our content, its structured data */
export function extraPageParts(E) {
  const url = SITE + extraUrl(E), guideUrl = SITE + E.guide;
  const title = "Wollman Rink Ice Skating: Our Date Night Tips and Tickets";
  const desc = "Our date night at Wollman Rink in Central Park: buy tickets before you go, skate as long as you like, then walk the park. Hours and prices through March 16.";
  const h1 = "Ice Skating at Wollman Rink in Central Park: Our Date Night Guide";
  const crumbs = [["Christmas Events for Kids", SITE + "/christmas-events-for-kids"], ["New York", SITE + "/christmas-events/new-york"], ["New York City", guideUrl], [E.short, url]];
  const rel = E.related.map(([p, n, s]) => `<li><a href="${esc(p)}">${esc(n)}</a><span>${esc(s)}</span></li>`).join("")
    + `<li><a href="${esc(E.guide)}/this-weekend">Christmas events in New York City this weekend</a><span>What's on Saturday and Sunday, with day plans</span></li>`
    + `<li><a href="${esc(E.guide)}">Every Christmas event in New York City</a><span>The full guide, with free events and the map</span></li>`;
  const body = `<style id="rtt-xev-css">${XEV_CSS}</style><div class="rtt-post"><article class="rtt-xev" id="rtt-xev" data-ev="${esc(E.slug)}">
<nav class="rtt-xev__bc" aria-label="Breadcrumb">${crumbs.slice(0, -1).map(([n, u]) => `<a href="${esc(u.replace(SITE, ""))}">${esc(n)}</a><span aria-hidden="true">/</span>`).join("")}<span aria-current="page">${esc(E.short)}</span></nav>
<h1 class="rtt-xev__h1">${esc(h1)}</h1>
${E.img ? `<figure class="rtt-xev__fig"><img src="${EXTRA_IMG_PATH}${E.img.key}" width="${E.img.w}" height="${E.img.h}" alt="${esc(E.img.alt)}" fetchpriority="high" decoding="async" onerror="this.parentNode.hidden=true"><figcaption>${esc(E.img.credit)}</figcaption></figure>` : ""}
<p class="rtt-xev__by">By <a href="/our-story">Kelsey and Matt Cecil</a> · Updated <time datetime="${E.checked}">${longDate(E.checked)}</time></p>
<section class="rtt-xev__ours" aria-labelledby="xev-h-ours"><h2 id="xev-h-ours">Our night at Wollman Rink</h2>${E.ours.map((p) => `<p>${esc(p)}</p>`).join("")}</section>
<section class="rtt-xev__s rtt-xev__s--tix" aria-labelledby="xev-h-tix"><h2 id="xev-h-tix">Buy tickets before you go</h2><p>${esc(E.tickets)}</p>
<p class="rtt-xev__cta"><a class="rtt-xev__go" href="${esc(E.viator)}" ${VIATOR_ATTRS}>Get skating tickets on Viator<span class="rtt-sr"> (opens in a new tab)</span></a><span class="rtt-xev__n">Viator link: we may earn a commission, at no cost to you. You can also buy at the rink's box office or on <a href="https://tickets.wollmanrinknyc.com/" target="_blank" rel="noopener">wollmanrinknyc.com</a>.</span></p></section>
<section class="rtt-xev__s" aria-labelledby="xev-h-prep"><h2 id="xev-h-prep">Before you go</h2><ul class="rtt-xev__l">${E.prep.map(([k, v], i) => `<li><b>${esc(k)}:</b> ${esc(v)}${i === 0 ? ` <a href="${esc(E.waiver)}" target="_blank" rel="noopener">Sign the Wollman Rink waiver<span class="rtt-sr"> (opens in a new tab)</span></a>.` : ""}</li>`).join("")}</ul>
<p class="rtt-xev__sm">Ice cuts:</p><table class="rtt-xev__t"><tbody>${E.cuts.map((c) => `<tr><th scope="row">${esc(c[0])}</th><td>${esc(c[1])}</td></tr>`).join("")}</tbody></table></section>
<section class="rtt-xev__s" aria-labelledby="xev-h-get"><h2 id="xev-h-get">Getting there</h2><ul class="rtt-xev__l">${E.getting.map(([k, v]) => `<li><b>${esc(k)}:</b> ${esc(v)}</li>`).join("")}</ul></section>
<section class="rtt-xev__s" aria-labelledby="xev-h-tk"><h2 id="xev-h-tk">If you book on Viator</h2><p>When we checked on ${longDate(E.viatorChecked)}, Viator's Wollman Rink ticket started at $${E.viatorFrom}. A few things to know about it:</p><ul class="rtt-xev__l">${E.ticket.map((v) => `<li>${esc(v)}</li>`).join("")}</ul></section>
<section class="rtt-xev__s" aria-labelledby="xev-h-after"><h2 id="xev-h-after">After skating: a walk in the park</h2><p>${esc(E.afterSkate)}</p></section>
<section class="rtt-xev__s" aria-labelledby="xev-h-plan"><h2 id="xev-h-plan">Planning your visit</h2><p>${esc(E.intro[0])}</p><dl class="rtt-xev__q rtt-xev__q--in">
<div><dt>When</dt><dd>${esc(E.whenText)}</dd></div>
<div><dt>Where</dt><dd><a href="${esc(mapUrl(E))}" target="_blank" rel="noopener">${esc(E.where)}<span class="rtt-sr"> (opens in maps)</span></a></dd></div>
<div><dt>Cost</dt><dd>${esc(E.cost)}</dd></div>
<div><dt>Ages</dt><dd>${esc(E.ages)}</dd></div>
</dl></section>
<section class="rtt-xev__s" aria-labelledby="xev-h-hours"><h2 id="xev-h-hours">Skating hours</h2><table class="rtt-xev__t"><tbody>${E.hours.map((h) => `<tr><th scope="row">${esc(h[0])}</th><td>${esc(h[1])}</td></tr>`).join("")}</tbody></table><p class="rtt-xev__sm">The ice closes for short resurfacing breaks during the day.</p></section>
<section class="rtt-xev__s" aria-labelledby="xev-h-prices"><h2 id="xev-h-prices">Prices by day</h2><p>${esc(E.intro[1])}</p><div class="rtt-xev__tw"><table class="rtt-xev__t rtt-xev__t--p"><thead><tr><th scope="col">Ticket</th><th scope="col">Off-peak</th><th scope="col">Peak</th><th scope="col">Prime</th></tr></thead><tbody>${E.prices.map((r) => `<tr><th scope="row">${esc(r[0])}</th><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td>${esc(r[3])}</td></tr>`).join("")}</tbody></table></div><p class="rtt-xev__sm">All prices include tax. The rink's calendar marks each day as off-peak, peak or prime.</p></section>
${E.igloo ? `<section class="rtt-xev__s" aria-labelledby="xev-h-igloo"><h2 id="xev-h-igloo">Book an igloo with friends</h2><p>${esc(E.igloo.ours)} ${esc(E.igloo.facts)}</p><p><a class="rtt-xev__go rtt-xev__go--alt" href="${esc(E.igloo.book)}" target="_blank" rel="noopener">Book an igloo at Wollman Rink<span class="rtt-sr"> (opens in a new tab)</span></a> <a href="${esc(E.igloo.more)}" target="_blank" rel="noopener">Igloo details<span class="rtt-sr"> (opens in a new tab)</span></a></p><div class="rtt-xev__ig"><blockquote class="instagram-media" data-instgrm-permalink="${esc(E.igloo.insta)}?utm_source=ig_embed&amp;utm_campaign=loading" data-instgrm-version="14" style="background:#fff;border:0;border-radius:3px;box-shadow:0 0 1px 0 rgba(0,0,0,.5),0 1px 10px 0 rgba(0,0,0,.15);margin:1px auto;max-width:540px;min-width:326px;padding:0;width:calc(100% - 2px)"><a href="${esc(E.igloo.insta)}" target="_blank" rel="noopener">See this post on Instagram</a></blockquote><script async src="https://www.instagram.com/embed.js"></script></div></section>` : ""}
${E.stay22 ? `<section class="rtt-xev__s rtt-wk__stay" aria-labelledby="xev-h-stay"><h2 id="xev-h-stay">Visiting New York? Here are the best hotels to pick</h2><p>If you are coming in for the night, stay close to Central Park and the rink is a short walk away. The map shows hotels around Wollman Rink with prices for your dates.</p><p class="rtt-xev__sm">We may earn a commission when you book through this map, at no cost to you.</p></section>` : ""}
<section class="rtt-xev__s" aria-labelledby="xev-h-addons"><h2 id="xev-h-addons">Add-ons and special tickets</h2><table class="rtt-xev__t"><tbody>${E.addons.map((r) => `<tr><th scope="row">${esc(r[0])}</th><td>${esc(r[1])}</td></tr>`).join("")}</tbody></table></section>
<section class="rtt-xev__s" aria-labelledby="xev-h-eat"><h2 id="xev-h-eat">Where to eat: Melba's on the Overlook</h2><p>${esc(E.food)}</p></section>
<section class="rtt-xev__s" aria-labelledby="xev-h-good"><h2 id="xev-h-good">Good to know</h2><ul class="rtt-xev__l">${E.extras.map(([k, v]) => `<li><b>${esc(k)}:</b> ${esc(v)}</li>`).join("")}<li><b>Our tip:</b> ${esc(E.tip)}</li></ul></section>
<aside class="rtt-xev__vb" aria-label="Viator">${E.banner || ""}</aside>
<section class="rtt-xev__s" aria-labelledby="xev-h-faq"><h2 id="xev-h-faq">Questions people ask us</h2>${E.faq.map(([q, a]) => `<details class="rtt-xev__f"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</section>
<section class="rtt-xev__s" aria-labelledby="xev-h-more"><h2 id="xev-h-more">More Christmas in New York City</h2><ul class="rtt-xev__m">${rel}</ul></section>
<p class="rtt-xev__ck">We checked the dates, hours and prices on the host's own site, <a href="${esc(E.host.url)}" target="_blank" rel="noopener">${esc(E.host.name)}</a>, on <time datetime="${E.checked}">${longDate(E.checked)}</time>. Hosts change details, so check before you go.</p>
</article></div>`;
  const imgUrl = E.img ? SITE + EXTRA_IMG_PATH + E.img.key : "";
  const ev = { ...extraEventLd(E, guideUrl), "@id": url + "#event", url, mainEntityOfPage: url, ...(imgUrl ? { image: [imgUrl] } : {}) };
  const g = [
    { "@type": "WebPage", "@id": url, url, name: title, description: desc, inLanguage: "en-US", author: [{ "@type": "Person", "@id": SITE + "/#kelsey", name: "Kelsey Cecil", url: SITE + "/our-story" }, { "@type": "Person", "@id": SITE + "/#matt", name: "Matt Cecil", url: SITE + "/our-story" }], isPartOf: { "@id": SITE + "/#website" }, breadcrumb: { "@id": url + "#breadcrumb" }, mainEntity: { "@id": url + "#event" }, ...(imgUrl ? { primaryImageOfPage: { "@type": "ImageObject", url: imgUrl, width: E.img.w, height: E.img.h } } : {}), dateModified: E.checked, lastReviewed: E.checked },
    { "@type": "BreadcrumbList", "@id": url + "#breadcrumb", itemListElement: crumbs.map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: u })) },
    ev,
    { "@type": "FAQPage", "@id": url + "#faq", mainEntity: E.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ];
  const ld = `<script type="application/ld+json" id="rtt-xev-ld">${JSON.stringify({ "@context": "https://schema.org", "@graph": g }).replace(/</g, "\\u003c")}</script>`;
  return { title, desc, url, body, ld, img: imgUrl ? { wide: { url: imgUrl, w: E.img.w, h: E.img.h } } : null };
}

const XEV_CSS = `.rtt-xev{max-width:780px;margin:0 auto!important;padding:calc(var(--header-height,120px) + 28px) 18px 64px!important;font:400 16.5px/1.6 Nunito,-apple-system,"Segoe UI",sans-serif;color:#2b2622}
.rtt-xev__bc{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 14px;font:700 13px/1.4 Nunito,sans-serif;color:#6b625b}.rtt-xev__bc a{display:inline-flex;align-items:center;min-height:44px;color:#b8443a!important;text-decoration:none!important}.rtt-xev__bc span{display:inline-flex;align-items:center}
.rtt-post .rtt-xev .rtt-xev__h1{margin:0 0 12px!important;font:600 clamp(30px,5.4vw,44px)/1.12 Fraunces,Georgia,serif!important;letter-spacing:-.01em;color:#2b2622}
.rtt-xev__lede{font-size:18px;margin:0 0 16px}
.rtt-xev__by{margin:0 0 18px;font:700 14px/1.4 Nunito,sans-serif;color:#6b625b}.rtt-xev__by a{color:#b8443a!important}
.rtt-xev__ours{margin:0 0 6px;padding:20px 20px 8px;border-radius:18px;background:#fbf8f2;border-left:4px solid #b8443a}.rtt-xev__ours p{font-size:17.5px}
.rtt-xev__q--in{margin:12px 0 4px}
.rtt-xev__fig{margin:0 0 14px}.rtt-xev__fig img{display:block;width:100%;height:auto;border-radius:18px}.rtt-xev__fig figcaption{margin:6px 2px 0;font:600 12px/1.4 Nunito,sans-serif;color:#6b625b}
.rtt-post a.rtt-xev__go--alt{min-height:46px;font-size:15.5px!important;background:#b8443a!important;margin:0 12px 8px 0}.rtt-xev__ig{margin:12px 0 0;min-height:200px}.rtt-xev__vb{margin:22px 0 0;text-align:center;min-height:90px}.rtt-xev__vb img{max-width:100%;height:auto}
.rtt-xev__q{display:grid;gap:10px;margin:0 0 16px;padding:16px 18px;border-radius:18px;background:#fbf8f2;border:1px solid rgba(43,38,34,.1)}.rtt-xev__q div{display:grid;grid-template-columns:72px 1fr;gap:10px}.rtt-xev__q dt{font:800 13px/1.6 Nunito,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#7a5643}.rtt-xev__q dd{margin:0}
.rtt-xev__cta{display:flex;flex-direction:column;align-items:flex-start;gap:8px;margin:0 0 26px}
.rtt-post a.rtt-xev__go{display:inline-flex;align-items:center;min-height:52px;padding:0 24px!important;border-radius:999px;background:#24392f!important;color:#fff!important;font:800 17px/1 Nunito,sans-serif!important;text-decoration:none!important;box-shadow:0 10px 24px -14px rgba(36,57,47,.9)}.rtt-post a.rtt-xev__go:hover{background:#18291f!important}
.rtt-xev__n,.rtt-xev__sm,.rtt-xev__ck{font:600 13px/1.5 Nunito,sans-serif;color:#6b625b}
.rtt-xev__s{margin:22px 0 0;padding:20px 18px 14px;border-radius:18px;background:#fff;border:1px solid rgba(43,38,34,.1)}
.rtt-post .rtt-xev h2{margin:0 0 10px!important;font:600 clamp(22px,3.6vw,27px)/1.2 Fraunces,Georgia,serif!important;color:#2b2622}
.rtt-xev__tw{overflow-x:auto}.rtt-xev__t{width:100%;border-collapse:collapse;font-size:15px}.rtt-xev__t th,.rtt-xev__t td{padding:9px 8px;border-bottom:1px solid rgba(43,38,34,.08);text-align:left;vertical-align:top}.rtt-xev__t thead th{font:800 12.5px/1.3 Nunito,sans-serif;letter-spacing:.05em;text-transform:uppercase;color:#7a5643}
.rtt-xev__l,.rtt-xev__m{margin:0;padding:0 0 0 18px}.rtt-xev__l li,.rtt-xev__m li{margin:0 0 10px}.rtt-xev__m li span{display:block;font-size:14px;color:#6b625b}
.rtt-xev__f{border-bottom:1px solid rgba(43,38,34,.08)}.rtt-xev__f summary{min-height:44px;display:flex;align-items:center;cursor:pointer;font-weight:800}.rtt-xev__f p{margin:0 0 12px}
.rtt-xev .rtt-sr{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;white-space:nowrap!important}
@media (max-width:520px){.rtt-xev__q div{grid-template-columns:1fr;gap:0}.rtt-xev__s{padding:16px 14px 10px}}`;
