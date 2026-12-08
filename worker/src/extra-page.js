/* Dec 8 2026 (Matt: "give this page a never before seen individual listing redesign ... E-E-A-T, authentic, useful,
   people want to book on Viator ... SEO masterpiece with perfect structured data ... AI ready and readable").
   The page for an event the Worker adds (extra-events.js), Wollman Rink first.

   Design, from the photo Matt sent: the headline sits in the night sky above the skyline (the hero's color is the
   photo's own sky, so text and picture are one piece), the body is rink white, and the window-light amber is kept
   for one thing only: booking. The booking card is an admission ticket with a tear line. Everything else is quiet.

   Order of the page: who went and what happened (experience first), the short version with the ticket, the night as
   steps, then the reference facts (hours and ice cuts with today marked, getting there, igloos, movie nights, food,
   hotels), questions, where to go next, and who wrote it and how it was checked.

   Words: Kelsey and Matt's own account and advice (Matt, Dec 8) plus facts from wollmanrinknyc.com. Nothing from
   Viator's page is copied; its link is used exactly as given. A plain-text copy is served at <page>.md. */
import { SITE, esc, longDate, mapUrl, extraUrl, extraEventLd, EXTRA_IMG_PATH, VIATOR_ATTRS } from "./extra-events.js";

const AUTHORS = [{ "@type": "Person", "@id": SITE + "/#kelsey", name: "Kelsey Cecil", url: SITE + "/our-story" }, { "@type": "Person", "@id": SITE + "/#matt", name: "Matt Cecil", url: SITE + "/our-story" }];
const h12 = (t) => { const [h, m] = t.split(":").map(Number); return `${h % 12 || 12}${m ? ":" + String(m).padStart(2, "0") : ""} ${h < 12 ? "am" : "pm"}`; };
const LINE = { F: "o", M: "o", N: "y", R: "y", W: "y" };
const lines = (ls) => `<span class="xv-lns" aria-hidden="true">${ls.map((l) => `<span class="xv-ln xv-ln--${LINE[l] || "b"}">${esc(l)}</span>`).join("")}</span>`;
const list = (xs) => (xs.length > 1 ? xs.slice(0, -1).join(", ") + " and " + xs[xs.length - 1] : xs[0]);
const insta = (u) => `<div class="xv-ig"><blockquote class="instagram-media" data-instgrm-permalink="${esc(u)}?utm_source=ig_embed&amp;utm_campaign=loading" data-instgrm-version="14"><a href="${esc(u)}" target="_blank" rel="noopener">See this post on Instagram<span class="xv-sr"> (opens in a new tab)</span></a></blockquote></div>`;

// the night, step by step (also the HowTo in the structured data and the list in the .md copy)
function steps(E) {
  return [
    ["Buy your tickets at home", E.tickets, ["Get skating tickets on Viator", E.viator, 1]],
    ["Sign the waiver before you leave", E.prep[0][1], ["Sign the Wollman Rink waiver", E.waiver, 0]],
    ["Leave at least an hour early", `${E.prep[1][1]} You can arrive up to 30 minutes before your entry time.`, null],
    ["Walk in at Artists' Gate and check in together", "Artists' Gate, where 6th Avenue meets Central Park South, is the closest park entrance to the rink. Your whole group has to check in together, so meet up before you walk in.", null],
    ["Skate, and remember there is no re-entry", `${E.prep[2][1]} The ice also closes for short resurfacing breaks, so look at the ice cut times below when you pick your entry time.`, null],
    ["Walk through Central Park afterward", "We walked through the park after skating, just the two of us, staying in the well-lit areas. It made the night.", null],
  ];
}

