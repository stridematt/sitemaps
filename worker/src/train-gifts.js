// /best-train-gifts-for-kids: every kind of train gift, printed at the edge from the train_gifts tables (D1 rally-events),
// with today's Amazon photo, price and stock from the Creators API.
//
// Dec 29 2026 (Matt: "change /best-christmas-gifts-for-kids to /best-train-gifts-for-kids ... keep the best christmas gift
// page so we can focus on it for next year ... build a database for train gifts ... all categories of train gifts
// integrated with the amazon creator api"). The Christmas page stays as it is. docs/train-gifts.md
//
//  - Data: train_gift_cats, train_gifts (gifts/trains/, built by build_sql.py). Nothing about price is stored there.
//  - Amazon data: gift_api_cache, kept warm every hour by the rally-gift-hub Worker (gift_watch, source "train").
//    A row past its expiry is never read, so an old price is never shown.
//  - A gift Amazon says is out of stock is left off the page and comes back by itself.
//  - Links go through /go/<ASIN> (rally-gift-hub), which adds the Associates tag and logs the click.
//  - Our own book never shows a price (Matt).
//  - Live prices never go into the structured data.
import { stripAds } from "./topstrip.js";

export const TG_PATH = "/best-train-gifts-for-kids";
// New pages stay out of Google until Matt reviews them (AGENTS.md rule 8). true: index it and list it in the sitemap.
export const TG_INDEXABLE = false;
export const TG_PATHS = new Set([TG_PATH, TG_PATH + "/", TG_PATH + ".md"]);
const SITE = "https://www.rallytakesthetrain.com";
const TAG = "rallytakesthe-20";
const BOOK = "B0BLJG8VKL";
const VERSION = "tg3";
const MIN_GIFTS = 20; // the list is about 40 (Dec 30 2026) and some will be out of stock; fewer than this means the tables are missing or broken, not that trains went out of style
const FIRST = 12;     // gifts shown in a section before "Show all"
const ART = "/img/book/image/fetch/f_auto,q_auto,c_limit,w_1500/https%3A%2F%2Fimages.squarespace-cdn.com%2Fcontent%2Fv1%2F6219161966192064132104f7%2F3bd0d064-2ab9-4f83-bda9-2819ad8db062%2FRally%2BTakes%2Bthe%2BTrain%2BHeader.png";

const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const ASIN_RE = /^[A-Z0-9]{10}$/;
const AMZ_IMG = /^https:\/\/(?:m\.media-amazon\.com|images-na\.ssl-images-amazon\.com)\//;
const timePT = (iso) => new Date(iso).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "America/Los_Angeles" });
const dayPT = (t) => new Date(t).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "America/Los_Angeles" });

// ---------- data ----------
const SQL_CATS = "SELECT key, name, h2, intro FROM train_gift_cats WHERE active = 1 ORDER BY sort";
const sqlGifts = (picks) => `SELECT g.asin, g.cat, g.name, g.brand, g.age_min, g.age_max, g.top_age, g.blurb, g.note, g.kelsey_note, ${picks ? "p.who, p.why, p.catch, " : ""}c.payload
  FROM train_gifts g ${picks ? "LEFT JOIN train_gift_picks p ON p.asin = g.asin " : ""}LEFT JOIN gift_api_cache c ON c.cache_key = 'a:' || g.asin AND c.expires_at > datetime('now')
  WHERE g.active = 1 ORDER BY g.sort`;

export async function tgLoad(db) {
  // The Worker deploys before Matt loads the SQL: until train_gift_picks exists, print the page without it.
  const run = (picks) => db.batch([db.prepare(SQL_CATS), db.prepare(sqlGifts(picks))]);
  let R;
  try { R = await run(true); } catch (e) { if (!/no such table/i.test(String(e && e.message))) throw e; R = await run(false); }
  const [c, g] = R;
  return { cats: c.results || [], gifts: g.results || [] };
}

export function tgModel(D, now = Date.now()) {
  const gifts = [];
  let out = 0, live = 0;
  for (const r of D.gifts) {
    if (!ASIN_RE.test(r.asin)) continue;
    let d = null;
    try { d = r.payload ? JSON.parse(r.payload) : null; } catch (e) {}
    const own = r.asin === BOOK;
    if (d && d.inStock === false && !own) { out++; continue; }
    const priced = !own && d && d.price && typeof d.amount === "number";
    if (priced) live++;
    gifts.push({ ...r, own, payload: undefined,
      img: d && AMZ_IMG.test(d.image || "") ? d.image : null,
      price: priced ? d.price : null, amount: priced ? d.amount : null,
      was: priced && d.was ? d.was : null, save: priced && d.savePct ? d.savePct : null, asOf: priced ? d.asOf : null });
  }
  const cats = D.cats.map((c) => ({ ...c, items: gifts.filter((g) => g.cat === c.key) })).filter((c) => c.items.length);
  const shown = cats.flatMap((c) => c.items);
  // The first pick for each age: the one marked in the table, or the next gift in stock for that age.
  const board = [], used = new Set();
  for (let a = 1; a <= 10; a++) {
    const fits = (g) => !g.own && !used.has(g.asin) && g.age_min <= a && g.age_max >= a;
    const p = shown.find((g) => g.top_age === a && fits(g)) || shown.find((g) => g.img && g.age_min === a && fits(g)) || shown.find(fits);
    if (p) { used.add(p.asin); board.push({ age: a, g: p }); }
  }
  return { cats, shown, board, out, live, now };
}

export const agesText = (g) => g.age_max >= 99 ? `Ages ${g.age_min} and up` : g.age_min === g.age_max ? `Age ${g.age_min}` : `Ages ${g.age_min} to ${g.age_max}`;

// "Lionel" + "Lionel Thomas Battery Train Set" is one Lionel, not two.
export const fullName = (g) => !g.brand || g.own || g.name.toLowerCase().startsWith(g.brand.toLowerCase()) ? g.name : `${g.brand} ${g.name}`;

// ---------- words ----------
export const tgTitle = () => "Best Train Gifts for Kids: Picks for Every Age and Budget";
export const tgDesc = (M) => `${M.shown.length} train gifts for kids, each with who it is for, why we chose it and the catch. Filter by age and price, with today's Amazon prices.`;

export function tgFaq(M) {
  const top = (a) => { const b = M.board.find((x) => x.age === a); return b ? fullName(b.g) : null; };
  const two = top(2), three = top(3), five = top(5);
  return [
    ["What is the best train gift for a 2 year old?", `${two ? `Our first pick is the ${two}. ` : ""}At 2, look for big pieces, a short loop and no small parts. Wooden trains and DUPLO both work, and both can grow later. The age on the box is the one to follow.`],
    ["What is the best train gift for a 3 year old?", `${three ? `Our first pick is the ${three}. ` : ""}Three is when most wooden train sets start, so there is a lot to choose from. A small set plus one extra, like a tunnel or a battery engine, usually gets more play than one huge set.`],
    ["Do BRIO, Thomas and Melissa & Doug wooden trains work together?", "The wooden track does. BRIO, Thomas Wooden Railway, Melissa & Doug, Hape and most store brand wooden sets share the same track size and magnet couplers. The motorized plastic Thomas engines run on their own plastic track, so check whether a Thomas set says Wooden Railway or Motorized."],
    ["What age is right for an electric train set?", `Battery sets made for kids start around 3 or 4.${five ? ` For a 5 year old, our first pick is the ${five}.` : ""} Scale model trains that plug into the wall, such as HO and N scale, are rated 14 and up by most makers, and younger kids should run them with a grown-up.`],
    ["What do you give a child who already has every train?", "Give what the trains need. More track, a bridge, a tunnel or a building is used the same day. After that, try a train book, a floor puzzle, a conductor's hat, or a real train ride with a toy version of that train to hold on the way."],
    ["What is a good train gift under $25?", "Most of the books, the whistle, the conductor set and the water coloring pad are usually under $25. Set the price filter at the top of this page to see what is under $25 on Amazon today."],
    ["Which train gifts are good for a real train trip?", "Pick things that are quiet and have no small pieces to lose: a water coloring pad or a favorite book. A toy Amtrak train is a nice one to open at the station."],
    ["How were these train gifts chosen?", "We started with more than 170 train gifts on Amazon that were rated above 4 stars and in stock, and checked them against U.S. toy recalls. Then we cut the list to the ones where we could say who it is for, why we would choose it over the others and what is annoying about it. Those notes come from comparing the listings. We have not tested every item, so read the recent reviews before you buy. A few carry a note from Kelsey, who wrote Rally Takes the Train."],
  ];
}

