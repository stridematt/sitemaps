/* Dec 26 2026. The Harry Potter article is a Squarespace post; this corrects it as it is served. Changes nothing that the post itself
   already says. Off switch: HP_POST_ON. test/hppost.test.mjs, docs/pass-popup.md
   1. Matt: "remove the free trial claim and send to the series page": every HBO Max link opens the series' own page on Prime Video
      (PASSPOP_HBO), the click script knows that address (hbo_max_click is the Google Ads conversion), no free trial anywhere.
   2. Matt: "remove the pre-premiere copy, rewrite the hero, add a button to the desktop hero, move the how-to section up, point the
      countdown at episode 3, then reset it each Sunday through the February 7 finale". hpWeek says what is out and what is next; the
      Worker writes it into the page and the same function runs in the browser, so a cached copy is right too.
   3. Matt: "do 1-5": no Prime needed, what the season costs, which plan, a parents' guide, one button text. Checked Dec 26 2026:
      aboutamazon.com (US customers "with or without Prime" can add HBO Max), Amazon's own plan page (Matt's screenshot: all three plans,
      Premium too, though HBO Max's help page leaves it out), commonsensemedia.org (8+), Prime Video (TV-PG, 61 and 62 minutes). */
import { PASSPOP_HBO, PASSPOP_POST } from "./passpop.js";
export const HP_POST_ON = true;

