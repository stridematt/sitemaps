// Church page v3 generator ("Plan your night" design). Data in, one self-contained HTML block out.
// Usage: node church_page.js <church_id>   -> out/<church_id>.html (standalone preview) and out/<church_id>.block.html (Squarespace code block)
// Inputs: ../data/overlays/<city>.json (verified services + sources), ../data/churches.json (address, geo),
//         profiles/<church_id>.json (tradition, language, transit, extras), ../../services/city_blocks/build_blocks.js (sunset).
// Nothing is inferred: every service line comes from the overlay, every extra from the profile, and both carry the church's own source.
'use strict';
const fs = require('fs'), path = require('path');
const B = require('../../services/city_blocks/build_blocks.js');
const ORIGIN = 'https://www.rallytakesthetrain.com';
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fm = t => { const [h, m] = t.split(':').map(Number); return (h === 12 && m === 0) ? 'Noon' : (h % 12 || 12) + ':' + String(m).padStart(2, '0') + ' ' + (h >= 12 ? 'PM' : 'AM'); };
const mins = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const hav = (a, b) => { const R = 6371, r = Math.PI / 180, dLa = (b.lat - a.lat) * r, dLo = (b.lng - a.lng) * r; const x = Math.sin(dLa / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLo / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); };
const miles = km => (km * 0.621371);

function lightOf(t, sun) { const d = mins(t) - sun; return d < -30 ? ['day', 'Daylight'] : d <= 30 ? ['dusk', 'Around sunset'] : ['dark', 'After dark']; }
function flags(s) { const x = (s.name + ' ' + (s.tags || []).join(' ') + ' ' + (s.note || '')).toLowerCase(); return { family: /family|children|pageant|kids/.test(x), candle: /candle/.test(x), comm: /eucharist|communion|mass/.test(x) }; }

