// Church-page redesign: removes the book section and old ad slots, collapses long sections into
// <details> that load one AdSense unit on first open, and rebuilds the JSON-LD so every verified
// service is an Event (same @ids as the city page), and gates outbound church links behind Rally's email pop-up. Pure string work, no DOM library needed.
// Usage: const out = redesignChurch(html, slug, facts, B)  // B = require('./build_blocks.js')
// Throws instead of half-editing. Replacements are always functions so '$1' never leaks.
'use strict';
const fs = require('fs'), path = require('path');
const CSS = fs.readFileSync(path.join(__dirname, 'assets/accordion_ads.css'), 'utf8');
const JS = fs.readFileSync(path.join(__dirname, 'assets/accordion_ads.js'), 'utf8');
const LAYOUT_CSS = fs.readFileSync(path.join(__dirname, 'assets/church_layout.css'), 'utf8');
const GATE_CSS = fs.readFileSync(path.join(__dirname, 'assets/church_link_gate.css'), 'utf8');
const GATE_JS = fs.readFileSync(path.join(__dirname, 'assets/church_link_gate.js'), 'utf8');
const { addWatch } = require('./church_watch.js');
const ORIGIN = 'https://www.rallytakesthetrain.com';
const LABELS = { 'ch-like': 'Show more from the church', 'ch-where': 'Show address, directions and contact', 'ch-faq': 'Show questions and answers' };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function fm(t) { const [h, m] = t.split(':').map(Number); return (h === 12 && m === 0) ? 'noon' : (h % 12 || 12) + ':' + String(m).padStart(2, '0') + ' ' + (h >= 12 ? 'PM' : 'AM'); }
function dayLabel(d) { return new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }); }
function phone(s) { const x = /\((\d{3})\)\s*(\d{3})-(\d{4})/.exec(s || ''); return x ? '+1-' + x[1] + '-' + x[2] + '-' + x[3] : null; }

// One Event per verified service. `by` maps church name -> an existing Event node (for location/organizer).
function buildEvents(F, B, by, onlyChurch) {
  const R = B.build(F), sun = R.data.sunset, sunLabel = R.data.sunsetLabel, cityUrl = ORIGIN + '/christmas-eve-services/' + F.slug;
  const evs = F.services.filter(s => !onlyChurch || s.church === onlyChurch).map(s => {
    const c = F.churches.find(x => x.id === s.church), ex = by[c.name];
    if (!ex) throw new Error('no existing Event node for ' + c.name);
    const loc = JSON.parse(JSON.stringify(ex.location)); loc['@type'] = 'Church';
    if (c.lat != null && c.lon != null) loc.geo = { '@type': 'GeoCoordinates', latitude: c.lat, longitude: c.lon };
    const ph = phone(c.contact); if (ph) loc.telephone = ph;
    if (ex.organizer && ex.organizer.url) loc.url = ex.organizer.url;
    const eve = s.date === F.date;
    const nm = (eve && !/christmas|nativity/i.test(s.name)) ? 'Christmas Eve ' + s.name : s.name;
    let mins = null; if (eve) { const [h, m] = s.time.split(':').map(Number); mins = h * 60 + m - sun; }
    const desc = s.name + ' at ' + c.name + ', ' + c.address + '. ' + dayLabel(s.date) + ' at ' + fm(s.time) + (s.end ? ', listed until ' + fm(s.end) : '') + ' Pacific Time.' +
      (mins !== null ? ' Starts ' + (mins >= 0 ? mins + ' minutes after' : (-mins) + ' minutes before') + ' sunset (' + sunLabel + ').' : '') +
      (s.note ? ' ' + s.note.replace(/\.$/, '') + '.' : '') + ' Time verified ' + F.verifiedLabel + '; check with the church before you go.';
    const node = { '@type': 'Event', '@id': cityUrl + '#svc-' + s.church + '-' + s.date.slice(5) + '-' + s.time.replace(':', ''), name: nm + ', ' + c.name, description: desc, startDate: s.date + 'T' + s.time + ':00' + F.tzOffset };
    if (s.end) node.endDate = s.date + 'T' + s.end + ':00' + F.tzOffset;
    node.eventStatus = 'https://schema.org/EventScheduled';
    node.eventAttendanceMode = 'https://schema.org/OfflineEventAttendanceMode';
    node.location = loc; node.organizer = ex.organizer;
    node.url = c.page ? ORIGIN + c.page : cityUrl + '#c2-list';
    if (ex.organizer && ex.organizer.url) node.sameAs = ex.organizer.url;
    node.mainEntityOfPage = { '@id': cityUrl + '#page' }; node.inLanguage = 'en';
    node.about = { '@type': 'Thing', name: eve ? 'Christmas Eve service' : 'Christmas service' };
    return node;
  });
  return evs.sort((a, b) => a.startDate < b.startDate ? -1 : a.startDate > b.startDate ? 1 : (a.name < b.name ? -1 : 1));
}