// Episode 3 is Sunday Jan 3 2027 at 8 PM Eastern, then one a week to episode 8 on Feb 7. Runs in the browser as well (toString): nothing
// from outside, plain old syntax, and no function inside it: Cloudflare's build wraps inner functions in a helper (__name) that a browser
// does not have, which stopped the whole script on Dec 26 2026 (no hbo_max_click from the hero).
export function hpWeek(now) {
  var first = Date.UTC(2027, 0, 4, 1), week = 6048e5, days = ["January 3", "January 10", "January 17", "January 24", "January 31", "February 7"], i = 0;
  while (i < 6 && now >= first + i * week) i++;
  // a month bought from Jan 8 on still runs on Feb 7
  var cost = now < Date.UTC(2027, 0, 8, 8) ? "Two months of Basic with Ads, $21.98 before taxes, takes you through the February 7 finale." : "One month of Basic with Ads, $10.99 before taxes, now covers all eight episodes.";
  if (i === 6) return { cost: cost, line: "All 8 episodes are streaming now.", btn: "Watch All 8 Episodes Now", count: "\u2726 All 8 episodes now on HBO Max \u2726" };
  var out = i ? "1 to " + (i + 2) : "1 and 2", fin = i === 5, m = Math.max(1, Math.ceil((first + i * week - now) / 6e4)), D = Math.floor(m / 1440), H = Math.floor(m % 1440 / 60), M = m % 60;
  var hrs = H + (H === 1 ? " hour" : " hours");
  return { cost: cost, line: "Episodes " + out + " are streaming now. Episode " + (i + 3) + (fin ? ", the finale," : "") + " arrives Sunday, " + days[i] + ".", btn: "Watch Episodes " + out + " Now",
    count: "\u2726 " + (fin ? "Finale" : "Episode " + (i + 3)) + " in " + (D ? D + (D === 1 ? " day, " : " days, ") + hrs : hrs + ", " + M + " min") + " \u2726" };
}
const CSS = `<style id="hp-now-css">html #rhp-fast.hp-now{display:block!important;position:relative}#rhp-fast.hp-now b{display:block;margin-top:10px;font:600 14px/1.35 Poppins,sans-serif;color:#fbeed0}#rhp-fast.hp-now a:focus-visible{outline:3px solid #fff;outline-offset:3px}
@media (min-width:768px){html #rhp-fast.hp-now{max-width:520px;margin:20px auto 0;padding:18px 20px 14px}html #rhp-fast.hp-now p{font-size:17px!important}}
@media (min-width:900px){html.rhp-hero2 .blog-item-top-wrapper{grid-template-rows:auto auto auto!important}html.rhp-hero2 .blog-item-top-wrapper>#rhp-fast.hp-now{grid-area:3/1;margin:22px 0 0;text-align:left}html.rhp-hero2 .blog-item-top-wrapper>#rhp-fast.hp-now a{text-align:center}html.rhp-hero2 .blog-item-top-wrapper>.rhp-heroimg{grid-area:1/2/span 3!important}}
@media (max-width:640px){.rhp .rhp-count{letter-spacing:.05em!important;padding:8px 12px!important}}
.hp-plans{display:grid;gap:12px;margin:18px 0 14px}.hp-plan{position:relative;padding:16px 18px;border:1.5px solid #e2cf9e;border-radius:14px;background:#fffaf0}.rhp a.hp-plan{display:block;color:#1c1c1c!important;text-decoration:none!important;font-weight:400;transition:transform .15s,box-shadow .15s;touch-action:manipulation}.rhp a.hp-plan:hover{border-color:#9b1b2a;box-shadow:0 8px 20px -8px rgba(110,15,28,.45);transform:translateY(-1px)}.rhp a.hp-plan:focus-visible{outline:3px solid #9b1b2a;outline-offset:2px}.hp-plan strong::after{content:"\\203a";margin-left:8px;color:#9b1b2a}.hp-plan.top strong{top:48px}.hp-plan.top{border:2px solid #c9a24a;background:#fbf0d8}.hp-plan b{display:block;font:700 1.25em/1.2 "Cormorant Garamond",Georgia,serif;color:#6e0f1c}.hp-plan strong{position:absolute;right:18px;bottom:auto;top:16px;color:#1f3d2c}.hp-plan span{display:block;font-size:16px;line-height:1.45}.hp-plan i{display:table;margin:0 0 8px;padding:4px 12px;border-radius:99px;background:#6e0f1c;color:#fff;font:600 13px/1.3 Poppins,sans-serif}
.hp-kids{padding:18px 22px;border:1.5px solid #e2cf9e;border-radius:14px;background:#fffaf0}.hp-kids ul{margin:0;padding-left:1.1em}.hp-kids li{margin:0 0 8px}</style>`;
const hero = (w) => `<div id="rhp-fast" class="hp-now"><p data-hp="line">${w.line}</p><a href="${PASSPOP_HBO}" target="_blank" rel="sponsored noopener" data-ke-skip data-no-rbo data-aff="hero" data-hp="btn">${w.btn}</a><b>From $10.99 a month on Prime Video. Cancel anytime.<br>No Prime membership needed.</b><small>Affiliate link: we may earn a commission at no extra cost to you.</small></div>`;
const go = (w, aff) => `<a href="${PASSPOP_HBO}" target="_blank" rel="sponsored noopener" data-ke-skip data-no-rbo data-aff="${aff}" class="rhp-btn" data-hp="btn">${w.btn}</a><p class="rhp-cta__fine">Affiliate link: we may earn a commission at no extra cost to you.</p>`;
const card = (aff, cls) => `<a class="${cls}" href="${PASSPOP_HBO}" target="_blank" rel="sponsored noopener" data-ke-skip data-no-rbo data-aff="${aff}">`;   // Matt: "i want these buttons to be clickable"
const plans = (w) => `<h3 id="hp-plans">Which HBO Max plan should you pick?</h3>
<p>Every plan has the whole series. <span data-hp="cost">${w.cost}</span></p>
<div class="hp-plans">${card("plan_basic", "hp-plan top")}<i>Best for most families</i><b>Basic with Ads</b><strong>$10.99 a month</strong><span>The lowest price. Full HD on 2 screens at once.</span></a>${card("plan_standard", "hp-plan")}<b>Standard</b><strong>$18.49 a month</strong><span>No ads during the show, plus 30 downloads for trips. Full HD on 2 screens at once.</span></a>${card("plan_premium", "hp-plan")}<b>Premium</b><strong>$22.99 a month</strong><span>The only plan with 4K, for a 4K TV. No ads during the show, plus 100 downloads.</span></a></div>
${go(w, "plans")}
`;
const kids = `<h2 id="parents-guide">Is the new Harry Potter series OK for kids? A quick guide for parents</h2>
<div class="hp-kids"><ul><li><strong>Rating:</strong> TV-PG for episodes 1 and 2 on Prime Video. The season was listed as TV-14 on HBO Max over the summer, so check the rating on each new episode.</li><li><strong>Age:</strong> <a href="https://www.commonsensemedia.org/tv-reviews/harry-potter-and-the-philosophers-stone" target="_blank" rel="noopener" data-ke-skip data-no-rbo>Common Sense Media</a> says 8 and up.</li><li><strong>Length:</strong> about an hour an episode.</li><li><strong>What to know:</strong> Harry is an orphan, and the story starts with the loss of his parents. Common Sense Media compares the violence and romance to the movies, and mentions explosions.</li><li><strong>Not ready yet?</strong> Start with a picture book. <a href="#our-story">See the one we picked for our five-year-old</a>.</li></ul></div>
`;
const JS = () => `<script id="rhp-countjs">(function(){var W=${hpWeek.toString()};function u(){var w=W(Date.now()),e=document.getElementById("rhp-count");document.querySelectorAll("[data-hp]").forEach(function(x){var t=w[x.getAttribute("data-hp")];if(t&&x.textContent!==t)x.textContent=t});if(e){e.textContent=w.count;e.hidden=false}}u();setInterval(u,30000);
var a=document.querySelector("#rhp-fast a");if(!a)return;function tr(){var pl=matchMedia("(max-width:767px)").matches?"hero_mobile":"hero_desktop",q={placement:pl,link_placement:pl,item:"hbo_max_prime_video",store:"amazon",link_text:a.textContent,page:"hogwarts_express_post",transport_type:"beacon"};["hbo_max_click","affiliate_click"].forEach(function(n){try{if(window.gtag)gtag("event",n,q);else(window.dataLayer=window.dataLayer||[]).push(Object.assign({event:n},q))}catch(e){}})}
a.addEventListener("click",tr);a.addEventListener("auxclick",function(v){if(v.button===1)tr()})})();</script>`;

