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
  return ytFacade(out);
}

export { museumLean, museumLeanOnly, ytFacade, MUSEUM_LEAN, MUSEUM_GUIDE_RE };