export function extraPageParts(E) {
  const url = SITE + extraUrl(E), guideUrl = SITE + E.guide, checked = longDate(E.checked);
  const title = "Wollman Rink Ice Skating 2026: Tickets, Hours & Our Tips";
  const desc = "Skating Wollman Rink in Central Park? Our date night tips, tickets from $28, hours, ice cut times, the waiver and how to skip the long ticket line.";
  const h1 = "Ice Skating at Wollman Rink in Central Park: Our Date Night Guide";
  const crumbs = [["Christmas Events for Kids", SITE + "/christmas-events-for-kids"], ["New York", SITE + "/christmas-events/new-york"], ["New York City", guideUrl], [E.short, url]];
  const imgUrl = E.img ? SITE + EXTRA_IMG_PATH + E.img.key : "";
  const via = (place, label, cls) => `<a class="${cls}" href="${esc(E.viator)}" ${VIATOR_ATTRS} data-place="${place}">${label}<span class="xv-sr"> (opens Viator in a new tab)</span></a>`;
  const S = steps(E);
  const ticket = (place) => `<aside class="xv-tk" aria-label="Skating tickets on Viator" data-nosnippet>
<div class="xv-tk__a"><p class="xv-tk__k">Skating ticket</p><p class="xv-tk__n">Wollman Rink, Central Park</p>
<dl class="xv-tk__p"><div><dt>Adults</dt><dd>$40</dd></div><div><dt>Kids 4 to 12</dt><dd>$28</dd></div><div><dt>Seniors</dt><dd>$28</dd></div><div><dt>Kids 3 and under</dt><dd>Free</dd></div></dl>
<p class="xv-tk__s">Prices on Viator, checked ${checked}.</p></div>
<div class="xv-tk__b">${via(place, "Get skating tickets on Viator", "xv-go")}<p class="xv-tk__s">We earn a commission if you book through this link, at no cost to you.</p></div></aside>`;

  const body = `<style id="rtt-xev-css">${XEV_CSS}</style><div class="rtt-post"><article class="rtt-xev" id="rtt-xev" data-ev="${esc(E.slug)}">
<header class="xv-hero">
<div class="xv-hero__t">
<nav class="xv-bc" aria-label="Breadcrumb">${crumbs.slice(0, -1).map(([n, u]) => `<a href="${esc(u.replace(SITE, ""))}">${esc(n)}</a><span aria-hidden="true">/</span>`).join("")}<span aria-current="page">${esc(E.short)}</span></nav>
<h1 class="xv-h1">Ice Skating at Wollman Rink in Central Park<span>: </span><em>Our Date Night Guide</em></h1>
<p class="xv-deck">We skated here on a date night, just the two of us. This is how we would plan yours, from the tickets to the walk through the park afterward.</p>
<p class="xv-by">By <a href="/our-story">Kelsey and Matt Cecil</a>, who skated here themselves. Updated <time datetime="${E.checked}">${checked}</time>.</p>
</div>
${E.img ? `<figure class="xv-fig"><img src="${EXTRA_IMG_PATH}${E.img.key}" width="${E.img.w}" height="${E.img.h}" alt="${esc(E.img.alt)}" fetchpriority="high" decoding="async" onerror="this.parentNode.hidden=true"><figcaption>${esc(E.img.credit)}</figcaption></figure>` : ""}
</header>

<div class="xv-grid">
<section class="xv-short" id="short" aria-labelledby="xv-h-short"><h2 id="xv-h-short">The short version</h2>
<dl>
<div><dt>Best for</dt><dd>A Christmas date night, a day out with kids, or an igloo with a group of friends.</dd></div>
<div><dt>Open</dt><dd>Every day, October 28, 2026 to March 16, 2027.</dd></div>
<div><dt>Where</dt><dd><a href="${esc(mapUrl(E))}" target="_blank" rel="noopener">Wollman Rink, Central Park<span class="xv-sr"> (opens in maps)</span></a>. Walk in at Artists' Gate, 6th Avenue and Central Park South.</dd></div>
<div><dt>Tickets</dt><dd>On Viator: adults $40, kids 4 to 12 and seniors $28, kids 3 and under free.</dd></div>
<div><dt>Our one tip</dt><dd>Buy tickets and sign the waiver before you leave home. The walk-up lines are huge.</dd></div>
<div><dt>Know this</dt><dd>There is no re-entry once you leave the rink.</dd></div>
</dl></section>
<div class="xv-rail">${ticket("top")}</div>

<nav class="xv-jump" aria-label="On this page"><a href="#our-night">Our night</a><a href="#plan">Plan your night</a><a href="#tickets">Tickets</a><a href="#hours">Hours and ice cuts</a><a href="#getting-there">Getting there</a><a href="#kids">Kids and lessons</a><a href="#igloos">Igloos</a><a href="#hotels">Hotels</a><a href="#questions">Questions</a></nav>

<section class="xv-story" id="our-night" aria-labelledby="xv-h-story"><h2 id="xv-h-story">Our night at Wollman Rink</h2>
${E.ours.map((p) => `<p>${esc(p)}</p>`).join("")}<p>${esc(E.afterSkate)}</p>
<div class="xv-take"><div><h3>What we loved</h3><ul><li>We could stay on the ice as long as we wanted.</li><li>The ice was in good shape.</li><li>The lights on the rink at night.</li><li>The walk through Central Park afterward.</li></ul></div>
<div><h3>What we would warn you about</h3><ul><li>The lines are huge if you show up without tickets.</li><li>Once you leave the rink, you can't come back in.</li></ul></div></div>
</section>

<section class="xv-s" id="plan" aria-labelledby="xv-h-plan"><h2 id="xv-h-plan">Plan your night, step by step</h2>
<ol class="xv-steps">${S.map(([t, x, l]) => `<li><h3>${esc(t)}</h3><p>${esc(x)}${l ? (l[2] ? ` ${via("steps", esc(l[0]), "xv-a")}.` : ` <a class="xv-a" href="${esc(l[1])}" target="_blank" rel="noopener">${esc(l[0])}<span class="xv-sr"> (opens in a new tab)</span></a>.`) : ""}</p></li>`).join("")}</ol></section>

<section class="xv-s" id="tickets" aria-labelledby="xv-h-tix"><h2 id="xv-h-tix">Tickets: what to know before you book</h2>
<p>${esc(E.tickets)} We link to the Wollman Rink skating ticket on Viator. When we checked on ${checked}, adult tickets were $40 and tickets for kids 4 to 12 and seniors were $28.</p>
<ul class="xv-ul">${E.ticket.map((v) => `<li>${esc(v)}</li>`).join("")}</ul>
${ticket("tickets")}</section>

<section class="xv-s" id="hours" aria-labelledby="xv-h-hours"><h2 id="xv-h-hours">Hours and ice cuts</h2>
<p>The rink is open every day from ${longDate(E.from)} through ${longDate(E.to)}. Several times a day the ice closes for a short resurfacing break, called an ice cut. ${esc(E.prep[3][1].replace(/^The rink closes the ice for resurfacing several times a day\. /, ""))}</p>
<div class="xv-tw"><table class="xv-t"><thead><tr><th scope="col">Day</th><th scope="col">Skating</th><th scope="col">Ice cuts</th></tr></thead><tbody>${E.week.map((d) => `<tr data-day="${d[0]}"><th scope="row">${d[0]}</th><td>${h12(d[1])} to ${h12(d[2])}</td><td>${esc(d[3])}</td></tr>`).join("")}</tbody></table></div>
<p class="xv-sm">From <a href="${esc(E.host.url)}" target="_blank" rel="noopener">Wollman Rink's own site<span class="xv-sr"> (opens in a new tab)</span></a>, checked ${checked}.</p></section>

<section class="xv-s" id="getting-there" aria-labelledby="xv-h-get"><h2 id="xv-h-get">Getting there</h2>
<div class="xv-get">
<div><h3>Park entrances</h3><ul>${E.gates.map(([n, w, x]) => `<li><b>${esc(n)}</b><span>${esc(w)}. ${esc(x)}</span></li>`).join("")}</ul></div>
<div><h3>Subway</h3><ul>${E.subway.map(([ls, st, x]) => `<li><b>${lines(ls)}${esc(st)} station<span class="xv-sr">, ${esc(list(ls))} trains</span></b><span>${esc(x)}</span></li>`).join("")}</ul></div>
<div><h3>Bus</h3><ul>${E.bus.map(([ls, st, x]) => `<li><b>${lines(ls)}<span class="xv-sr">${esc(list(ls))} buses, </span>${esc(st)}</b><span>${esc(x)}</span></li>`).join("")}</ul></div>
</div></section>

${E.kids ? `<section class="xv-s" id="kids" aria-labelledby="xv-h-kids"><h2 id="xv-h-kids">Bringing kids, and skating lessons</h2><p>${esc(E.kids.ours)} ${esc(E.kids.lessons)}</p><ul class="xv-ul">${E.kids.programs.map(([n, t]) => `<li><b>${esc(n)}</b>: ${esc(t)}.</li>`).join("")}</ul><p><a class="xv-a" href="${esc(E.kids.url)}" target="_blank" rel="noopener">See classes and sign up on Wollman Rink's skate school page<span class="xv-sr"> (opens in a new tab)</span></a></p></section>` : ""}

${E.igloo ? `<section class="xv-s" id="igloos" aria-labelledby="xv-h-igloo"><h2 id="xv-h-igloo">Book an igloo with friends</h2><p>${esc(E.igloo.ours)} ${esc(E.igloo.facts)}</p><p><a class="xv-a" href="${esc(E.igloo.book)}" target="_blank" rel="noopener">Book an igloo on Wollman Rink's site<span class="xv-sr"> (opens in a new tab)</span></a></p>${insta(E.igloo.insta)}</section>` : ""}

${E.movies ? `<section class="xv-s" id="movie-nights" aria-labelledby="xv-h-movies"><h2 id="xv-h-movies">Free holiday movie nights</h2><p>${esc(E.movies.text)}</p>${insta(E.movies.insta)}</section>` : ""}

<section class="xv-s" id="eat" aria-labelledby="xv-h-eat"><h2 id="xv-h-eat">Where to eat: Melba's on the Overlook</h2><p>${esc(E.food)}</p></section>

${E.stay22 ? `<section class="xv-s rtt-wk__stay" id="hotels" aria-labelledby="xv-h-stay"><h2 id="xv-h-stay">Visiting New York? Here are the best hotels to pick</h2><p>If you are coming in for the night, stay close to Central Park and the rink is a short walk away. The map shows hotels around Wollman Rink with prices for your dates.</p><p class="xv-sm" data-nosnippet>We earn a commission if you book through this map, at no cost to you.</p></section>` : ""}

${E.widget ? `<section class="xv-s" id="more-experiences" aria-labelledby="xv-h-exp"><h2 id="xv-h-exp">More Christmas experiences in New York City</h2><p>Making a trip of it? These are more New York Christmas tours and tickets you can book on Viator.</p><div class="xv-wd" data-nosnippet>${E.widget}</div><p class="xv-sm" data-nosnippet>We earn a commission if you book through Viator, at no cost to you.</p></section>` : ""}

<section class="xv-s" id="good-to-know" aria-labelledby="xv-h-good"><h2 id="xv-h-good">Good to know</h2>
<ul class="xv-ul">${E.extras.map(([k, v]) => `<li><b>${esc(k)}:</b> ${esc(v)}</li>`).join("")}<li><b>Kids:</b> ${esc(E.intro[1])} Kids under 16 skate with an adult 21 or older.</li>${E.addons.map((r) => `<li><b>${esc(r[0].split(" (")[0])}:</b> ${esc(r[1])}${r[0].includes(" (") ? ` (${esc(r[0].split(" (")[1].replace(/\)$/, ""))})` : ""}.</li>`).join("")}</ul></section>

