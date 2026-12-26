/* Dec 26 2026. The Harry Potter article is a Squarespace post; this corrects it as it is served. Changes nothing that the post itself
   already says. Off switch: HP_POST_ON. test/hppost.test.mjs, docs/pass-popup.md
   1. Matt: "remove the free trial claim and send to the series page": every HBO Max link opens the series' own page on Prime Video
      (PASSPOP_HBO), the click script knows that address (hbo_max_click is the Google Ads conversion), no free trial anywhere.
   2. Matt: "remove the pre-premiere copy, rewrite the hero, add a button to the desktop hero, move the how-to section up, point the
      countdown at episode 3, then reset it each Sunday through the February 7 finale". hpWeek says what is out and what is next; the
      Worker writes it into the page and the same function runs in the browser, so a cached copy is right too. */
import { PASSPOP_HBO, PASSPOP_POST } from "./passpop.js";
export const HP_POST_ON = true;

// Episode 3 is Sunday Jan 3 2027 at 8 PM Eastern, then one a week to episode 8 on Feb 7. Runs in the browser as well (toString): nothing
// from outside, plain old syntax.
export function hpWeek(now) {
  var first = Date.UTC(2027, 0, 4, 1), week = 6048e5, days = ["January 3", "January 10", "January 17", "January 24", "January 31", "February 7"], i = 0;
  while (i < 6 && now >= first + i * week) i++;
  if (i === 6) return { line: "All 8 episodes are streaming now.", btn: "Watch All 8 Episodes Now", count: "\u2726 All 8 episodes now on HBO Max \u2726" };
  var out = i ? "1 to " + (i + 2) : "1 and 2", fin = i === 5, m = Math.max(1, Math.ceil((first + i * week - now) / 6e4)), D = Math.floor(m / 1440), H = Math.floor(m % 1440 / 60), M = m % 60;
  var n = function (v, w) { return v + " " + w + (v === 1 ? "" : "s"); };
  return { line: "Episodes " + out + " are streaming now. Episode " + (i + 3) + (fin ? ", the finale," : "") + " arrives Sunday, " + days[i] + ".", btn: "Watch Episodes " + out + " Now",
    count: "\u2726 " + (fin ? "Finale" : "Episode " + (i + 3)) + " in " + (D ? n(D, "day") + ", " + n(H, "hour") : n(H, "hour") + ", " + M + " min") + " \u2726" };
}
const CSS = `<style id="hp-now-css">html #rhp-fast.hp-now{display:block!important;position:relative}#rhp-fast.hp-now b{display:block;margin-top:10px;font:600 14px/1.35 Poppins,sans-serif;color:#fbeed0}#rhp-fast.hp-now a:focus-visible{outline:3px solid #fff;outline-offset:3px}
@media (min-width:768px){html #rhp-fast.hp-now{max-width:520px;margin:20px auto 0;padding:18px 20px 14px}html #rhp-fast.hp-now p{font-size:17px!important}}
@media (min-width:900px){html.rhp-hero2 .blog-item-top-wrapper{grid-template-rows:auto auto auto!important}html.rhp-hero2 .blog-item-top-wrapper>#rhp-fast.hp-now{grid-area:3/1;margin:22px 0 0;text-align:left}html.rhp-hero2 .blog-item-top-wrapper>#rhp-fast.hp-now a{text-align:center}html.rhp-hero2 .blog-item-top-wrapper>.rhp-heroimg{grid-area:1/2/span 3!important}}
@media (max-width:640px){.rhp .rhp-count{letter-spacing:.05em!important;padding:8px 12px!important}}</style>`;
const hero = (w) => `<div id="rhp-fast" class="hp-now"><p data-hp="line">${w.line}</p><a href="${PASSPOP_HBO}" target="_blank" rel="sponsored noopener" data-ke-skip data-no-rbo data-aff="hero" data-hp="btn">${w.btn}</a><b>From $10.99 a month on Prime Video. Cancel anytime.</b><small>Affiliate link: we may earn a commission at no extra cost to you.</small></div>`;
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
  // "On this page" sits under the steps and the schedule now
  h = h.replace(/<nav class="rhp-jump"[\s\S]*?<\/nav>/, (n) => n.replace(/<a [^>]*#(?:how-to-watch|episode-schedule)"[^>]*>[^<]*<\/a>/g, ""));
  if (!h.includes('id="rhp-fast"')) {
    const x = h.replace(/(<div class="blog-item-top-wrapper"[^>]*>[\s\S]*?)(<\/div>\s*<div class="blog-item-content-wrapper")/, (m, a, b) => a + hero(w) + b);
    if (x !== h) h = x.replace("</head>", CSS + "</head>");
  }
  return h;
}
