/* Rally Takes the Train: site-wide gift finder entry point.
   A small card that sends a parent from any Christmas page to the gift finder with the age already chosen.
   No network requests, no cookies, no storage. Served from R2 as /img/events/gift-hub-teaser.js.

   Where it shows:
   - Any element with  data-rtt-gift-finder  (drop <div data-rtt-gift-finder></div> into a code block on any page).
     Optional: data-age="5" highlights that age, data-title="..." changes the heading.
   - Automatically at the end of the page content on the home page, Christmas pages and Christmas blog posts.
   It never shows on the gift pages themselves, the cart or checkout, or outside Oct 15 to Dec 25. */
(function () {
  if (top !== self) return;
  var HUB = '/best-christmas-gifts-for-kids';
  var path = location.pathname.replace(/\/+$/, '') || '/';
  if (path === HUB || /^\/gift-guides(\/|$)/.test(path) || /^\/(cart|checkout|shop\/(cart|checkout))/.test(path)) return;
  if (document.getElementById('rtt-gf')) return;

  var now = new Date(), m = now.getMonth() + 1, d = now.getDate();
  var inSeason = (m === 10 && d >= 15) || m === 11 || (m === 12 && d <= 25);
  var holes = document.querySelectorAll('[data-rtt-gift-finder]');
  if (!inSeason && !/[?&]rtt_gf=1/.test(location.search)) return;

  var auto = path === '/' ||
    (/^\/(christmas-|merry-christmas-|coloring-pages|santa-trains|dog-book)/.test(path) && !/service|list-your|tracker/.test(path)) ||
    (/^\/blog\/.*christmas/.test(path));
  if (!holes.length && !auto) return;

  var css = '#rtt-gf{box-sizing:border-box;max-width:880px;margin:34px auto;padding:26px 22px 22px;background:#fbf5ec;border:1px solid #eadfce;border-radius:22px;font-family:Nunito,-apple-system,system-ui,sans-serif;color:#2b2622;text-align:center}' +
    '#rtt-gf *{box-sizing:border-box}' +
    '#rtt-gf .gf-eye{margin:0 0 6px;font:italic 600 1rem/1.2 Fraunces,Georgia,serif;color:#d4543f}' +
    '#rtt-gf h2{margin:0 0 6px;font-family:Fraunces,Georgia,serif;font-weight:600;font-size:clamp(1.4rem,3.4vw,1.9rem);line-height:1.15;color:#2b2622;letter-spacing:-.01em}' +
    '#rtt-gf p.gf-sub{margin:0 auto 16px;max-width:34em;font-size:1rem;line-height:1.5;color:#4b463d}' +
    '#rtt-gf .gf-ages{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:0 0 14px;padding:0;list-style:none}' +
    '#rtt-gf .gf-ages a{display:flex;align-items:center;justify-content:center;min-width:48px;min-height:48px;padding:0 14px;border-radius:999px;border:2px solid #e3d3c0;background:#fff;color:#2b2622;font:700 1.05rem Poppins,Nunito,system-ui,sans-serif;text-decoration:none}' +
    '#rtt-gf .gf-ages a:hover{border-color:#b3261e;color:#b3261e}' +
    '#rtt-gf .gf-ages a.on{background:#b3261e;border-color:#b3261e;color:#fff}' +
    '#rtt-gf a:focus-visible{outline:3px solid #1d5a34;outline-offset:2px}' +
    '#rtt-gf .gf-more{display:inline-block;min-height:44px;padding:12px 6px;font-weight:800;font-size:.98rem;color:#b3261e;text-decoration:underline}' +
    '@media(max-width:480px){#rtt-gf{margin:26px 12px;padding:22px 14px 16px;border-radius:18px}#rtt-gf .gf-ages{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}#rtt-gf .gf-ages a{min-width:0;padding:0}}';

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] }) }
  function ga(n, p) { try { if (window.gtag) window.gtag('event', n, p) } catch (e) {} }

  function build(host) {
    var age = +host.getAttribute('data-age') || 0;
    var title = host.getAttribute('data-title') || 'Shopping for a kid this Christmas?';
    var lis = '';
    for (var n = 1; n <= 10; n++) {
      lis += '<li><a href="' + HUB + '?age=' + n + '#rgs" data-age="' + n + '"' + (n === age ? ' class="on" aria-current="true"' : '') +
        ' aria-label="Gift ideas for a ' + n + ' year old">' + n + '</a></li>';
    }
    host.id = 'rtt-gf';
    host.setAttribute('role', 'region');
    host.setAttribute('aria-label', 'Christmas gift finder');
    host.innerHTML = '<p class="gf-eye">Christmas gift guide, 2026</p><h2>' + esc(title) + '</h2>' +
      '<p class="gf-sub">Tap their age to see Kelsey’s picks, then narrow by budget and what they love.</p>' +
      '<ul class="gf-ages">' + lis + '</ul>' +
      '<a class="gf-more" href="' + HUB + '#ages">Browse all the gift guides</a>';
    host.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a') : null;
      if (!a) return;
      ga('gift_teaser_click', { age: a.getAttribute('data-age') || 'all', page_path: path });
    });
  }

  function go() {
    if (document.getElementById('rtt-gf')) return;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var host;
    if (holes.length) { host = holes[0] }
    else {
      host = document.createElement('section');
      var main = document.querySelector('main') || document.getElementById('page');
      if (!main) return;
      main.appendChild(host);
    }
    build(host);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
