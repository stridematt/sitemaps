// "Watch online" section for church pages: click-to-load YouTube player (nothing loads until play),
// honest copy (we never claim Christmas Eve will be streamed), source + checked date, and the
// channel added to the Church JSON-LD sameAs. Config: facts/watch.json. Pure string work.
'use strict';
const fs = require('fs'), path = require('path');
const CSS = fs.readFileSync(path.join(__dirname, 'assets/church_watch.css'), 'utf8');
const JS = fs.readFileSync(path.join(__dirname, 'assets/church_watch.js'), 'utf8');
const W = JSON.parse(fs.readFileSync(path.join(__dirname, 'facts/watch.json'), 'utf8'));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function endOfSection(s, re) {
  const m = re.exec(s); if (!m) return -1;
  let d = 0; const r = /<(\/?)section\b[^>]*>/g; r.lastIndex = m.index; let x;
  while ((x = r.exec(s))) { d += x[1] ? -1 : 1; if (d === 0) return r.lastIndex; }
  throw new Error('unbalanced <section>');
}
function lead(c) {
  if (c.live) return c.name + ' streams its services on YouTube. Press play to open its latest service, which is live while the church is broadcasting. We have not confirmed that the Christmas Eve services will be streamed, so check its channel on December 24.';
  if (c.channel) return c.name + ' posts its Sunday messages on YouTube. We did not find a live stream, so this player shows its latest recordings.';
  return c.name + ' posts recordings of its Divine Service and Advent midweek services on YouTube. This player shows those recordings.';
}
// Returns html unchanged when the church has no entry. Throws instead of half-editing.
function addWatch(html, slug) {
  const c = W.churches[slug]; if (!c) return { html, added: false };
  if (html.indexOf('id="c2w"') > -1) throw new Error(slug + ': watch section already present');
  const at = endOfSection(html, /<section[^>]*aria-labelledby="ch-svc"[^>]*>/); if (at < 0) throw new Error(slug + ': ch-svc section not found');
  const yt = c.channel ? 'https://www.youtube.com/channel/' + c.channel : c.playlistUrl;
  const sec = '<section class="c2w" id="c2w" aria-labelledby="ch-watch"><h2 id="ch-watch">Watch ' + esc(c.name) + ' online</h2><p class="lead">' + esc(lead(c)) + '</p>' +
    '<div class="c2w-box"><button type="button" class="c2w-go" data-src="https://www.youtube-nocookie.com/embed/videoseries?list=' + c.list + '&amp;autoplay=1" data-title="' + esc(c.name) + ' on YouTube"><span class="pl" aria-hidden="true">▶</span><span>' + (c.live ? 'Watch the latest service' : 'Watch the latest recordings') + '</span></button></div>' +
    '<p class="n">Nothing loads from YouTube until you press play. <a href="' + yt + '" target="_blank" rel="noopener">Open it on YouTube</a>. Source: <a href="' + c.source + '" target="_blank" rel="noopener">' + esc(c.sourceName) + '</a>, checked ' + W.checked + '.</p></section>';
  let h = html.slice(0, at) + sec + html.slice(at);
  h += '<style id="c2w-css">' + CSS + '</style><script id="c2w-js">' + JS + '</' + 'script>';
  if (c.channel) {
    const re = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g; let m, t = null;
    while ((m = re.exec(h))) { if (m[1].indexOf('"Church"') > -1) { t = m; break; } }
    if (!t) throw new Error(slug + ': church JSON-LD not found');
    const j = JSON.parse(t[1]);
    const fix = n => { if (n && n['@type'] === 'Church') { let s = n.sameAs; s = !s ? [] : (Array.isArray(s) ? s : [s]); if (s.indexOf(yt) < 0) s.push(yt); n.sameAs = s; } };
    (j['@graph'] || []).forEach(n => { fix(n); if (n.location) fix(n.location); });
    const tx = JSON.stringify(j).replace(/<\/script/gi, () => '<\\/script');
    h = h.slice(0, t.index) + '<script type="application/ld+json">' + tx + '</' + 'script>' + h.slice(t.index + t[0].length);
  }
  return { html: h, added: true };
}
module.exports = { addWatch, watchConfig: W };