<aside class="xv-vb" aria-label="Viator" data-nosnippet>${E.banner || ""}</aside>

<section class="xv-s" id="questions" aria-labelledby="xv-h-faq"><h2 id="xv-h-faq">Questions people ask us</h2>${E.faq.map(([q, a]) => `<details class="xv-f"><summary><h3>${esc(q)}</h3></summary><p>${esc(a)}</p></details>`).join("")}</section>

<section class="xv-s" id="more" aria-labelledby="xv-h-more"><h2 id="xv-h-more">More Christmas in New York City</h2>
<ul class="xv-more">${E.links.concat(E.related).map(([p, n, s]) => `<li><a href="${esc(p)}">${esc(n)}</a><span>${esc(s)}</span></li>`).join("")}</ul></section>

<footer class="xv-who" aria-labelledby="xv-h-who"><h2 id="xv-h-who">Who wrote this, and how we checked it</h2>
<p><a href="/our-story">Kelsey and Matt Cecil</a> run Rally Takes the Train. Kelsey wrote the picture book, and Matt builds this site. We skated at Wollman Rink ourselves, on a date night, and the story and tips on this page come from that night.</p>
<ul class="xv-ul"><li>The season dates, hours, ice cuts, igloo details, skating classes and movie nights come from <a href="${esc(E.host.url)}" target="_blank" rel="noopener">${esc(E.host.name)}'s own site<span class="xv-sr"> (opens in a new tab)</span></a>, checked on <time datetime="${E.checked}">${checked}</time>.</li><li>Ticket prices are the ones Viator showed on ${checked}. Prices change, so confirm on Viator before you book.</li><li>We earn a commission when you book through our Viator link or the hotel map, at no cost to you.</li></ul>
<p class="xv-sm">Hosts change details. Check the rink's site before you go.</p></footer>