const TRACKS = [
  ["Wooden railway", "BRIO, Thomas Wooden Railway, Melissa & Doug, Hape, Tiny Land", "Each other. Wooden track is the easy one to mix.", "2 to 7"],
  ["LEGO DUPLO", "DUPLO trains and track", "DUPLO only", "18 months to 5"],
  ["LEGO City", "LEGO City trains and track", "LEGO City only, not DUPLO", "6 and up"],
  ["Motorized Thomas", "Fisher-Price plastic track sets", "The same plastic track line, not wooden track", "3 to 6"],
  ["Lionel battery sets", "Lionel Ready-to-Play sets", "Other Ready-to-Play track, not O gauge FasTrack", "4 and up"],
  ["HO scale", "Bachmann and most model brands", "HO track of the same type", "14 and up"],
  ["N scale", "Kato, Bachmann", "N track of the same type. About half the size of HO", "14 and up"],
];

const NEXT = [
  ["/train-museums?show=rides#find", "Find a real train ride", "Train rides and museums near you, on one map"],
  ["/amtrak-routes-with-kids", "Amtrak with kids", "Every route, with what kids see out the window"],
  ["/dogs-on-trains", "Dogs on trains", "Which trains let the family dog come too"],
  ["/coloring-pages", "Free train coloring pages", "Print a few to tuck in with the gift"],
  ["/the-book", "Rally Takes the Train", "The corgi and the train ride that started all this"],
  ["/best-christmas-gifts-for-kids", "Christmas gifts for kids", "Our Christmas list, by age, from 1 to 10"],
];

// ---------- HTML ----------
const TRAIN = '<svg viewBox="0 0 48 48" width="56" height="56" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 32V18h12v14M20 24h16a5 5 0 0 1 5 5v3H8M27 24v-8h7v8M11 18v-4h12"/><circle cx="14" cy="35" r="4"/><circle cx="26" cy="35" r="4"/><circle cx="36" cy="35" r="4"/></svg>';
const go = (g, src) => `/go/${g.asin}?src=${src || "hub"}`;
const link = (g, sec, cls, inner, extra = "") => `<a class="${cls}" href="${go(g)}" target="_blank" rel="sponsored nofollow noopener" data-tg="${g.asin}" data-sec="${sec}"${extra}>${inner}</a>`;
const photo = (g, eager) => g.img ? `<img src="${esc(g.img)}" alt="${esc(fullName(g))}" width="300" height="300" ${eager ? 'fetchpriority="low"' : 'loading="lazy"'} decoding="async">` : `<span class="tg-noimg">${TRAIN}</span>`;
const priceHtml = (g) => g.price
  ? `<p class="tg-price"><b>${esc(g.price)}</b>${g.was ? ` <s><span class="tg-sr">List price </span>${esc(g.was)}</s>` : ""}${g.save ? ` <em>Save ${g.save}%</em>` : ""}<small>Amazon price at ${esc(timePT(g.asOf))} PT</small></p>`
  : "";
const cta = (g) => g.own ? "See the book on Amazon" : g.price ? "Get it on Amazon" : "See price on Amazon";

export function cardHtml(g) {
  const t = fullName(g);
  return `<li data-a0="${g.age_min}" data-a1="${g.age_max}" data-p="${g.amount == null ? "" : g.amount}" data-q="${esc([t, g.blurb, g.who, g.why].filter(Boolean).join(" ").toLowerCase())}"><article class="tg-card" id="g-${g.asin}">
${link(g, g.cat, "tg-img", photo(g), ' tabindex="-1" aria-hidden="true"')}
<div class="tg-body">${g.brand ? `<p class="tg-brand">${g.own ? "By " : ""}${esc(g.brand)}</p>` : ""}<h3>${esc(g.name)}</h3>
<p class="tg-ages">${agesText(g)}</p>${priceHtml(g)}
<p class="tg-blurb">${esc(g.blurb)}</p>${g.who ? `<dl class="tg-why"><div><dt>Who it is for</dt><dd>${esc(g.who)}</dd></div><div><dt>Why this one</dt><dd>${esc(g.why)}</dd></div><div><dt>The catch</dt><dd>${esc(g.catch)}</dd></div></dl>` : ""}${g.kelsey_note ? `<p class="tg-kel"><b>Kelsey says</b> ${esc(g.kelsey_note)}</p>` : ""}${g.note && !g.who ? `<p class="tg-note"><b>Good to know</b> ${esc(g.note)}</p>` : ""}
<div class="tg-acts">${link(g, g.cat, "tg-buy", `${cta(g)}<span class="tg-sr">: ${esc(t)} (opens in a new tab)</span>`)}<button type="button" class="tg-save" aria-pressed="false" data-save="${g.asin}" data-t="${esc(t)}" data-a="${Math.max(1, Math.min(10, g.age_min))}"><span data-l>Add to list</span><span class="tg-sr">: ${esc(t)}</span></button></div></div></article></li>`;
}

function section(c) {
  const n = c.items.length;
  return `<section class="tg-s" id="${c.key}" aria-labelledby="h-${c.key}" data-cat="${c.key}"><h2 id="h-${c.key}">${esc(c.h2)}</h2><p class="tg-intro">${esc(c.intro)}</p>
<ul class="tg-grid" data-first="${FIRST}">${c.items.map(cardHtml).join("")}</ul>${n > FIRST ? `<button type="button" class="tg-all" data-all aria-expanded="false">Show all ${n} in ${esc(c.name.toLowerCase().replace(/^lego/, "LEGO").replace(/thomas/, "Thomas"))}</button>` : ""}</section>`;
}

