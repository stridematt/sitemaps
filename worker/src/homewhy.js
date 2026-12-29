/* "Why we do this", the section under the home page's hero (Dec 29 2026, Matt: "add this as the next section below the hero:
   a full-width section with Leslie's art, a family photo and a short note signed by Kelsey, then two quiet links: Read our
   story and See the book"). Matt wants the site to lead with trains and Kelsey does not want the why to get lost, so this
   tells the story and does not sell: no price, no store button.
   The section is called "The story behind the story"; the words are Matt and Kelsey's (Dec 29 2026). The painting is the page where Rally sees
   his grandparents on the platform; it is cropped above the page's printed words.
   Runs after homeEpic on "/" (index.js). Off switch: HOME_WHY_ON. Test: test/homewhy.test.mjs. */
import { BOOK_URL } from "./hometrains.js";
export const HOME_WHY_ON = true;
const IMG = "/img/book/image/upload/f_auto,q_auto,c_limit,w_1000/v";
/* Dec 29 2026 (Matt: "this gap feels clunky, can we smooth the transition so it blends better to match the epicness of the
   hero"): the hero's painting ends in layered washes of the paper color, like watercolor running out, and the next painting
   starts and ends the same way instead of being a card. The hero side is .rhx::after, here because it needs this section. */
const WASH = `data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 200' preserveAspectRatio='none'><g fill='%23fbf5ea'><path fill-opacity='0.3' d='M0 200V71Q0 71 15 68Q31 66 46 68Q62 71 78 68Q93 66 109 64Q125 61 140 63Q156 64 172 62Q187 61 203 60Q219 60 234 57Q250 53 266 55Q281 57 297 60Q313 63 328 67Q344 72 360 72Q375 73 391 72Q406 70 422 71Q438 72 453 70Q469 69 485 64Q500 60 516 62Q532 64 547 65Q563 67 579 66Q594 64 610 60Q626 56 641 57Q657 57 673 56Q688 55 704 56Q720 56 735 56Q751 56 766 57Q782 58 798 62Q813 65 829 63Q845 61 860 58Q876 55 892 51Q907 47 923 47Q939 48 954 46Q970 44 986 38Q1001 33 1017 32Q1033 31 1048 31Q1064 31 1080 31Q1095 31 1111 25Q1126 19 1142 19Q1158 18 1173 20Q1189 22 1205 26Q1220 29 1236 30Q1252 31 1267 34Q1283 36 1299 40Q1314 43 1330 43Q1346 44 1361 43Q1377 42 1393 43Q1408 43 1424 47L1440 51V200z'/><path fill-opacity='0.42' d='M0 200V99Q0 99 15 104Q31 108 46 107Q62 105 78 108Q93 111 109 112Q125 114 140 113Q156 112 172 109Q187 105 203 101Q219 98 234 100Q250 102 266 101Q281 100 297 99Q313 99 328 99Q344 98 360 100Q375 102 391 101Q406 101 422 99Q438 97 453 94Q469 92 485 92Q500 93 516 94Q532 95 547 94Q563 94 579 88Q594 83 610 82Q626 81 641 77Q657 72 673 68Q688 64 704 62Q720 59 735 61Q751 64 766 64Q782 64 798 63Q813 63 829 62Q845 62 860 63Q876 63 892 62Q907 62 923 62Q939 62 954 66Q970 71 986 73Q1001 76 1017 76Q1033 77 1048 76Q1064 76 1080 73Q1095 70 1111 70Q1126 71 1142 71Q1158 71 1173 69Q1189 66 1205 67Q1220 69 1236 73Q1252 77 1267 76Q1283 74 1299 74Q1314 74 1330 72Q1346 69 1361 73Q1377 77 1393 80Q1408 82 1424 83L1440 84V200z'/><path fill-opacity='0.6' d='M0 200V117Q0 117 15 114Q31 112 46 110Q62 107 78 109Q93 111 109 114Q125 118 140 119Q156 120 172 122Q187 123 203 125Q219 127 234 127Q250 127 266 129Q281 130 297 128Q313 126 328 128Q344 131 360 132Q375 134 391 135Q406 136 422 133Q438 129 453 128Q469 127 485 126Q500 125 516 122Q532 119 547 119Q563 120 579 122Q594 125 610 126Q626 127 641 128Q657 128 673 124Q688 120 704 118Q720 117 735 118Q751 120 766 117Q782 113 798 113Q813 113 829 111Q845 109 860 108Q876 107 892 102Q907 97 923 92Q939 88 954 86Q970 83 986 84Q1001 84 1017 87Q1033 89 1048 87Q1064 86 1080 89Q1095 92 1111 92Q1126 92 1142 93Q1158 94 1173 93Q1189 92 1205 93Q1220 95 1236 98Q1252 102 1267 102Q1283 102 1299 102Q1314 101 1330 99Q1346 98 1361 98Q1377 99 1393 98Q1408 97 1424 95L1440 92V200z'/><path fill-opacity='1' d='M0 200V129Q0 129 15 132Q31 135 46 134Q62 134 78 133Q93 131 109 130Q125 129 140 130Q156 131 172 129Q187 128 203 127Q219 126 234 127Q250 128 266 130Q281 132 297 131Q313 131 328 127Q344 124 360 122Q375 121 391 122Q406 123 422 124Q438 125 453 126Q469 128 485 130Q500 132 516 135Q532 139 547 139Q563 139 579 138Q594 137 610 137Q626 136 641 138Q657 140 673 140Q688 141 704 141Q720 141 735 141Q751 142 766 141Q782 141 798 139Q813 137 829 134Q845 131 860 130Q876 129 892 131Q907 134 923 134Q939 135 954 135Q970 136 986 137Q1001 138 1017 138Q1033 138 1048 138Q1064 137 1080 137Q1095 136 1111 138Q1126 141 1142 143Q1158 145 1173 146Q1189 146 1205 146Q1220 145 1236 144Q1252 142 1267 144Q1283 145 1299 143Q1314 141 1330 141Q1346 142 1361 145Q1377 147 1393 149Q1408 151 1424 153L1440 155V200z'/></g></svg>`;
const CSS = `<style id="rtt-why-css">
@media (min-width:861px){.rhx::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:clamp(150px,25%,430px);z-index:-1;pointer-events:none;background:url("${WASH}") 0 100%/100% 100% no-repeat,linear-gradient(180deg,rgba(251,245,234,0),rgba(251,245,234,.55) 62%,#fbf5ea)}}
.why,.why *{box-sizing:border-box}
.why{--ink:#2b2622;position:relative;overflow:hidden;background:#fbf5ea;color:var(--ink);font-family:"Nunito",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;scroll-margin-top:90px}
.why__in{display:grid;grid-template-columns:minmax(0,54fr) minmax(0,46fr);align-items:center;padding:clamp(8px,1vw,30px) 0 clamp(96px,8.5vw,240px)}
.why__art{position:relative;margin:0}
.why__p{display:block;width:100%!important;height:auto!important;aspect-ratio:3/2;object-fit:cover;object-position:50% 0;-webkit-mask:linear-gradient(180deg,transparent 0,rgba(0,0,0,.5) 9%,#000 22%,#000 84%,transparent),linear-gradient(90deg,#000 80%,rgba(0,0,0,.6) 91%,transparent);-webkit-mask-composite:source-in;mask:linear-gradient(180deg,transparent 0,rgba(0,0,0,.5) 9%,#000 22%,#000 84%,transparent),linear-gradient(90deg,#000 80%,rgba(0,0,0,.6) 91%,transparent);mask-composite:intersect}
.why__f{position:absolute;right:-5%;bottom:-19%;width:31%;margin:0;padding:clamp(8px,.7vw,20px) clamp(8px,.7vw,20px) 0;background:#fff;border-radius:6px;transform:rotate(3.5deg);box-shadow:0 0 0 1px rgba(43,38,34,.06),0 28px 54px -22px rgba(43,38,34,.55)}
.why__f img{display:block;width:100%!important;height:auto!important;aspect-ratio:1;object-fit:cover;border-radius:3px}
.why__f figcaption{padding:clamp(9px,.7vw,20px) 2px clamp(11px,.8vw,24px);font-family:"Fraunces",Georgia,serif;font-style:italic;font-weight:500;font-size:clamp(15px,.95vw,26px);line-height:1.25;text-align:center;color:#4a423c}
.why__t{justify-self:start;max-width:min(37vw,1080px);padding:0;margin-left:clamp(56px,6vw,180px)}
.why__k{margin:0 0 14px!important;font-family:"Fraunces",Georgia,serif;font-size:clamp(20px,1.5vw,38px)!important;font-style:italic;font-weight:500;line-height:1.2!important;color:#a5382f!important}
.why h2{margin:0;font-family:"Fraunces",Georgia,serif;font-weight:600;font-size:clamp(38px,3.7vw,104px);line-height:1.04;letter-spacing:-.022em;color:var(--ink);text-wrap:balance}
.why__n{margin:clamp(20px,1.5vw,40px) 0 0!important;font-size:clamp(19px,1.35vw,33px)!important;line-height:1.6!important;font-weight:500!important;color:var(--ink)!important;text-wrap:pretty}
.why__s{margin:clamp(22px,1.6vw,42px) 0 0!important;font-family:"Fraunces",Georgia,serif;font-style:italic;font-weight:500;font-size:clamp(32px,2.4vw,62px)!important;line-height:1.1!important;color:#a5382f!important}
.why__s small{display:block;margin-top:6px;font:600 clamp(16px,1.05vw,26px)/1.4 "Nunito",-apple-system,sans-serif;color:#5d544d}
.why__l{display:flex;flex-wrap:wrap;gap:6px clamp(26px,2vw,54px);margin:clamp(22px,1.6vw,42px) 0 0!important}
.why__l a{display:inline-flex;align-items:center;min-height:46px;font-size:clamp(18px,1.25vw,30px);font-weight:800;color:var(--ink)!important;text-decoration:underline 1.5px;text-underline-offset:6px;text-decoration-color:rgba(184,68,58,.6)}
.why__l a:hover{color:#a5382f!important}
.why__l a:focus-visible{outline:3px solid #b8443a;outline-offset:3px;border-radius:4px}
@media (max-width:860px){
.why__in{display:block;padding:0 0 52px}
.why__p{-webkit-mask:linear-gradient(180deg,transparent 0,rgba(0,0,0,.55) 8%,#000 20%,#000 82%,transparent);mask:linear-gradient(180deg,transparent 0,rgba(0,0,0,.55) 8%,#000 20%,#000 82%,transparent)}
.why__f{right:20px;bottom:-32%;width:34%;padding:6px 6px 0}.why__f figcaption{padding:6px 0 8px;font-size:13px}
.why__t{max-width:none;margin:0;padding:34px 22px 0}
.why__k{max-width:52%;font-size:20px!important}
.why h2{margin-top:clamp(20px,9vw,64px);font-size:clamp(34px,9.6vw,52px)}
.why__n{font-size:19px!important}}
@media (min-width:600px) and (max-width:860px){.why__f{width:200px;bottom:-20%}.why__f figcaption{font-size:15px}}
</style>`;
const HTML = `<section class="why" id="why" aria-labelledby="why-h">
  <div class="why__in">
    <div class="why__art"><img class="why__p" src="${IMG}1791526509/Grandparents.png" width="900" height="600" loading="lazy" decoding="async" alt="Watercolor by Leslie Dunn: Rally the corgi stands on a red train seat at the window, and his grandparents wave to him from the platform">
      <figure class="why__f"><img src="${IMG}1791347217/Rally_The_Real_Corgi.jpg" width="1000" height="1000" loading="lazy" decoding="async" alt="Kelsey Lizee Cecil in the park with Rally, the real corgi, and a copy of Rally Takes the Train"><figcaption>Kelsey and the real Rally</figcaption></figure></div>
    <div class="why__t">
      <p class="why__k">The story behind the story</p>
      <h2 id="why-h">It was my mom&rsquo;s idea first</h2>
      <p class="why__n">For years, my mom dreamed about writing Rally Takes the Train, a picture book about our late family corgi, Rally. In the story, a corgi rides the train along the coast, and at the very last stop his grandparents are waiting on the platform.</p>
      <p class="why__n">In 2021, my mom passed away before she could write it, so I wrote the book as a memorial to her.</p>
      <p class="why__n">Since then, my husband and I have become parents, and we have always loved taking the train and the history of trains. Now our family helps other families find train experiences, pack a bag and go see their people, just like Rally.</p>
      <p class="why__s">Kelsey<small>Kelsey Lizee Cecil, author of Rally Takes the Train</small></p>
      <p class="why__l"><a href="/our-story">Read our story</a><a href="${BOOK_URL}">See the book</a></p>
    </div>
  </div>
</section>`;

export function homeWhy(html, on = HOME_WHY_ON) {
  const src = String(html || "");
  if (!on || src.includes('id="rtt-why-css"')) return src;
  const i = src.indexOf('<script id="rtt-rhx-js">'), j = i < 0 ? -1 : src.indexOf("</script>", i), k = src.indexOf("</head>");
  if (j < 0 || k < 0 || k > i) return src;
  return src.slice(0, k) + CSS + src.slice(k, j + 9) + HTML + src.slice(j + 9);
}
