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
import { TR_NIGHT_SCENE } from "./trains-night.js";

const AUTHORS = [{ "@type": "Person", "@id": SITE + "/#kelsey", name: "Kelsey Cecil", url: SITE + "/our-story" }, { "@type": "Person", "@id": SITE + "/#matt", name: "Matt Cecil", url: SITE + "/our-story" }];
const h12 = (t) => { const [h, m] = t.split(":").map(Number); return `${h % 12 || 12}${m ? ":" + String(m).padStart(2, "0") : ""} ${h < 12 ? "am" : "pm"}`; };
const LINE = { B: "o", D: "o", F: "o", M: "o", N: "y", R: "y", W: "y", "1": "r" };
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
  if (E.tpl === "show") return showPageParts(E);
  if (E.tpl === "tour") return tourPageParts(E);
  if (E.tpl === "visit") return visitPageParts(E);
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

${E.stay22 ? `<section class="xv-s rtt-wk__stay" id="hotels" aria-labelledby="xv-h-stay"><h2 id="xv-h-stay">Traveling to New York City for the holidays? Here are the best hotels for families</h2><p>If you are coming in for the night, stay close to Central Park and the rink is a short walk away. The map shows hotels around Wollman Rink with prices for your dates.</p><p class="xv-sm" data-nosnippet>We earn a commission if you book through this map, at no cost to you.</p></section>` : ""}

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
  if (E.tpl === "show") return showMarkdown(E);
  if (E.tpl === "tour") return tourMarkdown(E);
  if (E.tpl === "visit") return visitMarkdown(E);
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

/* ---- Dec 8 2026 (Matt: "apply the same design" to the Rockettes): the same page, for a show ----
   Our words: Matt and Kelsey went with their son (no age or name on the page) and told us what they loved: the tree
   in the lobby, the nativity, security that was great and standard, every seat being a good seat, and the length.
   Facts from rockettes.com (calendar, FAQ, plan your visit) and the Viator listing, in our own words, checked Dec 8.
   The hero takes the blue of the photo's snowy forest. */