</div>
<div class="xv-bar" id="xv-bar" data-nosnippet><span><b>Wollman Rink tickets</b> from $28 on Viator</span>${via("bar", "Get tickets", "xv-go xv-go--s")}</div>
<script>${XEV_JS}</script>
</article></div>`;

  // structured data: one graph, every node tied to the others by @id
  const place = {
    "@type": ["TouristAttraction", "SportsActivityLocation"], "@id": url + "#place", name: "Wollman Rink", alternateName: "Wollman Rink NYC",
    description: "Outdoor ice skating rink at the southeast corner of Central Park in New York City, open daily for the winter season.",
    url: "https://wollmanrinknyc.com/", ...(imgUrl ? { image: imgUrl } : {}), isAccessibleForFree: false, publicAccess: true,
    address: { "@type": "PostalAddress", streetAddress: "Central Park, enter at 59th Street and Sixth Avenue", addressLocality: "New York", addressRegion: "NY", addressCountry: "US" },
    geo: { "@type": "GeoCoordinates", latitude: E.lat, longitude: E.lng }, hasMap: mapUrl(E),
    containedInPlace: { "@type": "Park", name: "Central Park", address: { "@type": "PostalAddress", addressLocality: "New York", addressRegion: "NY", addressCountry: "US" } },
    openingHoursSpecification: E.week.map((d) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: "https://schema.org/" + d[0], opens: d[1], closes: d[2], validFrom: E.from, validThrough: E.to })),
  };
  const offer = (name, price) => ({ "@type": "Offer", name, price: String(price), priceCurrency: "USD", url: E.viator, availability: "https://schema.org/InStock", seller: { "@type": "Organization", name: "Viator", url: "https://www.viator.com/" } });
  const ev = { ...extraEventLd(E, guideUrl), "@id": url + "#event", url, mainEntityOfPage: { "@id": url }, name: "Ice Skating at Wollman Rink in Central Park",
    description: `${E.ours[0]} ${E.intro[0]}`, location: { "@id": url + "#place" }, ...(imgUrl ? { image: [imgUrl] } : {}),
    offers: [offer("Adult skating ticket", 40), offer("Child (4 to 12) or senior skating ticket", 28)] };
  const g = [
    { "@type": "WebPage", "@id": url, url, name: title, description: desc, inLanguage: "en-US", isPartOf: { "@id": SITE + "/#website" }, breadcrumb: { "@id": url + "#breadcrumb" },
      mainEntity: { "@id": url + "#event" }, about: { "@id": url + "#place" }, author: AUTHORS, ...(imgUrl ? { primaryImageOfPage: { "@id": url + "#image" } } : {}),
      datePublished: E.checked, dateModified: E.checked, lastReviewed: E.checked, reviewedBy: AUTHORS,
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".xv-short", ".xv-story"] },
      significantLink: E.links.map((l) => SITE + l[0]) },
    { "@type": "Article", "@id": url + "#article", headline: h1, description: desc, inLanguage: "en-US", author: AUTHORS, publisher: { "@id": SITE + "/#org" },
      datePublished: E.checked, dateModified: E.checked, mainEntityOfPage: { "@id": url }, about: { "@id": url + "#place" }, mentions: { "@id": url + "#event" },
      articleSection: "Christmas in New York City", ...(imgUrl ? { image: { "@id": url + "#image" } } : {}) },
    ...(imgUrl ? [{ "@type": "ImageObject", "@id": url + "#image", url: imgUrl, contentUrl: imgUrl, width: E.img.w, height: E.img.h, caption: E.img.alt, creditText: "Viator" }] : []),
    { "@type": "BreadcrumbList", "@id": url + "#breadcrumb", itemListElement: crumbs.map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: u })) },
    ev, place,
    { "@type": "HowTo", "@id": url + "#plan", name: "How to plan a night of ice skating at Wollman Rink", inLanguage: "en-US", step: S.map(([t, x, l], i) => ({ "@type": "HowToStep", position: i + 1, name: t, text: x, url: url + "#plan", ...(l && !l[2] ? { sameAs: l[1] } : {}) })) },
    { "@type": "FAQPage", "@id": url + "#faq", mainEntity: E.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ];
  const ld = `<script type="application/ld+json" id="rtt-xev-ld">${JSON.stringify({ "@context": "https://schema.org", "@graph": g }).replace(/</g, "\\u003c")}</script>`;
  return { title, desc, url, body, ld, img: imgUrl ? { wide: { url: imgUrl, w: E.img.w, h: E.img.h } } : null };
}

/* the same page as plain text, for AI readers: <page>.md */
export function extraMarkdown(E) {
  const url = SITE + extraUrl(E), checked = longDate(E.checked), S = steps(E);
  return [
    "# Ice Skating at Wollman Rink in Central Park: Our Date Night Guide",
    `By Kelsey and Matt Cecil, who skated here themselves. Updated ${checked}. Page: ${url}`,
    "## The short version",
    ["- Best for: a Christmas date night, a day out with kids, or an igloo with a group of friends.", `- Open: every day, ${longDate(E.from)} to ${longDate(E.to)}.`, "- Where: Wollman Rink, southeast corner of Central Park, New York City. Walk in at Artists' Gate, 6th Avenue and Central Park South.", `- Tickets on Viator (checked ${checked}): adults $40, kids 4 to 12 and seniors $28, kids 3 and under free.`, "- Our one tip: buy tickets and sign the waiver before you leave home. The walk-up lines are huge.", "- Know this: there is no re-entry once you leave the rink.", `- Tickets: ${E.viator} (we earn a commission if you book through this link, at no cost to you)`].join("\n"),
    "## Our night at Wollman Rink", E.ours.join("\n\n"), E.afterSkate,
    "## Plan your night, step by step", S.map(([t, x, l], i) => `${i + 1}. ${t}. ${x}${l ? ` ${l[0]}: ${l[1]}` : ""}`).join("\n"),
    "## Tickets: what to know before you book", E.ticket.map((x) => "- " + x).join("\n"),
    "## Hours and ice cuts", "| Day | Skating | Ice cuts |\n|---|---|---|\n" + E.week.map((d) => `| ${d[0]} | ${h12(d[1])} to ${h12(d[2])} | ${d[3]} |`).join("\n"),
    "## Getting there", [...E.gates.map(([n, w, x]) => `- ${n}: ${w}. ${x}`), ...E.subway.map(([ls, st, x]) => `- Subway, ${st} station (${ls.join(", ")}): ${x}`), ...E.bus.map(([ls, st, x]) => `- Bus ${ls.join(", ")}, ${st}: ${x}`)].join("\n"),
    ...(E.kids ? ["## Bringing kids, and skating lessons", `${E.kids.ours} ${E.kids.lessons}`, E.kids.programs.map(([n, t]) => `- ${n}: ${t}.`).join("\n"), `Classes and sign-up: ${E.kids.url}`] : []),
    ...(E.igloo ? ["## Book an igloo with friends", `${E.igloo.ours} ${E.igloo.facts} Book: ${E.igloo.book}`] : []),
    ...(E.movies ? ["## Free holiday movie nights", E.movies.text] : []),
    "## Where to eat: Melba's on the Overlook", E.food,
    "## Good to know", E.extras.map(([k, v]) => `- ${k}: ${v}`).concat(E.addons.map((r) => `- ${r[0]}: ${r[1]}`)).join("\n"),
    "## Questions people ask us", E.faq.map(([q, a]) => `### ${q}\n${a}`).join("\n\n"),
    "## More Christmas in New York City", E.links.map(([p, n, s]) => `- [${n}](${SITE}${p}): ${s}`).join("\n"),
    "## Who wrote this, and how we checked it", `Kelsey and Matt Cecil run Rally Takes the Train. We skated at Wollman Rink ourselves, on a date night, and the story and tips come from that night. Dates, hours, ice cuts, igloo details, skating classes and movie nights come from the rink's own site (${E.host.url}), checked ${checked}. Ticket prices are the ones Viator showed that day.`,
  ].join("\n\n") + "\n";
}