export function tgBody(M) {
  const n = M.shown.length, qa = tgFaq(M);
  const chip = (attr, v, t, on) => `<button type="button" class="tg-chip" data-${attr}="${v}" aria-pressed="${on ? "true" : "false"}">${t}</button>`;
  return `<article class="rtt-post"><style id="tg-css">${CSS}</style><div class="tg" id="tg">
<nav class="tg-bc" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">Train gifts for kids</span></nav>
<header class="tg-hero"><div class="tg-art"><img src="${ART}" alt="Watercolor painting of Rally the corgi at the window of a red train beside the ocean" fetchpriority="high" decoding="async"></div><div class="tg-hin"><h1>The Best Train Gifts for Kids</h1>
<p class="tg-deck">For the child who stops everything when a train goes by. ${n} gifts in ${M.cats.length} categories, from a first wooden set to a model railroad. Each one says who it is for, why we chose it and what is annoying about it.</p>
<div class="tg-ask" role="group" aria-labelledby="tg-ageq"><p id="tg-ageq">How old are they?</p><div class="tg-agebtns">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((a) => `<button type="button" data-hage="${a}" aria-label="Age ${a}">${a}</button>`).join("")}<button type="button" data-hage="12" aria-label="Age 11 and up">11+</button></div></div>
</div></header>
<p class="tg-disc">As an Amazon Associate we earn from qualifying purchases. Prices and stock come from Amazon, are checked every hour, and can change. The price on Amazon when you buy is the one that counts.</p>
<nav class="tg-cats" aria-label="Kinds of train gifts"><ul>${M.cats.map((c) => `<li><a href="#${c.key}">${esc(c.name)} <small>${c.items.length}</small></a></li>`).join("")}</ul></nav>
<section class="tg-s" id="by-age" aria-labelledby="h-by-age"><h2 id="h-by-age">Our first pick for every age</h2><p class="tg-intro">Short on time? Start here. One train gift for each birthday from 1 to 10.</p>
<ol class="tg-board">${M.board.map(({ age, g }) => `<li>${link(g, "by-age", "tg-tile", `<span class="tg-badge">Age ${age}</span>${photo(g)}<b${g.img ? ' aria-hidden="true"' : ""}>${esc(g.name)}</b>${g.price ? `<span class="tg-tp">${esc(g.price)}</span>` : ""}`)}</li>`).join("")}</ol></section>
<div class="tg-shop"><div class="tg-filt" id="tg-filt" role="region" aria-label="Filter the gifts and open your list"><button type="button" class="tg-mine" id="tg-open" aria-haspopup="dialog">My list <b id="tg-n">0</b></button><div class="tg-f"><span id="tg-fa">Age</span><div role="group" aria-labelledby="tg-fa">${chip("age", "", "Any", 1)}${[["1", "1"], ["2", "2"], ["3", "3"], ["4", "4"], ["5", "5"], ["6", "6"], ["7", "7"], ["8", "8"], ["9", "9"], ["10", "10"], ["12", "11+"]].map(([v, t]) => chip("age", v, t)).join("")}</div></div>
<div class="tg-f"><span id="tg-fp">Under</span><div role="group" aria-labelledby="tg-fp">${chip("max", "", "Any", 1)}${[15, 25, 50, 100].map((v) => chip("max", v, "$" + v)).join("")}</div></div>
<div class="tg-f tg-fq"><label class="tg-sr" for="tg-q">Search the gifts</label><input id="tg-q" type="search" placeholder="Search gifts" autocomplete="off" enterkeyhint="search"></div>
<p class="tg-count" id="tg-count" role="status" aria-live="polite">${n} train gifts</p><button type="button" class="tg-reset" id="tg-reset" hidden>Clear</button></div>
<p class="tg-none" id="tg-none" hidden>Nothing fits all of that. Try a higher price or a different word.</p>
${M.cats.map(section).join("\n")}</div>
<section class="tg-s" id="tracks" aria-labelledby="h-tracks"><h2 id="h-tracks">Which train tracks fit together</h2><p class="tg-intro">The most common train gift mistake is track that does not fit the track at home. Look at what they have, then match the row.</p>
<div class="tg-tw" tabindex="0" role="region" aria-labelledby="h-tracks"><table><thead><tr><th scope="col">Track at home</th><th scope="col">Brands</th><th scope="col">Works with</th><th scope="col">Ages</th></tr></thead><tbody>${TRACKS.map((r) => `<tr><th scope="row">${esc(r[0])}</th>${r.slice(1).map((x) => `<td>${esc(x)}</td>`).join("")}</tr>`).join("")}</tbody></table></div></section>
<section class="tg-s" id="questions" aria-labelledby="h-q"><h2 id="h-q">Questions about train gifts</h2><div class="tg-qa">${qa.map(([q, a]) => `<details><summary><h3>${esc(q)}</h3></summary><p>${esc(a)}</p></details>`).join("")}</div></section>
<section class="tg-s" id="next" aria-labelledby="h-next"><h2 id="h-next">After the wrapping paper</h2><ul class="tg-next">${NEXT.map(([h, t, d]) => `<li><a href="${h}"><b>${esc(t)}</b><span>${esc(d)}</span></a></li>`).join("")}</ul></section>
<p class="tg-disc">Updated ${dayPT(M.now)}. Product photos and prices are from Amazon. Ages follow the listing where it gives one, and are our guide where it does not. Always check the age on the box, especially for children under 3.</p>
<div class="tg-toast" id="tg-toast" role="status" hidden><span id="tg-tt"></span><button type="button" data-open>View list</button></div>
<dialog class="tg-dlg" id="tg-dlg" aria-labelledby="tg-dh"><div class="tg-dtop"><h2 id="tg-dh">My gift list</h2><button type="button" id="tg-x">Close</button></div><p class="tg-dsub" id="tg-ds"></p><ul id="tg-li"></ul>
<button type="button" class="tg-take" id="tg-take" hidden>Add these to my own list</button>
<a class="tg-buy" id="tg-cart" target="_blank" rel="sponsored nofollow noopener" href="#">Add to my Amazon cart</a>
<div class="tg-share" id="tg-share"><label for="tg-for">Who is it for? (optional)</label><input id="tg-for" type="text" maxlength="30" autocomplete="off" placeholder="First name"><div><a id="tg-sms" href="#">Text this list</a><button type="button" id="tg-copy">Copy link</button><button type="button" id="tg-nat" hidden>More ways to share</button></div></div>
<p class="tg-disc">Your list is saved in this browser. As an Amazon Associate we earn from qualifying purchases.</p></dialog>
</div><script data-cfasync="false" id="tg-js">${JS}</script></article>`;
}

