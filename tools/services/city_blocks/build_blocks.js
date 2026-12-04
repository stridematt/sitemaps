// Builds the unique, data-driven blocks of a Christmas Eve city page from a per-city facts file.
// A block is only produced when the facts behind it are verified and present (see gate()).
// Pure functions, no DOM: node build_blocks.js facts/chico-ca.json > out.json
'use strict';

const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const mins = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const fmt = t => { const [h, m] = t.split(':').map(Number); const ap = h >= 12 ? 'PM' : 'AM'; const hh = h % 12 || 12; return (h === 12 && m === 0) ? 'Noon' : hh + ':' + String(m).padStart(2, '0') + ' ' + ap; };
const fmtMin = n => fmt(String(Math.floor(n / 60)).padStart(2, '0') + ':' + String(Math.round(n % 60)).padStart(2, '0'));
const DAYS = { '2026-12-23': 'Wednesday, December 23', '2026-12-24': 'Thursday, December 24', '2026-12-25': 'Friday, December 25' };
const SHORT = { '2026-12-23': 'Wed Dec 23', '2026-12-24': 'Thu Dec 24', '2026-12-25': 'Fri Dec 25' };

// NOAA-style sunset, returns minutes after local midnight
function sunset(lat, lon, dateStr, tz) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const N = Math.floor(275 * m / 9) - (Math.floor((m + 9) / 12) * (1 + Math.floor((y - 4 * Math.floor(y / 4) + 2) / 3))) + d - 30;
  const rad = Math.PI / 180, lngH = lon / 15, t = N + ((18 - lngH) / 24);
  const M = 0.9856 * t - 3.289;
  let L = M + 1.916 * Math.sin(M * rad) + 0.020 * Math.sin(2 * M * rad) + 282.634; L = ((L % 360) + 360) % 360;
  let RA = Math.atan(0.91764 * Math.tan(L * rad)) / rad; RA = ((RA % 360) + 360) % 360;
  RA += Math.floor(L / 90) * 90 - Math.floor(RA / 90) * 90; RA /= 15;
  const sinDec = 0.39782 * Math.sin(L * rad), cosDec = Math.cos(Math.asin(sinDec));
  const cosH = (Math.cos(90.833 * rad) - sinDec * Math.sin(lat * rad)) / (cosDec * Math.cos(lat * rad));
  const H = Math.acos(cosH) / rad / 15;
  let T = H + RA - 0.06571 * t - 6.622, UT = ((T - lngH) % 24 + 24) % 24;
  return Math.round(((UT + tz + 24) % 24) * 60);
}
const hav = (a, b) => { const R = 6371, r = Math.PI / 180, dLa = (b.lat - a.lat) * r, dLo = (b.lon - a.lon) * r; const x = Math.sin(dLa / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLo / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); };

function light(timeMin, sunMin) {
  const d = timeMin - sunMin;
  const rel = d === 0 ? 'at sunset' : (Math.abs(d) >= 60 ? Math.floor(Math.abs(d) / 60) + ' hr' + (Math.abs(d) % 60 ? ' ' + (Math.abs(d) % 60) + ' min' : '') : Math.abs(d) + ' min') + (d < 0 ? ' before sunset' : ' after sunset');
  const label = d < -30 ? 'Daylight' : d <= 30 ? 'Dusk' : 'After dark';
  return { label, rel, d };
}

// A block is built only when its verified facts exist. Returns the list of blocks allowed.
function gate(f) {
  const timed = new Set(f.services.map(s => s.church));
  const out = { eligible: timed.size >= (f.rollupMinVerified || 3), blocks: {} };
  const has = (k, c) => (out.blocks[k] = !!c);
  has('timeline', f.services.length >= 1);
  has('sunset', f.lat != null && f.lon != null);
  has('chooser', f.services.length >= 3 && (f.pickers || []).length);
  has('areas', (f.areas || []).filter(a => f.churches.some(c => c.area === a.id)).length >= 2);
  has('plans', (f.plans || []).length);
  has('compare', (f.compare || []).length >= 2);
  has('changes', (f.changes || []).length);
  has('print', f.services.length >= 1);
  out.timedChurches = timed.size;
  return out;
}