const SHOW = {
  title: "Rockettes Christmas Spectacular 2026: Tickets, Times & Tips",
  desc: "Seeing the Rockettes was a dream of ours for years. Our family's tips, tickets from $95 with a holiday lights tour, showtimes, doors and bags.",
  h1: ["The Radio City Rockettes Christmas Spectacular", "Our Family's Guide"],
  deck: "Seeing the Rockettes was a dream of ours for many years, and we finally went as a family. This is how we would plan your show, from the tickets to the tree in the lobby.",
  ours: [
    "Seeing the Rockettes Christmas Spectacular was a dream of ours for many years, and we finally went, with our son.",
    "When you walk into Radio City, there is a beautiful Christmas tree in the lobby, and it is hard to take your eyes off it. Give yourself a few minutes to stand and look before you find your seats.",
    "The nativity scenes are amazing. Security was great and standard. Every seat is a good seat, and the length of the show is perfect: 90 minutes, with no intermission.",
  ],
  loved: ["The Christmas tree in the lobby.", "The nativity scenes.", "Every seat is a good seat.", "The length: 90 minutes, no intermission."],
  know: ["Doors open an hour before the show. If you are not seated 30 minutes before, you may miss the opening and wait for a break between scenes.", "There is no re-entry once you leave.", "The show uses confetti, pyrotechnics, smoke, flashing lights and sudden loud noises. Good to know with little ones."],
  ticket: [
    "Your show ticket, with all taxes, fees and handling charges, plus a self-guided NYC holiday lights and sights tour with a step-by-step guide and map.",
    "You pick a showtime and a seat section when you book. Your exact seats are assigned after you book, and none of the sections have a blocked view.",
    "Confirmation comes when you book, unless you book within a day of the show; then it comes as soon as possible.",
    "Three to five days before the show, the local partner emails you how to get your tickets. You will need to download their app.",
    "Not included: getting to the theater, and a live guide (the holiday tour is self-guided).",
    "Children under 2 are free if they sit on a lap. If you are late or miss the show, there is no refund.",
    "The show is wheelchair accessible, but wheelchair spaces are limited, so contact the local partner to reserve one.",
  ],
  times: "Up to five shows a day, between 10 am and 10 pm. Most weekdays have shows at 11 am, 2, 5 and 8 pm; busier days run 10 am, 1, 4, 7 and 10 pm. Christmas Eve: 11 am, 2, 5 and 8 pm. Christmas Day: 10 am, 1, 4, 7 and 10 pm. New Year's Eve: 11 am and 2 pm. New Year's Day: 1, 4 and 7 pm.",
  subway: [[["B", "D", "F", "M"], "47-50 Sts/Rockefeller Center", "Walk two blocks north on 6th Avenue to 50th Street."], [["1"], "50 St", "On Broadway. Walk two blocks east to 6th Avenue."]],
  bus: [[["M5", "M7", "M50"], "Rockefeller Center and 50th Street", "The M5 and M7 run on 6th Avenue; the M50 crosses town on 49th and 50th Streets."], [["M4"], "5th Avenue at 50th Street", "One block east of the theater, past the Rockefeller Center tree."]],
  arrive: [["Main entrance and box office", "6th Avenue at the corner of 50th Street. The box office is inside the main lobby, and it is the accessible entrance."], ["By car or rideshare", "The best drop-off is on 5th Avenue between 50th and 51st Streets. Radio City suggests SpotHero for parking."]],
  good: [
    ["Bags", "Any bag that fits under your seat, up to 22 x 14 x 9 inches. Bags don't have to be clear, and every bag goes through an x-ray. There is no coat or bag check, except for strollers."],
    ["Food", "No outside food or drinks. Concessions and merchandise are inside, so come early if you want them."],
    ["Payment", "Radio City is cashless: cards, Apple Pay and Google Pay."],
    ["Photos", "No photos or videos during the show. Phones go away once it starts."],
    ["What to wear", "There is no dress code, and festive outfits are welcome."],
    ["Babies", "Under 2 sit on a lap and don't need a ticket. You can nurse anywhere you are comfortable, and breast pumps and milk are allowed."],
    ["Accessibility", "Radio City is Sensory Inclusive Certified by KultureCity. For accessible and companion seats, call 888-609-7599."],
  ],
  faq: [
    ["Is the Rockettes Christmas Spectacular good for babies and toddlers?", "Yes, babies are welcome. Children under 2 sit on a lap for free. The show is 90 minutes with no intermission, and it uses confetti, pyrotechnics, flashing lights and sudden loud noises, so think about that with little ones."],
    ["How long is the Christmas Spectacular?", "90 minutes, with no intermission. We thought the length was perfect."],
    ["What are the best seats for the Rockettes?", "In our experience, every seat is a good seat. On the Viator ticket you choose a section, your exact seats are assigned after you book, and none of the sections have a blocked view."],
    ["What time should you get to Radio City Music Hall?", "Doors open one hour before the show, and that is when we would get there: you go through security, see the tree in the lobby and find your seats. Be in your seat 30 minutes before, or you may wait for a break between scenes."],
    ["When is the 2026 Christmas Spectacular?", "November 4, 2026 through January 4, 2027, with up to five shows a day between 10 am and 10 pm, Christmas Eve, Christmas Day and New Year's Day included."],
    ["How much are Rockettes tickets?", "On Viator, the Rockettes ticket with a self-guided holiday lights tour starts at $95, taxes and fees included. Prices change by date and seat section."],
    ["Where do you pick up Rockettes tickets?", "With the Viator ticket, the local partner emails you three to five days before the show with how to get your tickets in their app. The Radio City box office is in the main lobby, at 6th Avenue and 50th Street."],
    ["Can you bring a bag to Radio City Music Hall?", "Yes, if it fits under your seat, up to 22 x 14 x 9 inches. There is no bag or coat check, except for strollers."],
    ["Is there a dress code?", "No. Wear what is comfortable, and festive outfits are welcome."],
    ["What is new in the 2026 show?", "Ring, a new contemporary tap number for the Rockettes. The video above shows how it was made."],
  ],
};
const showSteps = (E) => [
  ["Buy your tickets at home", "Pick your showtime and seat section on Viator. The ticket comes with a self-guided holiday lights tour of New York.", ["Get Rockettes tickets on Viator", E.viator, 1]],
  ["Watch for the ticket email", "Three to five days before the show, the local partner emails you how to get your tickets. Download their app before you leave for the city.", null],
  ["Get there when the doors open", "Doors open an hour before the show. You go through security, then the tree in the lobby is waiting.", null],
  ["Walk in on 6th Avenue at 50th Street", "That is the main entrance, and the box office is inside the main lobby.", null],
  ["Phones away, and enjoy the show", "Be in your seat 30 minutes before it starts. Photos and videos are not allowed during the show.", null],
  ["Take the holiday lights tour", "Your Viator ticket includes a self-guided tour with a map. The Rockefeller Center tree is a block away.", null],
];
function showPageParts(E) {
  const url = SITE + extraUrl(E), guideUrl = SITE + E.guide, checked = longDate(E.checked), V = E.video;
  const { title, desc } = SHOW, h1 = SHOW.h1.join(": ");
  const crumbs = [["Christmas Events for Kids", SITE + "/christmas-events-for-kids"], ["New York", SITE + "/christmas-events/new-york"], ["New York City", guideUrl], [E.short, url]];
  const imgUrl = E.img ? SITE + EXTRA_IMG_PATH + E.img.key : "";
  const via = (place, label, cls) => `<a class="${cls}" href="${esc(E.viator)}" ${VIATOR_ATTRS} data-place="${place}">${label}<span class="xv-sr"> (opens Viator in a new tab)</span></a>`;
  const S = showSteps(E);
  const ticket = (place) => `<aside class="xv-tk" aria-label="Rockettes tickets on Viator" data-nosnippet>
<div class="xv-tk__a"><p class="xv-tk__k">Show ticket</p><p class="xv-tk__n">Christmas Spectacular, Radio City</p>
<dl class="xv-tk__p"><div><dt>Tickets from</dt><dd>$95</dd></div><div><dt>Includes</dt><dd class="xv-tk__w">Holiday lights tour</dd></div><div><dt>Under 2 on a lap</dt><dd>Free</dd></div></dl>
<p class="xv-tk__s">Price on Viator, checked ${checked}. Taxes and fees included.</p></div>
<div class="xv-tk__b">${via(place, "Get Rockettes tickets on Viator", "xv-go")}<p class="xv-tk__s">We earn a commission if you book through this link, at no cost to you.</p></div></aside>`;
  const thumb = `https://i.ytimg.com/vi/${V.id}/hqdefault.jpg`;

  const body = `<style id="rtt-xev-css">${XEV_CSS}${SHOW_CSS}</style><div class="rtt-post"><article class="rtt-xev xv--show" id="rtt-xev" data-ev="${esc(E.slug)}">
<header class="xv-hero">
<div class="xv-hero__t">
<nav class="xv-bc" aria-label="Breadcrumb">${crumbs.slice(0, -1).map(([n, u]) => `<a href="${esc(u.replace(SITE, ""))}">${esc(n)}</a><span aria-hidden="true">/</span>`).join("")}<span aria-current="page">${esc(E.short)}</span></nav>
<h1 class="xv-h1">${esc(SHOW.h1[0])}<span>: </span><em>${esc(SHOW.h1[1])}</em></h1>
<p class="xv-deck">${esc(SHOW.deck)}</p>
<p class="xv-by">By <a href="/our-story">Kelsey and Matt Cecil</a>, who saw the show with their family. Updated <time datetime="${E.checked}">${checked}</time>.</p>
</div>
${E.img ? `<figure class="xv-fig"><img src="${EXTRA_IMG_PATH}${E.img.key}" width="${E.img.w}" height="${E.img.h}" alt="${esc(E.img.alt)}" fetchpriority="high" decoding="async" onerror="this.parentNode.hidden=true">${E.img.credit ? `<figcaption>${esc(E.img.credit)}</figcaption>` : ""}</figure>` : ""}
</header>

<div class="xv-grid">
<section class="xv-short" id="short" aria-labelledby="xv-h-short"><h2 id="xv-h-short">The short version</h2>
<dl>
<div><dt>Best for</dt><dd>Families, babies on a lap included, and anyone who has always wanted to see the Rockettes.</dd></div>
<div><dt>Running</dt><dd>${longDate(E.from)} to ${longDate(E.to)}, up to five shows a day.</dd></div>
<div><dt>Where</dt><dd><a href="${esc(mapUrl(E))}" target="_blank" rel="noopener">Radio City Music Hall<span class="xv-sr"> (opens in maps)</span></a>, 6th Avenue at 50th Street, Rockefeller Center.</dd></div>
<div><dt>Length</dt><dd>90 minutes, no intermission.</dd></div>
<div><dt>Tickets</dt><dd>On Viator from $95, with a self-guided holiday lights tour included.</dd></div>
<div><dt>Our one tip</dt><dd>Get there when the doors open, an hour early, so you have time for the tree in the lobby.</dd></div>
</dl></section>
<div class="xv-rail">${ticket("top")}</div>

<nav class="xv-jump" aria-label="On this page"><a href="#our-show">Our show</a><a href="#plan">Plan your show</a><a href="#tickets">Tickets</a><a href="#showtimes">Showtimes</a><a href="#getting-there">Getting there</a><a href="#video">New this year</a><a href="#hotels">Hotels</a><a href="#questions">Questions</a></nav>

<section class="xv-story" id="our-show" aria-labelledby="xv-h-story"><h2 id="xv-h-story">Our Rockettes show</h2>
${SHOW.ours.map((p) => `<p>${esc(p)}</p>`).join("")}
<div class="xv-take"><div><h3>What we loved</h3><ul>${SHOW.loved.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
<div><h3>Know before you go</h3><ul>${SHOW.know.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div></div>
</section>

<section class="xv-s" id="plan" aria-labelledby="xv-h-plan"><h2 id="xv-h-plan">Plan your show, step by step</h2>
<ol class="xv-steps">${S.map(([t, x, l]) => `<li><h3>${esc(t)}</h3><p>${esc(x)}${l ? ` ${via("steps", esc(l[0]), "xv-a")}.` : ""}</p></li>`).join("")}</ol></section>

<section class="xv-s" id="tickets" aria-labelledby="xv-h-tix"><h2 id="xv-h-tix">Tickets: what to know before you book</h2>
<p>We link to a Rockettes ticket on Viator that also includes a self-guided holiday lights tour. When we checked on ${checked}, tickets started at $95, with taxes and fees included. Here is what you get, in plain words:</p>
<ul class="xv-ul">${SHOW.ticket.map((v) => `<li>${esc(v)}</li>`).join("")}</ul>
${ticket("tickets")}</section>

<section class="xv-s" id="showtimes" aria-labelledby="xv-h-times"><h2 id="xv-h-times">Showtimes</h2>
<p>The 2026 Christmas Spectacular runs from ${longDate(E.from)} through ${longDate(E.to)}. ${esc(SHOW.times)}</p>
<p class="xv-sm">From <a href="${esc(E.calendar)}" target="_blank" rel="noopener">the Rockettes' show calendar<span class="xv-sr"> (opens in a new tab)</span></a>, checked ${checked}. Times can change, so check your date before you book.</p></section>

<section class="xv-s" id="getting-there" aria-labelledby="xv-h-get"><h2 id="xv-h-get">Getting there</h2>
<div class="xv-get">
<div><h3>Arriving</h3><ul>${SHOW.arrive.map(([n, x]) => `<li><b>${esc(n)}</b><span>${esc(x)}</span></li>`).join("")}</ul></div>
<div><h3>Subway</h3><ul>${SHOW.subway.map(([ls, st, x]) => `<li><b>${lines(ls)}${esc(st)} station<span class="xv-sr">, ${esc(list(ls))} trains</span></b><span>${esc(x)}</span></li>`).join("")}</ul></div>
<div><h3>Bus</h3><ul>${SHOW.bus.map(([ls, st, x]) => `<li><b>${lines(ls)}<span class="xv-sr">${esc(list(ls))} buses, </span>${esc(st)}</b><span>${esc(x)}</span></li>`).join("")}</ul></div>
</div></section>

<section class="xv-s" id="video" aria-labelledby="xv-h-vid"><h2 id="xv-h-vid">New this year: Ring</h2>
<p>The 2026 show adds Ring, a new contemporary tap number for the Rockettes. In this short video from the Rockettes, you see how the new scene was made, from the choreography to the stage.</p>
<div class="xv-vid"><button type="button" class="xv-vid__b" data-yt="${esc(V.id)}" aria-label="Play the video: ${esc(V.title)}"><img src="${thumb}" width="480" height="360" alt="" loading="lazy" decoding="async"><span class="xv-vid__p" aria-hidden="true"></span></button></div>
<p class="xv-sm">Video: ${esc(V.title)}, by ${esc(V.by)}.</p></section>

${E.stay22 ? `<section class="xv-s rtt-wk__stay" id="hotels" aria-labelledby="xv-h-stay"><h2 id="xv-h-stay">Traveling to New York City for the holidays? Here are the best hotels for families</h2><p>Stay around Rockefeller Center and Radio City is a short walk, with the tree, the Saks light show and the windows on the way. The map shows hotels near the theater with prices for your dates.</p><p class="xv-sm" data-nosnippet>We earn a commission if you book through this map, at no cost to you.</p></section>` : ""}

${E.widget ? `<section class="xv-s" id="more-experiences" aria-labelledby="xv-h-exp"><h2 id="xv-h-exp">More Christmas experiences in New York City</h2><p>Making a trip of it? These are more New York Christmas tours and tickets you can book on Viator.</p><div class="xv-wd" data-nosnippet>${E.widget}</div><p class="xv-sm" data-nosnippet>We earn a commission if you book through Viator, at no cost to you.</p></section>` : ""}

<section class="xv-s" id="good-to-know" aria-labelledby="xv-h-good"><h2 id="xv-h-good">Good to know</h2>
<ul class="xv-ul">${SHOW.good.map(([k, v]) => `<li><b>${esc(k)}:</b> ${esc(v)}</li>`).join("")}</ul></section>

<aside class="xv-vb" aria-label="Viator" data-nosnippet>${E.banner || ""}</aside>

<section class="xv-s" id="questions" aria-labelledby="xv-h-faq"><h2 id="xv-h-faq">Questions people ask us</h2>${SHOW.faq.map(([q, a]) => `<details class="xv-f"><summary><h3>${esc(q)}</h3></summary><p>${esc(a)}</p></details>`).join("")}</section>

<section class="xv-s" id="more" aria-labelledby="xv-h-more"><h2 id="xv-h-more">More Christmas in New York City</h2>
<ul class="xv-more">${E.links.concat(E.related).map(([p, n, s]) => `<li><a href="${esc(p)}">${esc(n)}</a><span>${esc(s)}</span></li>`).join("")}</ul></section>

<footer class="xv-who" aria-labelledby="xv-h-who"><h2 id="xv-h-who">Who wrote this, and how we checked it</h2>
<p><a href="/our-story">Kelsey and Matt Cecil</a> run Rally Takes the Train. Kelsey wrote the picture book, and Matt builds this site. We saw the Christmas Spectacular ourselves, with our son, and the story and tips on this page come from that day.</p>
<ul class="xv-ul"><li>The season dates, showtimes, length, doors, bag rules and venue policies come from <a href="${esc(E.host.url)}" target="_blank" rel="noopener">the Rockettes' own site<span class="xv-sr"> (opens in a new tab)</span></a>, checked on <time datetime="${E.checked}">${checked}</time>.</li><li>The ticket price and what the Viator ticket includes are what Viator showed on ${checked}, in our own words. Prices change, so confirm on Viator before you book.</li><li>We earn a commission when you book through our Viator link or the hotel map, at no cost to you.</li></ul>
<p class="xv-sm">Showtimes and policies can change. Check the Rockettes' site before you go.</p></footer>

</div>
<div class="xv-bar" id="xv-bar" data-nosnippet><span><b>Rockettes tickets</b> from $95 on Viator</span>${via("bar", "Get tickets", "xv-go xv-go--s")}</div>
<script>${XEV_JS}${SHOW_JS}</script>
</article></div>`;

  const venue = {
    "@type": ["PerformingArtsTheater", "TouristAttraction"], "@id": url + "#place", name: "Radio City Music Hall",
    url: "https://www.msg.com/radio-city-music-hall", publicAccess: true,
    address: { "@type": "PostalAddress", streetAddress: "1260 Avenue of the Americas", addressLocality: "New York", addressRegion: "NY", postalCode: "10020", addressCountry: "US" },
    geo: { "@type": "GeoCoordinates", latitude: E.lat, longitude: E.lng }, hasMap: mapUrl(E),
    containedInPlace: { "@type": "Place", name: "Rockefeller Center", address: { "@type": "PostalAddress", addressLocality: "New York", addressRegion: "NY", addressCountry: "US" } },
  };
  const ev = {
    "@type": "TheaterEvent", "@id": url + "#event", name: E.name, url, mainEntityOfPage: { "@id": url },
    description: `${SHOW.ours[0]} The 2026 Christmas Spectacular at Radio City Music Hall runs 90 minutes with no intermission, with up to five shows a day.`,
    startDate: E.from, endDate: E.to, duration: "PT90M", eventStatus: "https://schema.org/EventScheduled", eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventSchedule: { "@type": "Schedule", startDate: E.from, endDate: E.to, repeatFrequency: "P1D", scheduleTimezone: "America/New_York" },
    location: { "@id": url + "#place" }, ...(imgUrl ? { image: [imgUrl] } : {}),
    performer: { "@type": "PerformingGroup", name: "The Rockettes", url: "https://www.rockettes.com/", sameAs: ["https://www.youtube.com/@rockettes", "https://www.instagram.com/therockettes"] },
    organizer: { "@type": "Organization", name: "The Rockettes", url: "https://www.rockettes.com/" },
    offers: { "@type": "Offer", name: "Rockettes ticket and self-guided NYC holiday tour", price: String(E.viatorFrom), priceCurrency: "USD", url: E.viator, availability: "https://schema.org/InStock", validFrom: E.checked, seller: { "@type": "Organization", name: "Viator", url: "https://www.viator.com/" } },
    inLanguage: "en-US", isAccessibleForFree: false, typicalAgeRange: "0-", audience: { "@type": "PeopleAudience", audienceType: "Families with children" },
    subjectOf: { "@id": url + "#video" },
  };
  const g = [
    { "@type": "WebPage", "@id": url, url, name: title, description: desc, inLanguage: "en-US", isPartOf: { "@id": SITE + "/#website" }, breadcrumb: { "@id": url + "#breadcrumb" },
      mainEntity: { "@id": url + "#event" }, about: { "@id": url + "#event" }, author: AUTHORS, ...(imgUrl ? { primaryImageOfPage: { "@id": url + "#image" } } : {}),
      datePublished: E.checked, dateModified: E.checked, lastReviewed: E.checked, reviewedBy: AUTHORS,
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".xv-short", ".xv-story"] }, significantLink: E.links.map((l) => SITE + l[0]) },
    { "@type": "Article", "@id": url + "#article", headline: h1, description: desc, inLanguage: "en-US", author: AUTHORS, publisher: { "@id": SITE + "/#org" },
      datePublished: E.checked, dateModified: E.checked, mainEntityOfPage: { "@id": url }, about: { "@id": url + "#event" }, mentions: [{ "@id": url + "#place" }, { "@id": url + "#video" }],
      articleSection: "Christmas in New York City", ...(imgUrl ? { image: { "@id": url + "#image" } } : {}) },
    ...(imgUrl ? [{ "@type": "ImageObject", "@id": url + "#image", url: imgUrl, contentUrl: imgUrl, width: E.img.w, height: E.img.h, caption: E.img.alt, ...(E.img.credit ? { creditText: E.img.credit } : {}) }] : []),
    { "@type": "VideoObject", "@id": url + "#video", name: V.title, description: "The Rockettes show how Ring, the new contemporary tap number in the 2026 Christmas Spectacular, was made.", thumbnailUrl: [thumb], uploadDate: V.uploaded, duration: `PT${Math.floor(V.seconds / 60)}M${V.seconds % 60}S`, embedUrl: `https://www.youtube-nocookie.com/embed/${V.id}`, contentUrl: `https://www.youtube.com/watch?v=${V.id}`, author: { "@type": "Organization", name: V.by, url: "https://www.youtube.com/@rockettes" } },
    { "@type": "BreadcrumbList", "@id": url + "#breadcrumb", itemListElement: crumbs.map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: u })) },
    ev, venue,
    { "@type": "HowTo", "@id": url + "#plan", name: "How to plan a day at the Radio City Rockettes Christmas Spectacular", inLanguage: "en-US", step: S.map(([t, x], i) => ({ "@type": "HowToStep", position: i + 1, name: t, text: x, url: url + "#plan" })) },
    { "@type": "FAQPage", "@id": url + "#faq", mainEntity: SHOW.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ];
  const ld = `<script type="application/ld+json" id="rtt-xev-ld">${JSON.stringify({ "@context": "https://schema.org", "@graph": g }).replace(/</g, "\\u003c")}</script>`;
  return { title, desc, url, body, ld, img: imgUrl ? { wide: { url: imgUrl, w: E.img.w, h: E.img.h } } : null };
}
function showMarkdown(E) {
  const url = SITE + extraUrl(E), checked = longDate(E.checked), S = showSteps(E);
  return [
    `# ${SHOW.h1.join(": ")}`,
    `By Kelsey and Matt Cecil, who saw the show with their family. Updated ${checked}. Page: ${url}`,
    "## The short version",
    ["- Best for: families, babies on a lap included, and anyone who has always wanted to see the Rockettes.", `- Running: ${longDate(E.from)} to ${longDate(E.to)}, up to five shows a day.`, "- Where: Radio City Music Hall, 1260 Avenue of the Americas (6th Avenue at 50th Street), Rockefeller Center, New York City.", "- Length: 90 minutes, no intermission.", `- Tickets on Viator (checked ${checked}): from $95, taxes and fees included, with a self-guided holiday lights tour.`, "- Our one tip: get there when the doors open, an hour early, so you have time for the tree in the lobby.", `- Tickets: ${E.viator} (we earn a commission if you book through this link, at no cost to you)`].join("\n"),
    "## Our Rockettes show", SHOW.ours.join("\n\n"),
    "### What we loved", SHOW.loved.map((x) => "- " + x).join("\n"), "### Know before you go", SHOW.know.map((x) => "- " + x).join("\n"),
    "## Plan your show, step by step", S.map(([t, x, l], i) => `${i + 1}. ${t}. ${x}${l ? ` ${l[0]}: ${l[1]}` : ""}`).join("\n"),
    "## Tickets: what to know before you book", SHOW.ticket.map((x) => "- " + x).join("\n"),
    "## Showtimes", `${longDate(E.from)} through ${longDate(E.to)}. ${SHOW.times} Source: ${E.calendar}`,
    "## Getting there", [...SHOW.arrive.map(([n, x]) => `- ${n}: ${x}`), ...SHOW.subway.map(([ls, st, x]) => `- Subway, ${st} station (${ls.join(", ")}): ${x}`), ...SHOW.bus.map(([ls, st, x]) => `- Bus ${ls.join(", ")}, ${st}: ${x}`)].join("\n"),
    "## New this year: Ring", `The 2026 show adds Ring, a new contemporary tap number. Video from the Rockettes: https://www.youtube.com/watch?v=${E.video.id}`,
    "## Good to know", SHOW.good.map(([k, v]) => `- ${k}: ${v}`).join("\n"),
    "## Questions people ask us", SHOW.faq.map(([q, a]) => `### ${q}\n${a}`).join("\n\n"),
    "## More Christmas in New York City", E.links.concat(E.related).map(([p, n, s]) => `- [${n}](${SITE}${p}): ${s}`).join("\n"),
    "## Who wrote this, and how we checked it", `Kelsey and Matt Cecil run Rally Takes the Train. We saw the Christmas Spectacular ourselves, with our son, and the story and tips come from that day. Dates, showtimes, length, doors, bag rules and venue policies come from the Rockettes' own site (${E.host.url}), checked ${checked}. The ticket price and what the Viator ticket includes are what Viator showed that day, in our own words.`,
  ].join("\n\n") + "\n";
}
const SHOW_JS = `(function(d){var b=d.querySelector('#rtt-xev .xv-vid__b');if(!b)return;b.addEventListener('click',function(){var f=d.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+b.getAttribute('data-yt')+'?autoplay=1&rel=0';f.title=b.getAttribute('aria-label').replace(/^Play the video: /,'');f.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';f.allowFullscreen=true;f.setAttribute('referrerpolicy','strict-origin-when-cross-origin');b.parentNode.replaceChild(f,b);try{window.gtag&&window.gtag('event','video_play',{video_id:b.getAttribute('data-yt'),page_path:location.pathname})}catch(e){}})})(document);`;
/* the show's colors: the photo's snowy forest blue for the hero, the rest as before */
const SHOW_CSS = `.rtt-xev.xv--show{--n:#0d2463;--d:#14327f;--i:#eef3fb}
.xv--show .xv-fig::before{background:linear-gradient(var(--n),rgba(13,36,99,0))}
.rtt-post .rtt-xev .xv-tk__w{font:700 15px/1.3 Nunito,sans-serif!important;text-align:right}
.xv-vid{position:relative;max-width:720px;aspect-ratio:16/9;margin:16px 0 8px;border-radius:18px;overflow:hidden;background:var(--n)}
.xv-vid iframe,.xv-vid__b{position:absolute;inset:0;width:100%;height:100%;border:0}
.xv-vid__b{padding:0;margin:0;cursor:pointer;background:var(--n)}.xv-vid__b img{width:100%;height:100%;object-fit:cover;display:block;margin:0!important;border-radius:0!important}
.xv-vid__p{position:absolute;left:50%;top:50%;width:76px;height:76px;margin:-38px 0 0 -38px;border-radius:50%;background:var(--a);box-shadow:0 8px 24px rgba(1,10,39,.35)}
.xv-vid__p::after{content:"";position:absolute;left:31px;top:24px;border-style:solid;border-width:14px 0 14px 22px;border-color:transparent transparent transparent #1a1206}
.xv-vid__b:focus-visible{outline:3px solid var(--a);outline-offset:3px}`;

