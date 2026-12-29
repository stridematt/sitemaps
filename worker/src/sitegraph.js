/* What the site tells Google it is (Dec 29 2026, Matt: "remove the book schema from the home page as the main thing. I want
   this to surface when people are looking for trains and for this to be a train discovery platform, not a book author website").

   Squarespace's footer puts two blocks of structured data on every page: the site (#website) and a graph of the publisher
   (#org) with the whole book in it, two editions, the illustrator and five videos about the book. The Worker rewrites them
   on the way out:
   - every page: #website and #org are a train discovery platform for families, trains first, Christmas trains as one part;
   - every page but the book's own: the book is one short node, what the platform is based on, with its address /the-book;
   - the book's own pages (BOOK_PAGES): the whole book graph stays, so the book keeps its own place in search;
   - pages that carry their own older copy ("Official site of ... picture book", the museum pages): that copy comes off;
   - the home page: its WebPage node is about trains, and the links it calls significant are the train sections.
   Called by hnInject (headnav.js) on every page. Off switch: SITE_GRAPH_ON (Squarespace's own blocks are back).
   Test: test/sitegraph.test.mjs. */
import { HOME_TITLE, HOME_DESC } from "./hometrains.js";
export const SITE_GRAPH_ON = true;
const S = "https://www.rallytakesthetrain.com", id = (x) => ({ "@id": S + x }), wiki = (name, page) => ({ "@type": "Thing", name, sameAs: "https://en.wikipedia.org/wiki/" + page });
const BOOK_PAGES = /^\/(?:the-book|our-story|the-art|press|media-kit|wholesale(?:-pricing)?|corgi-childrens-book|dog-book-for-kids|train-books-for-toddlers|baby-shower-book-gift|first-birthday-book-gift|books-about-visiting-grandparents|for-classrooms|shop(?:\/.*)?)$/;
const ABOUT = "Rally Takes the Train is a free, family-run train discovery platform. Families use it to find train rides near them, visit real train museums and heritage railroads, and plan Amtrak trips with kids.";
const TOPICS = [wiki("Train rides", "Heritage_railway"), wiki("Train museums", "Railway_museum"), wiki("Amtrak trips with kids", "Amtrak"), wiki("Trains", "Train")];
const LOGO = { "@type": "ImageObject", url: S + "/img/book/image/upload/f_auto,q_auto/v1791351264/Untitled_design_2.png", width: 400, height: 200 };
const COVER = S + "/img/book/image/upload/f_auto,q_auto/v1791348614/Rally_Takes_The_Train.jpg";

export const WEBSITE = { "@type": "WebSite", ...id("/#website"), url: S + "/", name: "Rally Takes the Train", alternateName: "rallytakesthetrain.com",
  description: ABOUT, publisher: id("/#org"), inLanguage: "en-US", about: TOPICS,
  audience: { "@type": "PeopleAudience", audienceType: "Families with children" }, isBasedOn: id("/#book") };
export const ORG = { "@type": "OnlineBusiness", ...id("/#org"), name: "Rally Takes the Train", url: S + "/", logo: LOGO, image: COVER,
  description: ABOUT + " It was inspired by the picture book Rally Takes the Train by Kelsey Lizee Cecil.", slogan: "Real train experiences for families",
  knowsAbout: [...TOPICS, wiki("Christmas train rides", "Heritage_railway"), { "@type": "Thing", name: "Train trips with dogs" }, { "@type": "Thing", name: "Train lesson plans for kids" }],
  founder: [id("/#kelsey"), id("/#matt")], email: "kelsey@rallytakesthetrain.com",
  contactPoint: { "@type": "ContactPoint", contactType: "customer support", email: "kelsey@rallytakesthetrain.com", availableLanguage: "English" },
  // the platform's own Wikidata entry, apart from the book's (Q141744727), since Dec 29 2026
  sameAs: ["https://www.wikidata.org/wiki/Q143298257", "https://www.facebook.com/rallytakesthetrain", "https://www.instagram.com/rallytakesthetrain", "https://www.tiktok.com/@rallytakesthetrain", "https://www.youtube.com/@rallytakesthetrain", "https://www.threads.com/@rallytakesthetrain"],
  areaServed: { "@type": "Place", name: "Worldwide" }, publishingPrinciples: S + "/editorial-standards" };
const KELSEY = { "@type": "Person", ...id("/#kelsey"), name: "Kelsey Lizee Cecil", alternateName: "Kelsey Cecil", url: S + "/our-story", jobTitle: "Co-founder and author", worksFor: id("/#org"),
  sameAs: ["https://www.wikidata.org/wiki/Q141745341", "https://www.amazon.com/stores/author/B0BLKPR1XR"] };