const CSS = `@import url("https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Nunito:wght@400;600;700;800&display=optional");
.tg{--ink:#2b2622;--mut:#665c55;--red:#b8443a;--grn:#24553f;--paper:#fbf8f2;--line:#e2dace;--sans:"Nunito",system-ui,sans-serif;--ser:"Fraunces",Georgia,serif;max-width:1180px;margin:0 auto!important;padding:calc(var(--header-height,120px) + 4px) 20px 72px!important;color:var(--ink);font:400 16px/1.55 var(--sans)}
.tg *{box-sizing:border-box}.tg [hidden]{display:none!important}
.tg-sr{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.rtt-post.rtt-post .tg :is(h1,h2){font-family:var(--ser)!important;font-weight:600!important;color:var(--ink);letter-spacing:-.015em;text-wrap:balance}
.rtt-post.rtt-post .tg :is(p,li,td,th,summary){font-family:var(--sans)!important}
.rtt-post.rtt-post .tg p{margin:0}
.tg :is(ul,ol){list-style:none!important;margin:0!important;padding:0!important}.tg li{margin:0!important;padding:0!important}.tg li::before,.tg li::marker{content:none!important;display:none!important}
.rtt-post.rtt-post .tg a{color:inherit;text-decoration:none!important}
.tg :is(a,button,input,summary,[tabindex]):focus-visible{outline:3px solid var(--ink)!important;outline-offset:2px!important}
.tg button{-webkit-appearance:none;appearance:none;font-family:var(--sans);cursor:pointer}
.tg-bc{display:flex;align-items:center;gap:8px;margin:0 0 12px;font-weight:700;font-size:14px;color:var(--mut)}
.rtt-post.rtt-post .tg .tg-bc a{display:inline-block;padding:4px 0;color:var(--red)}
.tg-hero{position:relative;isolation:isolate;overflow:hidden;display:flex;align-items:center;min-height:440px;border-radius:20px;background:#e3eff4}
.tg-art{position:absolute;inset:0;z-index:-2}.tg-art img{display:block;width:100%!important;height:100%!important;max-width:none!important;object-fit:cover;object-position:100% 62%}
.tg-hero::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,rgba(255,253,247,.97) 0,rgba(255,253,247,.93) 42%,rgba(255,253,247,0) 74%)}
.tg-hin{width:min(100%,650px);padding:40px}
.rtt-post.rtt-post .tg h1{margin:0 0 14px!important;font-size:clamp(38px,5.4vw,62px)!important;line-height:1.02!important}
.rtt-post.rtt-post .tg .tg-deck{max-width:27em;font-size:19px!important;line-height:1.5!important;color:var(--ink)}
.rtt-post.rtt-post .tg .tg-ask p{margin:24px 0 10px;font-weight:800;font-size:17px}
.tg-agebtns{display:flex;flex-wrap:wrap;gap:6px}
.tg-agebtns button{min-width:44px;height:46px;padding:0 9px;border:2px solid var(--ink);border-radius:12px;background:#fff;color:var(--ink);font-weight:800;font-size:17px}
.tg-agebtns button:hover{background:var(--ink);color:#fff}
.rtt-post.rtt-post .tg .tg-disc{margin:14px 0 0;max-width:90ch;font-size:13.5px!important;line-height:1.5;color:var(--mut)}
.tg-cats{margin:24px 0 0}.tg-cats ul{display:flex;flex-wrap:wrap;gap:8px}
.rtt-post.rtt-post .tg .tg-cats a{display:inline-flex;align-items:center;gap:7px;min-height:44px;padding:0 15px;border:1px solid var(--line);border-radius:999px;background:#fff;font-weight:700;font-size:15px}
.tg-cats a:hover{border-color:var(--ink)!important}.tg-cats small{font-size:13px;color:var(--mut);font-weight:600}
.tg-s{margin:56px 0 0;scroll-margin-top:calc(var(--header-height,120px) + 76px)}
.rtt-post.rtt-post .tg h2{margin:0 0 6px!important;font-size:clamp(27px,3.5vw,38px)!important;line-height:1.12!important}
.rtt-post.rtt-post .tg .tg-intro{margin:0 0 20px;max-width:66ch;font-size:17px!important;line-height:1.5!important;color:var(--mut)}
.tg-board{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr));gap:14px}
.rtt-post.rtt-post .tg .tg-tile{position:relative;display:flex;flex-direction:column;gap:6px;height:100%;padding:14px;border:1px solid var(--line);border-radius:16px;background:#fff}
.tg-tile:hover{border-color:var(--ink)!important}
.tg-tile img,.tg-tile .tg-noimg{width:100%!important;height:150px!important;object-fit:contain}
.tg-tile b{font-size:15.5px;line-height:1.3;font-weight:800}.tg-tp{margin-top:auto;font-weight:700;color:var(--grn)}
.tg-badge{align-self:flex-start;padding:3px 11px;border-radius:999px;background:var(--grn);color:#fff;font-weight:800;font-size:14px}
.tg-noimg{display:grid;place-items:center;color:#b9ab98}
.tg-filt{position:sticky;top:var(--tg-top,var(--header-height,72px));z-index:20;display:flex;flex-wrap:wrap;align-items:center;gap:8px 11px;margin:48px 0 0;padding:10px 12px;border:1px solid var(--line);border-radius:14px;background:#fffdf8;box-shadow:0 10px 22px -18px rgba(43,38,34,.6)}
.tg-f{display:flex;align-items:center;gap:8px;min-width:0}.tg-f>span,.tg-f>label{font-weight:800;font-size:14px}
.tg-f>div{display:flex;gap:4px}
.tg-chip{min-width:32px;height:38px;padding:0 7px;border:1px solid var(--line);border-radius:10px;background:#fff;color:var(--ink);font-weight:700;font-size:14.5px;white-space:nowrap}
.tg-chip:hover{border-color:var(--ink)}.tg-chip[aria-pressed="true"]{background:var(--ink);border-color:var(--ink);color:#fff}
.tg-fq{flex:1 1 96px}.tg-fq input{flex:1;min-width:0;width:100%;height:40px;padding:0 12px;border:1px solid #8b8078;border-radius:10px;background:#fff;color:var(--ink);font:600 16px var(--sans)}
.rtt-post.rtt-post .tg .tg-count{font-weight:800;font-size:14.5px!important;color:var(--grn)}
.tg-reset{height:38px;padding:0 4px;border:0;background:none;color:var(--red);font-weight:800;font-size:14.5px;text-decoration:underline;text-underline-offset:3px}
.rtt-post.rtt-post .tg .tg-none{margin:32px 0 0;font-size:18px!important}
.tg-grid{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
.tg-grid:not(.is-open)>li:nth-child(n+13){display:none}.tg.is-filt .tg-grid>li{display:block}.tg .tg-grid>li.is-off{display:none!important}.tg.is-filt .tg-all{display:none}
.tg-card{display:flex;flex-direction:column;height:100%;overflow:hidden;border:1px solid var(--line);border-radius:16px;background:#fff;scroll-margin-top:calc(var(--header-height,120px) + 90px)}
.rtt-post.rtt-post .tg .tg-img{display:grid;place-items:center;height:210px;padding:14px;background:#fff}
.tg-img img{width:100%!important;height:182px!important;object-fit:contain}
.tg-body{display:flex;flex-direction:column;gap:6px;flex:1;padding:4px 16px 16px}
.rtt-post.rtt-post .tg .tg-brand{font-size:14px!important;line-height:1.3;color:var(--mut)}
.rtt-post.rtt-post .tg .tg-card h3{margin:0!important;font:800 17.5px/1.28 var(--sans)!important;letter-spacing:0;color:var(--ink)}
.rtt-post.rtt-post .tg .tg-ages{font-size:14px!important;font-weight:700;color:var(--grn)}
.rtt-post.rtt-post .tg .tg-price{line-height:1.35}.tg-price b{font-size:20px;font-weight:800}.tg-price s{color:var(--mut);font-size:14.5px}.tg-price em{font-style:normal;font-weight:800;font-size:14px;color:var(--red)}
.tg-price small{display:block;font-size:12.5px;color:var(--mut)}
.rtt-post.rtt-post .tg :is(.tg-blurb,.tg-kel,.tg-note){font-size:15px!important;line-height:1.5}
.tg .tg-why{display:grid;gap:9px;margin:4px 0;padding:10px 0 0;border-top:1px solid var(--line);font:400 15px/1.45 var(--sans)}.tg .tg-why :is(dt,dd){margin:0;padding:0;font-family:var(--sans)}.tg .tg-why dt{font-weight:800;font-size:14px;color:var(--grn)}.tg .tg-why div:last-child dt{color:var(--red)}
.rtt-post.rtt-post .tg .tg-kel{padding:10px 12px;border-radius:10px;background:var(--paper)}
.rtt-post.rtt-post .tg .tg-note{color:var(--mut);font-size:14px!important}
.tg-acts{display:grid;gap:8px;margin-top:auto;padding-top:8px}
.rtt-post.rtt-post .tg .tg-buy{display:flex;align-items:center;justify-content:center;min-height:46px;padding:0 14px;border-radius:12px;background:var(--red);color:#fff!important;font-weight:800;font-size:15.5px;text-align:center}
.tg-buy:hover{background:#983329!important}
.tg-save{min-height:44px;padding:0 14px;border:1.5px solid var(--grn);border-radius:12px;background:#fff;color:var(--grn);font-weight:800;font-size:15px}
.tg-save:hover{background:#f0f5f2}.tg-save[aria-pressed="true"]{background:var(--grn);color:#fff}
.tg-all{display:block;min-height:48px;margin:18px auto 0;padding:0 24px;border:2px solid var(--ink);border-radius:12px;background:#fff;color:var(--ink);font-weight:800;font-size:16px}.tg-all:hover{background:var(--ink);color:#fff}
.tg-tw{overflow-x:auto;border:1px solid var(--line);border-radius:14px;background:#fff}.tg table{width:100%;min-width:680px;border-collapse:collapse;font-size:15.5px}
.tg :is(th,td){padding:12px 16px;text-align:left;vertical-align:top;border-bottom:1px solid var(--line)}.tg thead th{background:var(--paper);font-weight:800}.tg tbody th{font-weight:800;white-space:nowrap}.tg tbody tr:last-child>*{border-bottom:0}
.tg-qa{max-width:820px;border-top:1px solid var(--line)}.tg-qa details{border-bottom:1px solid var(--line)}
.tg-qa summary{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:58px;padding:10px 0;cursor:pointer;list-style:none}.tg-qa summary::-webkit-details-marker{display:none}
.tg-qa summary::after{content:"";flex:none;width:10px;height:10px;margin:-5px 6px 0 0;border-right:2.5px solid;border-bottom:2.5px solid;transform:rotate(45deg)}.tg-qa details[open] summary::after{transform:rotate(-135deg);margin-top:5px}
.rtt-post.rtt-post .tg .tg-qa h3{margin:0!important;font:800 17.5px/1.35 var(--sans)!important;letter-spacing:0;color:var(--ink)}
.rtt-post.rtt-post .tg .tg-qa p{padding:0 0 18px;max-width:68ch;font-size:16.5px!important;line-height:1.6}
.tg-next{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:16px!important}
.rtt-post.rtt-post .tg .tg-next a{display:block;height:100%;padding:18px;border-radius:14px;background:var(--paper);border:1px solid var(--line)}.tg-next a:hover{border-color:var(--ink)!important}
.tg-next b{display:block;font-size:17.5px;font-weight:800}.tg-next span{color:var(--mut);font-size:15px}
.tg-mine{display:flex;align-items:center;gap:8px;height:40px;padding:0 12px;border:0;border-radius:10px;background:var(--grn);color:#fff;font-weight:800;font-size:14.5px;white-space:nowrap}.tg-mine:hover{background:#183d2d}
.tg-mine b{display:grid;place-items:center;min-width:22px;height:22px;padding:0 6px;border-radius:999px;background:#fff;color:var(--grn);font-size:13.5px}
.tg-toast{position:fixed;left:0;right:0;margin:0 auto;width:max-content;top:calc(var(--tg-top,72px) + 72px);z-index:70;display:flex;align-items:center;gap:14px;max-width:calc(100vw - 32px);padding:8px 8px 8px 18px;border-radius:14px;background:var(--ink);color:#fff;font-weight:700;font-size:15.5px;box-shadow:0 12px 30px rgba(43,38,34,.35)}
.tg-toast button{min-height:44px;padding:0 16px;border:0;border-radius:10px;background:#fff;color:var(--ink);font-weight:800;font-size:15px;white-space:nowrap}
.tg-dlg{width:min(520px,calc(100vw - 24px));max-height:84vh;padding:20px;border:0;border-radius:18px;background:#fff;color:var(--ink);font-family:var(--sans)}.tg-dlg::backdrop{background:rgba(30,26,23,.55)}
.tg-dtop{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}.rtt-post.rtt-post .tg .tg-dtop h2{margin:0!important;font-size:26px!important}
.tg-dlg button{min-height:44px;padding:0 10px;border:0;background:none;color:var(--red);font-weight:800;font-size:15px}
.rtt-post.rtt-post .tg .tg-dsub{margin:0 0 8px;color:var(--mut);font-size:15.5px!important}
.tg-dlg li{display:grid!important;grid-template-columns:44px 56px minmax(0,1fr) auto;align-items:center;gap:8px;padding:8px 0!important;border-bottom:1px solid var(--line)}.tg-dlg.is-shared li{grid-template-columns:56px minmax(0,1fr)}
.tg-dlg li img{width:56px!important;height:56px!important;object-fit:contain}.tg-dlg li label{display:grid;place-items:center;width:44px;height:44px;cursor:pointer}.tg-dlg li input{width:22px;height:22px;accent-color:var(--grn)}
.rtt-post.rtt-post .tg .tg-dlg li a{font-weight:700;font-size:15.5px;line-height:1.35;text-decoration:underline!important;text-underline-offset:3px}.tg-dlg li small{display:block;color:var(--mut);font-size:14px}
.tg-dlg li.is-b a{color:var(--mut)!important;text-decoration:line-through!important}
.tg-dlg .tg-take{display:block;width:100%;margin-top:16px;border:1.5px solid var(--grn);border-radius:12px;color:var(--grn)}
.tg-share{margin-top:18px;padding-top:16px;border-top:1px solid var(--line)}.tg-share label{display:block;margin-bottom:6px;font-weight:800;font-size:15px}
.tg-share input{width:100%;height:46px;padding:0 12px;border:1px solid #8b8078;border-radius:10px;background:#fff;color:var(--ink);font:600 16px var(--sans)}
.tg-share>div{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.rtt-post.rtt-post .tg .tg-share :is(a,button){flex:1 1 140px;display:flex;align-items:center;justify-content:center;min-height:46px;padding:0 12px;border:1.5px solid var(--ink);border-radius:12px;background:#fff;color:var(--ink);font-weight:800;font-size:15px}
.tg-dlg .tg-buy{margin-top:16px}
@media (max-width:1040px){.tg-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (max-width:780px){
.tg{padding-left:16px!important;padding-right:16px!important}
.tg-hero{display:block;min-height:0;background:#fffdf7}.tg-art{position:static;height:190px}.tg-hero::before{display:none}.tg-hin{width:auto;padding:20px 18px 22px}
.tg-hero{border:1px solid var(--line)}
.rtt-post.rtt-post .tg .tg-deck{font-size:17px!important}
.tg-agebtns{display:grid;grid-template-columns:repeat(6,minmax(0,1fr))}.tg-agebtns button{min-width:0;padding:0}
.tg-cats ul{flex-wrap:nowrap!important;overflow-x:auto;margin:0 -16px!important;padding:2px 16px!important;scrollbar-width:none}.tg-cats li{flex:none}
.tg-board{grid-template-columns:none!important;grid-auto-flow:column;grid-auto-columns:158px;overflow-x:auto;margin:0 -16px!important;padding:2px 16px 6px!important;scroll-snap-type:x proximity;scrollbar-width:none}.tg-board li{scroll-snap-align:start;scroll-margin-left:16px}
.tg-tile img,.tg-tile .tg-noimg{height:118px!important}
.tg-grid{grid-template-columns:1fr;gap:12px}
.tg-grid:not(.is-open)>li:nth-child(n+5){display:none}
.tg-card{display:grid;grid-template-columns:116px minmax(0,1fr);align-items:start}
.rtt-post.rtt-post .tg .tg-img{height:auto;padding:16px 0 0 12px}.tg-img img,.tg-img .tg-noimg{height:112px!important}
.tg-body{padding:14px 14px 14px 12px}
.tg-acts{grid-column:1/-1}
.tg-filt{flex-wrap:nowrap;gap:14px;margin-left:-16px;margin-right:-16px;padding:8px 16px;border-radius:0;border-left:0;border-right:0;overflow-x:auto;scrollbar-width:none}.tg-f{flex:none}.tg-chip{height:44px;min-width:42px}.tg-fq{flex:0 0 210px}.tg-fq input{height:44px}.tg-count,.tg-reset{flex:none;white-space:nowrap}.tg-mine{order:-3;position:sticky;left:0;z-index:2;flex:none;height:44px;box-shadow:0 0 0 6px #fffdf8}.tg-count{order:-2}.tg-reset{order:-1;height:44px;padding:0 4px}
.tg-dlg{padding:16px}.tg-dlg:not(.is-shared) li{grid-template-columns:36px 52px minmax(0,1fr);gap:4px 8px}.tg-dlg li label{width:36px}.tg-dlg li img{width:52px!important}.tg-dlg li>button{grid-column:3;justify-self:start;min-height:36px;padding:0}
.tg-next{grid-template-columns:1fr}.tg-s{margin-top:44px}
}
.tg :is(.tg-cats ul,.tg-board,.tg-filt)::-webkit-scrollbar{display:none}
@media (prefers-reduced-motion:no-preference){html:has(#tg){scroll-behavior:smooth}}`;