function build(f) {
  const G = gate(f), R = { gate: G, warnings: [] };
  if (!G.eligible) { R.rollup = true; return R; }
  const C = Object.fromEntries(f.churches.map(c => [c.id, c]));
  const sun = G.blocks.sunset ? sunset(f.lat, f.lon, f.date, f.tzOffset) : null;
  R.sunsetMin = sun; R.sunsetLabel = sun != null ? fmtMin(sun) : null;
  const svc = f.services.map((s, i) => Object.assign({ i }, s, { church: C[s.church], tm: mins(s.time), em: s.end ? mins(s.end) : null }))
    .sort((a, b) => a.date.localeCompare(b.date) || a.tm - b.tm);
  svc.forEach(s => { if (sun != null && s.date === f.date) s.light = light(s.tm, sun); });
  const dec24 = svc.filter(s => s.date === f.date);
  R.counts = { dec24: dec24.length, all: svc.length, dec24Churches: new Set(dec24.map(s => s.church.id)).size };

  // ---- table "Light" cells keyed by time (Dec 24)
  R.lightByTime = {}; dec24.forEach(s => { if (s.light) R.lightByTime[s.time] = s.light.label; });

  // ---- timeline
  if (G.blocks.timeline) {
    const A = 9 * 60, B = 21 * 60, pct = m => Math.max(0, Math.min(100, (m - A) / (B - A) * 100));
    let rows = '', lastDate = '';
    const keys = []; svc.forEach(s => { const k = s.date + '|' + s.church.id; if (!keys.includes(k)) keys.push(k); });
    keys.forEach(k => {
      const [date, cid] = k.split('|'); const ch = C[cid];
      if (date !== lastDate) { rows += '<div class="tl-day">' + esc(DAYS[date] || date) + '</div>'; lastDate = date; }
      const ss = svc.filter(s => s.date === date && s.church.id === cid);
      let marks = '';
      ss.forEach(s => {
        const tip = fmt(s.time) + ' ' + s.name + ', ' + ch.name;
        if (s.em) marks += '<a class="tl-bar" href="#all-times" style="left:' + pct(s.tm).toFixed(2) + '%;width:' + (pct(s.em) - pct(s.tm)).toFixed(2) + '%" title="' + esc(tip) + '"><span>' + esc(fmt(s.time)) + '</span></a>';
        else marks += '<a class="tl-m" href="#all-times" style="left:' + pct(s.tm).toFixed(2) + '%" title="' + esc(tip) + '"><i></i><span>' + esc(fmt(s.time).replace(' AM', '').replace(' PM', '')) + '</span></a>';
      });
      rows += '<div class="tl-row"><div class="tl-lab"><b>' + esc(ch.short) + '</b></div><div class="tl-track">' + marks + '</div></div>';
    });
    let axis = ''; for (let h = 9; h <= 21; h += 2) axis += '<span style="left:' + pct(h * 60).toFixed(2) + '%">' + (h === 12 ? 'Noon' : (h % 12 || 12) + (h < 12 ? ' AM' : ' PM')) + '</span>';
    const sunLine = sun != null ? '<div class="tl-night" style="--p:' + pct(sun).toFixed(2) + '"></div><div class="tl-sun" style="--p:' + pct(sun).toFixed(2) + '"><span>Sunset ' + esc(R.sunsetLabel) + '</span></div>' : '';
    R.timeline = '<figure class="c2q-tl" aria-label="Timeline of every confirmed Christmas service in ' + esc(f.city) + ', December 23 to 25, 2026"><div class="tl-scroll"><div class="tl-in"><div class="tl-axis"><div class="tl-lab"></div><div class="tl-track">' + axis + '</div></div><div class="tl-body">' + sunLine + rows + '</div></div></div><figcaption>Each dot is a service start time. A bar shows a time range the church lists. Times are Pacific. Tap a mark for the full table below. On a phone, swipe sideways to see the evening.</figcaption></figure>';
    if (sun != null) {
      const dk = dec24.filter(s => s.light.label === 'After dark').length, dsk = dec24.filter(s => s.light.label === 'Dusk').length, dl = dec24.filter(s => s.light.label === 'Daylight').length;
      R.lightText = 'On December 24 the sun sets in ' + f.city + ' at about ' + R.sunsetLabel + '. Of the ' + dec24.length + ' confirmed services, ' + dl + ' start in daylight, ' + dsk + (dsk === 1 ? ' starts' : ' start') + ' at dusk (within 30 minutes of sunset) and ' + dk + ' start after dark. If you want to see candles lit in the dark, look for the "After dark" label.';
    }
  }

  // ---- chooser + data
  const lightFor = s => (s.light ? s.light.label : null);
  R.data = { city: f.city, date: f.date, sunset: sun, sunsetLabel: R.sunsetLabel, pickers: f.pickers, tz: f.tzOffset,
    services: svc.map(s => ({ d: s.date, t: s.time, e: s.end || null, n: s.name, c: s.church.name, p: s.church.page, a: s.church.address, tags: s.tags, note: s.note || '', l: lightFor(s), rel: s.light ? s.light.rel : '' })) };
  if (G.blocks.chooser) {
    R.chooser = '<section class="c2q-sec" aria-labelledby="c2q-choose"><h2 id="c2q-choose">Which ' + esc(f.city) + ' Christmas Eve service fits your family?</h2><p class="c2q-lead">Pick what matters most and we will list the confirmed services that match. This only uses details the churches have published.</p><div class="c2q-chips c2q-pick" role="group" aria-label="Choose what you need">' + f.pickers.map(p => '<button type="button" data-pick="' + esc(p.id) + '" aria-pressed="false">' + esc(p.label) + '</button>').join('') + '</div><div class="c2q-pick-out" id="c2q-pick-out" aria-live="polite"><p class="c2q-note">Choose an option above.</p></div></section>';
  }

  // ---- areas + plans
  if (G.blocks.areas) {
    const aHtml = f.areas.filter(a => f.churches.some(c => c.area === a.id)).map(a => '<article class="c2q-area"><h3>' + esc(a.name) + '</h3><p>' + esc(a.blurb) + '</p><ul>' + svc.filter(s => s.church.area === a.id).reduce((acc, s) => { const k = s.date + s.church.id; if (!acc.k.has(k)) { acc.k.add(k); acc.items.push({ ch: s.church, date: s.date, times: svc.filter(x => x.date === s.date && x.church.id === s.church.id).map(x => fmt(x.time)).join(', ') }); } return acc; }, { k: new Set(), items: [] }).items.map(it => '<li><b>' + esc(SHORT[it.date] || it.date) + '</b> ' + (it.ch.page ? '<a href="' + esc(it.ch.page) + '">' + esc(it.ch.name) + '</a>' : esc(it.ch.name)) + ': ' + esc(it.times) + '</li>').join('') + '</ul></article>').join('');
    let pHtml = '';
    if (G.blocks.plans) {
      const plans = [];
      f.plans.forEach(p => {
        const a = C[p.from.church], b = C[p.to.church];
        const startA = mins(p.from.time), endA = p.from.useEnd ? mins((f.services.find(s => s.church === p.from.church && s.time === p.from.time) || {}).end || p.from.time) : startA;
        const gap = mins(p.to.time) - endA;
        if (gap < 60) { R.warnings.push('plan dropped (gap<60min): ' + p.id); return; }
        const dist = (a.lat != null && b.lat != null) ? hav(a, b) : null;
        const gapTxt = Math.floor(gap / 60) + ' hr' + (gap % 60 ? ' ' + (gap % 60) + ' min' : '');
        plans.push('<li><h3>' + esc(p.title) + '</h3><p>' + esc(p.text) + '</p><p class="c2q-note"><b>' + esc(fmt(p.from.time)) + '</b> ' + esc(a.short) + (p.from.useEnd ? ' (listing ends ' + esc(fmt(f.services.find(s => s.church === p.from.church && s.time === p.from.time).end)) + ')' : '') + ' &rarr; <b>' + esc(fmt(p.to.time)) + '</b> ' + esc(b.short) + ' &middot; ' + esc(gapTxt) + ' between ' + (p.from.useEnd ? 'the end of the first listing and the start of the second' : 'start times') + (dist != null ? ' &middot; about ' + dist.toFixed(1) + ' km apart' : '') + '</p></li>');
      });
      if (plans.length) pHtml = '<h3 class="c2q-sub">Two services in one evening</h3><ol class="c2q-plans">' + plans.join('') + '</ol><p class="c2q-note">Most churches do not publish how long a service lasts, so leave your own buffer for parking and travel and check with the church.</p>';
    }
    R.areas = '<section class="c2q-sec" aria-labelledby="c2q-areas"><h2 id="c2q-areas">Christmas Eve services in ' + esc(f.city) + ', neighborhood by neighborhood</h2><p class="c2q-lead">Where each confirmed service is, and what sits close by.</p><div class="c2q-areas">' + aHtml + '</div>' + pHtml + '</section>';
  }

  // ---- compare
  if (G.blocks.compare) {
    const rows = f.compare.map(r => '<tr><th scope="row">' + (r.slug === f.slug ? esc(r.name) : '<a href="/christmas-eve-services/' + esc(r.slug) + '">' + esc(r.name) + '</a>') + '</th><td>' + r.listed + '</td><td>' + r.confirmed + ' (' + Math.round(r.confirmed / r.listed * 100) + '%)</td><td>' + r.services + '</td><td>' + esc(fmt(r.first)) + '</td><td>' + esc(fmt(r.last)) + '</td></tr>').join('');
    const me = f.compare.find(r => r.slug === f.slug), others = f.compare.filter(r => r.slug !== f.slug);
    const wider = others.filter(o => (mins(me.last) - mins(me.first)) > (mins(o.last) - mins(o.first))).length === others.length;
    R.compare = '<section class="c2q-sec" aria-labelledby="c2q-compare"><h2 id="c2q-compare">How ' + esc(f.city) + ' compares with nearby cities</h2><p class="c2q-lead">' + esc(f.city) + ' has confirmed December 24 times at ' + me.confirmed + ' of its ' + me.listed + ' listed churches, with services spread from ' + esc(fmt(me.first)) + ' to ' + esc(fmt(me.last)) + (wider ? ', the widest spread of the cities below' : '') + '. These are the times churches have posted so far, so the numbers will grow as more churches publish.</p><div class="c2q-tw"><table class="c2q-t"><caption>December 24, 2026 confirmed services, as of ' + esc(f.compareAsOf === '2026-12-03' ? 'December 3, 2026' : f.compareAsOf) + '</caption><thead><tr><th scope="col">City</th><th scope="col">Churches listed</th><th scope="col">Churches confirmed</th><th scope="col">Services</th><th scope="col">Earliest</th><th scope="col">Latest</th></tr></thead><tbody>' + rows + '</tbody></table></div></section>';
  }

  // ---- changelog
  if (G.blocks.changes) {
    R.changes = '<section class="c2q-sec" aria-labelledby="c2q-log"><h2 id="c2q-log">What changed on this page</h2><ol class="c2q-log">' + f.changes.map(c => '<li><time datetime="' + esc(c.date) + '">' + esc(new Date(c.date + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })) + '</time><p>' + esc(c.text) + '</p></li>').join('') + '</ol></section>';
  }

  // ---- printable plan
  if (G.blocks.print) {
    const rows = svc.map(s => '<tr><td>' + esc(SHORT[s.date] || s.date) + '</td><td>' + esc(fmt(s.time)) + (s.end ? ' to ' + esc(fmt(s.end)) : '') + '</td><td>' + esc(s.church.name) + '<br><small>' + esc(s.name) + '</small></td><td>' + esc(s.church.address) + '</td><td>' + esc(s.church.contact || '') + '</td></tr>').join('');
    R.print = '<section class="c2q-sec c2q-print" id="c2q-printplan" aria-labelledby="c2q-printh"><h2 id="c2q-printh">Your ' + esc(f.city) + ' Christmas Eve plan</h2><p class="c2q-lead">Every confirmed service on one page. Print it, save it as a PDF, or add all of them to your calendar.</p><div class="c2q-actions"><button type="button" class="c2q-btn p" data-c2-print>Print this plan</button><button type="button" class="c2q-btn" data-c2-ics>Add all ' + svc.length + ' services to my calendar</button></div><div class="c2q-tw"><table class="c2q-t"><caption>Confirmed Christmas services in ' + esc(f.city) + ', December 23 to 25, 2026 (Pacific Time). Verified ' + esc(f.verifiedLabel) + '.</caption><thead><tr><th scope="col">Day</th><th scope="col">Time</th><th scope="col">Church</th><th scope="col">Address</th><th scope="col">Contact</th></tr></thead><tbody>' + rows + '</tbody></table></div><p class="c2q-note c2q-printfoot">rallytakesthetrain.com/christmas-eve-services/' + esc(f.slug) + '. Times can change, so confirm with the church before you go.</p></section>';
  }

  // ---- nav
  R.nav = '<nav class="c2q-jump" aria-label="On this page"><a href="#c2q-times">Times</a>' + (G.blocks.chooser ? '<a href="#c2q-choose">Find a service</a>' : '') + (G.blocks.areas ? '<a href="#c2q-areas">By neighborhood</a>' : '') + '<a href="#c2q-plan">Planning</a><a href="#c2-list">All churches</a><a href="#c2q-faq">FAQ</a>' + (G.blocks.print ? '<a href="#c2q-printplan">Print plan</a>' : '') + '</nav>';
  return R;
}