const XEV_JS = `(function(d,w){var a=d.getElementById('rtt-xev');if(!a)return;
try{var wd=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'long'}).format(new Date()),r=a.querySelector('tr[data-day="'+wd+'"]');if(r){r.className='is-today';var b=d.createElement('span');b.className='xv-today';b.textContent='Today';r.querySelector('th').appendChild(b)}}catch(e){}
a.addEventListener('click',function(e){var l=e.target.closest&&e.target.closest('a[data-partner="viator"]');if(!l)return;try{w.gtag&&w.gtag('event','booking_open',{partner:'viator',lightframe:'new_tab',placement:l.getAttribute('data-place')||'',page_path:location.pathname,transport_type:'beacon'})}catch(x){}},true);
var ig=a.querySelectorAll('.instagram-media');if(ig.length){var load=function(){if(load.d)return;load.d=1;var s=d.createElement('script');s.async=true;s.src='https://www.instagram.com/embed.js';d.body.appendChild(s)};if('IntersectionObserver' in w){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){load();io.disconnect()}})},{rootMargin:'700px'});[].forEach.call(ig,function(x){io.observe(x)})}else load()}
var bar=d.getElementById('xv-bar'),tk=a.querySelectorAll('.xv-tk');if(bar&&tk.length&&'IntersectionObserver' in w){var on=[],set=function(){var s=(w.pageYOffset||0)>320&&!on.length;bar.className='xv-bar'+(s?' is-on':'');d.documentElement.classList.toggle('xv-bar-on',s)},o=new IntersectionObserver(function(es){es.forEach(function(e){var i=on.indexOf(e.target);if(e.isIntersecting){if(i<0)on.push(e.target)}else if(i>=0)on.splice(i,1)});set()},{threshold:.15});[].forEach.call(tk,function(x){o.observe(x)});w.addEventListener('scroll',set,{passive:true})}
})(document,window);`;

