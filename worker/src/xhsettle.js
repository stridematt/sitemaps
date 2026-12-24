/* Night-sky banner without layout shift (Dec 7 2026, Matt: "fix the header and banner movement while guide pages load").

   The Christmas Eve guides (country, state, city) carry the night-sky banner: a stylesheet (#rtt-xh-css) and a script
   (#rtt-xh-js-cev) that runs after the page has loaded. The script changed the banner's size while the page was on screen:
   - it moved the guide's first eyebrow line (".cev > p.k", e.g. "Christmas Eve 2026 · Last verified November 19, 2026") out
     of the guide body into the banner, as .rtt-post__meta, and added .xh-eb (smaller top padding);
   - it added the night scene and the snow button, and .xh-on (smaller bottom padding).
   The scene and the button are absolutely placed inside space the banner already reserves, so only the move and the two
   classes change the layout. This step does exactly those on the server, so the banner has its final size from the first
   frame. The script still runs: it finds no ".cev > p.k" left to move (the line is already .rtt-post__meta) and adding a
   class that is there changes nothing. Church pages (.cp) carry the banner code too but are left alone. */

export function xhSettle(html) {
  if (!html || html.indexOf('id="rtt-xh-js-cev"') < 0 || /<div class="cp[ "]/.test(html)) return html;
  const tw = '<div class="blog-item-top-wrapper">';
  const ti = html.indexOf(tw);
  if (ti < 0 || /<div class="blog-item-top-wrapper xh-/.test(html)) return html;
  let out = html, meta = "", eb = false;
  // the guide's first eyebrow, if it is the first thing in <div class="cev"> (styles before it are fine)
  const ci = out.search(/<div class="cev(?: mv-dual-edge)?"/);
  if (ci > -1) {
    const open = out.indexOf(">", ci) + 1, ki = out.indexOf('<p class="k"', open);
    // a direct child: everything before it inside the guide is closed again (the breadcrumb <nav>, styles)
    const gap = ki > -1 ? out.slice(open, ki).replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/g, "") : "";
    const opens = (gap.match(/<(div|section|article|nav|ul|ol|details|aside|header|main|figure|p)\b/g) || []).length, closes = (gap.match(/<\/(div|section|article|nav|ul|ol|details|aside|header|main|figure|p)>/g) || []).length;
    if (ki > -1 && opens === closes) {
      const ke = out.indexOf("</p>", ki);
      if (ke > -1) {
        const inner = out.slice(out.indexOf(">", ki) + 1, ke);
        meta = '<p class="rtt-post__meta">' + inner + "</p>";
        out = out.slice(0, ki) + out.slice(ke + 4);
        eb = true;
      }
    }
  }
  const t2 = out.indexOf(tw);
  out = out.slice(0, t2) + '<div class="blog-item-top-wrapper' + (eb ? " xh-eb" : "") + ' xh-on">' + meta + out.slice(t2 + tw.length);
  // the banner's stylesheet: on the city guide it sits in the body after the banner, so the first frame drew an unstyled title
  // (44px Poppins) and the banner snapped into shape when the parser reached the style. It moves to <head>.
  const ss = /<style id="rtt-xh-css"[^>]*>[\s\S]*?<\/style>/.exec(out), he = out.indexOf("</head>");
  if (ss && he > -1 && ss.index > he) {
    out = out.slice(0, ss.index) + out.slice(ss.index + ss[0].length);
    out = out.slice(0, he) + ss[0] + out.slice(he);
  }
  // on the city guide the banner's rules are scoped to body.xh-cev, a class the script adds to <body>: added here too
  if (ss && ss[0].indexOf(".xh-cev") > -1) {
    out = out.replace(/<body\b([^>]*)>/i, (m, a) => {
      const c = /\sclass="([^"]*)"/i.exec(a);
      if (!c) return "<body" + a + ' class="xh-cev">';
      return /(^|\s)xh-cev(\s|$)/.test(c[1]) ? m : m.replace(c[0], ' class="' + c[1].replace(/\s+$/, "") + ' xh-cev"');
    });
  }
  // the year in gold: the script wraps "(2026)" in <em> only when the title has no child element yet. The gold face is
  // narrower, so the title re-wrapped (three lines to two on a phone, 31px) after the page was drawn. Same words, same h1.
  const t3 = out.indexOf('<div class="blog-item-top-wrapper'), hi = out.indexOf("<h1", t3);
  if (t3 > -1 && hi > -1 && hi - t3 < 600) {
    const ho = out.indexOf(">", hi) + 1, hc = out.indexOf("</h1>", ho);
    const txt = hc > ho ? out.slice(ho, hc) : "<";
    const m = txt.indexOf("<") < 0 ? /[(（]?2026年?[)）]?/.exec(txt) : null;
    if (m) out = out.slice(0, ho) + txt.slice(0, m.index) + "<em>" + m[0] + "</em>" + txt.slice(m.index + m[0].length) + out.slice(hc);
  }
  return out;
}

/* Squarespace draws the first section's background at top:0 and its script then pulls it up behind the fixed header
   (inset: -<header height>), measured on every page type at 390px and 1280px on Dec 7 2026. That move counted as layout
   shift on every page (0.066 to 0.2). The server now writes the same position the script will set, from the header-height
   variable Squarespace puts on <html> before the first paint, so the script's later write changes nothing. Only the first
   section's background, only when it still has Squarespace's default inline position. */
const SQ_BG = 'class="sqs-section-background" style="position:absolute;top:0;right:0;bottom:0;left:0;';
export function bgSettle(html) {
  if (!html || html.indexOf('top:calc(-1 * var(--header-height, 0px))') > -1) return html;   // already done: never the second section
  const i = html.indexOf(SQ_BG);
  if (i < 0) return html;
  return html.slice(0, i) + 'class="sqs-section-background" style="position:absolute;top:calc(-1 * var(--header-height, 0px));right:0;bottom:0;left:0;' + html.slice(i + SQ_BG.length);
}