// No backticks and no dollar-brace in here. Single quoted strings hold no apostrophes.
const JS = `(function(w,d){var R=d.getElementById('tg');if(!R)return;
function ga(n,p){try{p=p||{};p.page_type='train_gift_hub';p.guide_type='train_gifts';p.transport_type='beacon';if(w.gtag)w.gtag('event',n,p);else{(w.dataLayer=w.dataLayer||[]).push(['event',n,p])}}catch(e){}}
function all(s,r){return [].slice.call((r||R).querySelectorAll(s))}
var F={age:'',max:'',q:''},cnt=d.getElementById('tg-count'),none=d.getElementById('tg-none'),rst=d.getElementById('tg-reset'),qi=d.getElementById('tg-q'),lis=all('.tg-grid>li'),total=lis.length;
function apply(){var on=!!(F.age||F.max||F.q),n=0,ws=F.q.split(' ').filter(Boolean);R.classList.toggle('is-filt',on);
lis.forEach(function(li){var a=+F.age,p=li.getAttribute('data-p'),q=li.getAttribute('data-q'),ok=(!F.age||(+li.getAttribute('data-a0')<=a&&+li.getAttribute('data-a1')>=a))&&(!F.max||(p!==''&&+p<+F.max))&&ws.every(function(x){return q.indexOf(x)>=0||(x.length>3&&x.slice(-1)==='s'&&q.indexOf(x.slice(0,-1))>=0)});li.classList.toggle('is-off',!ok);if(ok)n++});
all('.tg-s[data-cat]').forEach(function(s){s.hidden=!s.querySelector('.tg-grid>li:not(.is-off)')});
all('[data-age]').forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-age')===F.age))});
all('[data-max]').forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-max')===F.max))});
cnt.textContent=on?n+' of '+total+' gifts':total+' train gifts';none.hidden=n>0;rst.hidden=!on;var f=d.getElementById('tg-filt'),c=f.querySelector('[data-age="'+F.age+'"]');if(on&&F.age&&f.scrollWidth>f.clientWidth+4)f.scrollLeft=Math.max(0,c.offsetLeft-f.clientWidth/2)}
function track(by){ga('train_gift_filter',{by:by,age:F.age||'any',budget:F.max||'any',search_term:F.q})}
function top(){var f=d.getElementById('tg-filt'),y=f.getBoundingClientRect().top+w.pageYOffset;
var s=R.querySelector('.tg-s[data-cat]:not([hidden])')||none;var t=s.getBoundingClientRect().top+w.pageYOffset-hh()-f.offsetHeight-16;w.scrollTo(0,Math.max(0,t))}
function hh(){var h=d.querySelector('header#header'),r=h&&h.getBoundingClientRect(),c=h&&w.getComputedStyle(h).position;return h&&(c==='fixed'||c==='sticky')?Math.max(0,Math.round(r.bottom)):0}
function stick(){R.style.setProperty('--tg-top',hh()+'px')}
var tk=0;w.addEventListener('scroll',function(){if(!tk){tk=1;w.requestAnimationFrame(function(){tk=0;stick()})}},{passive:true});w.addEventListener('resize',stick);stick();
var qt=0;qi.addEventListener('input',function(){F.q=qi.value.toLowerCase().trim();apply();clearTimeout(qt);qt=setTimeout(function(){if(F.q.length>2)track('search')},1200)});
rst.addEventListener('click',function(){F={age:'',max:'',q:''};qi.value='';apply();var b=R.querySelector('[data-age=""]');if(b)b.focus({preventScroll:true})});
var K='rgs_list_v1',L=[];
function load(){try{var a=JSON.parse(localStorage.getItem(K)||'[]');L=Array.isArray(a)?a.filter(function(x){return x&&/^\\/go\\//.test(x.p||'')}):[]}catch(e){}}
function store(){try{localStorage.setItem(K,JSON.stringify(L.slice(0,40)))}catch(e){}}
function at(p){for(var i=0;i<L.length;i++)if(L[i].p===p)return i;return -1}
function E(i){return d.getElementById(i)}
var dlg=E('tg-dlg'),ul=E('tg-li'),cart=E('tg-cart'),SH=null,SF='',FK='rgs_for_v1',FOR='',tt=0;
try{FOR=(localStorage.getItem(FK)||'').slice(0,30)}catch(e){}
function nm(v){return String(v||'').replace(/[^A-Za-z\\u00C0-\\u024F .-]/g,'').trim().slice(0,30)}
function asin(x){var m=/^\\/go\\/([A-Z0-9]{10})$/.exec(x.p||'');return m?m[1]:''}
function left(){var l=L.filter(function(x){return !x.b&&asin(x)});return l.length?l:L.filter(asin)}
function shareUrl(){var f=nm(FOR);return location.origin+'${TG_PATH}?list='+left().map(asin).join('.')+(f?'&for='+encodeURIComponent(f):'')+'#my-list'}
function shareTxt(){var f=nm(FOR);return (f?'Train gift ideas for '+f:'Train gift ideas')+', all in one list: '+shareUrl()}
function links(){E('tg-sms').href='sms:?&body='+encodeURIComponent(shareTxt())}
function row(x){var a=asin(x),c=a&&E('g-'+a),li=d.createElement('li'),im=c&&c.querySelector('img'),pr=c&&c.querySelector('.tg-price b'),k,b,l,ph;
if(!SH){l=d.createElement('label');k=d.createElement('input');k.type='checkbox';k.checked=!!x.b;k.setAttribute('aria-label','Bought: '+x.t);k.addEventListener('change',function(){if(k.checked)x.b=1;else delete x.b;store();var p=x.p;paint();var n=[].slice.call(ul.children).filter(function(y){return y.getAttribute('data-p')===p})[0];if(n)n.querySelector('input').focus();ga('gift_list_bought',{surface:'train_list',item_name:x.t,bought:k.checked?1:0})});l.appendChild(k);li.appendChild(l)}
ph=im?im.cloneNode():d.createElement('span');if(im)ph.alt='';ph.removeAttribute('loading');li.appendChild(ph);
var w1=d.createElement('div'),h=d.createElement('a');h.textContent=x.t;h.href=x.p+'?src=list';h.target='_blank';h.rel='sponsored nofollow noopener';if(a)h.setAttribute('data-tg',a);h.setAttribute('data-sec',SH?'shared_list':'my_list');w1.appendChild(h);if(pr){var s1=d.createElement('small');s1.textContent=pr.textContent+' on Amazon today';w1.appendChild(s1)}li.appendChild(w1);
if(!SH){b=d.createElement('button');b.type='button';b.textContent='Remove';b.setAttribute('aria-label','Remove '+x.t);b.addEventListener('click',function(){var i=at(x.p);if(i>=0)L.splice(i,1);store();paint();ga('gift_list_remove',{surface:'train_list',item_name:x.t});E('tg-x').focus()});li.appendChild(b)}
li.className=x.b&&!SH?'is-b':'';li.setAttribute('data-p',x.p);return li}
function paint(){all('[data-save]').forEach(function(b){var on=at('/go/'+b.getAttribute('data-save'))>=0;b.setAttribute('aria-pressed',String(on));b.querySelector('[data-l]').textContent=on?'On your list':'Add to list'});
E('tg-n').textContent=L.length;var I=SH||L,q=I.filter(function(x){return SH||!x.b}).map(asin).filter(Boolean);
dlg.classList.toggle('is-shared',!!SH);E('tg-dh').textContent=SH?(SF?'Gift ideas for '+SF:'A gift list for you'):'My gift list';
E('tg-ds').textContent=SH?'Someone picked these out and shared them with you.':L.length?'Check off what you have bought. Only the rest goes to your Amazon cart.':'Nothing here yet. Tap Add to list on any gift and it will show up here.';
ul.textContent='';I.forEach(function(x){ul.appendChild(row(x))});
E('tg-take').hidden=!SH;E('tg-share').hidden=!!SH||!left().length;cart.hidden=!q.length;cart.textContent='Add '+(q.length===1?'it':'all '+q.length)+' to my Amazon cart';cart.setAttribute('data-n',q.length);
cart.href='https://www.amazon.com/gp/aws/cart/add.html?AssociateTag=${TAG}'+q.map(function(a,i){return '&ASIN.'+(i+1)+'='+a+'&Quantity.'+(i+1)+'=1'}).join('');links()}
function openList(){E('tg-toast').hidden=true;if(!SH)load();paint();if(dlg.open)return;if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','');ga('gift_list_open',{surface:SH?'shared_list':'my_list',list_count:(SH||L).length})}
function toast(t){E('tg-tt').textContent=t;E('tg-toast').hidden=false;clearTimeout(tt);tt=setTimeout(function(){E('tg-toast').hidden=true},5000)}
dlg.addEventListener('close',function(){if(SH){SH=null;try{history.replaceState(null,'',location.pathname)}catch(e){}paint()}});
E('tg-for').value=FOR;E('tg-for').addEventListener('input',function(){FOR=this.value;try{localStorage.setItem(FK,nm(FOR))}catch(e){}links()});
if(navigator.share)E('tg-nat').hidden=false;
E('tg-sms').addEventListener('click',function(){ga('gift_list_share',{method:'sms',surface:'train_list',count:L.length})});
E('tg-nat').addEventListener('click',function(){ga('gift_list_share',{method:'native',surface:'train_list',count:L.length});navigator.share({title:'Train gift list',text:shareTxt()}).catch(function(){})});
E('tg-copy').addEventListener('click',function(){var b=this,u=shareUrl(),ok=function(){b.textContent='Link copied';setTimeout(function(){b.textContent='Copy link'},2500)};ga('gift_list_share',{method:'copy',surface:'train_list',count:L.length});
function old(){var i=d.createElement('input');i.value=u;dlg.appendChild(i);i.select();try{if(d.execCommand('copy'))ok()}catch(e){}i.remove();b.focus()}
if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(ok,old);else old()});
E('tg-take').addEventListener('click',function(){var s=SH||[];load();s.forEach(function(x){if(at(x.p)<0&&L.length<40)L.push({t:x.t,p:x.p,a:x.a})});store();SH=null;try{history.replaceState(null,'',location.pathname)}catch(e){}paint();ga('gift_list_add_shared',{surface:'train_list',count:L.length})});
R.addEventListener('click',function(e){var t=e.target.closest('button,a');if(!t)return;
if(t.hasAttribute('data-hage')){F.age=t.getAttribute('data-hage');apply();track('hero_age');top();return}
if(t.hasAttribute('data-age')){F.age=t.getAttribute('data-age');apply();track('age');return}
if(t.hasAttribute('data-max')){F.max=t.getAttribute('data-max');apply();track('budget');return}
if(t.hasAttribute('data-all')){var g=t.previousElementSibling,o=g.classList.toggle('is-open');t.setAttribute('aria-expanded',String(o));t.setAttribute('data-was',t.getAttribute('data-was')||t.textContent);t.textContent=o?'Show fewer':t.getAttribute('data-was');if(o)ga('train_gift_show_all',{section:t.parentNode.id});else t.parentNode.scrollIntoView();return}
if(t.hasAttribute('data-save')){load();var p='/go/'+t.getAttribute('data-save'),i=at(p),ti=t.getAttribute('data-t');if(i<0&&L.length>=40){toast('Your list is full at 40 gifts');return}if(i>=0)L.splice(i,1);else L.push({t:ti.slice(0,120),p:p,a:+(F.age&&+F.age<=10?F.age:t.getAttribute('data-a'))});store();paint();if(i<0)toast('Added to your list');else E('tg-toast').hidden=true;ga(i>=0?'gift_list_remove':'gift_list_add',{surface:'train_card',asin:t.getAttribute('data-save'),item_name:ti,list_count:L.length});return}
if(t.id==='tg-open'||t.hasAttribute('data-open')){openList();return}
if(t.id==='tg-x'){dlg.close();return}
if(t.id==='tg-cart'){ga('gift_cart_click',{surface:'train_list',count:+t.getAttribute('data-n')});return}
var as=t.getAttribute('data-tg');if(as){var li=t.closest('li'),pr=li&&li.getAttribute('data-p'),h=li&&(li.querySelector('h3')||li.querySelector('b'));var o2={asin:as,item_name:h?h.textContent:'',section:t.getAttribute('data-sec'),link_kind:'product',link_text:t.classList.contains('tg-img')?'photo':t.classList.contains('tg-tile')?'age pick':'button',page_age:F.age};if(pr){o2.price=+pr;o2.value=+pr;o2.currency='USD'}ga('affiliate_click',o2)}});
dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
function openHash(){var h=location.hash;if(!/^#g-[A-Z0-9]{10}$/.test(h))return;var c=d.getElementById(h.slice(1)),g=c&&c.closest('.tg-grid');if(g&&!g.classList.contains('is-open')){g.classList.add('is-open');var b=g.nextElementSibling;if(b&&b.hasAttribute('data-all')){b.setAttribute('data-was',b.textContent);b.textContent='Show fewer';b.setAttribute('aria-expanded','true')}c.scrollIntoView()}}
w.addEventListener('hashchange',openHash);w.addEventListener('storage',function(e){if(e.key===K){load();paint()}});
var U=new URLSearchParams(location.search),ua=U.get('age'),ub=U.get('under'),uq=U.get('q');if(/^(10|[1-9])$/.test(ua||''))F.age=ua;else if(+ua>10)F.age='12';if(/^(15|25|50|100)$/.test(ub||''))F.max=ub;if(uq){qi.value=uq.slice(0,60);F.q=qi.value.toLowerCase().trim()}
load();paint();if(F.age||F.max||F.q)apply();openHash();
var ls=(U.get('list')||'').split('.').filter(function(a,i,z){return /^[A-Z0-9]{10}$/.test(a)&&E('g-'+a)&&z.indexOf(a)===i}).slice(0,40);
if(ls.length){SF=nm(U.get('for'));SH=ls.map(function(a){var b=R.querySelector('[data-save="'+a+'"]');return {t:b.getAttribute('data-t'),p:'/go/'+a,a:+b.getAttribute('data-a')}});openList()}})(window,document);`;

