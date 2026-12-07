/* Dead ends lead to search (Dec 7 2026). Every 404 keeps Rally's tunnel page, and gains a search row filled with the
   broken address turned into words (/christmas-events/santa-train-tulsa -> "santa train tulsa"). The search sheet opens
   on its own with those words, so the reader sees results without typing. The searches are logged with how "404", which
   shows which broken links people arrive on. */
import { FIND_CSS, SEARCH_ICON } from "./livelink.js";

const NF_STOP = new Set(("christmas xmas events event for kids kid the a an and of in at on near me best activities activity things thing to do "
  + "page pages blog post posts html htm php asp aspx www index amp us usa 2023 2024 2025 2026 2027 guide category tag tags s p c "
  + "christmas-events").split(" "));

export function nfQuery(path) {
  let p = String(path || "");
  try { p = decodeURIComponent(p); } catch (e) {}
  p = p.toLowerCase().split(/[?#]/)[0];
  const seen = new Set(), out = [];
  for (const w of p.normalize("NFKC").split(/[^\p{L}\p{N}]+/u)) {
    if (!w || NF_STOP.has(w) || /^\d+$/.test(w) || w.length > 30 || seen.has(w)) continue;
    seen.add(w); out.push(w);
    if (out.length === 6) break;
  }
  return out.join(" ").slice(0, 60).trim();
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const NF_CSS = `<style id="rtt-nf-css">
.rtt-nf{margin:22px 0 26px;padding:18px 18px 16px;border-radius:16px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12)}
.rtt-nf__h{margin:0;font-size:17px;line-height:1.4;font-weight:700;color:#f6efe6}
.rtt-nf__h b{color:#f2a58e}
.rtt-nf .rtt-find{margin:12px 0 0;max-width:none}
.rtt-nf__p{margin:10px 0 0;font-size:14px;line-height:1.45;color:#cfc6bb}
.rtt-nf__p a{color:#f2a58e!important}
@media print{.rtt-nf{display:none}}
</style>`;

export function nfInject(html, path) {
  const out = String(html || "");
  if (!out || out.includes('class="rtt-nf"')) return out;
  const q = nfQuery(path);
  const field = q
    ? `<span class="rtt-find__w">Search </span><b>${esc(q)}</b>`
    : `<span class="rtt-find__w">Search </span><b>a city or ZIP</b><span class="rtt-find__s">, or Santa, lights, trains</span>`;
  const href = "/christmas-events-for-kids" + (q ? "?q=" + encodeURIComponent(q) : "");
  const block = `<div class="rtt-nf">`
    + `<p class="rtt-nf__h" id="rtt-nf-h">${q ? `Looking for <b>${esc(q)}</b>? Here is what we have.` : "Find what you were looking for."}</p>`
    + `<div class="rtt-find" role="search" aria-labelledby="rtt-nf-h"><a class="rtt-find__q" href="${esc(href)}" role="button" aria-haspopup="dialog" data-rtt-ss-open data-rtt-ss-q="${esc(q)}" data-rtt-ss-how="404" aria-label="${esc(q ? "Search Christmas events, trains and things to book for " + q : "Search Christmas events, trains and things to book")}">${SEARCH_ICON}<span class="rtt-find__t" aria-hidden="true">${field}</span><kbd class="rtt-find__k" aria-hidden="true">/</kbd></a></div>`
    + `<p class="rtt-nf__p">Or browse <a href="/christmas-events-for-kids">every Christmas event</a>, <a href="/christmas-train-rides">Christmas train rides</a> and <a href="/christmas-eve-services-near-me">Christmas Eve services</a>.</p></div>`;
  // after the tunnel page's heading; any other 404 page: at the start of the main content
  let o = out, k = -1;
  const h = o.indexOf('id="rtt-404-title"');
  if (h > 0) { const e = o.indexOf("</h1>", h); if (e > 0) k = e + 5; }
  if (k < 0) { const r = o.indexOf('id="page-regions"'); const m = r < 0 ? null : /<div\s+class="content"\s*>/.exec(o.slice(r)); if (m) k = r + m.index + m[0].length; }
  if (k < 0) return out;
  o = o.slice(0, k) + block + o.slice(k);
  // open the sheet with the words once the page is ready (only when there are words; never steals a click already made)
  const js = q ? `<script id="rtt-nf-js">(function(){var go=function(){var a=document.querySelector('.rtt-nf [data-rtt-ss-open]');if(a&&window.__rttSS)a.click()};if(document.readyState==='complete')setTimeout(go,300);else addEventListener('load',function(){setTimeout(go,300)})})();</script>` : "";
  const hd = o.indexOf("</head>"); if (hd > 0) o = o.slice(0, hd) + FIND_CSS + NF_CSS + o.slice(hd);
  if (js) { const b = o.lastIndexOf("</body>"); if (b > 0) o = o.slice(0, b) + js + o.slice(b); }
  return o;
}