const CSS = `
.c2q-jump{position:sticky;top:var(--c2-top,102px);z-index:30;display:flex;gap:6px;overflow-x:auto;padding:8px 24px;background:var(--paper);border-bottom:1px solid var(--rule);box-shadow:0 2px 8px rgba(43,38,34,.06);scrollbar-width:none}
.c2q-jump::-webkit-scrollbar{display:none}
.c2q-jump a{flex:0 0 auto;padding:8px 14px;border-radius:999px;font-weight:700;font-size:15px;text-decoration:none;color:var(--ink);background:var(--cream);white-space:nowrap}
.c2q-jump a:hover,.c2q-jump a:focus-visible{background:var(--coral);}
.cev2 h2[id],.cev2 .c2q-sec{scroll-margin-top:calc(var(--c2-top,102px) + 64px)}
.c2q-tl{margin:18px 0 0}.c2q-tl .tl-scroll{overflow-x:auto;border:1px solid var(--rule);border-radius:16px;background:var(--paper)}
.c2q-tl .tl-in{min-width:640px;padding:14px 16px 8px}
.c2q-tl .tl-axis,.c2q-tl .tl-row{display:flex;align-items:center}
.c2q-tl .tl-lab{flex:0 0 130px;font-size:14px;padding-right:10px}
.c2q-tl .tl-track{position:relative;flex:1;height:44px}
.c2q-tl .tl-axis .tl-track{height:22px;border-bottom:1px solid var(--rule)}
.c2q-tl .tl-axis span{position:absolute;transform:translateX(-50%);font-size:12px;color:var(--muted);top:0}
.c2q-tl .tl-body{position:relative}
.c2q-tl .tl-day{margin:10px 0 2px;font-weight:800;font-size:13px;letter-spacing:.04em;text-transform:uppercase;color:var(--coral-text)}
.c2q-tl .tl-row{border-top:1px dashed var(--rule)}
.c2q-tl .tl-sun{position:absolute;top:0;bottom:0;left:calc(130px + (100% - 130px) * var(--p) / 100);width:0;border-left:2px dashed var(--gold);z-index:1;pointer-events:none}
.c2q-tl .tl-sun span{position:absolute;top:-2px;left:6px;font-size:12px;font-weight:800;color:#7a5a00;background:#fff4cf;padding:1px 6px;border-radius:8px;white-space:nowrap}
.c2q-tl .tl-m{position:absolute;top:6px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;text-decoration:none;color:var(--ink);z-index:2}
.c2q-tl .tl-m i{display:block;width:14px;height:14px;border-radius:50%;background:var(--coral);border:2px solid var(--ink)}
.c2q-tl .tl-m span{font-size:11px;font-weight:700;margin-top:2px;white-space:nowrap}
.c2q-tl .tl-bar{position:absolute;top:8px;height:22px;border-radius:11px;background:var(--navy);color:#fff;font-size:11px;font-weight:700;display:flex;align-items:center;padding-left:8px;text-decoration:none;overflow:hidden;z-index:2}
.c2q-tl figcaption{margin-top:8px;font-size:14px;color:var(--muted)}
.c2q-tl .tl-night{position:absolute;top:0;bottom:0;left:calc(130px + (100% - 130px) * var(--p) / 100);right:0;background:rgba(31,42,68,.08);pointer-events:none}
.c2q-tl .tl-m span{color:var(--ink)}.c2q-tl .tl-bar span{color:#fff}.c2q-tl .tl-axis span{white-space:nowrap}.c2q-tl .tl-axis span:last-child{transform:translateX(-100%)}
.c2q-tl .tl-row .tl-lab,.c2q-tl .tl-axis .tl-lab{position:sticky;left:0;z-index:3;background:var(--paper)}
.c2q-pick button{cursor:pointer}
.c2q-pick-out ul{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:8px}
.c2q-pick-out li{background:var(--paper);border:1px solid var(--rule);border-radius:14px;padding:10px 14px;display:flex;flex-wrap:wrap;gap:4px 12px;align-items:baseline}
.c2q-pick-out li b{min-width:92px}.c2q-pick-out .lt{font-size:13px;font-weight:700;padding:2px 8px;border-radius:999px;background:var(--cream)}
.c2q-pick-out .lt.d{background:#fff4cf}.c2q-pick-out .lt.k{background:var(--navy);color:#fff}
.c2q-areas{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px}
.c2q-area{background:var(--paper);border:1px solid var(--rule);border-radius:16px;padding:16px 18px}.c2q-area h3{margin:0 0 6px;font-size:19px}.c2q-area ul{margin:8px 0 0;padding-left:18px}
.c2q-sub{margin:28px 0 8px}.c2q-plans{display:grid;gap:12px;padding-left:20px}.c2q-plans h3{margin:0 0 4px;font-size:18px}
.c2q-note{color:var(--muted);font-size:14px}
.c2q-log{list-style:none;margin:0;padding:0;border-left:3px solid var(--coral);}.c2q-log li{padding:0 0 14px 16px;position:relative}.c2q-log time{font-weight:800}.c2q-log p{margin:2px 0 0}
.c2q-actions{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 6px}
.c2q-acc>summary{cursor:pointer;list-style:none;display:flex;align-items:center;justify-content:space-between;gap:12px}.c2q-acc>summary::-webkit-details-marker{display:none}
.c2q-acc>summary h2{margin:0}.c2q-acc>summary::after{content:"+";font-size:28px;font-weight:800;color:var(--coral-text)}.c2q-acc[open]>summary::after{content:"\\2212"}
.c2q-acc{border-top:1px solid var(--rule);padding-top:10px}
.c2q-disc-acc>summary{cursor:pointer;font-weight:800;margin:18px 0 6px}
@media print{
 body *{visibility:hidden!important}
 #c2q-printplan,#c2q-printplan *{visibility:visible!important}
 #c2q-printplan{position:absolute;left:0;top:0;width:100%;padding:0}
 #c2q-printplan .c2q-actions{display:none!important}
 #c2q-printplan .c2q-t{font-size:12px}
}`;

