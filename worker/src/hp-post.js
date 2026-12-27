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
import { hpWeek } from "./hp-week.js";
export { hpWeek };
import { hpPhotos } from "./hp-img.js";
import { ep1, EP1_CSS } from "./hp-ep1.js";
import { ep2, start, EP2_CSS } from "./hp-ep2.js";
export const HP_POST_ON = true;

const CSS = `<style id="hp-now-css">html #rhp-fast.hp-now{display:block!important;position:relative}#rhp-fast.hp-now b{display:block;margin-top:10px;font:600 14px/1.35 Poppins,sans-serif;color:#fbeed0}#rhp-fast.hp-now a:focus-visible{outline:3px solid #fff;outline-offset:3px}
@media (min-width:768px){html #rhp-fast.hp-now{max-width:520px;margin:20px auto 0;padding:18px 20px 14px}html #rhp-fast.hp-now p{font-size:17px!important}}
@media (min-width:900px){html.rhp-hero2 .blog-item-top-wrapper{grid-template-rows:auto auto auto!important}html.rhp-hero2 .blog-item-top-wrapper>#rhp-fast.hp-now{grid-area:3/1;margin:22px 0 0;text-align:left}html.rhp-hero2 .blog-item-top-wrapper>#rhp-fast.hp-now a{text-align:center}html.rhp-hero2 .blog-item-top-wrapper>.rhp-heroimg{grid-area:1/2/span 3!important}}
@media (max-width:640px){.rhp .rhp-count{letter-spacing:.05em!important;padding:8px 12px!important}}
.hp-plans{display:grid;gap:12px;margin:18px 0 14px}.hp-plan{position:relative;padding:16px 18px;border:1.5px solid #e2cf9e;border-radius:14px;background:#fffaf0}.rhp a.hp-plan{display:block;color:#1c1c1c!important;text-decoration:none!important;font-weight:400;transition:transform .15s,box-shadow .15s;touch-action:manipulation}.rhp a.hp-plan:hover{border-color:#9b1b2a;box-shadow:0 8px 20px -8px rgba(110,15,28,.45);transform:translateY(-1px)}.rhp a.hp-plan:focus-visible{outline:3px solid #9b1b2a;outline-offset:2px}.hp-plan strong::after{content:"\\203a";margin-left:8px;color:#9b1b2a}.hp-plan.top strong{top:48px}.hp-plan.top{border:2px solid #c9a24a;background:#fbf0d8}.hp-plan b{display:block;font:700 1.25em/1.2 "Cormorant Garamond",Georgia,serif;color:#6e0f1c}.hp-plan strong{position:absolute;right:18px;bottom:auto;top:16px;color:#1f3d2c}.hp-plan span{display:block;font-size:16px;line-height:1.45}.hp-plan i{display:table;margin:0 0 8px;padding:4px 12px;border-radius:99px;background:#6e0f1c;color:#fff;font:600 13px/1.3 Poppins,sans-serif}
.hp-kids{padding:18px 22px;border:1.5px solid #e2cf9e;border-radius:14px;background:#fffaf0}.hp-kids ul{margin:0;padding-left:1.1em}.hp-kids li{margin:0 0 8px}
@media (max-width:440px){.rhp a.rhp-btn[data-hp],html #rhp-fast.hp-now a{padding-left:8px!important;padding-right:8px!important;letter-spacing:0!important;white-space:nowrap}.rhp a.rhp-btn[data-hp]{font-size:clamp(13px,4.1vw,16px)!important}html #rhp-fast.hp-now a{font-size:clamp(14px,4.3vw,16.5px)}.blog-item-title::before{letter-spacing:.08em!important;font-size:clamp(9.5px,2.9vw,11.5px)!important}}
${EP1_CSS}${EP2_CSS}.hp-sub{margin:12px auto 0!important;max-width:30em;font:500 clamp(15.5px,1.5vw,19px)/1.4 Poppins,sans-serif!important}html.rhp-hero2 .hp-sub{margin-left:0!important}.hp-sub a{color:#fbeed0!important;text-decoration:underline!important;text-decoration-color:rgba(244,220,150,.6)!important;text-underline-offset:4px}.rhp a.hp-read{display:block;position:relative;margin:18px 0;padding:15px 44px 15px 18px;border:1.5px solid #c9a24a;border-left:6px solid #9b1b2a;border-radius:14px;background:#fbf0d8;color:#1c1c1c!important;text-decoration:none!important}.rhp a.hp-read:hover{border-color:#9b1b2a}.hp-read b{display:block;font:700 18px/1.3 Poppins,sans-serif;color:#6e0f1c}.hp-read span{display:block;margin-top:3px;font-size:16px;line-height:1.45}.hp-read::after{content:"\\203a";position:absolute;right:18px;top:50%;transform:translateY(-54%);font-size:30px;color:#9b1b2a}.rhp .rhp-quick li a{color:#f7e3ae!important;text-decoration-color:currentColor!important}.hp-sub a:focus-visible,.rhp a.hp-read:focus-visible{outline:3px solid #c9a24a;outline-offset:3px}.hp-ql{display:block;margin-top:6px}.hp-ep td{white-space:nowrap}.hp-ep.next td{background:#fbf0d8!important;font-weight:700}.hp-ep.out td:last-child{color:#1f5d3a;font-weight:700}.rhp [id]{scroll-margin-top:84px}
@media (max-width:640px){
.blog-item-top-wrapper{padding:20px 16px 18px!important;margin-bottom:16px!important}.blog-item-top-wrapper>.blog-item-meta-wrapper{display:none!important}
html #rhp-fast.hp-now{margin:14px 0 4px;padding:14px 12px 12px}#rhp-fast.hp-now small{font-size:12px}.blog-item-top-wrapper .rhp-heroimg{max-width:168px!important;margin-top:14px!important}
.rhp .rhp-byline{margin:0 0 12px!important;font-size:11px!important;letter-spacing:.05em}
.rhp a.rhp-btn{box-sizing:border-box;min-height:54px!important;padding-top:8px!important;padding-bottom:8px!important}
.rhp h2{margin-top:1.15em!important;padding-top:1em}.rhp h3{margin-top:1.3em}
.rhp > p:not([class]),.rhp > ul:not([class]) li,.rhp > ol:not([class]) li,.rhp .rhp-sec > p:not([class]),.rhp .rhp-sec > ul:not([class]) li,.rhp .rhp-steps > p:not([class]),.rhp .rhp-steps ol li,.rhp .rhp-duo > p{font-size:18.5px!important;line-height:1.55!important}
.rhp-quick,.rhp .rhp-cta{margin:18px 0}.rhp-quick li{font-size:16px;line-height:1.45;margin:0 0 7px}.rhp-quick__label{font-size:13.5px!important;letter-spacing:.03em}
.hp-ql{margin-top:2px;font-size:0}.hp-ql a{display:inline-flex;align-items:center;min-height:42px;margin-right:18px;font-size:13.5px}.rhp h3{margin-bottom:.4em}.rhp h3+p{margin-top:.4em!important}
.rhp .rhp-steps ol li{padding-left:46px!important;margin-bottom:10px!important}
.rhp .rhp-sec.is-collapsed{max-height:236px}.rhp .rhp-more{margin-top:2px}
.rhp ol.rhp-chapters a{padding:9px 0!important}.rhp .rhp-jump a{padding:14px 15px}
a.rhp-stick__b{display:inline-flex!important;align-items:center;min-height:44px;box-sizing:border-box;padding:0 16px!important;font-size:14px!important}html .rhp-stick{padding-top:5px;padding-bottom:5px}html .rhp-stick__x{width:44px;height:44px;margin-left:-4px}
.rhp-prod .rhp-prod__price small{line-height:1.3}
.rhp-prod .rhp-prod__row{display:grid!important;grid-template-columns:108px 1fr;gap:4px 14px;align-items:start}.rhp-prod .rhp-prod__body{display:contents}
.rhp-prod .rhp-prod__imgwrap{grid-column:1;grid-row:1/span 2;width:108px;max-width:none;margin:0}.rhp-prod .rhp-prod__title{grid-column:2;grid-row:1;margin:0;font-size:1.22em!important;line-height:1.15}.rhp-prod .rhp-prod__price{grid-column:2;grid-row:2;margin:0;font-size:15px}
.rhp-prod .rhp-prod__list{grid-column:1/-1;grid-row:3;margin:6px 0 8px}.rhp-prod .rhp-prod__list li:nth-child(n+3){display:none}.rhp-prod .rhp-prod__body>.rhp-btn{grid-column:1/-1;grid-row:4;min-height:48px!important}
#where-to-ride-more .rhp-table thead{display:none}#where-to-ride-more .rhp-table tr{display:block;padding:10px 4px;border-bottom:1px solid #eadcb8}#where-to-ride-more .rhp-table td{display:block;padding:1px 8px!important;border:0!important;background:none!important}#where-to-ride-more .rhp-table td:first-child{font-weight:700;color:#6e0f1c;font-size:16px}#where-to-ride-more .rhp-table td:nth-child(2){color:#6b5a3a;font-size:14px}
}</style>`;
const hero = (w) => `<div id="rhp-fast" class="hp-now"><p data-hp="line">${w.line}</p><a href="${PASSPOP_HBO}" target="_blank" rel="sponsored noopener" data-ke-skip data-no-rbo data-aff="hero" data-hp="btn">${w.btn}</a><b>From $10.99 a month on Prime Video. Cancel anytime.<br>No Prime membership needed.</b><small>Affiliate link: we may earn a commission at no extra cost to you.</small></div>`;
const go = (w, aff) => `<a href="${PASSPOP_HBO}" target="_blank" rel="sponsored noopener" data-ke-skip data-no-rbo data-aff="${aff}" class="rhp-btn" data-hp="btn">${w.btn}</a><p class="rhp-cta__fine">Affiliate link: we may earn a commission at no extra cost to you.</p>`;
const card = (aff, cls) => `<a class="${cls}" href="${PASSPOP_HBO}" target="_blank" rel="sponsored noopener" data-ke-skip data-no-rbo data-aff="${aff}">`;   // Matt: "i want these buttons to be clickable"
const plans = (w) => `<h3 id="hp-plans">Which HBO Max plan should you pick?</h3>
<p>Every plan has the whole series. <span data-hp="cost">${w.cost}</span></p>
<div class="hp-plans">${card("plan_basic", "hp-plan top")}<i>Best for most families</i><b>Basic with Ads</b><strong>$10.99 a month</strong><span>The lowest price. Full HD on 2 screens at once.</span></a>${card("plan_standard", "hp-plan")}<b>Standard</b><strong>$18.49 a month</strong><span>No ads during the show, plus 30 downloads for trips. Full HD on 2 screens at once.</span></a>${card("plan_premium", "hp-plan")}<b>Premium</b><strong>$22.99 a month</strong><span>The only plan with 4K, for a 4K TV. No ads during the show, plus 100 downloads.</span></a></div>
${go(w, "plans")}
`;
const kids = `<h2 id="parents-guide">Is the new Harry Potter series OK for kids? A quick guide for parents</h2>
<p><strong>Yes, with a little help.</strong> We watched both episodes with our five-year-old. Episode 1 is OK if you <a href="#episode-1">skip three parts</a>. Episode 2 is <a href="#episode-2">totally fine as it is</a>.</p>
${start}
<div class="hp-kids"><ul><li><strong>Scariest part:</strong> the first 3 minutes and 30 seconds of episode 1, when Voldemort comes for Harry\u2019s parents. Start after it with little kids.</li><li><strong>Also know:</strong> Harry\u2019s aunt, uncle and cousin are mean to him. There is bullying at school, some rough handling and name-calling.</li><li><strong>Good for:</strong> talking about why we are kind to people who are different.</li><li><strong>Rating:</strong> TV-PG for episodes 1 and 2 on Prime Video. Check each new episode, since later ones can be rated higher.</li><li><strong>Age:</strong> Common Sense Media says 8 and up.</li><li><strong>Length:</strong> 61 minutes for episode 1 and 62 for episode 2.</li><li><strong>Not ready yet?</strong> Start with a picture book. <a href="#our-story">See the one we picked for Holden</a>.</li></ul></div>
`;
// one short line an episode, so it reads at a glance on a phone; "Out now" moves down the list each Sunday
const EPS = [["Episodes 1, 2", "Fri, Dec 25"], ["Episode 3", "Sun, Jan 3"], ["Episode 4", "Sun, Jan 10"], ["Episode 5", "Sun, Jan 17"], ["Episode 6", "Sun, Jan 24"], ["Episode 7", "Sun, Jan 31"], ["Episode 8, finale", "Sun, Feb 7"]];
const schedule = (w) => `<thead><tr><th>Episode</th><th>Date</th><th>Time</th></tr></thead><tbody>${EPS.map(([e, d], i) => `<tr class="hp-ep${i + 2 < w.next ? " out" : i + 2 === w.next ? " next" : ""}" data-ep="${i + 2}"><td>${e}</td><td>${d}</td><td>${i + 2 < w.next ? "Out now" : "8 p.m. ET"}</td></tr>`).join("")}</tbody>`;
const JS = () => `<script id="rhp-countjs">(function(){var W=${hpWeek.toString()};function u(){var w=W(Date.now()),e=document.getElementById("rhp-count");document.querySelectorAll("[data-hp]").forEach(function(x){var t=w[x.getAttribute("data-hp")];if(t&&x.textContent!==t)x.textContent=t});if(e){e.textContent=w.count;e.hidden=false}document.querySelectorAll("tr[data-ep]").forEach(function(r){var n=+r.getAttribute("data-ep"),t=n<w.next?"Out now":"8 p.m. ET";r.className="hp-ep"+(n<w.next?" out":n===w.next?" next":"");if(r.lastElementChild.textContent!==t)r.lastElementChild.textContent=t})}u();setInterval(u,30000);
// ads that load above the target after a jump push it down; put it back for 4 seconds, unless the reader has moved
document.addEventListener("click",function(v){var l=v.target.closest&&v.target.closest('.rhp a[href^="#"],.hp-sub a'),t=l&&document.getElementById(l.getAttribute("href").slice(1)),n=0,off=0;if(!t)return;var stop=function(){off=1};["wheel","touchstart","keydown","mousedown"].forEach(function(k){addEventListener(k,stop,{once:true,passive:true})});var iv=setInterval(function(){if(off||++n>8)return clearInterval(iv);var y=t.getBoundingClientRect().top;if(n>1&&(y<40||y>230))t.scrollIntoView({behavior:"instant",block:"start"})},500)});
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
  [/(<h1[^>]*entry-title[^>]*>[^<]*<\/h1>)(?!<p class="hp-sub")/, '$1<p class="hp-sub"><a href="#parents-guide">We watched it with our five-year-old. Here is where to start and what to skip.</a></p>'],
  [/<script id="rhp-fastjs">[\s\S]*?<\/script>/, ""],
  [/<script id="rhp-countjs">[\s\S]*?<\/script>/, JS],
  // one button text everywhere; the bar's is short, so its words fit on a phone
  [/<a ([^>]*data-aff="(?:top_box|how_to_watch|trailer|mid_wightwick|movies|closing)"[^>]*)>[^<]*<\/a>/g, (m, a) => `<a ${a.replace(/ data-hp="btn"/, "")} data-hp="btn">${w.btn}</a>`],
  [/(<a [^>]*data-aff="sticky"[^>]*>)[^<]*/, "$1Watch Now"], ['{link_text:"Get HBO Max on Prime Video"}', '{link_text:"Watch Now"}'],
  // no Prime needed, what it costs, and the plans
  [/(<li><strong>Where:<\/strong> )HBO and HBO Max, which you can add right inside Amazon Prime Video<\/li>(?!<li><strong>Do I need)/, "$1HBO and HBO Max, which you can add right inside Amazon Prime Video</li><li><strong>Do I need Prime?</strong> No. In the US, any Amazon account works</li>"],
  [/(<li><strong>The 8 movies:<\/strong>[^<]*<\/li>)(?!<li><strong>With kids)/, '$1<li><strong>With kids?</strong> We watched both episodes with our five-year-old. <a href="#parents-guide">See where to start and what to skip</a></li>'],
  [/(<li><strong>Price:<\/strong> )HBO Max on Prime Video starts at \$10\.99 a month for Basic with Ads, before taxes<\/li>/, () => `<li><strong>Price:</strong> From $10.99 a month. <span data-hp="cost">${w.cost}</span></li>`],
  [/<li>Sign in to your Amazon account\.<\/li>/, "<li>Sign in to your Amazon account. You do not need a Prime membership.</li>"],
  [/<li>Pick a plan\. In the US, HBO Max on Prime Video Channels starts at [^<]*<\/li>/, () => `<li>Pick a plan: $10.99 a month with ads, $18.49 without or $22.99 with 4K, before taxes. <a href="#hp-plans">Help me choose</a>. Prices can change, so check Amazon\u2019s page before you subscribe.</li>`],
  [/In the US, HBO Max on Prime Video Channels starts at \$10\.99 a month for Basic with Ads, \$18\.49 a month for Standard and \$22\.99 a month for Premium, before taxes\./g, () => "In the US, HBO Max on Prime Video is $10.99 a month for Basic with Ads, $18.49 a month for Standard with no ads during the show, or $22.99 a month for Premium with 4K, before taxes."],
  [/Prime members can add HBO Max as a paid channel inside Prime Video and watch it there\./g, "You can add HBO Max inside Prime Video and watch it there. In the US you do not need a Prime membership, only an Amazon account."],
  // Dec 26 2026, phone pass: the steps come sooner, no gift that Amazon does not have, nothing that waits for Christmas
  [/(<p>This is how our family watches\.)[^<]*<\/p>/, "$1 There is no extra app and no new password. It lands on your Amazon bill, and you can cancel any time.</p>"],
  ["if(i.inStock===false||!i.livePrice){p.innerHTML=", "if(i.inStock===false||!i.livePrice){c.hidden=true;c.style.display='none';p.innerHTML="],
  [/If someone in your house is counting down to Christmas with a Hedwig owl too, these are the Hogwarts Express gifts we would put under the tree, from a train a preschooler can run on the living room floor to/, "If someone in your house has a Hedwig owl too, these are the Hogwarts Express gifts we would pick, from small sets for kids to"],
  [/is in one app for the holidays\./, "is in one app."], [/, and a perfect Christmas Eve read-aloud/, ""],
  [/(at no extra cost to you\.) (<a [^>]*#how-to-watch"[^>]*>(?:(?!<\/p>)[\s\S])*<\/a>)(<\/p>)/, '$1<span class="hp-ql">$2</span>$3'],
  [/(<p class="rhp-quick__label">)How and where to watch the new Harry Potter series and movies/, "$1The quick answer"],
  // the bar at the bottom follows the first button of the article (the trailer is further down now)
  ['t=document.querySelector(".rhp-btn--trailer")', "t=document.querySelector('.rhp a[data-aff=\"top_box\"]')"],
  [/(<i id="rhp-stick-c">)[^<]*/, "$1" + w.count.replace(/\u2726/g, "").trim()],
  [/(<p class="rhp-count" id="rhp-count")[^>]*>[^<]*/, "$1>" + w.count],
  // 3. nothing from before the premiere
  [/Holden with his Hedwig owl, counting down to a Harry Potter Christmas\./g, "Holden with his Hedwig owl."],
  [/Updated December 20, 2026/, "Updated December 26, 2026"], [/"dateModified":"2026-12-20"/g, '"dateModified":"2026-12-26"'],
  [/Where to watch Harry Potter this Christmas: the new HBO series premieres Dec 25 on HBO Max with all 8 movies\. How to watch on Prime Video, plus the schedule\./g, "Where to watch the new Harry Potter series: on HBO Max with all 8 movies. How to add it on Prime Video, the schedule, and where to start with kids."],
  [/(<li><strong>When:<\/strong> )Friday, December 25, 2026, at 12:00 a\.m\. PT \/ 3:00 a\.m\. ET, two episodes at once/, "$1Out now, since December 25. New episodes every Sunday at 8:00 p.m. ET from January 3 to February 7"],
  [/ The series premieres December 25\.(<\/p>)/, "$1"],
  // they have watched episode 1 (hp-ep1.js)
  [/including last night\u2019s family Christmas party!/, "including our family Christmas party!"],
  [/<p>As parents, we have honestly questioned(?:(?!<\/p>)[\s\S])*We have not introduced Holden to it yet\.<\/p>/, "<p>As parents, we honestly questioned whether it was OK to let a five-year-old watch Harry Potter. Then the new series came out, and we wanted to see it together.</p>"],
  [/<p>Our plan is to (<a [^>]*data-aff="inline_plan"[^>]*>)watch the new series<\/a>(?:(?!<\/p>)[\s\S])*<\/p>/, `<p>So we $1watched episode 1</a> with Holden and skipped three parts, about five minutes in all. He loved the penguins and the giraffes at the zoo. When the snake started talking, he said, \u201cOh my gosh, the snake talks!\u201d And when it thanked Harry: \u201cHe is a nice snake!\u201d</p><p>He had good questions too, like why Harry\u2019s aunt and uncle would not let him have his letter. We wrote down what we told him.</p><a class="hp-read" href="#episode-1"><b>Our episode 1 guide for parents</b><span>What to skip, minute by minute, and how we answered Holden\u2019s questions</span></a><p>Then we watched episode 2, and nothing in it scared him. When the Hogwarts Express showed up: \u201cA train! A train!\u201d When Harry got Gryffindor: \u201cWhy not Hufflepuff? I am a Hufflepuff.\u201d Holden just started kindergarten, and he wanted to know if Harry got the mean teacher.</p><a class="hp-read" href="#episode-2"><b>Our episode 2 guide for parents</b><span>The Sorting Hat, every train moment, and why it feels like starting kindergarten</span></a>`],
  [/nothing new to set up on Christmas morning\./, "nothing new to set up."],
  [/Before the premiere, print our (<a [^>]*>[^<]*<\/a>) for the kids to color while you count down to Christmas\./, "Print our $1 for the kids to color while you wait for the next episode."],
  [/<li>On Christmas morning, press play\. The first two episodes unlock at 12:00 a\.m\. PT\.<\/li>/, `<li>Press play. <span data-hp="line">${w.line}</span></li>`],
  cta("See Wightwick Hall\u2019s first trip to Hogwarts on Christmas Day", "The first two episodes of the new series arrive[^<]*", "See Wightwick Hall\u2019s first trip to Hogwarts", w.line),
  cta("Set it up before Christmas Eve", "Christmas Eve is busy enough\\.[^<]*", "Start watching tonight", w.line),
  cta("Ready for Christmas morning\\?", "Two episodes, 12:00 a\\.m\\. PT[^<]*", "Ready to watch?", w.line),
  [/On Christmas morning, if all goes to plan, we will be on the couch/, "For the next episode, we will be on the couch again"],
  [/When that scarlet engine whistles and pulls away from King\u2019s Cross, we will know something most viewers will not\./, "When that scarlet engine showed up in episode 2, we knew something most viewers do not."],
  [/And when Harry boards the Hogwarts Express for the very first time, we already know what we will whisper to Holden: that train is real\. Here is its story\./, "And when the Hogwarts Express shows up, here is what to whisper to your train lover: that train is real. Here is its story."],
  [/A brand new generation of kids is about to meet Harry/, "A brand new generation of kids is meeting Harry"],
  [/If you are turning the premiere into a family event/, "If you are turning a new episode into a family event"],
  [/decor for a Christmas morning or Sunday night premiere/, "decor for a Sunday night episode"],
  [/What time does the new Harry Potter series come out on Christmas\?/g, "When do new Harry Potter episodes come out?"],
  [/The first two episodes arrive on Friday, December 25, 2026, at 12:00 a\.m\. PT, 3:00 a\.m\. ET and 8:00 a\.m\. GMT\./g, "The first two episodes came out on Friday, December 25, 2026. New episodes arrive every Sunday at 8:00 p.m. ET, 5:00 p.m. PT, from January 3 through the finale on February 7, 2027."],
  [/Every family has to make that call for their own child\. Our son is five and has not seen any Harry Potter yet\.[^<"]*/g, "We watched both episodes with our five-year-old. Episode 2 was totally fine. Episode 1 was OK with three skips: the first 3 minutes and 30 seconds, the school bathroom scene from about 15:50 to 17:00, and about 10 seconds at 26:00. For an easy start, play episode 1 from 50:00, then all of episode 2. Common Sense Media says 8 and up, so every family has to make that call for their own child."],
];

// the steps, the prices and the schedule go right under the top box. The premiere-time part goes (the FAQ has it); the watch party stays put.
// The movies follow the trailer: the title promises them, and they were 90% of the way down.
function howToUp(h) {
  const at = ['<div class="rhp-video">', '<nav class="rhp-jump"', '<h2 id="our-story"', '<h2 id="how-to-watch"', "<h3>Premiere time where you live</h3>", '<h3 id="watch-party"', '<h3 id="episode-schedule"', '<h2 id="harry-potter-movies"', '<h2 id="see-you"'].map((s) => h.indexOf(s));
  if (at.some((v, i) => v < 0 || (i && v <= at[i - 1]))) return h;
  const [top, nav, , how, prem, party, sched, movies, end] = at;
  return h.slice(0, top) + h.slice(how, prem) + h.slice(sched, movies) + h.slice(top, nav) + h.slice(movies, end) + h.slice(nav, how) + h.slice(party, sched) + h.slice(end);
}
export function hpPost(html, path, now = Date.now()) {
  if (!HP_POST_ON || !html || path !== PASSPOP_POST) return html;
  const w = hpWeek(now);
  let h = howToUp(swaps(w).reduce((x, [a, b]) => x.replace(a, b), html));
  h = hpPhotos(h).replace(/(<h3 id="episode-schedule"[\s\S]{0,200}?<table class="rhp-table">)[\s\S]*?(<\/table>)/, (m, a, b) => a + schedule(w) + b);
  if (!h.includes('id="hp-plans"')) h = h.replace('<h3 id="episode-schedule"', () => plans(w) + '<h3 id="episode-schedule"');
  if (!h.includes('id="parents-guide"')) h = h.replace('<div class="rhp-video">', () => kids + '<div class="rhp-video">');
  if (!h.includes('id="episode-1"')) h = h.replace('<div class="rhp-video">', () => ep1(go(w, "episode_1")) + '<div class="rhp-video">');
  if (!h.includes('id="episode-2"')) h = h.replace('<div class="rhp-video">', () => ep2(go(w, "episode_2")) + '<div class="rhp-video">');
  // "On this page" sits under the steps and the schedule now
  h = h.replace(/<nav class="rhp-jump"[\s\S]*?<\/nav>/, (n) => n.replace(/<a [^>]*#(?:how-to-watch|episode-schedule|harry-potter-movies)"[^>]*>[^<]*<\/a>/g, "").replace(/(<span>On this page<\/span>)(?!<a href="#episode-1")/, '$1<a href="#episode-1">Episode 1 with kids: what to skip</a><a href="#episode-2">Episode 2 with kids</a>'));
  h = h.replace(/<style id="hp-now-css">[\s\S]*?<\/style>/, "").replace(/<div id="rhp-fast" class="hp-now">[\s\S]*?<\/div>/, "");   // its own earlier copy
  {
    const x = h.replace(/(<div class="blog-item-top-wrapper"[^>]*>[\s\S]*?)(<\/div>\s*<div class="blog-item-content-wrapper")/, (m, a, b) => a + hero(w) + b);
    if (x !== h) h = x.replace("</head>", CSS + "</head>");
  }
  return h;
}
