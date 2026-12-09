/* Dec 8 2026 (Matt: "i would like pages to operate independently as much as possible to keep them clean and light"):
   the upgraded museum guides (amx-page) are served without the site-wide and old-template blocks they never use.
   Each block below was measured on a sample of the upgraded pages (CSS coverage at 1360 and 390 px, every fold open)
   and matched nothing, or is a script that returns on its first lines on these pages. A signature is looked for in
   the first 600 characters of a block, and each one matches exactly one block on every upgraded page. Structured data
   and scripts loaded by src are never touched. Every other page, museum pages not yet upgraded included, is unchanged.

   The book boarding pass (an outbound-click popup in rtt-site-v1.js that sells the book) skips links inside
   [data-no-rbo]; the flag goes on <body>, so it never opens on these pages (no Rally ads on museum pages) and its
   styles go with the rest.

   The YouTube player is not loaded until the reader asks for it: the video is a link to it on YouTube with the
   video's own thumbnail, and a tap swaps in the player (youtube-nocookie, autoplay). Without script the link opens
   the video on YouTube. */

const MUSEUM_GUIDE_RE = /^\/museums\/(?!train-museums-)[a-z0-9-]+$/;

const MUSEUM_LEAN = [
  // styles
  [".rbo {", "book boarding pass popup (off here: data-no-rbo on <body>)"],
  [".rtt-s1 {", "old museum template heading"],
  ["html body aside.rtt-ad.rtt-ad--book p.rtt-bk__d", "book ad cards (made only on /christmas-events/<city>)"],
  ["html.rtt-ns-on .item-pagination", "old next stop bar (replaced by the Worker's Next stops)"],
  [".rtt-post.rtt-post .rtt-alert {", "old ticket alert box"],
  [".rtt-lc{display:flex", "old list card"],
  ["/* Black Friday 2026 announcement bar", "Black Friday bar (season over)"],
  ["/* Signed copy inscription popup", "signed copy form (not on museum pages)"],
  ["/* Signed copy CTA in the header", "signed copy header button (not on museum pages)"],
  [".rtt-art { margin", "old Rally artwork block"],
  // scripts
  ["/* Book ads between events", "book ad cards: every path checks /christmas-events/<city>"],
  ["getElementById('rtt-look-inside')", "book look inside: returns without #rtt-look-inside"],
  ["var CITY={'/new-york-events/new-york-city/best-christmas-activities/this-weekend'", "Stay22 for the weekend pages: returns off its list"],
];

function museumLeanOnly(html) {
  return html.replace(/<(script|style)\b([^>]*)>([\s\S]*?)<\/\1>/g, (m, tag, attrs, body) => {
    if (/ld\+json|\bsrc=/i.test(attrs)) return m;
    const head = body.slice(0, 600);
    for (const [sig] of MUSEUM_LEAN) if (head.includes(sig)) return "";
    return m;
  });
}

function ytFacade(html) {
  if (!html.includes("youtube-nocookie.com/embed/")) return html;
  let n = 0;
  const out = html.replace(/<iframe\b([^>]*?)\bsrc="https:\/\/www\.youtube-nocookie\.com\/embed\/([A-Za-z0-9_-]{6,20})[^"]*"([^>]*)><\/iframe>/g, (m, a, id, b) => {
    const t = ((a + b).match(/\btitle="([^"]*)"/) || [])[1] || "Video";
    n++;
    return `<a class="rtt-yt" href="https://www.youtube.com/watch?v=${id}" data-yt="${id}" target="_blank" rel="noopener" aria-label="Play video: ${t}"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy" decoding="async" width="480" height="360"><span class="rtt-yt__p" aria-hidden="true"></span></a>`;
  });
  if (!n) return html;
  return out.replace("</head>", () => YT_CSS + "</head>").replace(/<\/body>(?![\s\S]*<\/body>)/, () => YT_JS + "</body>");
}