const MATT = { "@type": "Person", ...id("/#matt"), name: "Matt Cecil", jobTitle: "Co-founder and CTO", worksFor: id("/#org") };
export const BOOK = { "@type": "Book", ...id("/#book"), name: "Rally Takes the Train", url: S + "/the-book", author: id("/#kelsey"), sameAs: "https://www.wikidata.org/wiki/Q141744727" };

// the home page's own node. "name" and "description" stay right after "url": homeHead (hometrains.js) finds them there
const HOME = (old) => ({ "@type": "WebPage", ...id("/#webpage"), url: S + "/", name: HOME_TITLE, description: HOME_DESC, isPartOf: id("/#website"), about: TOPICS, mainEntity: id("/#org"),
  primaryImageOfPage: { "@type": "ImageObject", url: COVER }, inLanguage: "en-US", datePublished: old.datePublished, dateModified: "2026-12-29", ...(old.speakable ? { speakable: old.speakable } : {}),
  significantLink: ["/train-museums", "/amtrak-routes-with-kids", "/train-trips-with-kids", "/dogs-on-trains", "/christmas-train-rides", "/halloween-train-rides", "/thanksgiving-train-rides", "/for-educators", "/the-book", "/our-story"].map((p) => S + p) });

const out = (g) => JSON.stringify({ "@context": "https://schema.org", "@graph": g }).replace(/</g, "\\u003c");
const PLATFORM = out([ORG, KELSEY, MATT, BOOK]), SITE_LD = out([WEBSITE]);
const is = (n, x) => !!n && n["@id"] === S + x;
const DEFINES = new RegExp(`"@type":"(?:WebSite|Organization|OnlineBusiness)","@id":"${S.replace(/\./g, "\\.")}/#(?:website|org)"`);

const BOOK_AT_HOME = new RegExp(`("@id":"${S}/#book","name":"[^"]*","url":")${S}/"`, "g");

/* The book's star rating is Amazon's (5.0 from 29), and Google's review rules do not allow ratings collected on another site
   in the markup, so it comes off the book's node on every page (Dec 29 2026, Matt). The words a visitor sees stay, and so do
   the published reviews (Reedsy, Kirkus) and any other product's own data. */
function noRating(js) {
  if (!js.includes('"aggregateRating"') || !js.includes('/#book"')) return js;
  let hit = false;
  const walk = (v) => Array.isArray(v) ? v.map(walk) : v && typeof v === "object"
    ? Object.fromEntries(Object.entries(v).filter(([k]) => !(k === "aggregateRating" && is(v, "/#book") && (hit = true))).map(([k, x]) => [k, walk(x)])) : v;
  try { const d = walk(JSON.parse(js)); return hit ? JSON.stringify(d).replace(/</g, "\\u003c") : js; } catch (e) { return js; }
}

export function siteGraph(html, path, on = SITE_GRAPH_ON) {
  const src = String(html || "");
  // only with Squarespace's footer graph on the page: it is what the new one replaces, and the second pass finds none
  if (!on || !src.includes("/#edition-paperback-amazon\"") || src.includes("<!--rtt-graph-->")) return src;
  const p = (path || "/").replace(/\/+$/, "") || "/", home = p === "/" || p === "/home", book = BOOK_PAGES.test(p);
  return src.replace(/(<script type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/g, (all, a, raw, z) => {
    const js = noRating(raw), m = a + js + z;
    const own = home && js.includes('"@id":"' + S + '/#webpage"');
    if (!own && !DEFINES.test(js)) return js.includes("/#book") ? m.replace(BOOK_AT_HOME, `$1${S}/the-book"`) : m;   // a "look inside the book" section on any page: the book's address is not the home page
    let g; try { g = JSON.parse(js)["@graph"]; } catch (e) { return m; }
    if (!Array.isArray(g)) return m;
    if (own) return a + out(g.map((n) => (is(n, "/#webpage") ? HOME(n) : n))) + z;
    if (g.some((n) => is(n, "/#edition-paperback-amazon")))   // the footer's graph
      return "<!--rtt-graph-->" + a + (book ? out(g.map((n) => is(n, "/#org") ? ORG : is(n, "/#kelsey") ? KELSEY : is(n, "/#matt") ? MATT : is(n, "/#book") ? { ...n, url: S + "/the-book", mainEntityOfPage: S + "/the-book" } : n)) : PLATFORM) + z;
    if (g.every((n) => is(n, "/#website") || is(n, "/#org"))) return a + SITE_LD + z;   // the footer's site block
    // a page's own older copy of the site, the publisher and the book: the footer says it once
    return a + out(g.filter((n) => !(is(n, "/#website") || is(n, "/#org") || (!book && is(n, "/#book") && !n.offers)))) + z;
  });
}
