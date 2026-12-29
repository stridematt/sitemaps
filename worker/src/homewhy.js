/* "Why we do this", the section under the home page's hero (Dec 29 2026, Matt: "add this as the next section below the hero:
   a full-width section with Leslie's art, a family photo and a short note signed by Kelsey, then two quiet links: Read our
   story and See the book"). Matt wants the site to lead with trains and Kelsey does not want the why to get lost, so this
   tells the story and does not sell: no price, no store button.
   The section is called "The story behind Rally Takes the Train"; the words are Matt and Kelsey's (Dec 29 2026). The painting is the page where Rally sees
   his grandparents on the platform; it is cropped above the page's printed words.
   It overlaps the hero by 2px, or a hairline of the painting shows between them while the painting eases in.
   Runs after homeEpic on "/" (index.js). Off switch: HOME_WHY_ON. Test: test/homewhy.test.mjs. */
import { BOOK_URL } from "./hometrains.js";
export const HOME_WHY_ON = true;
const IMG = "/img/book/image/upload/f_auto,q_auto,c_limit,w_1000/v";
const CSS = `<style id="rtt-why-css">
.why,.why *{box-sizing:border-box}
.why{--ink:#2b2622;position:relative;margin-top:-2px;overflow:hidden;background:#fbf5ea;color:var(--ink);font-family:"Nunito",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;scroll-margin-top:90px}
.why__in{display:grid;grid-template-columns:minmax(0,54fr) minmax(0,46fr);align-items:start;padding:clamp(28px,2.6vw,76px) 0 clamp(96px,8.5vw,240px)}
.why__art{position:relative;margin:0}
.why__p{display:block;width:100%!important;height:auto!important;aspect-ratio:3/2;object-fit:cover;object-position:50% 0;border-radius:0 clamp(24px,2vw,56px) clamp(24px,2vw,56px) 0;box-shadow:0 40px 80px -46px rgba(43,38,34,.6)}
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
.why__p{border-radius:0;box-shadow:none}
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
      <p class="why__k">The story behind Rally Takes the Train</p>
      <h2 id="why-h">A memorial to my parents and our late corgi, Rally</h2>
      <p class="why__n">For years, my mom dreamed about writing Rally Takes the Train, a picture book about our family corgi, Rally. In the story, a corgi rides the train along the coast, and at the very last stop his grandparents are waiting on the platform.</p>
      <p class="why__n">In 2021, my mom passed away before she could write it, so I wrote the book as a memorial to her. My dad loved the idea, and the book&rsquo;s artist, Leslie Dunn, and I turned my mom&rsquo;s vision into a reality.</p>
      <p class="why__n">Two months after my mom&rsquo;s memorial, my dad passed away too. He was a huge history buff who loved trains, and Rally was his best friend. In 2024, we said goodbye to Rally as well.</p>
      <p class="why__n">This platform brings the three of them together. It has my mom&rsquo;s vision for the book, my dad&rsquo;s love of history and trains, and Rally at the heart of it all. Now our family helps other families find train experiences and explore the world of trains. Our hope is that somewhere along the way, a child will be reading Rally Takes the Train while riding a train of their own.</p>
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