const YT_CSS = `<style id="rtt-yt-css">
.rtt-yt{position:absolute;inset:0;display:block;overflow:hidden;background:#231c19;cursor:pointer;-webkit-tap-highlight-color:transparent}
.rtt-yt img{position:absolute;inset:0;width:100%!important;height:100%!important;max-width:none!important;margin:0!important;object-fit:cover;transition:opacity .2s}
.rtt-yt:hover img{opacity:.88}
.rtt-yt__p{position:absolute;left:50%;top:50%;width:68px;height:48px;margin:-24px 0 0 -34px;background:#8c1005;border-radius:4px;box-shadow:0 6px 18px -6px rgba(0,0,0,.5)}
.rtt-yt__p::after{content:"";position:absolute;left:27px;top:14px;border-style:solid;border-width:10px 0 10px 17px;border-color:transparent transparent transparent #fff}
.rtt-yt:hover .rtt-yt__p{background:#a8170b}
.rtt-yt:focus-visible{outline:3px solid #b8862a;outline-offset:3px}
</style>`;

const YT_JS = `<script id="rtt-yt-js" data-cfasync="false">(function(d,w){
d.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a.rtt-yt");if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;e.preventDefault();
var id=a.getAttribute("data-yt"),f=d.createElement("iframe");f.src="https://www.youtube-nocookie.com/embed/"+id+"?autoplay=1&rel=0";f.title=(a.getAttribute("aria-label")||"").replace(/^Play video: /,"");
f.setAttribute("allow","accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share");f.setAttribute("allowfullscreen","");f.setAttribute("referrerpolicy","strict-origin-when-cross-origin");
a.parentNode.replaceChild(f,a);try{w.gtag&&gtag("event","museum_video_play",{video_id:id})}catch(x){}});
})(document,window);</script>`;

function museumLean(html, path) {
  if (!html || !MUSEUM_GUIDE_RE.test(path || "") || !html.includes("amx-page") || html.includes('id="rtt-yt-css"') || html.includes("data-rtt-lean")) return html;
  let out = museumLeanOnly(html);
  out = out.replace(/<body\b([^>]*)>/, (m, a) => /data-no-rbo/.test(a) ? m : `<body${a} data-no-rbo data-rtt-lean>`);
  return museumPolish(ytFacade(out));
}
/* Dec 8 2026 (Matt: "mobile responsiveness, ada compliance ... make sure nothing is random ai slop ... polish and put
   final touches on it so it feels modern"): on the upgraded guides, the parts still drawn in the old style are redrawn
   in the A&M design, and the findings of the QA pass are fixed:
   - Squarespace's Previous / Next links to two unrelated museums leave (Next stops does that job, with nearby ones);
     "42 min read" leaves the header; the "More for train families" box leaves (its links are in Next stops and More
     family train guides); the "Christmas 2026 · Book instantly..." eyebrow leaves the Christmas card.
   - Sections no longer fade and slide in on scroll (.rtt-rv); they are simply there.
   - The fares table becomes one card per train on phones, each fare labeled by its class.
   - Accessibility: the coloring book link's name starts with its visible words; Viator's frame gets a title; the kids
     toggle, its New badge, the kids button and the ad labels pass contrast; standalone links and checkboxes are at
     least 24px (WCAG 2.2 target size); no text under 12px. */