/* tokens: night #010a27 (the photo's sky), deep #0b1c44, ice #eef4f8, amber #f0a94e (booking only), ink #17203a, soft #55607c */
const XEV_CSS = `@import url("https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,400;1,9..144,500&family=Nunito:wght@400;600;700;800&display=swap");
.rtt-xev{--n:#010a27;--d:#0b1c44;--i:#eef4f8;--a:#f0a94e;--k:#17203a;--s:#55607c;--l:rgba(23,32,58,.13);max-width:1040px;margin:0 auto!important;padding:calc(var(--header-height,120px) + 20px) 16px 96px!important;font:400 17px/1.65 Nunito,-apple-system,"Segoe UI",sans-serif;color:var(--k);text-align:left}
.rtt-xev *{box-sizing:border-box}
.rtt-post .rtt-xev p{margin:0 0 14px!important;font:inherit!important;color:inherit!important;max-width:68ch}
.rtt-post .rtt-xev ul,.rtt-post .rtt-xev ol{margin:0!important;padding:0!important;list-style:none!important}
.rtt-post .rtt-xev li{margin:0!important;padding:0!important}.rtt-post .rtt-xev li::before{content:none!important}
.rtt-post .rtt-xev a{color:#0b3a8c!important;text-decoration:underline!important;text-underline-offset:3px;text-decoration-thickness:1.5px!important}
.rtt-post .rtt-xev a:focus-visible,.rtt-xev summary:focus-visible{outline:3px solid var(--a);outline-offset:3px;border-radius:6px}
.rtt-xev .xv-sr{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;white-space:nowrap!important}
.rtt-post .rtt-xev h2{margin:0 0 14px!important;font:600 clamp(25px,3.6vw,34px)/1.14 Fraunces,Georgia,serif!important;letter-spacing:-.012em!important;color:var(--k)!important;text-transform:none!important}
.rtt-post .rtt-xev h3{margin:0 0 6px!important;font:800 17px/1.35 Nunito,sans-serif!important;letter-spacing:0!important;color:var(--k)!important;text-transform:none!important}
.rtt-xev .xv-sm{font-size:14px!important;color:var(--s)!important}
.xv-hero{background:var(--n);color:var(--i);border-radius:26px;overflow:hidden}
.xv-hero__t{padding:clamp(18px,3.6vw,44px) clamp(20px,5vw,60px) clamp(4px,1vw,10px)}
.xv-bc{display:flex;flex-wrap:wrap;align-items:center;gap:2px 8px;margin:0 0 clamp(14px,3vw,30px);font:700 13.5px/1.3 Nunito,sans-serif;color:#aebbd6}
.rtt-post .rtt-xev .xv-bc a{display:inline-flex;align-items:center;min-height:44px;color:#cfdaf0!important;text-decoration:none!important}.rtt-post .rtt-xev .xv-bc a:hover{text-decoration:underline!important}
.rtt-post .rtt-xev .xv-h1{margin:0 0 16px!important;max-width:19ch;font:600 clamp(36px,6.4vw,68px)/1.02 Fraunces,Georgia,serif!important;letter-spacing:-.022em!important;color:#fff!important;text-transform:none!important}
.xv-h1 span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.xv-h1 em{display:block;margin-top:.28em;font:italic 400 .46em/1.2 Fraunces,Georgia,serif;letter-spacing:0;color:#cfdaf0}
.rtt-post .rtt-xev .xv-deck{max-width:52ch;margin:0 0 12px!important;font-size:clamp(17px,2vw,20px)!important;line-height:1.5!important;color:#dfe8f6!important}
.rtt-post .rtt-xev .xv-by{margin:0!important;font-size:14.5px!important;color:#aebbd6!important}.rtt-post .rtt-xev .xv-by a{color:#fff!important}
.xv-fig{position:relative;margin:0}.xv-fig::before{content:"";position:absolute;inset:0 0 auto;height:26%;background:linear-gradient(var(--n),rgba(1,10,39,0));pointer-events:none}
.xv-fig img{display:block;width:100%;height:auto;margin:0!important;border-radius:0!important}
.xv-fig figcaption{position:absolute;right:12px;bottom:10px;padding:3px 9px;border-radius:999px;background:rgba(1,10,39,.72);font:600 12px/1.4 Nunito,sans-serif;color:#dfe8f6}
.xv-grid{margin:26px 0 0}.xv-rail{margin:22px 0 0}
.xv-short{padding:clamp(20px,3vw,30px);border-radius:22px;background:var(--i)}
.xv-short dl{margin:0;display:grid;gap:0}.xv-short dl div{display:grid;grid-template-columns:104px 1fr;gap:12px;padding:10px 0;border-top:1px solid var(--l)}.xv-short dl div:first-child{border-top:0;padding-top:0}
.xv-short dt{font:800 14.5px/1.6 Nunito,sans-serif;color:var(--s)}.xv-short dd{margin:0;font-size:16.5px;line-height:1.5}
.xv-tk{color:var(--i);filter:drop-shadow(0 18px 28px rgba(1,10,39,.28))}
.xv-tk__a{padding:22px 24px 20px;background:var(--d);border-radius:20px 20px 0 0;-webkit-mask:radial-gradient(13px at 0 100%,#0000 97%,#000),radial-gradient(13px at 100% 100%,#0000 97%,#000);-webkit-mask-composite:source-in;mask:radial-gradient(13px at 0 100%,#0000 97%,#000),radial-gradient(13px at 100% 100%,#0000 97%,#000);mask-composite:intersect}
.xv-tk__b{padding:20px 24px 18px;background:var(--d);border-radius:0 0 20px 20px;background-image:linear-gradient(90deg,rgba(238,244,248,.45) 55%,transparent 0);background-size:14px 2px;background-repeat:repeat-x;background-position:0 0;-webkit-mask:radial-gradient(13px at 0 0,#0000 97%,#000),radial-gradient(13px at 100% 0,#0000 97%,#000);-webkit-mask-composite:source-in;mask:radial-gradient(13px at 0 0,#0000 97%,#000),radial-gradient(13px at 100% 0,#0000 97%,#000);mask-composite:intersect}
.rtt-post .rtt-xev .xv-tk__k{margin:0 0 2px!important;font:700 14px/1.3 Nunito,sans-serif!important;color:var(--a)!important}
.rtt-post .rtt-xev .xv-tk__n{margin:0 0 14px!important;font:600 24px/1.15 Fraunces,Georgia,serif!important;color:#fff!important}
.xv-tk__p{margin:0 0 12px;display:grid;gap:9px}.xv-tk__p div{display:flex;justify-content:space-between;align-items:baseline;gap:8px;border-bottom:1px solid rgba(238,244,248,.18);padding-bottom:6px}
.xv-tk__p dt{font-size:15px;color:#cfdaf0}.xv-tk__p dd{margin:0;font:600 22px/1 Fraunces,Georgia,serif;color:#fff}
.rtt-post .rtt-xev .xv-tk__s{margin:10px 0 0!important;font-size:13px!important;line-height:1.45!important;color:#aebbd6!important;max-width:none}
.rtt-post .rtt-xev a.xv-go{display:flex;align-items:center;justify-content:center;min-height:56px;padding:0 22px;border-radius:14px;background:var(--a)!important;color:#1a1206!important;font:800 18px/1.15 Nunito,sans-serif!important;text-align:center;text-decoration:none!important;transition:background .15s,transform .15s}
.rtt-post .rtt-xev a.xv-go:hover{background:#ffbe66!important;transform:translateY(-1px)}.rtt-post .rtt-xev a.xv-go:focus-visible{outline:3px solid #fff;outline-offset:3px}
.xv-jump{display:flex;gap:8px;margin:26px 0 0;padding:2px 0 6px;overflow-x:auto;scrollbar-width:none}.xv-jump::-webkit-scrollbar{display:none}
.rtt-post .rtt-xev .xv-jump a{flex:none;display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border-radius:999px;border:1.5px solid var(--l);background:#fff;color:var(--k)!important;font:700 14.5px/1 Nunito,sans-serif;text-decoration:none!important}
.rtt-post .rtt-xev .xv-jump a:hover{border-color:var(--k)}
.xv-story,.xv-s,.xv-who{margin:clamp(40px,6vw,60px) 0 0;scroll-margin-top:calc(var(--header-height,120px) + 14px)}
.xv-story{max-width:760px}.xv-short+.xv-rail+.xv-jump{margin-top:24px}.rtt-post .rtt-xev .xv-story>p{font:400 19px/1.62 Fraunces,Georgia,serif!important;color:#1d2743!important;max-width:64ch}
.xv-take{display:grid;gap:14px;margin:22px 0 0}.xv-take>div{padding:18px 20px;border-radius:18px;background:var(--i)}.xv-take>div+div{background:#fff5e6}
.rtt-post .rtt-xev .xv-take li{position:relative;padding:3px 0 3px 22px!important;font-size:16px;line-height:1.5}.rtt-post .rtt-xev .xv-take li::before{content:""!important;position:absolute;left:2px;top:.72em;width:9px;height:9px;border-radius:50%;background:var(--d)}.rtt-post .rtt-xev .xv-take>div+div li::before{background:#b9690d}
.xv-s{max-width:760px}
.xv-steps{counter-reset:xv;position:relative}.rtt-post .rtt-xev .xv-steps li{counter-increment:xv;position:relative;padding:0 0 22px 62px!important}
.rtt-post .rtt-xev .xv-steps li::before{content:counter(xv)!important;position:absolute;left:0;top:-4px;width:42px;height:42px;display:flex;align-items:center;justify-content:center;border-radius:50%;background:var(--d);color:#fff;font:600 20px/1 Fraunces,Georgia,serif;z-index:1}
.rtt-post .rtt-xev .xv-steps li::after{content:"";position:absolute;left:20px;top:38px;bottom:0;width:2px;background:var(--l)}.rtt-post .rtt-xev .xv-steps li:last-child{padding-bottom:0!important}.rtt-post .rtt-xev .xv-steps li:last-child::after{content:none}
.rtt-post .rtt-xev .xv-steps p{margin:0!important}
.rtt-post .rtt-xev .xv-ul li{position:relative;padding:5px 0 5px 22px!important;line-height:1.55}.rtt-post .rtt-xev .xv-ul li::before{content:""!important;position:absolute;left:3px;top:.95em;width:8px;height:8px;border-radius:50%;background:var(--d)}
.xv-s .xv-tk{max-width:440px;margin:22px 0 0}
.xv-tw{overflow-x:auto;margin:0 0 10px}.xv-t{width:100%;border-collapse:collapse;font-size:16px}
.rtt-xev .xv-t th,.rtt-xev .xv-t td{padding:11px 10px;border:0;border-bottom:1px solid var(--l);text-align:left;vertical-align:top;background:none;font-family:inherit;color:var(--k)}
.rtt-xev .xv-t thead th{font:800 14px/1.3 Nunito,sans-serif;color:var(--s)}.rtt-xev .xv-t td:nth-child(2){white-space:nowrap}.rtt-xev .xv-t tbody th{font-weight:800;white-space:nowrap}
.rtt-xev .xv-t tr.is-today th,.rtt-xev .xv-t tr.is-today td{background:#fff5e6}.rtt-xev .xv-t tr.is-today th{box-shadow:inset 4px 0 0 var(--a)}
.xv-today{display:inline-block;margin-left:8px;padding:1px 8px;border-radius:999px;background:var(--a);color:#1a1206;font:800 12px/1.6 Nunito,sans-serif;vertical-align:1px}
.xv-get{display:grid;gap:22px}.rtt-post .rtt-xev .xv-get li{padding:11px 0!important;border-top:1px solid var(--l)}
.xv-get li b{display:block;font-weight:800;line-height:1.5}.xv-get li>span{display:block;margin-top:2px;font-size:15.5px;line-height:1.5;color:#2b3554}
.xv-lns{display:inline-flex;gap:4px;margin-right:8px;vertical-align:-6px}.xv-ln{display:inline-flex;align-items:center;justify-content:center;min-width:27px;height:27px;padding:0 5px;border-radius:999px;font:700 14px/1 "Helvetica Neue",Helvetica,Arial,sans-serif}
.xv-ln--o{background:#ff6319;color:#fff}.xv-ln--y{background:#fccc0a;color:#111}.xv-ln--b{background:#0039a6;color:#fff;border-radius:6px;font-size:12.5px}
.rtt-post .rtt-xev a.xv-a{font-weight:800}
.xv-ig{margin:16px 0 0;min-height:120px}.rtt-xev .instagram-media{margin:0!important;padding:16px!important;max-width:540px;min-width:0!important;width:100%!important;border:1px solid var(--l)!important;border-radius:14px!important;background:#fff}
.xv-wd{margin:14px 0 8px;min-height:320px}.xv-vb{margin:44px 0 0;max-width:760px;min-height:90px}.xv-vb img{max-width:100%;height:auto}
.xv-f{border-top:1px solid var(--l)}.xv-f:last-of-type{border-bottom:1px solid var(--l)}
.xv-f summary{display:flex;align-items:center;justify-content:space-between;gap:14px;min-height:56px;padding:8px 0;cursor:pointer;list-style:none}.xv-f summary::-webkit-details-marker{display:none}
.rtt-post .rtt-xev .xv-f summary h3{margin:0!important;font-size:17.5px!important}
.xv-f summary::after{content:"";flex:none;width:12px;height:12px;border-right:2.5px solid var(--k);border-bottom:2.5px solid var(--k);transform:rotate(45deg);transition:transform .18s;margin:0 6px 4px 0}.xv-f[open] summary::after{transform:rotate(-135deg);margin-bottom:-4px}
.rtt-post .rtt-xev .xv-f p{margin:0 0 16px!important}
.rtt-post .rtt-xev .xv-more li{padding:14px 0!important;border-top:1px solid var(--l)}.rtt-post .rtt-xev .xv-more a{display:block;font:600 21px/1.25 Fraunces,Georgia,serif;text-decoration:none!important;color:var(--k)!important}.rtt-post .rtt-xev .xv-more a:hover{text-decoration:underline!important}.xv-more span{display:block;margin-top:2px;font-size:15.5px;color:var(--s)}
.xv-who{max-width:760px;padding:clamp(20px,3vw,30px);border-radius:22px;background:var(--i)}
.xv-bar{position:fixed;left:0;right:0;bottom:0;z-index:60;display:none;align-items:center;justify-content:space-between;gap:12px;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:var(--n);color:var(--i);font-size:14.5px;line-height:1.3;box-shadow:0 -8px 24px rgba(1,10,39,.25)}
.xv-bar b{display:block;font-weight:800;color:#fff}.rtt-post .rtt-xev a.xv-go--s{flex:none;min-height:46px;padding:0 18px;font-size:16px!important;border-radius:12px}
@media (max-width:820px){.xv-bar.is-on{display:flex}html.xv-bar-on .rpl-bar{margin-bottom:76px!important}}
@media (min-width:700px){.xv-take{grid-template-columns:1fr 1fr}.xv-get{grid-template-columns:1fr 1fr;gap:8px 30px}.xv-get>div:nth-child(2){grid-row:1/span 2;grid-column:2}}
@media (min-width:1000px){.xv-grid{display:grid;grid-template-columns:minmax(0,1fr) 320px;column-gap:44px;align-items:start}.xv-grid>*{grid-column:1;min-width:0}.xv-grid>.xv-rail{grid-column:2;grid-row:1/span 40;align-self:stretch;margin:0}.xv-rail .xv-tk{position:sticky;top:calc(var(--header-height,120px) + 18px)}.xv-grid .xv-s .xv-tk{display:none}.xv-grid>.xv-short{margin:0}}
@media (max-width:520px){.rtt-xev{padding-left:12px!important;padding-right:12px!important}.xv-hero{border-radius:20px}.xv-short dl div{grid-template-columns:1fr;gap:0}.rtt-xev .xv-t{font-size:14.5px}.rtt-xev .xv-t th,.rtt-xev .xv-t td{padding:10px 6px}}
@media (prefers-reduced-motion:reduce){.rtt-xev *{transition:none!important}}`;