// ---------- structured data ----------
export function tgLd(M) {
  const url = SITE + TG_PATH;
  let pos = 0;
  const graph = [
    { "@type": "CollectionPage", "@id": url + "#page", url, name: "The Best Train Gifts for Kids", description: tgDesc(M), inLanguage: "en-US", dateModified: new Date(M.now).toISOString().slice(0, 10),
      isPartOf: { "@id": SITE + "/#website" }, publisher: { "@id": SITE + "/#organization" }, breadcrumb: { "@id": url + "#crumbs" }, mainEntity: { "@id": url + "#gifts" },
      author: { "@type": "Person", name: "Kelsey Lizee Cecil", url: SITE + "/our-story" }, about: M.cats.map((c) => ({ "@type": "Thing", name: c.name })), audience: { "@type": "PeopleAudience", audienceType: "Parents and grandparents of kids who love trains" } },
    { "@type": "BreadcrumbList", "@id": url + "#crumbs", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE + "/" }, { "@type": "ListItem", position: 2, name: "Train gifts for kids", item: url }] },
    { "@type": "ItemList", "@id": url + "#gifts", name: "Train gifts for kids", numberOfItems: M.shown.length, itemListElement: M.shown.map((g) => ({ "@type": "ListItem", position: ++pos, name: fullName(g), url: `${url}#g-${g.asin}` })) },
    { "@type": "FAQPage", "@id": url + "#questions", mainEntity: tgFaq(M).map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ];
  return `<script type="application/ld+json" id="rtt-tg-ld">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c")}</script>`;
}