function build(churchId) {
  const here = __dirname;
  const prof = JSON.parse(fs.readFileSync(path.join(here, 'profiles', churchId + '.json'), 'utf8'));
  const city = prof.city_id;
  const ovAll = JSON.parse(fs.readFileSync(path.join(here, '..', 'data', 'overlays', city + '.json'), 'utf8'));
  const ov = ovAll.churches[churchId];
  const rows = JSON.parse(fs.readFileSync(path.join(here, '..', 'data', 'churches.json'), 'utf8')).churches;
  const ch = rows.find(r => r.slug === churchId);
  if (!ov || !ch || !ov.services.length) throw new Error(churchId + ': needs verified services in the overlay');
  const date = ov.services[0].date, checked = ovAll.verified_on;
  const sun = B.sunset(ch.lat, ch.lng, date, prof.tz_hours);
  const svc = ov.services.slice().sort((a, b) => mins(a.time) - mins(b.time)).map(s => Object.assign({}, s, { f: flags(s), l: lightOf(s.time, sun), lang: (prof.langs || {})[s.time] || 'English', blurb: (prof.svc_notes || {})[s.time] || null }));
  const dateLabel = new Date(date + 'T12:00:00Z').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  const checkedLabel = new Date(checked + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  const url = ORIGIN + '/churches/' + churchId, cityUrl = ORIGIN + prof.city_path;
  const addr = ch.street + ', ' + ch.locality + ', ' + ch.region + ' ' + ch.postal;
  const first = svc[0], last = svc[svc.length - 1];
  const kids = svc.filter(s => s.f.family), candle = svc.filter(s => s.f.candle), spanish = svc.filter(s => s.lang !== 'English');
  const list = a => a.length <= 1 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  const times = svc.map(s => fm(s.time));
  // nearby verified churches (same city overlay, real distance)
  const near = Object.keys(ovAll.churches).filter(k => k !== churchId && ovAll.churches[k].services.length).map(k => {
    const r = rows.find(x => x.slug === k); if (!r || !r.lat) return null;
    return { slug: k, name: r.name, page: r.slug && !/^(fifth-avenue|plymouth)/.test(k) ? '/churches/' + k : null, km: hav({ lat: ch.lat, lng: ch.lng }, { lat: r.lat, lng: r.lng }), times: ovAll.churches[k].services.map(s => fm(s.time)) };
  }).filter(Boolean).sort((a, b) => a.km - b.km).slice(0, 3);
  const mapUrl = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(ch.name + ', ' + addr);

  const faq = [
    ['What time is Christmas Eve at ' + ch.name + ' in 2026?', 'On ' + dateLabel + ', ' + ch.name + ' holds ' + svc.length + ' services, starting at ' + list(times) + ' ' + prof.tz_label + '.'],
    kids.length ? ['Is there a service for families with children?', 'Yes. ' + list(kids.map(s => s.name + ' at ' + fm(s.time))) + '.'] : null,
    candle.length ? ['Is there a candlelight service?', 'Yes. ' + list(candle.map(s => s.name + ' at ' + fm(s.time))) + ' is the candlelight service.'] : null,
    spanish.length ? ['Is there a Christmas Eve service in Spanish?', 'Yes. ' + list(spanish.map(s => s.name + ' at ' + fm(s.time))) + '.'] : null,
    ['Which service is the earliest and which is the latest?', 'The earliest is ' + first.name + ' at ' + fm(first.time) + '. The latest is ' + last.name + ' at ' + fm(last.time) + '.'],
    ['What is the address of ' + ch.name + '?', ch.name + ' is at ' + addr + '. ' + (prof.transit || '')],
    ['Where do these times come from?', 'From ' + prof.website_label + ', the church\'s own page, checked ' + checkedLabel + '. Rally Takes the Train only lists a time as confirmed when the church\'s own page gives it for 2026. Plans can change, so check with the church before you go.']
  ].filter(Boolean);

  // ---------- schema ----------
  const orgId = url + '#church';
  const church = { '@type': 'Church', '@id': orgId, name: ch.name, url: prof.church_page, address: { '@type': 'PostalAddress', streetAddress: ch.street, addressLocality: ch.locality, addressRegion: ch.region, postalCode: ch.postal, addressCountry: 'US' }, geo: { '@type': 'GeoCoordinates', latitude: ch.lat, longitude: ch.lng }, knowsLanguage: prof.languages, event: [] };
  const events = svc.map(s => {
    const node = { '@type': 'Event', '@id': cityUrl + '#svc-' + churchId + '-' + s.date.slice(5) + '-' + s.time.replace(':', ''), name: 'Christmas Eve ' + s.name + ', ' + ch.name, startDate: s.date + 'T' + s.time + ':00' + prof.tz_offset };
    if (s.end) node.endDate = s.date + 'T' + s.end + ':00' + prof.tz_offset;
    node.eventStatus = 'https://schema.org/EventScheduled'; node.eventAttendanceMode = 'https://schema.org/OfflineEventAttendanceMode';
    node.description = s.name + ' at ' + ch.name + ', ' + addr + '. ' + dateLabel + ' at ' + fm(s.time) + ' ' + prof.tz_label + '. Time confirmed on the church\'s own page ' + checkedLabel + '; check with the church before you go.';
    node.location = { '@type': 'Church', name: ch.name, address: church.address, geo: church.geo };
    node.organizer = { '@type': 'Church', name: ch.name, url: prof.church_page };
    node.url = url; node.inLanguage = s.lang === 'Spanish' ? 'es' : 'en';
    node.about = { '@type': 'Thing', name: 'Christmas Eve service' };
    node.isPartOf = { '@id': cityUrl + '#page' };
    return node;
  });
  church.event = events.map(e => ({ '@id': e['@id'] }));
  const graph = [
    { '@type': 'WebPage', '@id': url + '#page', url, name: 'Christmas Eve at ' + ch.name + ' (2026): times, candlelight and families', description: ch.name + ' holds ' + svc.length + ' Christmas Eve services on ' + dateLabel + ': ' + list(times) + ' ' + prof.tz_label + '. Confirmed on the church\'s own page ' + checkedLabel + '.', inLanguage: 'en', dateModified: checked, lastReviewed: checked, about: { '@id': orgId }, breadcrumb: { '@id': url + '#crumbs' }, isPartOf: { '@type': 'WebSite', name: 'Rally Takes the Train', url: ORIGIN } },
    { '@type': 'BreadcrumbList', '@id': url + '#crumbs', itemListElement: [['Home', ORIGIN + '/'], ['Christmas Eve services', ORIGIN + '/christmas-eve-services'], [prof.city_name, cityUrl], [ch.name, url]].map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x[0], item: x[1] })) },
    church, ...events,
    { '@type': 'FAQPage', '@id': url + '#faq', mainEntity: faq.map(q => ({ '@type': 'Question', name: q[0], acceptedAnswer: { '@type': 'Answer', text: q[1] } })) }
  ];
  const ld = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');

  // ---------- html ----------
  const tag = (c, t) => '<span class="cp-tag ' + c + '">' + t + '</span>';
  const cards = svc.map((s, i) => {
    const tags = [tag('l-' + s.l[0], s.l[1]), s.f.family ? tag('t-fam', 'Families') : '', s.f.candle ? tag('t-can', 'Candlelight') : '', s.lang !== 'English' ? tag('t-lang', s.lang) : '', s.f.comm && !s.f.candle ? tag('t-com', 'Communion') : ''].join('');
    return '<li class="cp-card" data-i="' + i + '" data-f="' + [s.f.family ? 'family' : '', s.f.candle ? 'candle' : '', s.lang !== 'English' ? 'spanish' : '', mins(s.time) >= 21 * 60 ? 'late' : ''].join(' ').trim() + '"><div class="cp-when"><time datetime="' + s.date + 'T' + s.time + ':00' + prof.tz_offset + '">' + fm(s.time) + '</time><span>' + prof.tz_label.replace(' Time', '') + '</span></div><div class="cp-what"><h3>' + esc(s.name) + '</h3>' +
      (s.blurb ? '<p>' + esc(s.blurb) + '</p>' : '') + (s.note && !s.blurb ? '<p>' + esc(s.note) + '</p>' : '') + '<div class="cp-tags">' + tags + '</div><div class="cp-acts"><button type="button" class="cp-btn" data-ics="' + i + '">Add to calendar</button></div></div></li>';
  }).join('');
  const chips = [['all', 'All ' + svc.length], kids.length ? ['family', 'With kids'] : null, candle.length ? ['candle', 'Candlelight'] : null, spanish.length ? ['spanish', 'En español'] : null, svc.some(s => mins(s.time) >= 21 * 60) ? ['late', 'Late night'] : null].filter(Boolean)
    .map((c, i) => '<button type="button" class="cp-chip" data-filter="' + c[0] + '" aria-pressed="' + (i === 0 ? 'true' : 'false') + '">' + c[1] + '</button>').join('');
  const also = (prof.also || []).map(a => '<li><b>' + esc(a.when) + '</b><span>' + esc(a.what) + ' <i>at ' + esc(a.where) + (a.note ? ' · ' + esc(a.note) : '') + '</i></span></li>').join('');
  const nearHtml = near.map(n => '<li><a href="' + (n.page || '#') + '"' + (n.page ? '' : ' aria-disabled="true"') + '><b>' + esc(n.name) + '</b><span>' + esc(n.times.join(' · ')) + '</span><i>' + miles(n.km).toFixed(1) + ' mi away</i></a></li>').join('');
  const faqHtml = faq.map(q => '<details><summary>' + esc(q[0]) + '</summary><p>' + esc(q[1]) + '</p></details>').join('');
  const data = { svc: svc.map(s => ({ d: s.date, t: s.time, n: s.name })), off: prof.tz_offset, church: ch.name, addr, sun, tz: prof.tz_label };

  const css = `
.cp{--ink:#1d2a24;--mut:#55645c;--bg:#fbf7ef;--card:#fff;--pine:#14483a;--pine2:#0e3329;--red:#a8262f;--gold:#c9962b;--line:#e6dcc7;font:16px/1.6 Georgia,'Times New Roman',serif;color:var(--ink);background:var(--bg);max-width:860px;margin:0 auto;padding:0 0 64px}
.cp *{box-sizing:border-box}.cp a{color:var(--pine)}.cp h1,.cp h2,.cp h3{line-height:1.2;margin:0}
.cp :focus-visible{outline:3px solid var(--gold);outline-offset:2px}
.cp-hero{background:radial-gradient(circle at 20% 0,#1d6a55 0,var(--pine) 45%,var(--pine2) 100%);color:#fff;padding:36px 22px 30px;border-radius:0 0 28px 28px;position:relative;overflow:hidden}
.cp-hero:before{content:"";position:absolute;inset:0;background-image:radial-gradient(#fff3 1.2px,transparent 1.5px),radial-gradient(#fff2 1px,transparent 1.5px);background-size:46px 46px,29px 29px;background-position:0 0,13px 21px;opacity:.5;pointer-events:none}
.cp-hero>*{position:relative}
.cp-crumbs{font:13px system-ui,sans-serif;opacity:.85;margin:0 0 14px}.cp-crumbs a{color:#fff}
.cp-eye{font:600 12px/1 system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#f1d58a;margin:0 0 10px}
.cp h1{font-size:clamp(28px,6vw,42px);font-weight:700}
.cp-sub{margin:8px 0 0;color:#dfeee8}
.cp-answer{margin:20px 0 0;background:#ffffff14;border:1px solid #ffffff30;border-radius:16px;padding:16px 18px;font-size:18px}
.cp-answer b{color:#f1d58a}
.cp-verify{display:inline-flex;gap:8px;align-items:center;margin:16px 0 0;background:#e8f5ee;color:#0d4a33;border-radius:999px;padding:7px 14px;font:600 13px system-ui,sans-serif}
.cp-verify:before{content:"✓";background:#0d4a33;color:#fff;border-radius:50%;width:18px;height:18px;display:grid;place-items:center;font-size:11px}
.cp-cta{display:flex;gap:10px;flex-wrap:wrap;margin:18px 0 0}
.cp-btn,.cp-link{font:600 15px system-ui,sans-serif;border-radius:12px;padding:12px 16px;border:2px solid var(--pine);background:#fff;color:var(--pine);cursor:pointer;text-decoration:none;min-height:44px;display:inline-flex;align-items:center}
.cp-btn.p,.cp-link.p{background:var(--gold);border-color:var(--gold);color:#1d1a0e}
.cp-next{position:sticky;top:0;z-index:5;margin:0 0 0;background:var(--red);color:#fff;font:600 14px system-ui,sans-serif;padding:10px 16px;display:flex;gap:10px;align-items:center;justify-content:center;text-align:center}
.cp-next[hidden]{display:none}.cp-next b{font-size:15px}
.cp-sec{padding:30px 20px 0}.cp-sec h2{font-size:24px;margin:0 0 6px}.cp-lead{color:var(--mut);margin:0 0 16px}
.cp-chips{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 14px}
.cp-chip{font:600 14px system-ui,sans-serif;border:2px solid var(--line);background:#fff;border-radius:999px;padding:9px 14px;min-height:44px;cursor:pointer;color:var(--ink)}
.cp-chip[aria-pressed=true]{background:var(--pine);border-color:var(--pine);color:#fff}
.cp-list{list-style:none;margin:0;padding:0;display:grid;gap:12px;position:relative}
.cp-card{display:grid;grid-template-columns:96px 1fr;gap:14px;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:16px;box-shadow:0 1px 0 #0001}
.cp-card[hidden]{display:none}.cp-card.now{border-color:var(--red);box-shadow:0 0 0 3px #a8262f26}
.cp-when{text-align:center;border-right:2px dotted var(--line);padding-right:12px}
.cp-when time{display:block;font:700 22px/1.1 system-ui,sans-serif;color:var(--pine)}.cp-when span{font:12px system-ui,sans-serif;color:var(--mut)}
.cp-what h3{font-size:19px}.cp-what p{margin:4px 0 0;color:var(--mut);font-size:15px}
.cp-tags{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 0}
.cp-tag{font:600 12px system-ui,sans-serif;border-radius:999px;padding:4px 10px;background:#eef2ef;color:#2c4a3e}
.cp-tag.l-day{background:#fdf1cf;color:#6a4b00}.cp-tag.l-dusk{background:#fbe0cc;color:#7a3300}.cp-tag.l-dark{background:#dfe4f6;color:#22306b}
.cp-tag.t-fam{background:#e4f4e6;color:#14502a}.cp-tag.t-can{background:#fde4e4;color:#8a1c24}.cp-tag.t-lang{background:#ece4fa;color:#3f2a7a}
.cp-acts{margin:12px 0 0}.cp-acts .cp-btn{font-size:14px;padding:8px 12px;min-height:40px}
.cp-sun{margin:14px 0 0;font:14px system-ui,sans-serif;color:var(--mut)}
.cp-two{display:grid;gap:12px}
.cp-box{background:#fff;border:1px solid var(--line);border-radius:18px;padding:18px}
.cp-box h3{font-size:18px;margin:0 0 8px}.cp-box p{margin:6px 0}
.cp-also{list-style:none;margin:0;padding:0;display:grid;gap:10px}.cp-also li{display:grid;grid-template-columns:150px 1fr;gap:10px}.cp-also b{font:600 14px system-ui,sans-serif;color:var(--pine)}.cp-also i{color:var(--mut)}
.cp-near{list-style:none;margin:0;padding:0;display:grid;gap:10px}.cp-near a{display:grid;gap:2px;background:#fff;border:1px solid var(--line);border-radius:14px;padding:14px;text-decoration:none;color:var(--ink)}.cp-near a:hover{border-color:var(--pine)}.cp-near span{color:var(--mut);font-size:14px}.cp-near i{font:12px system-ui,sans-serif;color:var(--pine);font-style:normal}
.cp details{background:#fff;border:1px solid var(--line);border-radius:14px;margin:0 0 8px}.cp summary{cursor:pointer;padding:15px 16px;font-weight:700;min-height:44px}.cp details p{margin:0;padding:0 16px 16px;color:#2f3d36}
.cp-src{font:13px system-ui,sans-serif;color:var(--mut);margin:12px 0 0}
.cp-links{display:flex;gap:10px;flex-wrap:wrap}
.cp-rally{margin:30px 20px 0;background:#fff;border:1px solid var(--line);border-radius:18px;padding:16px;font:14px system-ui,sans-serif;color:var(--mut)}
@media(min-width:700px){.cp-two{grid-template-columns:1fr 1fr}.cp-near{grid-template-columns:repeat(3,1fr)}}
@media(max-width:420px){.cp-card{grid-template-columns:78px 1fr;padding:14px}.cp-also li{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.cp *{animation:none!important;transition:none!important}}
@media print{.cp-next,.cp-chips,.cp-acts,.cp-cta,.cp-rally{display:none!important}.cp{background:#fff}.cp-hero{background:#fff;color:#000}.cp-hero *{color:#000!important}}
`;
  const js = `(function(){var D=JSON.parse(document.getElementById('cp-data').textContent),root=document.querySelector('.cp');
function dt(s){return new Date(s.d+'T'+s.t+':00'+D.off)}
function fmt(t){var p=t.split(':'),h=+p[0];return (h%12||12)+':'+p[1]+(h>=12?' PM':' AM')}
var bar=document.getElementById('cp-next'),cards=[].slice.call(root.querySelectorAll('.cp-card'));
function tick(){var now=Date.now(),nx=null,i;for(i=0;i<D.svc.length;i++){if(dt(D.svc[i]).getTime()+3600000>now){nx=i;break}}
cards.forEach(function(c,k){c.classList.toggle('now',k===nx&&dt(D.svc[k]).getTime()-now<6*3600000&&dt(D.svc[k]).getTime()-now>-3600000)});
if(nx===null){bar.textContent='All of this year\\'s Christmas Eve services at '+D.church+' have finished. Merry Christmas!';bar.hidden=false;return}
var ms=dt(D.svc[nx]).getTime()-now,txt;if(ms<=0)txt='Happening now: <b>'+D.svc[nx].n+'</b>';else{var m=Math.floor(ms/60000),d=Math.floor(m/1440),h=Math.floor(m%1440/60);txt='Next service: <b>'+fmt(D.svc[nx].t)+'</b> · '+(d>0?'in '+d+' day'+(d>1?'s':'')+(h?' '+h+' hr':''):h>0?'in '+h+' hr '+(m%60)+' min':'in '+m+' min')}
bar.innerHTML=txt;bar.hidden=false}
tick();setInterval(tick,30000);
root.querySelectorAll('.cp-chip').forEach(function(b){b.addEventListener('click',function(){root.querySelectorAll('.cp-chip').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});var f=b.dataset.filter;cards.forEach(function(c){c.hidden=!(f==='all'||(' '+c.dataset.f+' ').indexOf(' '+f+' ')>-1)})})});
function ics(list){var L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Rally Takes the Train//EN'];list.forEach(function(s){var a=s.d.replace(/-/g,'')+'T'+s.t.replace(':','')+'00',h=+s.t.split(':')[0],m=s.t.split(':')[1],e=((h+1)%24),en=s.d.replace(/-/g,'')+'T'+(e<10?'0':'')+e+m+'00';L.push('BEGIN:VEVENT','UID:'+a+'-'+D.church.replace(/\\W/g,'')+'@rallytakesthetrain.com','DTSTAMP:20261203T000000Z','DTSTART;TZID=America/New_York:'+a,'DTEND;TZID=America/New_York:'+en,'SUMMARY:Christmas Eve: '+s.n+' ('+D.church+')','LOCATION:'+D.church+', '+D.addr.replace(/,/g,'\\\\,'),'DESCRIPTION:Confirm with the church before you go. Listed by Rally Takes the Train.','END:VEVENT')});L.push('END:VCALENDAR');return L.join('\\r\\n')}
function dl(name,txt){var a=document.createElement('a');a.href='data:text/calendar;charset=utf-8,'+encodeURIComponent(txt);a.download=name;document.body.appendChild(a);a.click();a.remove()}
root.querySelectorAll('[data-ics]').forEach(function(b){b.addEventListener('click',function(){var s=D.svc[+b.dataset.ics];dl('christmas-eve-'+s.t.replace(':','')+'.ics',ics([s]))})});
var all=document.getElementById('cp-all');if(all)all.addEventListener('click',function(){dl('christmas-eve-services.ics',ics(D.svc))});
var pr=document.getElementById('cp-print');if(pr)pr.addEventListener('click',function(){window.print()});
})();`;
  const sunLabel = fm(String(Math.floor(sun / 60)).padStart(2, '0') + ':' + String(sun % 60).padStart(2, '0'));
  const block = '<script type="application/ld+json">' + ld + '</script>' +
    '<style>' + css + '</style>' +
    '<div class="cp" id="c3v1"><div class="cp-next" id="cp-next" role="status" aria-live="polite" hidden></div>' +
    '<header class="cp-hero"><nav class="cp-crumbs" aria-label="Breadcrumb"><a href="' + prof.city_path + '">Christmas Eve in ' + esc(prof.city_name) + '</a> › ' + esc(ch.name) + '</nav>' +
    '<p class="cp-eye">Christmas Eve 2026 · ' + esc(prof.tradition) + ' · ' + esc(prof.area) + '</p><h1>' + esc(ch.name) + '</h1><p class="cp-sub">' + esc(addr) + '</p>' +
    '<p class="cp-answer"><b>' + svc.length + ' services</b> on ' + esc(dateLabel) + ', from <b>' + fm(first.time) + '</b> to <b>' + fm(last.time) + '</b> ' + esc(prof.tz_label) + '. ' +
    (kids.length ? 'Families: ' + esc(list(kids.map(s => fm(s.time)))) + '. ' : '') + (candle.length ? 'Candlelight: ' + esc(list(candle.map(s => fm(s.time)))) + '.' : '') + '</p>' +
    '<p class="cp-verify">Confirmed on the church\'s own page · ' + esc(checkedLabel) + '</p>' +
    '<div class="cp-cta"><a class="cp-link p" href="' + esc(mapUrl) + '" target="_blank" rel="noopener">Get directions</a><button type="button" class="cp-btn" id="cp-all">Add all ' + svc.length + ' to my calendar</button><a class="cp-link" href="' + esc(prof.church_page) + '" target="_blank" rel="noopener">Church\'s Christmas page</a></div></header>' +
    '<main><section class="cp-sec" aria-labelledby="cp-t"><h2 id="cp-t">Pick your service</h2><p class="cp-lead">Every Christmas Eve service, in order. Tap a filter to find the right one for your family.</p><div class="cp-chips" role="group" aria-label="Filter services">' + chips + '</div><ol class="cp-list">' + cards + '</ol>' +
    '<p class="cp-sun">Sunset in ' + esc(prof.city_name) + ' on Dec 24 is about <b>' + sunLabel + '</b>, so ' + svc.filter(s => s.l[0] === 'day').length + ' of these start in daylight and ' + svc.filter(s => s.l[0] === 'dark').length + ' start after dark.</p></section>' +
    '<section class="cp-sec" aria-labelledby="cp-p"><h2 id="cp-p">Plan your night</h2><div class="cp-two">' +
    '<div class="cp-box"><h3>Getting there</h3><p>' + esc(addr) + '</p><p>' + esc(prof.transit || '') + '</p><p><a href="' + esc(mapUrl) + '" target="_blank" rel="noopener">Open directions in Google Maps</a></p></div>' +
    '<div class="cp-box"><h3>Watching from home?</h3><p>' + esc(prof.watch.note) + '</p><p><a href="' + esc(prof.watch.url) + '" target="_blank" rel="noopener">' + esc(prof.watch.label) + '</a></p></div></div>' +
    '<p class="cp-links" style="margin-top:12px"><button type="button" class="cp-btn" id="cp-print">Print this plan</button><a class="cp-link" href="/update-christmas-eve-service?city=' + esc(city) + '">Spotted a change? Tell us</a></p></section>' +
    (also ? '<section class="cp-sec" aria-labelledby="cp-a"><h2 id="cp-a">More Christmas at ' + esc(ch.name) + '</h2><p class="cp-lead">Other services this season, from the church\'s own page.</p><ul class="cp-also">' + also + '</ul></section>' : '') +
    (nearHtml ? '<section class="cp-sec" aria-labelledby="cp-n"><h2 id="cp-n">Nearby Christmas Eve services</h2><ul class="cp-near">' + nearHtml + '</ul><p class="cp-links" style="margin-top:12px"><a class="cp-link" href="' + prof.city_path + '">All ' + esc(prof.city_name) + ' services</a><a class="cp-link" href="' + prof.tradition_path + '">' + esc(prof.tradition) + ' services in ' + esc(prof.city_name) + '</a></p></section>' : '') +
    '<section class="cp-sec" aria-labelledby="cp-f"><h2 id="cp-f">Questions about Christmas Eve at ' + esc(ch.name) + '</h2>' + faqHtml + '<p class="cp-src">Source: ' + esc(prof.website_label) + ', the church\'s own page, checked ' + esc(checkedLabel) + '. Confirmed means the church\'s own page gives the time and says it is for 2026.</p></section></main>' +
    '<aside class="cp-rally">A free public list from <a href="/our-story">Rally Takes the Train</a>, a children\'s book. We do not endorse any church or faith, and no church pays to be listed. Plans can change, so check with the church before you go.</aside></div>' +
    '<script type="application/json" id="cp-data">' + JSON.stringify(data).replace(/</g, '\\u003c') + '</script><script>' + js + '</' + 'script>';
  const page = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Christmas Eve at ' + esc(ch.name) + ' (2026): ' + svc.length + ' services, ' + fm(first.time) + ' to ' + fm(last.time) + '</title><meta name="description" content="' + esc(ch.name + ' Christmas Eve 2026: ' + list(times) + ' ' + prof.tz_label + '. Families, candlelight' + (spanish.length ? ', Spanish' : '') + ', directions and calendar. Confirmed on the church\'s own page ' + checkedLabel + '.') + '"><link rel="canonical" href="' + url + '"></head><body style="margin:0;background:#fbf7ef">' + block + '</body></html>';
  return { page, block, svc: svc.length };
}
if (require.main === module) {
  const id = process.argv[2]; if (!id) { console.error('usage: node church_page.js <church_id>'); process.exit(1); }
  const r = build(id), out = path.join(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, id + '.html'), r.page); fs.writeFileSync(path.join(out, id + '.block.html'), r.block);
  console.log('wrote', id, r.svc, 'services,', r.block.length, 'bytes');
}
module.exports = { build };