/* ---- Dec 8 2026 (Matt): a tour we sell but have not taken. The page says so plainly, then does the work a good
   booking page does: what you get, the route stop by stop, what is and isn't included, how to get to the start, the
   market it ends at, and every question we would ask. Facts from the Viator listing in our own words; the market's
   dates from our Chicago guide. The hero takes a cranberry night, for the market's mulled wine stalls. ---- */
const TOUR = {
  title: "Private Chicago Christmas Walking Tour: Route, Price & Tips",
  desc: "A private guide walks your group down Michigan Avenue and State Street to Christkindlmarket in 2 hours. The route, what's included, price and tips.",
  h1: ["Private Christmas Walking Tour in Chicago with Christkindlmarket", "What You Get, Stop by Stop"],
  deck: "A private guide, just your group, two hours of Chicago's Christmas lights, and an ending at the city's German Christmas market. Here is everything the tour includes, so you can decide if it is right for your family.",
  love: [
    "In 2021, we spent Christmas touring the Christmas markets of Europe. Christkindlmarket in Chicago gives you the feeling of a real Christmas market in Europe, and that is why this tour ending there caught our eye.",
    "The guide options are the other thing we love. If you are traveling from another country and want to experience Christmas in Chicago, you can take the tour in English, Chinese, Spanish or French.",
  ],
  why: [
    ["Only your group", "It is a private tour. No strangers, no waiting for a big group, and the guide's time is all yours."],
    ["The lights in the right order", "The route starts on Michigan Avenue, walks State Street and ends at the market, so you see the city's big Christmas streets in one walk instead of planning it yourself."],
    ["The stories behind what you see", "Your guide talks about Christmas and holiday traditions along the way, including how Europe's Christmas markets shaped Chicago's own, so the walk means more than the photos."],
    ["It ends at Christkindlmarket", "You finish in Daley Plaza at the market, so you can stay as long as you like for food, mugs and ornaments."],
    ["An easy start for kids", "You meet at the entrance of American Girl Place on Michigan Avenue, a store a lot of kids already know."],
    ["Low risk to book", "Free cancellation up to 24 hours before, and you can reserve now and pay later."],
    ["Simple on the day", "Confirmation comes when you book, the ticket is on your phone, and both ends of the walk are near public transportation."],
    ["Your language", "Tours run in English, Chinese, Spanish and French, a real help if you are visiting from another country. Viator also lists group discounts."],
  ],
  route: [
    ["Meet at American Girl Place", "Start", "Meet your guide at the entrance of American Girl Place, 835 N Michigan Ave."],
    ["875 North Michigan Avenue", "About 40 minutes", "The tall black tower on the Magnificent Mile, with its holiday decorations and lights, and a first look at Christmas on Michigan Avenue."],
    ["North State Street", "About an hour", "A walk down State Street, lined with holiday lights, where the city's Christmas shopping tradition grew up."],
    ["Christkindlmarket Chicago", "About 20 minutes, then the tour ends", "The German-style Christmas market in Daley Plaza, with wooden stalls, handmade gifts and seasonal food. The tour ends here, and you can stay."],
  ],
  inc: ["A private guide for your group", "Time at Christkindlmarket Chicago with your guide", "A festive sightseeing walk past the holiday lights", "Stories about Christmas and holiday traditions"],
  exc: ["Food and drinks", "Anything you buy at the market", "Tips for your guide", "Wheelchair access: the tour is not wheelchair accessible"],
  good: [
    ["Booking", "Confirmation comes at the time of booking, and the ticket is on your phone."],
    ["Cancellation", "Free cancellation up to 24 hours before the tour starts, local time."],
    ["Who can go", "Most travelers can take part. It is about two hours on foot, so dress for a Chicago December and wear good shoes."],
    ["Accessibility", "Not wheelchair accessible."],
    ["The plan can change", "The stops can shift with the date, the time and the crowds."],
    ["Money for the market", "Food, drinks and gifts at the market are not included, so bring a card."],
  ],
  start: [["CTA Red Line", "Chicago station, at State Street and Chicago Avenue. Walk east on Chicago Avenue to Michigan Avenue, about two blocks."], ["Bus", "Several CTA bus routes run on Michigan Avenue and stop near Chicago Avenue and Pearson Street."]],
  end: [["CTA Blue Line", "Washington station, under Dearborn Street, right next to Daley Plaza."], ["CTA Brown, Green, Orange, Pink and Purple Lines", "Clark/Lake station, about a block north of Daley Plaza."]],
  faq: [
    ["How long is the Chicago Christmas walking tour?", "About two hours: around 40 minutes at 875 North Michigan Avenue, about an hour on State Street, and about 20 minutes at Christkindlmarket, where it ends."],
    ["Where does the tour start and end?", "It starts at the entrance of American Girl Place, 835 N Michigan Ave, and ends at Christkindlmarket Chicago in Daley Plaza, 50 W Washington St."],
    ["Is it a private tour?", "Yes. Only your group takes part, with your own guide."],
    ["How much does the tour cost?", "When we checked on December 8, 2026, Viator listed it from $1,029. It is a private tour, so the price is for a guide just for your group, and Viator lists group discounts. Check your date and group size on Viator."],
    ["What is included?", "A private guide, time at Christkindlmarket with your guide, a festive sightseeing walk and stories about Christmas and holiday traditions. Food, drinks, market purchases and tips are not included."],
    ["Can you cancel?", "Yes. Cancel up to 24 hours before the tour starts for a full refund."],
    ["Is the tour good for kids?", "Most travelers can take part, and it starts at American Girl Place, which many kids already know. It is about two hours on foot in December, so plan warm layers and a snack stop at the market."],
    ["Is it wheelchair accessible?", "No. The listing says the tour is not wheelchair accessible."],
    ["When is Christkindlmarket Chicago open?", "In Daley Plaza from November 20 through December 24, 2026. Check the market's site for the day's hours."],
    ["What languages is the tour in?", "English, Chinese, Spanish and French. Pick your language when you book."],
    ["What time should we book?", "We would pick a late afternoon start, so the Michigan Avenue and State Street lights are on while you walk and you reach the market as the evening crowd arrives."],
  ],
};
function tourPageParts(E) {
  const url = SITE + extraUrl(E), guideUrl = SITE + E.guide, checked = longDate(E.checked), M = E.market;
  const { title, desc } = TOUR, h1 = TOUR.h1.join(": ");
  const crumbs = [["Christmas Events for Kids", SITE + "/christmas-events-for-kids"], ["Chicago", guideUrl], [E.short, url]];
  const via = (place, label, cls) => `<a class="${cls}" href="${esc(E.viator)}" ${VIATOR_ATTRS} data-place="${place}">${label}<span class="xv-sr"> (opens Viator in a new tab)</span></a>`;
  const price = "$" + E.viatorFrom.toLocaleString("en-US");
  const ticket = (place) => `<aside class="xv-tk" aria-label="Book the tour on Viator" data-nosnippet>
<div class="xv-tk__a"><p class="xv-tk__k">Private tour</p><p class="xv-tk__n">Michigan Avenue to Christkindlmarket</p>
<dl class="xv-tk__p"><div><dt>From</dt><dd>${price}</dd></div><div><dt>Length</dt><dd class="xv-tk__w">About 2 hours</dd></div><div><dt>Group</dt><dd class="xv-tk__w">Only yours</dd></div><div><dt>Cancel</dt><dd class="xv-tk__w">Free to 24 hours</dd></div></dl>
<p class="xv-tk__s">On Viator, checked ${checked}. The price depends on your date and group.</p></div>
<div class="xv-tk__b">${via(place, "Book the private tour on Viator", "xv-go")}<p class="xv-tk__s">We earn a commission if you book through this link, at no cost to you.</p></div></aside>`;

  const body = `<style id="rtt-xev-css">${XEV_CSS}${SHOW_CSS}${TOUR_CSS}</style><div class="rtt-post"><article class="rtt-xev xv--tour" id="rtt-xev" data-ev="${esc(E.slug)}">
<header class="xv-hero">
<div class="xv-hero__t">
<nav class="xv-bc" aria-label="Breadcrumb">${crumbs.slice(0, -1).map(([n, u]) => `<a href="${esc(u.replace(SITE, ""))}">${esc(n)}</a><span aria-hidden="true">/</span>`).join("")}<span aria-current="page">${esc(E.short)}</span></nav>
<h1 class="xv-h1">${esc(TOUR.h1[0])}<span>: </span><em>${esc(TOUR.h1[1])}</em></h1>
<p class="xv-deck">${esc(TOUR.deck)}</p>
<p class="xv-by">By <a href="/our-story">Kelsey and Matt Cecil</a>. We haven't taken this tour ourselves; this guide is built from the tour's listing and our Chicago Christmas research. Updated <time datetime="${E.checked}">${checked}</time>.</p>
</div>
<ol class="xv-route" aria-label="The route">${TOUR.route.map(([n, t]) => `<li><b>${esc(n)}</b><span>${esc(t)}</span></li>`).join("")}</ol>
</header>

<div class="xv-grid">
<section class="xv-short" id="short" aria-labelledby="xv-h-short"><h2 id="xv-h-short">The short version</h2>
<dl>
<div><dt>What it is</dt><dd>A private, guided Christmas walk for your group only, ending at Christkindlmarket.</dd></div>
<div><dt>Length</dt><dd>About 2 hours, at a time you pick.</dd></div>
<div><dt>Route</dt><dd>American Girl Place, 875 North Michigan Avenue, State Street, then Christkindlmarket in Daley Plaza.</dd></div>
<div><dt>When</dt><dd>While the market is open, ${longDate(M.from)} to ${longDate(M.to)}.</dd></div>
<div><dt>Price</dt><dd>On Viator from ${price} for a private tour, checked ${checked}.</dd></div>
<div><dt>Cancel</dt><dd>Free up to 24 hours before.</dd></div>
<div><dt>Languages</dt><dd>English, Chinese, Spanish or French.</dd></div>
<div><dt>Know this</dt><dd>Not wheelchair accessible. Food and market purchases are not included.</dd></div>
</dl></section>
<div class="xv-rail">${ticket("top")}</div>

<nav class="xv-jump" aria-label="On this page"><a href="#what-we-love">What we love</a><a href="#why">Why book it</a><a href="#route">The route</a><a href="#included">What's included</a><a href="#getting-there">Getting there</a><a href="#market">The market</a><a href="#hotels">Hotels</a><a href="#questions">Questions</a></nav>

<section class="xv-story" id="what-we-love" aria-labelledby="xv-h-love"><h2 id="xv-h-love">What we love about it</h2>
${TOUR.love.map((p) => `<p>${esc(p)}</p>`).join("")}</section>

<section class="xv-s" id="why" aria-labelledby="xv-h-why"><h2 id="xv-h-why">Why people book it</h2>
<p>Chicago's Christmas is spread across a few big streets and one big market. This tour puts them in order and gives you a guide to tell you what you are looking at, without a crowd of strangers. These are the reasons we think it is worth a look.</p>
<ul class="xv-why">${TOUR.why.map(([h, x]) => `<li><h3>${esc(h)}</h3><p>${esc(x)}</p></li>`).join("")}</ul>
</section>

<section class="xv-s" id="route" aria-labelledby="xv-h-route"><h2 id="xv-h-route">The route, stop by stop</h2>
<ol class="xv-steps">${TOUR.route.map(([n, t, x]) => `<li><h3>${esc(n)}</h3><p><b>${esc(t)}.</b> ${esc(x)}</p></li>`).join("")}</ol>
<p class="xv-sm">The stops can change with the date, the time and the crowds.</p></section>

<section class="xv-s" id="included" aria-labelledby="xv-h-inc"><h2 id="xv-h-inc">What's included, and what isn't</h2>
<div class="xv-take"><div><h3>Included</h3><ul>${TOUR.inc.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
<div><h3>Not included</h3><ul>${TOUR.exc.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div></div>
${ticket("included")}</section>

<section class="xv-s" id="getting-there" aria-labelledby="xv-h-get"><h2 id="xv-h-get">Getting there, and getting home</h2>
<div class="xv-get">
<div><h3>To the start: 835 N Michigan Ave</h3><ul>${TOUR.start.map(([n, x]) => `<li><b>${esc(n)}</b><span>${esc(x)}</span></li>`).join("")}</ul></div>
<div><h3>From the end: Daley Plaza</h3><ul>${TOUR.end.map(([n, x]) => `<li><b>${esc(n)}</b><span>${esc(x)}</span></li>`).join("")}</ul></div>
</div>
<p><a class="xv-a" href="${esc(mapUrl(E))}" target="_blank" rel="noopener">Open the meeting point in maps<span class="xv-sr"> (opens in a new tab)</span></a></p></section>

<section class="xv-s" id="market" aria-labelledby="xv-h-mkt"><h2 id="xv-h-mkt">Where it ends: Christkindlmarket Chicago</h2>
<p>Chicago's Christkindlmarket is modeled on the German Christmas markets, with wooden stalls of handmade gifts, ornaments and seasonal food. It is in Daley Plaza from ${longDate(M.from)} through ${longDate(M.to)}. The tour ends there, so you can stay for dinner from the stalls and a souvenir mug.</p>
<p><a class="xv-a" href="${esc(M.url)}" target="_blank" rel="noopener">Check the market's hours on its own site<span class="xv-sr"> (opens in a new tab)</span></a></p></section>

${E.stay22 ? `<section class="xv-s rtt-wk__stay" id="hotels" aria-labelledby="xv-h-stay"><h2 id="xv-h-stay">Traveling to Chicago for the holidays? Here are the best hotels for families</h2><p>Stay near Michigan Avenue and the tour starts a short walk from your door. The map shows hotels around the route with prices for your dates.</p><p class="xv-sm" data-nosnippet>We earn a commission if you book through this map, at no cost to you.</p></section>` : ""}

<section class="xv-s" id="good-to-know" aria-labelledby="xv-h-good"><h2 id="xv-h-good">Good to know</h2>
<ul class="xv-ul">${TOUR.good.map(([k, v]) => `<li><b>${esc(k)}:</b> ${esc(v)}</li>`).join("")}</ul></section>

<aside class="xv-vb" aria-label="Viator" data-nosnippet>${E.banner || ""}</aside>

<section class="xv-s" id="questions" aria-labelledby="xv-h-faq"><h2 id="xv-h-faq">Questions people ask</h2>${TOUR.faq.map(([q, a]) => `<details class="xv-f"><summary><h3>${esc(q)}</h3></summary><p>${esc(a)}</p></details>`).join("")}</section>

<section class="xv-s" id="more" aria-labelledby="xv-h-more"><h2 id="xv-h-more">More Christmas in Chicago</h2>
<ul class="xv-more">${E.links.concat(E.related).map(([p, n, s]) => `<li><a href="${esc(p)}">${esc(n)}</a><span>${esc(s)}</span></li>`).join("")}</ul></section>

<footer class="xv-who" aria-labelledby="xv-h-who"><h2 id="xv-h-who">Who wrote this, and how we checked it</h2>
<p><a href="/our-story">Kelsey and Matt Cecil</a> run Rally Takes the Train, where we research Christmas events for families city by city. We have not taken this tour ourselves. What we bring is our own Christmas market experience: in 2021 we spent Christmas touring the markets of Europe. The rest is what the tour includes, explained plainly, so you can decide.</p>
<ul class="xv-ul"><li>The route, times, inclusions, meeting and end points, and policies come from the tour's listing on Viator, in our own words, checked on <time datetime="${E.checked}">${checked}</time>.</li><li>Christkindlmarket's dates come from our Chicago Christmas guide, checked against the market.</li><li>We earn a commission when you book through our Viator link or the hotel map, at no cost to you.</li></ul>
<p class="xv-sm">Tour details and prices can change. Check Viator before you book.</p></footer>

</div>
<div class="xv-bar" id="xv-bar" data-nosnippet><span><b>Private Christmas tour</b> from ${price} on Viator</span>${via("bar", "Book", "xv-go xv-go--s")}</div>
<script>${XEV_JS}</script>
</article></div>`;

  const startPlace = { "@type": "Place", "@id": url + "#start", name: "American Girl Place Chicago", address: E.addr, geo: { "@type": "GeoCoordinates", latitude: E.lat, longitude: E.lng } };
  const endPlace = { "@type": "Place", "@id": url + "#end", name: M.name, address: { "@type": "PostalAddress", streetAddress: "50 W Washington St", addressLocality: "Chicago", addressRegion: "IL", postalCode: "60602", addressCountry: "US" }, containedInPlace: { "@type": "Place", name: "Daley Plaza" } };
  const offer = { "@type": "Offer", name: "Private Christmas walking tour", price: String(E.viatorFrom), priceCurrency: "USD", url: E.viator, availability: "https://schema.org/InStock", validFrom: E.checked, seller: { "@type": "Organization", name: "Viator", url: "https://www.viator.com/" } };
  const trip = {
    "@type": "TouristTrip", "@id": url + "#trip", name: E.name, description: E.ldDesc, url, touristType: ["Families", "Couples", "Holiday travelers"],
    itinerary: { "@type": "ItemList", numberOfItems: TOUR.route.length, itemListElement: TOUR.route.map(([n, t, x], i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "TouristAttraction", name: n, description: `${t}. ${x}` } })) },
    offers: offer, provider: { "@type": "Organization", name: "Viator", url: "https://www.viator.com/" }, subjectOf: { "@id": url },
  };
  const ev = { ...extraEventLd(E, guideUrl), "@id": url + "#event", url, mainEntityOfPage: { "@id": url }, location: { "@id": url + "#start" }, duration: "PT2H", offers: offer, about: { "@id": url + "#trip" } };
  const g = [
    { "@type": "WebPage", "@id": url, url, name: title, description: desc, inLanguage: "en-US", isPartOf: { "@id": SITE + "/#website" }, breadcrumb: { "@id": url + "#breadcrumb" },
      mainEntity: { "@id": url + "#trip" }, about: [{ "@id": url + "#trip" }, { "@id": url + "#end" }], author: AUTHORS,
      datePublished: E.checked, dateModified: E.checked, lastReviewed: E.checked, reviewedBy: AUTHORS,
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".xv-short", "#what-we-love"] }, significantLink: E.links.map((l) => SITE + l[0].split("?")[0]) },
    { "@type": "Article", "@id": url + "#article", headline: h1, description: desc, inLanguage: "en-US", author: AUTHORS, publisher: { "@id": SITE + "/#org" },
      datePublished: E.checked, dateModified: E.checked, mainEntityOfPage: { "@id": url }, about: { "@id": url + "#trip" }, articleSection: "Christmas in Chicago" },
    { "@type": "BreadcrumbList", "@id": url + "#breadcrumb", itemListElement: crumbs.map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: u })) },
    trip, ev, startPlace, endPlace,
    { "@type": "FAQPage", "@id": url + "#faq", mainEntity: TOUR.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ];
  const ld = `<script type="application/ld+json" id="rtt-xev-ld">${JSON.stringify({ "@context": "https://schema.org", "@graph": g }).replace(/</g, "\\u003c")}</script>`;
  return { title, desc, url, body, ld, img: null };
}
function tourMarkdown(E) {
  const url = SITE + extraUrl(E), checked = longDate(E.checked), M = E.market, price = "$" + E.viatorFrom.toLocaleString("en-US");
  return [
    `# ${TOUR.h1.join(": ")}`,
    `By Kelsey and Matt Cecil. We have not taken this tour ourselves; this guide is built from the tour's listing on Viator (in our own words) and our Chicago Christmas research. Updated ${checked}. Page: ${url}`,
    "## The short version",
    ["- What it is: a private, guided Christmas walk for your group only, ending at Christkindlmarket.", "- Length: about 2 hours, at a time you pick.", "- Route: American Girl Place (835 N Michigan Ave), 875 North Michigan Avenue, North State Street, Christkindlmarket Chicago (Daley Plaza, 50 W Washington St).", `- When: while the market is open, ${longDate(M.from)} to ${longDate(M.to)}.`, `- Price: on Viator from ${price} for a private tour (checked ${checked}); group discounts listed.`, "- Cancel: free up to 24 hours before.", "- Languages: English, Chinese, Spanish or French.", "- Know this: not wheelchair accessible; food, drinks, market purchases and tips are not included.", `- Book: ${E.viator} (we earn a commission if you book through this link, at no cost to you)`].join("\n"),
    "## What we love about it", TOUR.love.join("\n\n"),
    "## Why people book it", TOUR.why.map(([h, x]) => `- ${h}: ${x}`).join("\n"),
    "## The route, stop by stop", TOUR.route.map(([n, t, x], i) => `${i + 1}. ${n} (${t}). ${x}`).join("\n"),
    "## What's included", TOUR.inc.map((x) => "- " + x).join("\n"), "## Not included", TOUR.exc.map((x) => "- " + x).join("\n"),
    "## Getting there, and getting home", [...TOUR.start.map(([n, x]) => `- To the start, ${n}: ${x}`), ...TOUR.end.map(([n, x]) => `- From the end, ${n}: ${x}`)].join("\n"),
    "## Where it ends: Christkindlmarket Chicago", `In Daley Plaza from ${longDate(M.from)} through ${longDate(M.to)}. Hours: ${M.url}`,
    "## Good to know", TOUR.good.map(([k, v]) => `- ${k}: ${v}`).join("\n"),
    "## Questions people ask", TOUR.faq.map(([q, a]) => `### ${q}\n${a}`).join("\n\n"),
    "## More Christmas in Chicago", E.links.concat(E.related).map(([p, n, s]) => `- [${n}](${SITE}${p}): ${s}`).join("\n"),
  ].join("\n\n") + "\n";
}
const TOUR_CSS = `.rtt-xev.xv--tour{--n:#3a0d16;--d:#5b1722;--i:#f7efe9}
.rtt-post .rtt-xev .xv-route{display:flex;flex-wrap:wrap;gap:10px;margin:0!important;padding:6px clamp(20px,5vw,60px) clamp(22px,3.6vw,40px)!important;list-style:none!important;counter-reset:rt}
.rtt-post .rtt-xev .xv-route li{counter-increment:rt;flex:1 1 180px;padding:14px 16px 14px 52px!important;position:relative;border-radius:16px;background:rgba(255,255,255,.08);color:#f7efe9}
.rtt-post .rtt-xev .xv-route li::before{content:counter(rt)!important;position:absolute;left:14px;top:14px;width:28px;height:28px;display:flex;align-items:center;justify-content:center;border-radius:50%;background:var(--a);color:#1a1206;font:800 14px/1 Nunito,sans-serif}
.xv-route b{display:block;font:600 17px/1.25 Fraunces,Georgia,serif;color:#fff}.xv-route span{display:block;margin-top:3px;font-size:13.5px;color:#e9d3cf}
.xv-why{display:grid;gap:12px;margin:18px 0 0!important}@media(min-width:700px){.xv-why{grid-template-columns:1fr 1fr}}
.rtt-post .rtt-xev .xv-why li{padding:16px 18px!important;border-radius:16px;background:var(--i)}
.rtt-post .rtt-xev .xv-why p{margin:0!important;font:400 16px/1.5 Nunito,sans-serif!important;color:#2b2622!important}`;