export function tgMarkdown(M) {
  const L = [`# The Best Train Gifts for Kids`, "", tgDesc(M), "", `Full page with filters, photos and today's prices: ${SITE}${TG_PATH}`, ""];
  L.push("## Our first pick for every age", "", ...M.board.map(({ age, g }) => `- Age ${age}: ${fullName(g)}`), "");
  for (const c of M.cats) L.push(`## ${c.h2}`, "", c.intro, "", ...c.items.map((g) => `- **${fullName(g)}** (${agesText(g).toLowerCase()}): ${g.blurb}${g.who ? ` Who it is for: ${g.who} Why this one: ${g.why} The catch: ${g.catch}` : ""} ${SITE}${TG_PATH}#g-${g.asin}`), "");
  L.push("## Which train tracks fit together", "", ...TRACKS.map((r) => `- ${r[0]} (${r[1]}): ${r[2]}. Ages ${r[3]}.`), "", "## Questions", "", ...tgFaq(M).flatMap(([q, a]) => [`### ${q}`, "", a, ""]));
  return L.join("\n");
}

// ---------- serve ----------
async function shellHtml(request, env) {
  const hd = new Headers({ accept: "text/html" });
  for (const k of ["user-agent", "accept-language"]) { const v = request.headers.get(k); if (v) hd.set(k, v); }
  try {
    const r = await fetch(new Request(new URL("/our-story", request.url).toString(), { headers: hd }), { cf: { cacheEverything: true, cacheTtl: 300 } });
    if (r.ok && (r.headers.get("content-type") || "").includes("text/html")) { const h = await r.text(); if (h.includes('<main id="page"')) return h; }
  } catch (e) {}
  return null;
}
const robots = (t, no) => t.replace(/<meta name="robots"[^>]*>/g, "").replace("</head>", `<meta name="robots" content="${no ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1"}"></head>`);

