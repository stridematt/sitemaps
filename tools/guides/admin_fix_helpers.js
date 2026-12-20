// Page helpers for the Squarespace admin tab, rebuilt Dec 20 after a Chrome restart lost the in-memory copies.
// localStorage is full on the admin origin, so paste this file into the admin tab after
// eval(localStorage.rttlib); eval(localStorage.rttremove); eval(localStorage.rttpast); eval(localStorage.rttcity).
// Every helper edits RTT.S.H or the JSON-LD through RTT.ld and changes nothing until RTT.save(n).

// Dates such as "Nov 19 to Jan 2" -> ["2026-11-19","2027-01-02"] (Jan to May count as 2027).
window.__md = (s) => {
  const M = {Jan:1,Feb:2,Mar:3,Apr:4,May:5,Jun:6,Jul:7,Aug:8,Sep:9,Oct:10,Nov:11,Dec:12};
  return [...String(s).matchAll(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.? (\d{1,2})\b/g)]
    .map(x => { const mo = M[x[1]]; return (mo < 6 ? 2027 : 2026) + '-' + String(mo).padStart(2,'0') + '-' + String(+x[2]).padStart(2,'0'); });
};

// December calendar: drop rows that ended before `today` or whose card is gone, and rewrite the intro's end date.
window.__fixPlanner = (today = '2026-12-21') => {
  const d = document.createElement('div'); d.innerHTML = RTT.S.H;
  const ids = new Set([...d.querySelectorAll('[id^="ev-"][data-cal]')].map(e => e.id));
  let dropped = 0; const keep = [];
  d.querySelectorAll('li.rtt-plan__row').forEach(li => {
    const a = li.querySelector('a[href^="#ev-"]'); const sm = li.querySelector('small');
    const ds = __md(sm ? sm.textContent : ''); const last = ds[ds.length - 1];
    const id = a ? a.getAttribute('href').slice(1) : null;
    if ((last && last < today) || (id && !ids.has(id))) { li.remove(); dropped++; } else keep.push({ ds });
  });
  const p = d.querySelector('.rtt-plan__p');
  if (p && keep.length) {
    const MN = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const ends = keep.map(k => k.ds[k.ds.length - 1]).filter(Boolean).sort(); const e = ends[ends.length - 1];
    if (e) p.textContent = 'Every event here is still ahead or still running; the last runs to ' + MN[+e.slice(5,7)-1] + ' ' + (+e.slice(8)) +
      '. Each bar spans an event’s dates, not every hour in them, so check the host’s page for times.';
  }
  RTT.S.H = d.innerHTML; return 'planner dropped ' + dropped + ' kept ' + keep.length;
};