const Q = "Is there a free trial of HBO Max on Prime Video\\?";
const cta = (head, was, now, sub) => [new RegExp('(<p class="rhp-cta__head">)' + head + '(</p>\\s*)<p class="rhp-cta__sub">' + was + "</p>"), `$1${now}$2<p class="rhp-cta__sub" data-hp="line">${sub}</p>`];
const swaps = (w) => [
  // 1. links and the trial
  [/https:\/\/www\.amazon\.com\/gp\/video\/channel\/b828553f-5962-4bdb-a807-5e962b9c4cf4\?tag=rallytakesthe-20/g, PASSPOP_HBO],
  ["video\\/(channel|storefront)/", "video\\/(channel|storefront|detail)/"],
  [/Free trial for new subscribers right now; offers come and go\. /g, ""],
  [/Prime Video is offering a free HBO Max trial for new subscribers right now; offers come and go\. /g, ""],
  [/ Right now, Prime Video is also offering a free trial of HBO Max\. These trials come and go, so check the current offer on the page before you sign up\./g, ""],
  [/Open the HBO Max page on (<a [^>]*data-aff="steps"[^>]*>)Prime Video Channels<\/a>/, "Open the $1Harry Potter series page on Prime Video</a>"],
  [new RegExp("<details[^>]*>\\s*<summary[^>]*>" + Q + "</summary>(?:(?!</details>)[\\s\\S])*</details>", "g"), ""],
  [new RegExp('\\{"@type":"Question","name":"' + Q + '","acceptedAnswer":\\{"@type":"Answer","text":"[^"]*"\\}\\},?', "g"), ""],
  // 2. the hero: one headline, one line, one button, on phones and computers
  [/(<h1[^>]*entry-title[^>]*>)\s*How to Watch the New Harry Potter Series and All 8 Movies[^<]*(<\/h1>)/, "$1How to Watch the New Harry Potter Series$2"],
  [/<script id="rhp-fastjs">[\s\S]*?<\/script>/, ""],
  [/<script id="rhp-countjs">[\s\S]*?<\/script>/, JS],
  // one button text everywhere; the bar's is short, so its words fit on a phone
  [/<a ([^>]*data-aff="(?:top_box|how_to_watch|trailer|mid_wightwick|movies|closing)"[^>]*)>[^<]*<\/a>/g, (m, a) => `<a ${a.replace(/ data-hp="btn"/, "")} data-hp="btn">${w.btn}</a>`],
  [/(<a [^>]*data-aff="sticky"[^>]*>)[^<]*/, "$1Watch Now"], ['{link_text:"Get HBO Max on Prime Video"}', '{link_text:"Watch Now"}'],
  // no Prime needed, what it costs, and the plans
  [/(<li><strong>Where:<\/strong> )HBO and HBO Max, which you can add right inside Amazon Prime Video<\/li>(?!<li><strong>Do I need)/, "$1HBO and HBO Max, which you can add right inside Amazon Prime Video</li><li><strong>Do I need Prime?</strong> No. In the US, any Amazon account works</li>"],
  [/(<li><strong>Price:<\/strong> )HBO Max on Prime Video starts at \$10\.99 a month for Basic with Ads, before taxes<\/li>/, () => `<li><strong>Price:</strong> From $10.99 a month. <span data-hp="cost">${w.cost}</span></li>`],
  [/<li>Sign in to your Amazon account\.<\/li>/, "<li>Sign in to your Amazon account. You do not need a Prime membership.</li>"],
  [/<li>Pick a plan\. In the US, HBO Max on Prime Video Channels starts at [^<]*<\/li>/, () => `<li>Pick a plan: $10.99 a month with ads, $18.49 without or $22.99 with 4K, before taxes. <a href="#hp-plans">Help me choose</a>. Prices can change, so check Amazon\u2019s page before you subscribe.</li>`],
  [/In the US, HBO Max on Prime Video Channels starts at \$10\.99 a month for Basic with Ads, \$18\.49 a month for Standard and \$22\.99 a month for Premium, before taxes\./g, () => "In the US, HBO Max on Prime Video is $10.99 a month for Basic with Ads, $18.49 a month for Standard with no ads during the show, or $22.99 a month for Premium with 4K, before taxes."],
  [/Prime members can add HBO Max as a paid channel inside Prime Video and watch it there\./g, "You can add HBO Max inside Prime Video and watch it there. In the US you do not need a Prime membership, only an Amazon account."],
  // the bar at the bottom follows the first button of the article (the trailer is further down now)
  ['t=document.querySelector(".rhp-btn--trailer")', "t=document.querySelector('.rhp a[data-aff=\"top_box\"]')"],
  [/(<i id="rhp-stick-c">)[^<]*/, "$1" + w.count.replace(/\u2726/g, "").trim()],
  [/(<p class="rhp-count" id="rhp-count")[^>]*>[^<]*/, "$1>" + w.count],
  // 3. nothing from before the premiere
  [/Holden with his Hedwig owl, counting down to a Harry Potter Christmas\./, "Holden with his Hedwig owl."],
  [/Updated December 20, 2026/, "Updated December 26, 2026"], [/"dateModified":"2026-12-20"/g, '"dateModified":"2026-12-26"'],
  [/Where to watch Harry Potter this Christmas: the new HBO series premieres Dec 25 on HBO Max with all 8 movies\. How to watch on Prime Video, plus the schedule\./g, "Where to watch the new Harry Potter series: now streaming on HBO Max with all 8 movies. How to watch on Prime Video, plus the episode schedule."],
  [/(<li><strong>When:<\/strong> )Friday, December 25, 2026, at 12:00 a\.m\. PT \/ 3:00 a\.m\. ET, two episodes at once/, "$1Out now, since December 25. New episodes every Sunday at 8:00 p.m. ET from January 3 to February 7"],
  [/ The series premieres December 25\.(<\/p>)/, "$1"],
  [/ together as a family on Christmas Day and fast forward/, " together as a family and fast forward"],
  [/nothing new to set up on Christmas morning\./, "nothing new to set up."],
  [/Before the premiere, print our (<a [^>]*>[^<]*<\/a>) for the kids to color while you count down to Christmas\./, "Print our $1 for the kids to color while you wait for the next episode."],
  [/<li>On Christmas morning, press play\. The first two episodes unlock at 12:00 a\.m\. PT\.<\/li>/, `<li>Press play. <span data-hp="line">${w.line}</span></li>`],
  cta("See Wightwick Hall\u2019s first trip to Hogwarts on Christmas Day", "The first two episodes of the new series arrive[^<]*", "See Wightwick Hall\u2019s first trip to Hogwarts", w.line),
  cta("Set it up before Christmas Eve", "Christmas Eve is busy enough\\.[^<]*", "Start watching tonight", w.line),
  cta("Ready for Christmas morning\\?", "Two episodes, 12:00 a\\.m\\. PT[^<]*", "Ready to watch?", w.line),
  [/On Christmas morning, if all goes to plan, we will be on the couch/, "When we watch it together, we will be on the couch"],
  [/If you are turning the premiere into a family event/, "If you are turning a new episode into a family event"],
  [/decor for a Christmas morning or Sunday night premiere/, "decor for a Sunday night episode"],
  [/What time does the new Harry Potter series come out on Christmas\?/g, "When do new Harry Potter episodes come out?"],
  [/The first two episodes arrive on Friday, December 25, 2026, at 12:00 a\.m\. PT, 3:00 a\.m\. ET and 8:00 a\.m\. GMT\./g, "The first two episodes came out on Friday, December 25, 2026. New episodes arrive every Sunday at 8:00 p.m. ET, 5:00 p.m. PT, from January 3 through the finale on February 7, 2027."],
  [/then watch together on Christmas Day and skip past/g, "then watch together and skip past"],
];

