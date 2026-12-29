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
const WASH = `data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 200' preserveAspectRatio='none'><filter id='a' x='-5%25' y='-20%25' width='110%25' height='140%25'><feGaussianBlur stdDeviation='14 11'/></filter><filter id='b' x='-5%25' y='-20%25' width='110%25' height='140%25'><feGaussianBlur stdDeviation='5 4'/></filter><g fill='%23fbf5ea'><path filter='url(%23a)' fill-opacity='.6' d='M-40 260V61L0 61Q0 61 18 66Q36 71 54 70Q72 70 90 70Q108 71 126 74Q144 77 162 79Q180 81 198 82Q216 84 234 79Q252 74 270 75Q288 76 306 77Q324 79 342 81Q360 82 378 83Q396 83 414 82Q432 81 450 86Q468 91 486 90Q504 90 522 87Q540 85 558 81Q576 78 594 76Q612 75 630 78Q648 81 666 79Q684 76 702 79Q720 81 738 84Q756 88 774 94Q792 100 810 103Q828 106 846 103Q864 101 882 103Q900 106 918 106Q936 106 954 107Q972 108 990 104Q1008 101 1026 101Q1044 101 1062 105Q1080 110 1098 109Q1116 108 1134 108Q1152 107 1170 103Q1188 98 1206 98Q1224 98 1242 96Q1260 94 1278 87Q1296 81 1314 79Q1332 77 1350 76Q1368 76 1386 80Q1404 85 1422 84L1480 84V260z'/><path filter='url(%23a)' fill-opacity='.7' d='M-40 260V113L0 113Q0 113 18 115Q36 116 54 115Q72 113 90 116Q108 119 126 121Q144 122 162 119Q180 115 198 114Q216 113 234 112Q252 110 270 114Q288 117 306 116Q324 115 342 114Q360 113 378 115Q396 117 414 117Q432 118 450 118Q468 118 486 112Q504 107 522 106Q540 104 558 105Q576 105 594 105Q612 104 630 105Q648 106 666 106Q684 106 702 113Q720 119 738 122Q756 124 774 125Q792 126 810 126Q828 126 846 127Q864 128 882 131Q900 134 918 131Q936 129 954 129Q972 130 990 132Q1008 133 1026 137Q1044 140 1062 141Q1080 142 1098 138Q1116 134 1134 135Q1152 135 1170 133Q1188 132 1206 130Q1224 128 1242 124Q1260 120 1278 118Q1296 117 1314 121Q1332 125 1350 125Q1368 126 1386 127Q1404 129 1422 128L1480 128V260z'/><path filter='url(%23b)' d='M-40 260V158L0 158Q0 158 18 156Q36 154 54 154Q72 154 90 153Q108 152 126 154Q144 156 162 151Q180 147 198 144Q216 141 234 140Q252 139 270 138Q288 138 306 139Q324 140 342 138Q360 136 378 141Q396 145 414 149Q432 152 450 154Q468 156 486 156Q504 156 522 155Q540 154 558 157Q576 160 594 158Q612 156 630 156Q648 155 666 154Q684 154 702 156Q720 159 738 162Q756 165 774 163Q792 160 810 161Q828 161 846 160Q864 159 882 160Q900 161 918 159Q936 157 954 154Q972 152 990 155Q1008 158 1026 161Q1044 163 1062 166Q1080 169 1098 169Q1116 169 1134 171Q1152 173 1170 176Q1188 179 1206 177Q1224 175 1242 173Q1260 172 1278 168Q1296 165 1314 167Q1332 168 1350 168Q1368 168 1386 165Q1404 162 1422 163L1480 163V260z'/></g></svg>`;
const PAINT = `data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1500 1000' preserveAspectRatio='none'><filter id='a' x='-10%25' y='-10%25' width='120%25' height='120%25'><feGaussianBlur stdDeviation='20'/></filter><filter id='b' x='-10%25' y='-10%25' width='120%25' height='120%25'><feGaussianBlur stdDeviation='9'/></filter><path filter='url(%23a)' fill-opacity='.55' d='M-80 61L0 61Q0 61 33 59Q66 58 99 51Q132 44 165 40Q198 37 231 38Q264 40 297 37Q330 35 363 35Q396 36 429 35Q462 34 495 41Q528 48 561 46Q594 44 627 43Q660 42 693 37Q727 33 760 37Q793 42 826 43Q859 45 892 46Q925 47 958 49Q991 51 1024 55Q1057 59 1090 63Q1123 66 1156 60Q1189 54 1222 51Q1255 49 1288 45Q1321 42 1354 46Q1387 50 1420 46Q1454 42 1451 56Q1449 71 1447 107Q1445 142 1444 178Q1444 214 1440 250Q1437 285 1449 321Q1461 357 1463 392Q1466 428 1468 464Q1470 500 1467 535Q1464 571 1458 607Q1451 642 1453 678Q1454 714 1457 750Q1460 785 1455 821Q1449 857 1450 892Q1452 928 1453 940Q1454 953 1420 954Q1387 955 1354 955Q1321 955 1288 959Q1255 964 1222 967Q1189 971 1156 973Q1123 976 1090 969Q1057 961 1024 960Q991 958 958 955Q925 953 892 955Q859 956 826 951Q793 946 760 947Q727 948 693 950Q660 952 627 954Q594 955 561 951Q528 947 495 941Q462 936 429 938Q396 940 363 941Q330 942 297 945Q264 948 231 947Q198 945 165 953Q132 961 99 963Q66 965 33 966L-80 967z'/><path filter='url(%23b)' d='M-80 92L0 92Q0 92 31 88Q63 84 95 86Q127 89 159 84Q191 78 223 79Q255 79 287 85Q319 91 351 93Q382 95 414 93Q446 90 478 81Q510 73 542 78Q574 84 606 85Q638 86 670 92Q702 98 733 96Q765 94 797 104Q829 114 861 118Q893 121 925 120Q957 120 989 111Q1021 102 1053 99Q1084 96 1116 99Q1148 102 1180 100Q1212 97 1244 97Q1276 96 1308 94Q1340 91 1372 99Q1404 107 1411 89Q1418 71 1410 107Q1401 142 1404 178Q1407 214 1411 250Q1414 285 1417 321Q1420 357 1426 392Q1432 428 1417 464Q1403 500 1396 535Q1390 571 1389 607Q1388 642 1386 678Q1384 714 1392 750Q1400 785 1397 821Q1394 857 1392 892Q1390 928 1397 922Q1404 916 1372 916Q1340 915 1308 907Q1276 899 1244 891Q1212 883 1180 878Q1148 872 1116 881Q1084 890 1053 889Q1021 888 989 891Q957 894 925 891Q893 888 861 896Q829 904 797 901Q765 899 733 896Q702 893 670 892Q638 891 606 899Q574 908 542 917Q510 926 478 925Q446 924 414 925Q382 927 351 926Q319 924 287 927Q255 929 223 917Q191 905 159 902Q127 899 95 897Q63 894 31 902L-80 909z'/></svg>`;
const CSS = `<style id="rtt-why-css">
@media (min-width:861px){.rhx::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:clamp(120px,19%,330px);z-index:-1;pointer-events:none;background:url("${WASH}") 0 100%/100% 100% no-repeat,linear-gradient(180deg,rgba(251,245,234,0) 25%,rgba(251,245,234,.4) 70%,#fbf5ea)}}
.why,.why *{box-sizing:border-box}
.why{--ink:#2b2622;position:relative;overflow:hidden;background:#fbf5ea;color:var(--ink);font-family:"Nunito",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;scroll-margin-top:90px}
.why__in{display:grid;grid-template-columns:minmax(0,54fr) minmax(0,46fr);align-items:center;padding:0 0 clamp(96px,8.5vw,240px)}
.why__art{position:relative;margin:0}
.why__p{display:block;width:100%!important;height:auto!important;aspect-ratio:3/2;object-fit:cover;object-position:50% 0;-webkit-mask:url("${PAINT}") 0 0/100% 100% no-repeat;mask:url("${PAINT}") 0 0/100% 100% no-repeat}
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
.why__p{-webkit-mask-size:112% 100%;mask-size:112% 100%}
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