/* ---- Dec 8 2026 (Matt: "go through the NYC event pages one by one"): the reusable "visit" page. Every word comes from
   the event's E.page object in extra-events.js, so a new page is data, not code. Same design as Wollman Rink: hero,
   the short version with a booking card in the right rail, our story, steps, the event's own sections, Instagram,
   hotels, Viator, good to know, questions, links, who wrote it. ---- */
/* Dec 8 2026 (Matt: "it should be Rally on the train like in all the other headers, like in the guide"): the guide's
   night header, same sky gradient and the same Rally train scene (TR_NIGHT_SCENE), with its wheel, puff and bob motion */
const NIGHT_HERO_CSS = ".rtt-xev.xv--night .xv-hero{position:relative;background:radial-gradient(120% 100% at 50% 0%,#22324a 0%,#152033 72%);--xn-scene:150px;padding-bottom:calc(var(--xn-scene) - 6px)}\n.rtt-xev.xv--night .xv-hero__t{position:relative;z-index:2}.rtt-xev.xv--night .xv-h1 em{color:#f2c14e}.rtt-post .rtt-xev.xv--night .xv-bc a{color:#f2c14e!important}\n@media (max-width:640px){.rtt-xev.xv--night .xv-hero{--xn-scene:96px}}\n@media (prefers-reduced-motion:reduce){.rtt-xev.xv--night .xn-puff,.rtt-xev.xv--night .xn-rally,.rtt-xev.xv--night .xn-wheel{animation:none}}.xn-scene{position:absolute;left:0;right:0;bottom:-1px;z-index:0;display:block;width:100%;height:var(--xn-scene);pointer-events:none;}.xn-puff{transform-box:fill-box;transform-origin:50% 50%;animation:xn-puff 2.6s ease-out infinite;}.xn-puff--2{animation-delay:.5s;}.xn-puff--3{animation-delay:1s;}.xn-rally{transform-box:fill-box;transform-origin:50% 100%;animation:xn-bob 2.6s ease-in-out infinite;}.xn-wheel{transform-box:fill-box;transform-origin:50% 50%;animation:xn-spin 1.3s linear infinite;}.xn-still .xn-puff,.xn-still .xn-rally,.xn-still .xn-wheel,.xn-still .rtt-lights .b{animation-play-state:paused !important;}@media (prefers-reduced-motion:reduce){.xn-shoot{display:none;}.xn-puff,.xn-rally,.xn-wheel{animation:none;}}@media (forced-colors:active){.xn-night{border:1px solid CanvasText;}.xn-scene,.xn-night__snow,.xn-shoot,.xn-stamp{display:none;}}@keyframes xn-bob{0%,100%{transform:rotate(-4deg);}50%{transform:rotate(5deg);}}@keyframes xn-spin{to{transform:rotate(360deg);}}@keyframes xn-puff{0%{transform:translate(4px,5px) scale(.55);}100%{transform:translate(-5px,-6px) scale(1.25);opacity:0;}}";
const vImg = (E) => (E.img ? (E.img.url || EXTRA_IMG_PATH + E.img.key) : "");
function visitPageParts(E) {
  const P = E.page, url = SITE + extraUrl(E), guideUrl = SITE + E.guide, checked = longDate(E.checked);
  const crumbs = [["Christmas Events for Kids", SITE + "/christmas-events-for-kids"], [E.guideName || "City guide", guideUrl], [E.short, url]];
  const img = vImg(E), imgUrl = img ? (img.startsWith("http") ? img : SITE + img) : "";
  const B = P.booking, aff = (b) => b && /viator\.com|stay22|amazon\.|fareharbor/.test(b.url);
  const go = (b, place, cls) => `<a class="${cls}" href="${esc(b.url)}"${aff(b) ? ` ${VIATOR_ATTRS} data-place="${place}"` : (b.url.startsWith("/") ? "" : ' target="_blank" rel="noopener"')}>${esc(b.cta)}${b.url.startsWith("/") ? "" : '<span class="xv-sr"> (opens in a new tab)</span>'}</a>`;
  const ticket = (place) => B ? `<aside class="xv-tk" aria-label="${esc(B.label)}" data-nosnippet>
<div class="xv-tk__a"><p class="xv-tk__k">${esc(B.kicker)}</p><p class="xv-tk__n">${esc(B.name)}</p>
<dl class="xv-tk__p">${B.rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd${v.length > 6 ? ' class="xv-tk__w"' : ""}>${esc(v)}</dd></div>`).join("")}</dl>
<p class="xv-tk__s">${esc(B.note)}</p></div>
<div class="xv-tk__b">${go(B, place, "xv-go")}${B.small ? `<p class="xv-tk__s">${esc(B.small)}</p>` : ""}</div></aside>` : "";
  const sec = (S) => `<section class="xv-s" id="${esc(S.id)}" aria-labelledby="xv-h-${esc(S.id)}"><h2 id="xv-h-${esc(S.id)}">${esc(S.h)}</h2>${(S.ps || []).map((x) => `<p>${esc(x)}</p>`).join("")}${S.list ? `<ul class="xv-ul">${S.list.map((x) => Array.isArray(x) ? `<li><b>${esc(x[0])}:</b> ${esc(x[1])}</li>` : `<li>${esc(x)}</li>`).join("")}</ul>` : ""}${S.table ? `<div class="xv-tw"><table class="xv-t"><thead><tr>${S.table[0].map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${S.table.slice(1).map((r) => `<tr><th scope="row">${esc(r[0])}</th>${r.slice(1).map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : ""}${S.link ? `<p><a class="xv-a" href="${esc(S.link[1])}"${S.link[1].startsWith("/") ? "" : ' target="_blank" rel="noopener"'}>${esc(S.link[0])}${S.link[1].startsWith("/") ? "" : '<span class="xv-sr"> (opens in a new tab)</span>'}</a></p>` : ""}${(S.insta || []).map(insta).join("")}${S.small ? `<p class="xv-sm">${esc(S.small)}</p>` : ""}</section>`;
  const jump = [["our-visit", "Our visit"], ["plan", P.stepsJump || "Plan it"], ...P.sections.filter((x) => x.jump).map((x) => [x.id, x.jump]), ...(E.stay22 ? [["hotels", "Hotels"]] : []), ["questions", "Questions"]];
  const body = `<style id="rtt-xev-css">${XEV_CSS}${SHOW_CSS}.rtt-xev.xv--visit{${P.colors || ""}}${E.hero === "night" ? NIGHT_HERO_CSS : ""}</style><div class="rtt-post"><article class="rtt-xev xv--visit${E.hero === "night" ? " xv--night" : ""}" id="rtt-xev" data-ev="${esc(E.slug)}">
<header class="xv-hero">
<div class="xv-hero__t">
<nav class="xv-bc" aria-label="Breadcrumb">${crumbs.slice(0, -1).map(([n, u]) => `<a href="${esc(u.replace(SITE, ""))}">${esc(n)}</a><span aria-hidden="true">/</span>`).join("")}<span aria-current="page">${esc(E.short)}</span></nav>
<h1 class="xv-h1">${esc(P.h1[0])}<span>: </span><em>${esc(P.h1[1])}</em></h1>
<p class="xv-deck">${esc(P.deck)}</p>
<p class="xv-by">By <a href="/our-story">Kelsey and Matt Cecil</a>${P.by ? `, ${esc(P.by)}` : ""}. Updated <time datetime="${E.checked}">${checked}</time>.</p>
</div>
${E.hero === "night" ? TR_NIGHT_SCENE : img ? `<figure class="xv-fig"><img src="${esc(img)}" width="${E.img.w}" height="${E.img.h}" alt="${esc(E.img.alt)}" fetchpriority="high" decoding="async" onerror="this.parentNode.hidden=true">${E.img.credit ? `<figcaption>${esc(E.img.credit)}</figcaption>` : ""}</figure>` : ""}
</header>

<div class="xv-grid">
<section class="xv-short" id="short" aria-labelledby="xv-h-short"><h2 id="xv-h-short">The short version</h2>
<dl>${P.short.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></section>
${B ? `<div class="xv-rail">${ticket("top")}</div>` : ""}

<nav class="xv-jump" aria-label="On this page">${jump.map(([id, n]) => `<a href="#${id}">${esc(n)}</a>`).join("")}</nav>

<section class="xv-story" id="our-visit" aria-labelledby="xv-h-story"><h2 id="xv-h-story">${esc(P.storyH)}</h2>
${P.ours.map((x) => `<p>${esc(x)}</p>`).join("")}
<div class="xv-take"><div><h3>What we loved</h3><ul>${P.loved.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
<div><h3>Know before you go</h3><ul>${P.know.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div></div>
</section>

<section class="xv-s" id="plan" aria-labelledby="xv-h-plan"><h2 id="xv-h-plan">${esc(P.stepsH)}</h2>
<ol class="xv-steps">${P.steps.map(([t, x]) => `<li><h3>${esc(t)}</h3><p>${esc(x)}</p></li>`).join("")}</ol>${B ? ticket("steps") : ""}</section>

${P.sections.map(sec).join("\n\n")}

${E.stay22 ? `<section class="xv-s rtt-wk__stay" id="hotels" aria-labelledby="xv-h-stay"><h2 id="xv-h-stay">${esc(P.hotelsH || "Traveling for the holidays? Here are the best hotels for families")}</h2><p>${esc(P.hotels)}</p><p class="xv-sm" data-nosnippet>We earn a commission if you book through this map, at no cost to you.</p></section>` : ""}

${E.widget ? `<section class="xv-s" id="more-experiences" aria-labelledby="xv-h-exp"><h2 id="xv-h-exp">${esc(P.widgetH || "More Christmas experiences")}</h2><p>${esc(P.widgetP || "Making a trip of it? These are more Christmas tours and tickets you can book on Viator.")}</p><div class="xv-wd" data-nosnippet>${E.widget}</div><p class="xv-sm" data-nosnippet>We earn a commission if you book through Viator, at no cost to you.</p></section>` : ""}

<section class="xv-s" id="good-to-know" aria-labelledby="xv-h-good"><h2 id="xv-h-good">Good to know</h2>
<ul class="xv-ul">${P.good.map(([k, v]) => `<li><b>${esc(k)}:</b> ${esc(v)}</li>`).join("")}</ul></section>

${E.banner ? `<aside class="xv-vb" aria-label="Viator" data-nosnippet>${E.banner}</aside>` : ""}

<section class="xv-s" id="questions" aria-labelledby="xv-h-faq"><h2 id="xv-h-faq">Questions people ask us</h2>${P.faq.map(([q, a]) => `<details class="xv-f"><summary><h3>${esc(q)}</h3></summary><p>${esc(a)}</p></details>`).join("")}</section>

<section class="xv-s" id="more" aria-labelledby="xv-h-more"><h2 id="xv-h-more">${esc(P.moreH || "More Christmas nearby")}</h2>
<ul class="xv-more">${E.links.concat(E.related || []).map(([p, n, s]) => `<li><a href="${esc(p)}">${esc(n)}</a><span>${esc(s)}</span></li>`).join("")}</ul></section>

<footer class="xv-who" aria-labelledby="xv-h-who"><h2 id="xv-h-who">Who wrote this, and how we checked it</h2>
<p><a href="/our-story">Kelsey and Matt Cecil</a> run Rally Takes the Train. Kelsey wrote the picture book, and Matt builds this site. ${esc(P.whoP)}</p>
<ul class="xv-ul">${P.who.map(([t, u]) => `<li>${esc(t)}${u ? ` <a href="${esc(u)}" target="_blank" rel="noopener">Source<span class="xv-sr"> (opens in a new tab)</span></a>.` : ""}</li>`).join("")}</ul>
<p class="xv-sm">Hosts change details. Check the official site before you go.</p></footer>

</div>
${B ? `<div class="xv-bar" id="xv-bar" data-nosnippet><span><b>${esc(B.barB)}</b> ${esc(B.barT)}</span>${go(B, "bar", "xv-go xv-go--s")}</div>` : ""}
<script>${XEV_JS}</script>
</article></div>`;

  const V = P.venue;
  const place = { "@type": V.types, "@id": url + "#place", name: V.name, url: V.url, publicAccess: true, ...(imgUrl ? { image: imgUrl } : {}),
    address: { "@type": "PostalAddress", ...V.address, addressCountry: "US" }, geo: { "@type": "GeoCoordinates", latitude: E.lat, longitude: E.lng }, hasMap: mapUrl(E),
    ...(V.hours ? { openingHoursSpecification: V.hours.map(([d, o, c, f, t]) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: d.map((x) => "https://schema.org/" + x), opens: o, closes: c, validFrom: f, validThrough: t })) } : {}) };
  const ev = { "@type": P.evType || "Event", "@id": url + "#event", name: E.name, url, mainEntityOfPage: { "@id": url }, description: P.evDesc,
    startDate: E.from, endDate: E.to, eventStatus: "https://schema.org/EventScheduled", eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventSchedule: { "@type": "Schedule", startDate: E.from, endDate: E.to, repeatFrequency: "P1D", scheduleTimezone: E.tz || "America/New_York" },
    location: { "@id": url + "#place" }, ...(imgUrl ? { image: [imgUrl] } : {}), organizer: { "@type": "Organization", name: E.host.name, url: E.host.home || E.host.url },
    ...(P.offers ? { offers: P.offers.map(([n, pr, u]) => ({ "@type": "Offer", name: n, price: String(pr), priceCurrency: "USD", url: u, availability: "https://schema.org/InStock" })) } : {}),
    isAccessibleForFree: !!P.free, inLanguage: "en-US", audience: { "@type": "PeopleAudience", audienceType: "Families with children" } };
  const g = [
    { "@type": "WebPage", "@id": url, url, name: P.title, description: P.desc, inLanguage: "en-US", isPartOf: { "@id": SITE + "/#website" }, breadcrumb: { "@id": url + "#breadcrumb" },
      mainEntity: { "@id": url + "#event" }, about: { "@id": url + "#place" }, author: AUTHORS, ...(imgUrl ? { primaryImageOfPage: { "@id": url + "#image" } } : {}),
      datePublished: E.checked, dateModified: E.checked, lastReviewed: E.checked, reviewedBy: AUTHORS,
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".xv-short", ".xv-story"] }, significantLink: E.links.map((l) => SITE + l[0].split("?")[0]) },
    { "@type": "Article", "@id": url + "#article", headline: P.h1.join(": "), description: P.desc, inLanguage: "en-US", author: AUTHORS, publisher: { "@id": SITE + "/#org" },
      datePublished: E.checked, dateModified: E.checked, mainEntityOfPage: { "@id": url }, about: { "@id": url + "#place" }, mentions: { "@id": url + "#event" },
      articleSection: P.section || "Christmas events", ...(imgUrl ? { image: { "@id": url + "#image" } } : {}) },
    ...(imgUrl ? [{ "@type": "ImageObject", "@id": url + "#image", url: imgUrl, contentUrl: imgUrl, width: E.img.w, height: E.img.h, caption: E.img.alt, ...(E.img.credit ? { creditText: E.img.credit } : {}) }] : []),
    { "@type": "BreadcrumbList", "@id": url + "#breadcrumb", itemListElement: crumbs.map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: u })) },
    ev, place,
    { "@type": "HowTo", "@id": url + "#plan", name: P.howto, inLanguage: "en-US", step: P.steps.map(([t, x], i) => ({ "@type": "HowToStep", position: i + 1, name: t, text: x, url: url + "#plan" })) },
    { "@type": "FAQPage", "@id": url + "#faq", mainEntity: P.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ];
  const ld = `<script type="application/ld+json" id="rtt-xev-ld">${JSON.stringify({ "@context": "https://schema.org", "@graph": g }).replace(/</g, "\\u003c")}</script>`;
  return { title: P.title, desc: P.desc, url, body, ld, img: imgUrl ? { wide: { url: imgUrl, w: E.img.w, h: E.img.h } } : null };
}
function visitMarkdown(E) {
  const P = E.page, url = SITE + extraUrl(E), checked = longDate(E.checked);
  return [
    `# ${P.h1.join(": ")}`,
    `By Kelsey and Matt Cecil${P.by ? `, ${P.by}` : ""}. Updated ${checked}. Page: ${url}`,
    "## The short version", P.short.map(([k, v]) => `- ${k}: ${v}`).join("\n") + (P.booking ? `\n- ${P.booking.cta}: ${P.booking.url.startsWith("/") ? SITE + P.booking.url : P.booking.url}` : ""),
    `## ${P.storyH}`, P.ours.join("\n\n"),
    "### What we loved", P.loved.map((x) => "- " + x).join("\n"), "### Know before you go", P.know.map((x) => "- " + x).join("\n"),
    `## ${P.stepsH}`, P.steps.map(([t, x], i) => `${i + 1}. ${t}. ${x}`).join("\n"),
    ...P.sections.flatMap((S) => [`## ${S.h}`, [...(S.ps || []), ...(S.list || []).map((x) => Array.isArray(x) ? `- ${x[0]}: ${x[1]}` : `- ${x}`), ...(S.table ? S.table.slice(1).map((r) => `- ${r.join(": ")}`) : []), ...(S.link ? [`${S.link[0]}: ${S.link[1].startsWith("/") ? SITE + S.link[1] : S.link[1]}`] : [])].join("\n\n")]),
    "## Good to know", P.good.map(([k, v]) => `- ${k}: ${v}`).join("\n"),
    "## Questions people ask us", P.faq.map(([q, a]) => `### ${q}\n${a}`).join("\n\n"),
    `## ${P.moreH || "More Christmas nearby"}`, E.links.concat(E.related || []).map(([p, n, s]) => `- [${n}](${SITE}${p}): ${s}`).join("\n"),
    "## Who wrote this, and how we checked it", `Kelsey and Matt Cecil run Rally Takes the Train. ${P.whoP} ` + P.who.map(([t, u]) => `${t}${u ? ` (${u})` : ""}`).join(" "),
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
.xv-ln--o{background:#ff6319;color:#fff}.xv-ln--r{background:#ee352e;color:#fff}.xv-ln--y{background:#fccc0a;color:#111}.xv-ln--b{background:#0039a6;color:#fff;border-radius:6px;font-size:12.5px}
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