// the steps, the prices and the schedule go right under the top box. The premiere-time part goes (the FAQ has it); the watch party stays put.
function howToUp(h) {
  const at = ['<div class="rhp-video">', '<h2 id="our-story"', '<h2 id="how-to-watch"', "<h3>Premiere time where you live</h3>", '<h3 id="watch-party"', '<h3 id="episode-schedule"', '<h2 id="harry-potter-movies"'].map((s) => h.indexOf(s));
  if (at.some((v, i) => v < 0 || (i && v <= at[i - 1]))) return h;
  const [top, , how, prem, party, sched, end] = at;
  return h.slice(0, top) + h.slice(how, prem) + h.slice(sched, end) + h.slice(top, how) + h.slice(party, sched) + h.slice(end);
}
export function hpPost(html, path, now = Date.now()) {
  if (!HP_POST_ON || !html || path !== PASSPOP_POST) return html;
  const w = hpWeek(now);
  let h = howToUp(swaps(w).reduce((x, [a, b]) => x.replace(a, b), html));
  if (!h.includes('id="hp-plans"')) h = h.replace('<h3 id="episode-schedule"', () => plans(w) + '<h3 id="episode-schedule"');
  if (!h.includes('id="parents-guide"')) h = h.replace('<div class="rhp-video">', () => kids + '<div class="rhp-video">');
  // "On this page" sits under the steps and the schedule now
  h = h.replace(/<nav class="rhp-jump"[\s\S]*?<\/nav>/, (n) => n.replace(/<a [^>]*#(?:how-to-watch|episode-schedule)"[^>]*>[^<]*<\/a>/g, ""));
  h = h.replace(/<style id="hp-now-css">[\s\S]*?<\/style>/, "").replace(/<div id="rhp-fast" class="hp-now">[\s\S]*?<\/div>/, "");   // its own earlier copy
  {
    const x = h.replace(/(<div class="blog-item-top-wrapper"[^>]*>[\s\S]*?)(<\/div>\s*<div class="blog-item-content-wrapper")/, (m, a, b) => a + hero(w) + b);
    if (x !== h) h = x.replace("</head>", CSS + "</head>");
  }
  return h;
}