function museumPolish(html) {
  let out = html;
  out = out.replace(/<section\s+id="itemPagination"[\s\S]*?<\/section>/, "");
  out = out.replace(/(<p class="rtt-mh__meta">[\s\S]*?)<span>\d+ min read<\/span>/, "$1");
  out = out.replace(/<div class="rtt-route-more"[\s\S]*?<\/ul>\s*<\/div>/, "");
  out = out.replace(/<p class="rtt-mx__k">[\s\S]*?<\/p>/, "");
  out = out.replace(/(<a class="rtt-mp-cb"[^>]*?) aria-label="[^"]*"([^>]*>[\s\S]*?<span>[^<]*<\/span>)/, '$1$2<span class="rtt-sr"> (PDF, no email needed)</span>');
  out = out.replace(/<div class="amx-tbl">([\s\S]*?)<\/div>/g, (m, inner) => {
    const heads = [...((inner.match(/<thead>([\s\S]*?)<\/thead>/) || [])[1] || "").matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map((x) => x[1].replace(/<[^>]+>/g, "").replace(/"/g, "&quot;"));
    if (!heads.length) return m;
    const body = inner.replace(/<tr>([\s\S]*?)<\/tr>/g, (r, cells) => { let i = 0; return "<tr>" + cells.replace(/<(td|th)(\s[^>]*)?>/g, (c, tag, at) => { const lab = heads[i++] || ""; return `<${tag}${at || ""}${lab && tag === "td" ? ` data-label="${lab}"` : ""}>`; }) + "</tr>"; });
    return `<div class="amx-tbl amx-tbl--stack">${body}</div>`;
  });
  return out.replace("</head>", () => POLISH_CSS + "</head>").replace(/<\/body>(?![\s\S]*<\/body>)/, () => POLISH_JS + "</body>");
}
const POLISH_CSS = `<style id="rtt-amxp-css">
html body .rtt-rv{opacity:1!important;transform:none!important;transition:none!important}
/* opener: no drop cap; the trains follow as their own short paragraph */
html body .rtt-post.rtt-post .rtt-mx__lede::first-letter{float:none!important;font:inherit!important;margin:0!important;color:inherit!important;line-height:inherit!important}
html body .rtt-post.rtt-post p.rtt-mx__lede{font-size:clamp(18px,2.2vw,20px)!important;line-height:1.6!important;color:#231c19!important}
html body .rtt-post.rtt-post p.rtt-mx__now{margin:12px 0 0!important;padding:12px 0 0!important;border-top:1px solid #e2d9cc;font-size:16.5px!important;line-height:1.6!important;color:#231c19!important}
html body .rtt-post.rtt-post .rtt-mx__now a,html body .rtt-post.rtt-post .rtt-mx__lede a{color:#8c1005!important;font-weight:800;text-underline-offset:3px}
/* the Christmas card */
html body .rtt-post.rtt-post section.rtt-mx{margin:26px 0 0!important;padding:16px 0 0!important;background:none!important;border:0!important;border-top:6px solid #8c1005!important;border-radius:0!important;box-shadow:none!important}
html body .rtt-post.rtt-post .rtt-mx h2.rtt-mx__h{font-family:"Archivo","Nunito",sans-serif!important;font-stretch:72%!important;font-weight:800!important;font-size:clamp(26px,4.4vw,34px)!important;line-height:1.05!important;color:#231c19!important;margin:0 0 6px!important}
html body .rtt-post.rtt-post .rtt-mx__list{list-style:none!important;margin:0!important;padding:0!important;display:block!important}
html body .rtt-post.rtt-post .rtt-mx__list>li.rtt-mx__c{margin:0!important;padding:14px 0!important;background:none!important;border:0!important;border-bottom:1px solid #e2d9cc!important;border-radius:0!important;box-shadow:none!important}
html body .rtt-post.rtt-post .rtt-mx__list>li::before{content:none!important;display:none!important}
html body .rtt-post.rtt-post p.rtt-mx__n{margin:0!important;font:800 19px/1.2 "Archivo","Nunito",sans-serif!important;font-stretch:80%!important}
html body .rtt-post.rtt-post p.rtt-mx__n a{color:#231c19!important;text-decoration:none!important}
html body .rtt-post.rtt-post p.rtt-mx__n a:hover{color:#8c1005!important;text-decoration:underline!important}
html body .rtt-post.rtt-post p.rtt-mx__w{display:none!important}
html body .rtt-post.rtt-post p.rtt-mx__l{margin:4px 0 10px!important;font:800 15px/1.3 "Nunito",sans-serif!important;color:#8c1005!important}
html body .rtt-post.rtt-post .rtt-mx__go{display:flex!important;flex-wrap:wrap;align-items:center;gap:8px 18px}
html body .rtt-post.rtt-post .rtt-mx__go a.rtt-bi{min-height:46px;padding:0 20px!important;border-radius:3px!important;background:#8c1005!important;color:#fff!important;box-shadow:none!important;font:800 15.5px/1 "Nunito",sans-serif!important}
html body .rtt-post.rtt-post .rtt-mx__go a.rtt-bi:hover{background:#a8170b!important}
html body .rtt-post.rtt-post .rtt-mx__go a.rtt-mx__more{display:inline-flex!important;align-items:center;min-height:44px;padding:0!important;border:0!important;border-radius:0!important;background:none!important;color:#8c1005!important;font:800 15px/1.3 "Nunito",sans-serif!important;text-decoration:underline!important;text-underline-offset:4px}
html body .rtt-post.rtt-post .rtt-mx__go a.rtt-mx__more svg{display:none}
html body .rtt-post.rtt-post p.rtt-mx__aff{margin:10px 0 0!important;font-size:13px!important;color:#5f554f!important}
html body .rtt-post.rtt-post section.rtt-mx a:focus-visible{outline:3px solid #b8862a;outline-offset:3px}
html body .rtt-post.rtt-post section.rtt-mx{margin-bottom:30px!important}
html body .rtt-mh p.rtt-mh__now{display:block!important;text-align:center}
html body .rtt-mh p.rtt-mh__now i{display:inline-block!important;vertical-align:.05em;margin:0 8px 0 0!important}
/* grown-ups and kids toggle */
html body .rtt-mode .rtt-mode__in{background:#fff!important;border:2px solid #231c19!important;border-radius:3px!important;padding:3px!important;box-shadow:none!important}
html body .rtt-mode button.rtt-mode__b{border-radius:2px!important;color:#231c19!important;background:none!important;box-shadow:none!important;min-height:44px}
html body .rtt-mode button.rtt-mode__b[aria-pressed="true"]{background:#231c19!important;color:#fff!important}
html body .rtt-mode button.rtt-mode__b span{color:inherit!important}
html body .rtt-mode button.rtt-mode__b span.rtt-mode__new{background:#8c1005!important;color:#fff!important;font-size:12px!important;border-radius:2px!important}
/* highlights */
html body .rtt-post.rtt-post ul.rtt-mp-hl{display:flex!important;flex-wrap:wrap;gap:8px;list-style:none!important;margin:20px 0!important;padding:0!important}
html body .rtt-post.rtt-post ul.rtt-mp-hl>li{margin:0!important;padding:8px 12px!important;border:1.5px solid #e2d9cc!important;border-radius:3px!important;background:#f8f4ee!important;box-shadow:none!important;font:800 14px/1.3 "Nunito",sans-serif!important;color:#231c19!important}
html body .rtt-post.rtt-post ul.rtt-mp-hl>li::before{content:none!important;display:none!important}
/* kids version prompt, the museum note and "Only here" */
html body .rtt-post.rtt-post .rtt-mp-kidcta{border:0!important;border-left:4px solid #b8862a!important;border-radius:0!important;background:#f8f4ee!important;padding:16px 18px!important;box-shadow:none!important}
html body .rtt-post.rtt-post .rtt-mp-kidcta a{border-radius:3px!important;background:#231c19!important;color:#fff!important;box-shadow:none!important}
html body .rtt-post.rtt-post .rtt-mp-kidcta a:hover{background:#8c1005!important}
html body .rtt-post.rtt-post .rtt-post__box.rtt-mp-claim{background:#f8f4ee!important;border:0!important;border-top:2px solid #231c19!important;border-radius:0!important;box-shadow:none!important;padding:16px 18px!important}
html body .rtt-post.rtt-post .rtt-mp-claim .rtt-post__box-k{text-transform:none!important;letter-spacing:0!important;font:800 21px/1.15 "Archivo","Nunito",sans-serif!important;font-stretch:80%!important;color:#231c19!important}
html body .rtt-post.rtt-post .rtt-mp-claim a{color:#8c1005!important}
html body .rtt-post.rtt-post aside.rtt-mp-unique{background:none!important;border:0!important;border-top:6px solid #8c1005!important;border-radius:0!important;box-shadow:none!important;padding:16px 0 0!important}
html body .rtt-post.rtt-post .rtt-mp-unique__k{display:block!important;padding:0!important;border-radius:0!important;background:none!important;color:#8c1005!important;font:800 13px/1.3 "Nunito",sans-serif!important;text-transform:none!important;letter-spacing:0!important}
html body .rtt-post.rtt-post .rtt-mp-unique h2{font-family:"Archivo","Nunito",sans-serif!important;font-stretch:72%!important;font-weight:800!important;color:#231c19!important}
/* every section heading in the page's own face, no accented phrase */
html body .rtt-post.rtt-post details.rtt-mf h2,html body .rtt-post.rtt-post section.rtt-mp-sec>h2{font-family:"Archivo","Nunito",sans-serif!important;font-stretch:72%!important;font-weight:800!important;font-style:normal!important;letter-spacing:-.005em!important;color:#231c19!important}
html body .rtt-post.rtt-post details.rtt-mf h2 :is(em,i,span,strong){font:inherit!important;color:inherit!important;font-style:normal!important}
/* panel: seasonal events */
html body .rtt-mp2 ul.rtt-mp2__ev>li{padding-left:12px!important}
/* targets and small text */
html body .rtt-post.rtt-post a.amx-link{display:inline-flex!important;align-items:center;min-height:44px}
html body .rtt-post.rtt-post .rtt-route-crumb a{display:inline-flex;align-items:center;min-height:44px}
html body .rtt-post input[type="checkbox"],html body .kz-chk input[type="checkbox"]{width:24px!important;height:24px!important;flex:none}
html body .rtt-mh a{display:inline-block;padding:3px 0}
html body .rtt-vf__ink b,html body .rtt-nx2.rtt-amxt .rtt-nx2__mi small{font-size:12px!important}
html body aside.rtt-ad p.rtt-ad__label,html body .rtt-ad.rtt-ad--ftop p.rtt-ad__label,html body .rtt-ad.rtt-ad--flow p.rtt-ad__label{color:#5f554f!important;font-size:12px!important}
html body aside.rtt-ad p.rtt-ad__label a.rtt-af-link,html body .rtt-ad p.rtt-ad__label .rtt-af-link{background:#8c1005!important;color:#fff!important;font-size:12px!important}
/* fares table: one card per train on phones */
@media (max-width:900px){
 html body .rtt-post.rtt-post .amx-tbl--stack{overflow:visible!important;border:0!important}
 html body .rtt-post.rtt-post .amx-tbl--stack table,html body .rtt-post.rtt-post .amx-tbl--stack tbody,html body .rtt-post.rtt-post .amx-tbl--stack tr,html body .rtt-post.rtt-post .amx-tbl--stack th,html body .rtt-post.rtt-post .amx-tbl--stack td,html body .rtt-post.rtt-post .amx-tbl--stack caption{display:block!important;width:auto!important;min-width:0!important}
 html body .rtt-post.rtt-post .amx-tbl--stack thead{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important}
 html body .rtt-post.rtt-post .amx-tbl--stack caption{text-align:left!important;padding:0 0 10px!important;font-size:14px!important;line-height:1.45!important;color:#5f554f!important}
 html body .rtt-post.rtt-post .amx-tbl--stack tr{border:2px solid #231c19!important;margin:0 0 12px!important;padding:14px 16px!important;background:#fff!important}
 html body .rtt-post.rtt-post .amx-tbl--stack th[scope="row"]{padding:0 0 8px!important;border:0!important;background:none!important}
 html body .rtt-post.rtt-post .amx-tbl--stack td{display:block!important;padding:9px 0!important;border:0!important;border-top:1px solid #e2d9cc!important;background:none!important;text-align:left!important;font:800 16px/1.35 "Nunito",sans-serif!important;font-stretch:100%!important;color:#231c19!important;letter-spacing:0!important}
 html body .rtt-post.rtt-post .amx-tbl--stack td::before{content:attr(data-label);display:block;margin:0 0 2px;font:700 13px/1.3 "Nunito",sans-serif;color:#5f554f}
}
</style>`;
const POLISH_JS = `<script id="rtt-amxp-js" data-cfasync="false">(function(d){
function t(){[].forEach.call(d.querySelectorAll("[data-vi-widget-ref] iframe:not([title])"),function(f){f.setAttribute("title","Tours and activities from Viator")});[].forEach.call(d.querySelectorAll("aside.rtt-ad[aria-label=\\"Advertisement\\"]"),function(a,i){a.setAttribute("aria-label","Advertisement "+(i+1))})}
t();if(window.MutationObserver){var n=0,o=new MutationObserver(function(){t();if(++n>40)o.disconnect()});o.observe(d.body,{childList:true,subtree:true});setTimeout(function(){o.disconnect()},30000)}
})(document);</script>`;


export { museumLean, museumLeanOnly, ytFacade, museumPolish, MUSEUM_LEAN, MUSEUM_GUIDE_RE };