export function tgPage(shell, M, deps) {
  const url = SITE + TG_PATH;
  let page = deps.mdShell(shell, { title: tgTitle(), desc: tgDesc(M), url, md: TG_PATH + ".md", body: tgBody(M), ld: tgLd(M), img: { wide: { url: SITE + ART, w: 1500, h: 844 } } });
  if (!page) return null;
  // The shell is Our Story: keep the site-wide WebSite and Organization data, drop that page's own.
  page = page.replace(/<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/g, (m) => m.includes('id="rtt-tg-ld"') || (/"WebSite"|"Organization"/.test(m) && !/"VideoObject"|"Article"|"BlogPosting"|"Book"|"Event"|"Person"/.test(m)) ? m : "");
  // Our Story has a chat widget in its own Squarespace header code. It must not ride along (Matt, Dec 29 2026).
  page = page.replace(/<script\b[^>]*(?:leadconnectorhq\.com|msgsndr)[^>]*>\s*<\/script>/gi, "");
  if (!page.includes(`href="${TG_PATH}.md"`)) page = page.replace("</head>", `<link rel="alternate" type="text/markdown" href="${TG_PATH}.md" title="Train gifts as plain text"></head>`);
  try { page = stripAds(page); } catch (e) {}
  try { if (deps.siteDiet) page = deps.siteDiet(page, TG_PATH); } catch (e) { console.log("train gifts chrome", e && e.message); }
  return page;
}

export async function tgServe(request, env, ctx, deps) {
  const u = new URL(request.url), head = request.method === "HEAD";
  if (u.pathname === TG_PATH + "/") return new Response(null, { status: 301, headers: { location: SITE + TG_PATH + u.search, "cache-control": "public, max-age=3600" } });
  const db = env && env.EVENTS_DB;
  if (!db) return null;
  const md = u.pathname.endsWith(".md"), now = Date.now();
  const no = md || !TG_INDEXABLE || u.search.length > 1;
  const send = (t) => new Response(head ? null : md ? t : robots(t, no), { headers: { "content-type": md ? "text/markdown; charset=utf-8" : "text/html; charset=utf-8", "cache-control": "no-cache", "x-rtt-tg": "1", ...(no ? { "x-robots-tag": md ? "noindex" : "noindex, follow" } : {}), ...(md ? { link: `<${SITE}${TG_PATH}>; rel="canonical"` } : {}) } });
  const key = `https://rtt-tg.internal/${md ? "md" : "html"}?t=${Math.floor(now / 6e5)}&v=${VERSION}&b=${(deps && deps.build) || ""}`;
  try { const hit = await caches.default.match(key); if (hit) return send(await hit.text()); } catch (e) {}
  const M = tgModel(await tgLoad(db), now);
  if (M.shown.length < MIN_GIFTS) { console.log("train gifts: only", M.shown.length); return null; }
  let out;
  if (md) out = tgMarkdown(M);
  else { const shell = await shellHtml(request, env); out = shell && tgPage(shell, M, deps); }
  if (!out) return null;
  try { ctx.waitUntil(caches.default.put(key, new Response(out, { headers: { "cache-control": "public, max-age=600" } })).catch(() => {})); } catch (e) {}
  return send(out);
}