// TouristTrip nodes from the three plan blocks; also drops ItemList stops whose Event node is gone.
window.__fixTrips2 = (city) => {
  const d = document.createElement('div'); d.innerHTML = RTT.S.H; const plans = {};
  d.querySelectorAll('details[data-plan]').forEach(x => {
    const k = x.getAttribute('data-plan'); const lede = (x.querySelector('.rtt-pl__lede') || {}).textContent || '';
    const day = (lede.match(/\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/) || [])[1];
    const stops = [...x.querySelectorAll('.rtt-pl__l > li b')].map(b => b.textContent.trim());
    const evs = [...new Set([...x.querySelectorAll('.rtt-pl__l a[href^="#ev-"]')].map(a => a.getAttribute('href').slice(4)))];
    plans[k] = { day, stops, evs };
  });
  let n = 0, dl = 0;
  RTT.ld(J => {
    const nodes = new Set();
    const w = o => { if (Array.isArray(o)) return o.forEach(w); if (!o || typeof o !== 'object') return;
      if (/Event/.test(String(o['@type'])) && o['@id'] && o.startDate) nodes.add(o['@id']); Object.values(o).forEach(w); };
    w(J);
    const find = slug => [...nodes].find(x => x.endsWith('#event-' + slug)) || [...nodes].find(x => x.includes('#event-' + slug));
    const aud = { kids: 'with kids', family: 'with the whole family', date: 'for two' };
    const w2 = o => { if (Array.isArray(o)) return o.forEach(w2); if (!o || typeof o !== 'object') return;
      if (o['@type'] === 'TouristTrip') { const k = (o['@id'] || '').split('#trip-')[1]; const p = plans[k];
        if (p) { o.name = 'A Christmas ' + (p.day || 'day') + ' in ' + city + ' ' + (aud[k] || '');
          const st = p.stops; o.description = (st.length > 1 ? st.slice(0, -1).join(', ') + ' and ' + st[st.length - 1] : st[0] || '') + '.';
          const items = p.evs.map(find).filter(Boolean);
          o.itinerary = { '@type': 'ItemList', numberOfItems: items.length,
            itemListElement: items.map((id, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@id': id } })) }; n++; } }
      if (o['@type'] === 'ItemList' && Array.isArray(o.itemListElement)) { const b = o.itemListElement.length;
        o.itemListElement = o.itemListElement.filter(e => !e.item || !e.item['@id'] || !String(e.item['@id']).includes('#event-') || nodes.has(e.item['@id']));
        dl += b - o.itemListElement.length; o.itemListElement.forEach((e, i) => e.position = i + 1);
        if ('numberOfItems' in o) o.numberOfItems = o.itemListElement.length; }
      Object.values(o).forEach(w2); };
    w2(J);
  });
  return 'trips ' + n + ' listdrop ' + dl;
};

// Per-card Event nodes: drop past per-date nodes when the same card still has a later node.
window.__fixNodes = (today = '2026-12-21') => {
  let dr = 0;
  RTT.ld(J => {
    const groups = {};
    const w = o => { if (Array.isArray(o)) return o.forEach(w); if (!o || typeof o !== 'object') return;
      if (/Event/.test(String(o['@type'])) && o['@id'] && o.startDate) { const k = o['@id'].split('#event-')[1].replace(/-\d{8}$/, ''); (groups[k] = groups[k] || []).push(o); }
      Object.values(o).forEach(w); };
    w(J);
    const kill = new Set();
    for (const g of Object.values(groups)) { const fut = g.filter(o => String(o.endDate || o.startDate).slice(0, 10) >= today);
      if (fut.length && fut.length < g.length) g.filter(o => !fut.includes(o)).forEach(o => kill.add(o['@id'])); }
    const w3 = o => { if (Array.isArray(o)) { for (let i = o.length - 1; i >= 0; i--) { const e = o[i];
        if (e && typeof e === 'object' && kill.has(e['@id']) && e.startDate) { o.splice(i, 1); dr++; } else w3(e); } return; }
      if (!o || typeof o !== 'object') return; Object.values(o).forEach(w3); };
    w3(J);
    const w4 = o => { if (Array.isArray(o)) return o.forEach(w4); if (!o || typeof o !== 'object') return;
      if (o['@type'] === 'ItemList' && Array.isArray(o.itemListElement)) { o.itemListElement = o.itemListElement.filter(e => !(e.item && kill.has(e.item['@id'])));
        o.itemListElement.forEach((e, i) => e.position = i + 1); if ('numberOfItems' in o) o.numberOfItems = o.itemListElement.length; }
      Object.values(o).forEach(w4); };
    w4(J);
  });
  return 'nodes dropped ' + dr;
};

// Geocode fallback: set coordinates for every node RTT still needs, by slug fragment, then apply and save.
window.__geo = async (city, st, lat, lng, n, C) => {
  const un = []; let k = 0;
  for (const e of RTT.S.need) { if (RTT.S.geo[e.k] && !RTT.S.geo[e.k].miss) continue;
    const f = Object.entries(C).find(([s]) => e.k.includes(s)); if (!f) { un.push(e.k); continue; }
    RTT.geoSet(e.k, f[1][0], f[1][1]); k++; }
  await RTT.geoApply(city, st, lat, lng); const r = await RTT.save(n);
  return 'set ' + k + ' un ' + un.join(',') + ' ' + (JSON.stringify(r).match(/geoAdd[^,}]*/) || [''])[0];
};

// "Free / Ticketed and paid" jump bar: set both counts from the cards; with no free cards drop the Free link and heading.
window.__fixJump = async (p) => {
  await RTT.load(p); const d = document.createElement('div'); d.innerHTML = RTT.S.H;
  const cards = [...d.querySelectorAll('[id^="ev-"][data-cal]')]; const n = cards.length;
  const f = cards.filter(c => (c.getAttribute('data-xf-fl') || '').includes('free')).length;
  const j = d.querySelector('.rtt-fp__jump'); if (!j) return p + ' nojump';
  const a = [...j.querySelectorAll('a')]; const fa = a.find(x => x.getAttribute('href') === '#free-events'); const pa = a.find(x => x.getAttribute('href') === '#paid-events');
  const before = j.textContent;
  if (f === 0) { if (fa) fa.remove(); const h = d.querySelector('h2.rtt-fp__h--free'); if (h) h.remove(); }
  else if (fa && fa.querySelector('b')) fa.querySelector('b').textContent = String(f);
  if (pa && pa.querySelector('b')) pa.querySelector('b').textContent = String(n - f);
  if (j.textContent === before && f > 0) return p + ' same';
  RTT.S.H = d.innerHTML; const r = await RTT.save(n); return p + ' ' + before.replace(/\s+/g, ' ').trim() + ' -> f' + f + '/p' + (n - f) + ' ' + JSON.stringify(r).slice(0, 40);
};

// __fixXF(path): the filter bar ("What are you looking for?") stores chip counts, town options and "All N events"
// in the page. After removing ended cards they are stale (Lansing showed All 29 with 1 card left). Recount the
// chips from the cards' data-xf-ty, drop chips with 0 and towns with no card, and reset the count line.
window.__fixXF=async(p)=>{await RTT.load(p);const d=document.createElement('div');d.innerHTML=RTT.S.H;const f=d.querySelector('.rtt-xf');if(!f)return p+' noxf';const cards=[...d.querySelectorAll('[id^="ev-"][data-cal]')];const before=f.textContent.replace(/\s+/g,' ');
f.querySelectorAll('[data-xf-type]').forEach(c=>{const t=c.getAttribute('data-xf-type');const b=c.querySelector('b');const n=t?cards.filter(x=>(' '+(x.getAttribute('data-xf-ty')||'')+' ').includes(' '+t+' ')).length:cards.length;if(b)b.textContent=String(n);if(t&&n===0)c.remove()});
f.querySelectorAll('select[data-xf-town] option').forEach(o=>{if(o.value&&!cards.some(x=>x.getAttribute('data-xf-town')===o.value))o.remove()});
const cnt=f.querySelector('[data-xf-count]');try{const I=JSON.parse(f.getAttribute('data-xf-i18n'));if(cnt&&I.all)cnt.textContent=cards.length===1?'1 event':I.all.replace('{t}',cards.length)}catch(e){}
const after=f.textContent.replace(/\s+/g,' ');if(after===before)return p+' same';RTT.S.H=d.innerHTML;const r=await RTT.save(cards.length);return p.split('/')[2]+' '+JSON.stringify(r).slice(0,25)};

// __fixChips(path, today): reset the date chips in each card (.rtt-xt) and in the top picks list (#rtt-big .rb-d)
// from the card's data-cal, counting only dates on or after today. Added Dec 20, 2026 (Green Bay).
window.__fixChips=async(path,today)=>{await RTT.load(path);const d=document.createElement('div');d.innerHTML=RTT.S.H;const M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],W=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];const out=[];
d.querySelectorAll('section[id^="ev-"][data-cal]').forEach(c=>{let o;try{o=JSON.parse(c.getAttribute('data-cal'))}catch(e){return}const L=(o.d||[]).filter(x=>(x[3]||x[0])>=today);if(!L.length)return;let s=L[0][0];if(s<today)s=today;const dt=new Date(s+'T12:00:00');let a=M[dt.getMonth()],b=String(dt.getDate()),e;if(L.length===1&&L[0][3]&&L[0][3]>s){const z=new Date(L[0][3]+'T12:00:00');e='to '+M[z.getMonth()]+' '+z.getDate()}else if(L.length>1){const z=L[L.length-1];const zz=new Date((z[3]||z[0])+'T12:00:00');const run=L.length>=5&&L.every((x,i)=>!i||(new Date(x[0])-new Date(L[i-1][0]))<=864e5*1.5);e=(L.every(x=>!x[3])&&!run)?L.length+' dates':'to '+M[zz.getMonth()]+' '+zz.getDate()}else e=W[dt.getDay()];
c.querySelectorAll('.rtt-xt').forEach(x=>{const p=x.querySelector('[class$="__m"]'),q=x.querySelector('[class$="__d"]'),r=x.querySelector('[class$="__s"]');if(p)p.textContent=a;if(q)q.textContent=b;if(r)r.textContent=e});
d.querySelectorAll('#rtt-big a[href="#'+c.id+'"] .rb-d').forEach(x=>{const p=x.querySelector('i'),q=x.querySelector('b'),r=x.querySelector('em');if(p)p.textContent=a;if(q)q.textContent=b;if(r)r.textContent=e});out.push(c.id.slice(3,20)+':'+a+b+' '+e)});
RTT.S.H=d.innerHTML;const n=d.querySelectorAll('section[id^="ev-"]').length;await RTT.save(n);return out.join(' | ')};

// __fixBigQA(path, biggest): rewrite the top picks Q&A (#rtt-big dl) from the cards on the page.
// biggest = the "lead the list above" sentence; the free answer is counted from data-xf-fl. Added Dec 20, 2026 (Tulsa).
window.__fixBigQA=async(path,biggest)=>{await RTT.load(path);const d=document.createElement('div');d.innerHTML=RTT.S.H;const cards=[...d.querySelectorAll('section[id^="ev-"]')];const n=cards.length,f=cards.filter(c=>/(^| )free( |$)/.test(c.getAttribute('data-xf-fl')||'')).length;const W=['no','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'];const w=x=>x<13?W[x]:String(x);const out=[];
d.querySelectorAll('#rtt-big dl dt').forEach(dt=>{const dd=dt.nextElementSibling;if(!dd)return;const q=dt.textContent;if(/biggest/i.test(q)&&biggest){dd.textContent=biggest;out.push('big')}else if(/free Christmas activities/i.test(q)){if(f===0)dd.textContent=n===1?'No. The one event left on this page is not free.':'No. None of the '+w(n)+' events left on this page is free.';else if(f===1)dd.innerHTML='Yes, one of the '+w(n)+' events on this page is free. <a href="#free-events">Jump to the free event</a>.';else dd.innerHTML='Yes. '+w(f)[0].toUpperCase()+w(f).slice(1)+' of the '+w(n)+' events on this page are free, and they are listed first. <a href="#free-events">Jump to the free events</a>.';out.push('free'+f+'/'+n)}});
RTT.S.H=d.innerHTML;await RTT.save(n);return out.join(',')};