const SCRIPT = `(function(){var R=document.querySelector('.cev2');var dn=document.getElementById('c2-svc-data');if(!R||!dn)return;var D=JSON.parse(dn.textContent);
function off(){var h=document.querySelector('header');var b=h?h.getBoundingClientRect().bottom:0;R.style.setProperty('--c2-top',Math.max(0,Math.round(b))+'px');}
off();addEventListener('resize',off);addEventListener('scroll',off,{passive:true});
function mn(t){var p=t.split(':');return +p[0]*60+ +p[1];}
function fm(t){var p=t.split(':'),h=+p[0],m=+p[1];if(h===12&&m===0)return'Noon';return(h%12||12)+':'+('0'+m).slice(-2)+' '+(h>=12?'PM':'AM');}
var DL={'2026-12-23':'Wed Dec 23','2026-12-24':'Thu Dec 24','2026-12-25':'Fri Dec 25'};
function match(s,m){if(m.tag&&s.tags.indexOf(m.tag)<0)return false;if(m.date&&s.d!==m.date)return false;if(m.before&&mn(s.t)>=mn(m.before))return false;if(m.afterDark&&s.l!=='After dark')return false;return true;}
var out=document.getElementById('c2q-pick-out'),btns=R.querySelectorAll('[data-pick]');
btns.forEach(function(b){b.addEventListener('click',function(){var id=b.getAttribute('data-pick');btns.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});var p=D.pickers.filter(function(x){return x.id===id;})[0];var list=D.services.filter(function(s){return match(s,p.match);});out.textContent='';var ln=document.createElement('p');ln.className='c2q-note';ln.textContent=list.length+(list.length===1?' confirmed service matches: ':' confirmed services match: ')+p.label+'.';out.appendChild(ln);var ul=document.createElement('ul');list.forEach(function(s){var li=document.createElement('li');var t=document.createElement('b');t.textContent=DL[s.d]+', '+fm(s.t);li.appendChild(t);var c=s.p?document.createElement('a'):document.createElement('span');c.textContent=s.c;if(s.p)c.href=s.p;li.appendChild(c);var n=document.createElement('span');n.textContent=s.n+(s.note?' ('+s.note+')':'');li.appendChild(n);if(s.l){var l=document.createElement('span');l.className='lt '+(s.l==='After dark'?'k':s.l==='Dusk'?'d':'');l.textContent=s.l+(s.rel?', '+s.rel:'');li.appendChild(l);}ul.appendChild(li);});out.appendChild(ul);});});
var sc=R.querySelector('.tl-scroll'),sn=R.querySelector('.tl-sun');if(sc&&sn&&sc.scrollWidth>sc.clientWidth){sc.scrollLeft=Math.max(0,sn.offsetLeft-sc.clientWidth*0.35);}
var pb=R.querySelector('[data-c2-print]');if(pb)pb.addEventListener('click',function(){window.print();});
var ib=R.querySelector('[data-c2-ics]');if(ib)ib.addEventListener('click',function(){function z(n){return('0'+n).slice(-2);}function utc(d,t){var a=d.split('-'),p=t.split(':');var x=new Date(Date.UTC(+a[0],+a[1]-1,+a[2],+p[0]-D.tz,+p[1]));return x.getUTCFullYear()+z(x.getUTCMonth()+1)+z(x.getUTCDate())+'T'+z(x.getUTCHours())+z(x.getUTCMinutes())+'00Z';}
function ic(s){return String(s).replace(/\\\\/g,'\\\\\\\\').replace(/;/g,'\\\\;').replace(/,/g,'\\\\,').replace(/\\n/g,'\\\\n');}
var L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Rally Takes the Train//Christmas Eve Services//EN','CALSCALE:GREGORIAN'];
D.services.forEach(function(s,i){var e=s.e||(z(+s.t.split(':')[0]+1)+':'+s.t.split(':')[1]);L.push('BEGIN:VEVENT','UID:'+D.city.toLowerCase().replace(/\\W+/g,'-')+'-'+s.d+'-'+s.t.replace(':','')+'-'+i+'@rallytakesthetrain.com','DTSTAMP:'+utc('2026-12-03','12:00'),'DTSTART:'+utc(s.d,s.t),'DTEND:'+utc(s.d,e),'SUMMARY:'+ic(s.n+', '+s.c),'LOCATION:'+ic(s.a),'DESCRIPTION:'+ic('Check with the church before you go. Listed on rallytakesthetrain.com/christmas-eve-services/'+D.city.toLowerCase()+'-ca'),'END:VEVENT');});
L.push('END:VCALENDAR');var blob=new Blob([L.join('\\r\\n')],{type:'text/calendar'});var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='chico-christmas-services-2026.ics';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);});
})();`;

module.exports = { build, gate, sunset, light, CSS, SCRIPT, fmt, fmtMin };

if (require.main === module) {
  const f = JSON.parse(require('fs').readFileSync(process.argv[2], 'utf8'));
  const r = build(f);
  console.log(JSON.stringify({ gate: r.gate, sunset: r.sunsetLabel, counts: r.counts, light: r.lightByTime, lightText: r.lightText, warnings: r.warnings, sizes: Object.fromEntries(['nav', 'timeline', 'chooser', 'areas', 'compare', 'changes', 'print'].map(k => [k, (r[k] || '').length])) }, null, 1));
}