// [start, end) of the balanced <section> that begins at the first match of re
function sectionSpan(s, re) {
  const m = re.exec(s); if (!m) return null;
  let d = 0; const r = /<(\/?)section\b[^>]*>/g; r.lastIndex = m.index; let x;
  while ((x = r.exec(s))) { d += x[1] ? -1 : 1; if (d === 0) return [m.index, r.lastIndex]; }
  throw new Error('unbalanced <section>');
}

function redesignChurch(html, slug, F, B) {
  if (html.indexOf('id="c2v7"') > -1) throw new Error(slug + ': redesign already applied');
  if (/\$\d/.test(html.replace(/Paperback \$16\.99/g, ''))) throw new Error(slug + ': stray $1/$2 tokens in the page (repair them first)');
  let h = html; const log = [];
  let sp = sectionSpan(h, /<section class="book"/); if (!sp) throw new Error(slug + ': book section not found');
  h = h.slice(0, sp[0]) + h.slice(sp[1]); log.push('book removed');
  h = h.replace(/<aside class="c2q-ad"[\s\S]*?<\/aside>/g, () => '');
  h = h.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, m => (m.length < 3000 && m.indexOf('aside.c2q-ad') > -1) ? '' : m);
  h = h.replace(/<style\b[^>]*>[\s\S]*?<\/style>/g, m => (m.length < 1000 && m.indexOf('.c2q-hb') > -1) ? '' : m);
  for (const k of Object.keys(LABELS)) {
    sp = sectionSpan(h, new RegExp('<section[^>]*aria-labelledby="' + k + '"[^>]*>')); if (!sp) { log.push('no ' + k); continue; }
    const sec = h.slice(sp[0], sp[1]);
    const mm = /^(<section[^>]*>)(<h2[^>]*>([\s\S]*?)<\/h2>)([\s\S]*)<\/section>$/.exec(sec); if (!mm) throw new Error(slug + ': ' + k + ' is not <section><h2>…');
    const name = mm[3].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ');
    const out = mm[1] + mm[2] + '<details class="c2k-d c2k-sec"><summary><span>' + LABELS[k] + '<span class="c2-sr">: ' + esc(name) + '</span></span></summary><div class="c2k-body">' + mm[4] + '<div class="c2k-ad" data-c2k-ad hidden></div></div></details></section>';
    h = h.slice(0, sp[0]) + out + h.slice(sp[1]); log.push('collapsed ' + k);
  }
  h += '<style id="c2v7">' + CSS + '</style><script>' + JS + '</' + 'script>';
  h += '<style id="c2v8">' + LAYOUT_CSS + '</style>';
  h += '<style id="c2nh">html body .cev2 .rtt-house-ad{display:none!important}</style>'; // no site-wide house ad (We're sorry about the ads) on church pages
  h += '<style id="rvg-church">' + GATE_CSS + '</style><script>' + GATE_JS + '</' + 'script>';
  // structured data
  const chu = F.churches.find(c => c.page && c.page.split('/').pop() === slug);
  const re = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g; let m, target = null;
  while ((m = re.exec(h))) { if (m[1].indexOf('"Church"') > -1) { target = m; break; } }
  if (!target) throw new Error(slug + ': church JSON-LD not found');
  const j = JSON.parse(target[1]), g = j['@graph'], by = {};
  g.filter(n => n['@type'] === 'Event').forEach(e => { if (!by[e.location.name]) by[e.location.name] = e; });
  const node = g.find(n => n['@type'] === 'Church');
  if (chu) {
    const evs = buildEvents(F, B, by, chu.id); if (!evs.length) throw new Error(slug + ': no verified services');
    if (node) node.event = evs.map(e => ({ '@id': e['@id'] }));
    j['@graph'] = g.filter(n => n['@type'] !== 'Event').concat(evs); log.push('events ' + evs.length);
  } else log.push('no verified services: no Event nodes (page should be noindex)');
  const txt = JSON.stringify(j).replace(/<\/script/gi, () => '<\\/script');
  h = h.slice(0, target.index) + '<script type="application/ld+json">' + txt + '</' + 'script>' + h.slice(target.index + target[0].length);
  const w = addWatch(h, slug); h = w.html; if (w.added) log.push('watch online');
  return { html: h, log };
}
module.exports = { redesignChurch, buildEvents };
