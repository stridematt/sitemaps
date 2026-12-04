// Event explorer (NYC pilot, Dec 2 2026). Runs once, at the end of <body>, before Rocket Loader's deferred scripts:
// every event card (section.rtt-pe-ride) is already in the page. Cards stay whole in the page (text and structured data
// are untouched for Google); this only changes how they show: a compact row per card that opens the full card in place,
// soonest first, past events last, and one panel of filters. No network requests.
(function (w, d) {
  if (w.__rttEx) return; w.__rttEx = 1;
  var cards = [].slice.call(d.querySelectorAll('section.rtt-pe-ride'));
  if (cards.length < 6) return;
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var iso = function (t) { return t.getFullYear() + '-' + pad(t.getMonth() + 1) + '-' + pad(t.getDate()); };
  var now = new Date(), today = iso(now), nowMin = now.getHours() * 60 + now.getMinutes();
  var addDays = function (s, n) { var t = new Date(s + 'T12:00:00'); t.setDate(t.getDate() + n); return iso(t); };
  var dow = now.getDay(); // weekend = the coming Saturday and Sunday (today and tomorrow when it is the weekend)
  var satIso = dow === 6 ? today : dow === 0 ? addDays(today, -1) : addDays(today, 6 - dow), sunIso = addDays(satIso, 1);
  var weekEnd = addDays(today, 6);
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var md = function (s) { var p = s.split('-'); return MON[+p[1] - 1] + ' ' + (+p[2]); };
  var dw = function (s) { return DOW[new Date(s + 'T12:00:00').getDay()]; };
  var mins = function (hm) { if (!hm) return -1; var p = hm.split(':'); return +p[0] * 60 + (+p[1] || 0); };
  var clock = function (hm) { if (!hm) return ''; var p = hm.split(':'), h = +p[0], m = +p[1] || 0; return (h % 12 || 12) + (m ? ':' + pad(m) : '') + (h < 12 ? ' am' : ' pm'); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var fact = function (c, label) {
    var li = [].slice.call(c.querySelectorAll('.rtt-xc li')).filter(function (l) { return new RegExp('^\\s*' + label + '\\s*:', 'i').test(l.textContent); })[0];
    return li ? li.textContent.replace(/\s+/g, ' ').replace(new RegExp('^\\s*' + label + '\\s*:\\s*', 'i'), '').trim() : '';
  };
  // what each card is, worked out from data the card already carries (data-cal, data-xf-*)
  var ev = cards.map(function (c, i) {
    var cal = {}; try { cal = JSON.parse(c.getAttribute('data-cal') || '{}'); } catch (e) {}
    var dts = cal.d || [], next = null, nextT = '', endT = '', ongoing = false, until = '', last = '', live = false;
    dts.forEach(function (x) {
      var sd = x[0], st = x[1] || '', et = x[2] || '', ed = x[3] || '';
      if (!sd) return;
      var end = ed || sd; if (end > last) last = end;
      if (ed && sd <= today && ed >= today) { // a run of days that includes today
        if (!next || next > today || (next === today && !ongoing)) { next = today; nextT = st; endT = et; ongoing = true; until = ed; }
      } else if (sd >= today && (!next || sd < next || (sd === next && !ongoing && mins(st) < mins(nextT)))) { next = sd; nextT = st; endT = et; ongoing = false; until = ed; }
      if (sd === today || (ed && sd <= today && ed >= today)) { var a = mins(st), b = mins(et); if (a >= 0 && (b < 0 ? nowMin >= a && nowMin < a + 120 : nowMin >= a && nowMin < b)) live = true; }
    });
    var fl = ' ' + (c.getAttribute('data-xf-fl') || '') + ' ', ty = ' ' + (c.getAttribute('data-xf-ty') || '') + ' ';
    var h = c.querySelector('h3'), name = (cal.n || (h && h.textContent) || '').trim();
    var place = (cal.l || fact(c, 'Where')).split(',')[0].trim();
    var cost = fact(c, 'Cost'), free = fl.indexOf(' free ') >= 0;
    return { c: c, i: i, name: name, place: place, next: next, nextT: nextT, endT: endT, ongoing: ongoing, until: until, last: last,
      past: !next, live: live, free: free, cost: cost, fl: fl, ty: ty, text: (name + ' ' + place + ' ' + (c.textContent || '')).toLowerCase() };
  });
  var sortKey = function (e) { return e.past ? '9' + (9999 - (+e.last.replace(/-/g, '').slice(2) || 0)) : (e.ongoing ? '1' : '2') + e.next + pad(Math.max(0, mins(e.nextT)) / 60 | 0) + pad(Math.max(0, mins(e.nextT)) % 60); };
  // soonest first inside each list (Free, Ticketed and paid), past events last; the lists and their headings stay put
  // A list is a run of cards under one heading: a new parent or an <h2> between two cards starts a new one, so cards
  // never leave their section (on NYC every card shares one parent; sorting them together emptied Free and Paid).
  var lists = [], cur = null;
  ev.forEach(function (e) {
    var brk = !cur || cur.p !== e.c.parentNode;
    if (!brk) for (var n = cur.last.nextElementSibling; n && n !== e.c; n = n.nextElementSibling) if (n.tagName === 'H2') { brk = true; break; }
    if (brk) { cur = { p: e.c.parentNode, items: [] }; lists.push(cur); }
    cur.items.push(e); cur.last = e.c;
  });
  lists.forEach(function (l) {
    var mark = d.createComment('ex'); l.p.insertBefore(mark, l.items[0].c);
    l.items.slice().sort(function (a, b) { return sortKey(a) < sortKey(b) ? -1 : sortKey(a) > sortKey(b) ? 1 : a.i - b.i; })
      .forEach(function (e) { l.p.insertBefore(e.c, mark); });
    l.p.removeChild(mark);
  });
  // a row on top of each card; the card's own content stays in the page and opens in place
  ev.forEach(function (e) {
    var c = e.c, id = c.id || ('ev-' + e.i);
    c.id = id; c.classList.add('ex-c'); if (e.past) c.classList.add('ex-past');
    var tile = e.past ? '<span class="ex-d ex-d--past"><b>' + md(e.last).split(' ')[1] + '</b>' + md(e.last).split(' ')[0] + '</span>'
      : e.ongoing ? '<span class="ex-d ex-d--on"><b>Now</b>' + (e.until ? 'to ' + md(e.until) : 'open') + '</span>'
      : '<span class="ex-d"><b>' + md(e.next).split(' ')[1] + '</b>' + dw(e.next) + ' ' + md(e.next).split(' ')[0] + '</span>';
    var hrs = e.nextT ? clock(e.nextT) + (e.endT ? '–' + clock(e.endT) : '') : '';
    var when = e.past ? 'Ended ' + md(e.last) : e.ongoing ? (hrs ? 'Open ' + hrs : '') : e.next === today ? 'Today' + (hrs ? ' ' + hrs : '') : hrs;
    var price = e.free ? '<span class="ex-t ex-t--free">Free</span>' : (e.cost ? '<span class="ex-t">' + esc((e.cost.match(/\$\s?\d[\d,.]*/) || ['Tickets'])[0].replace(/\s/g, '')) + (/\bfrom\b|\$[\d.]+\s*(?:–|-|to)/i.test(e.cost) ? '+' : '') + '</span>' : '<span class="ex-t">Tickets</span>');
    var row = d.createElement('button');
    row.type = 'button'; row.className = 'ex-row'; row.setAttribute('aria-expanded', 'false'); row.setAttribute('aria-controls', id);
    row.innerHTML = tile + '<span class="ex-m"><span class="ex-n">' + esc(e.name) + '</span><span class="ex-s">' + (e.live ? '<i class="ex-live" aria-hidden="true"></i>On now · ' : '') + esc([when, e.place].filter(Boolean).join(' · ')) + '</span></span>' + (e.past ? '' : price) + '<span class="ex-ch" aria-hidden="true"></span>';
    row.addEventListener('click', function () { toggle(e, !c.classList.contains('ex-open'), true); });
    c.insertBefore(row, c.firstChild);
    e.row = row;
  });
  // an in-feed ad inside a card the first time a visitor opens it, between the facts and "The season" (Dec 2 2026,
  // AdSense unit 8923300643, fluid). Only where Google's ad script is on the page (never for Ad-Free pass holders),
  // at most CARD_ADS per visit, and it hides itself when Google has nothing to show.
  var CARD_ADS = 8, cardAds = 0;
  function cardAd(e) {
    if (e.ad || cardAds >= CARD_ADS || e.past) return;
    if (!d.querySelector('script[src*="adsbygoogle.js"]')) return;
    var at = e.c.querySelector(':scope > .rtt-xc'); if (!at) return;
    adAfter(at); e.ad = 1; cardAds++;
  }
  function adAfter(at) {
    var box = d.createElement('aside');
    box.className = 'rtt-ad ex-ad'; box.setAttribute('aria-label', 'Advertisement');
    box.innerHTML = '<p class="rtt-ad__label">Advertisement<a class="rtt-af-link" href="/ad-free">Hide ads for $1 →</a></p>' +
      '<ins class="adsbygoogle" style="display:block" data-ad-format="fluid" data-ad-layout-key="-hh+z+68-1u-8p" data-ad-client="ca-pub-9969492367151468" data-ad-slot="8923300643"></ins>';
    at.parentNode.insertBefore(box, at.nextSibling);
    try { (w.adsbygoogle = w.adsbygoogle || []).push({}); } catch (x) {}
  }
  // sections that open on tap (the history, the FAQs: <details data-open-ad>) show one ad the first time they open,
  // after the element marked data-ad-after (Matt, Dec 2 2026)
  d.addEventListener('toggle', function (x) {
    var t = x.target;
    if (!t.open || !t.hasAttribute || !t.hasAttribute('data-open-ad') || t.hasAttribute('data-ad-done')) return;
    if (!d.querySelector('script[src*="adsbygoogle.js"]')) return;
    var at = t.querySelector('[data-ad-after]'); if (!at) return;
    t.setAttribute('data-ad-done', '');
    adAfter(at);
  }, true);
  // the "Watch on Christmas Live" and weekly-email links are kept once in <template id="rtt-ex-tpl"> (see explorerPage)
  // and added to a card the first time it opens
  var tpl = d.getElementById('rtt-ex-tpl');
  function extras(e) {
    if (e.x || !tpl || !tpl.content) return; e.x = 1;
    var c = e.c, lv = tpl.content.querySelector('a.rtt-mdl'), al = tpl.content.querySelector('a.rtt-alc-go');
    if (lv && !c.querySelector('[data-md-live]')) {
      var a = lv.cloneNode(true), mode = e.past ? 'recap' : e.live ? 'live' : 'preview';
      a.className = 'rtt-mdl rtt-mdl--' + mode; a.setAttribute('data-mode', mode);
      var t = a.querySelector('.rtt-mdl__t'), s = a.querySelector('.rtt-mdl__s');
      if (t) t.textContent = mode === 'live' ? 'Watch live now' : mode === 'recap' ? 'Watch the recap' : 'Watch what to expect';
      if (s) s.textContent = mode === 'live' ? 'Christmas is happening live around the world' : 'On Rally\u2019s Christmas Live globe';
      var at = c.querySelector(':scope > [data-rtt-md]') || c.querySelector(':scope > .rtt-xc');
      if (at) at.parentNode.insertBefore(a, at.nextSibling);
    }
    if (al && !c.querySelector('a.rtt-alc-go')) {
      var m = al.cloneNode(true); m.setAttribute('data-al-ev', c.id.replace(/^ev-/, ''));
      var sh = c.querySelector(':scope > .rtt-shc');
      if (sh) c.insertBefore(m, sh); else c.appendChild(m);
    }
  }
  // Dec 2 2026 (Matt: simpler, more engaging cards, no emoji): an opened card reads top to bottom as status line,
  // the story, the parent tip, the facts, the season, one main button, a row of three small actions, the live link
  // and the small print. Only the layout on screen changes; the card's HTML (what search engines read) is untouched.
  function tidy(e) {
    var c = e.c; if (e.t) return; e.t = 1;
    var q = function (s) { return c.querySelector(':scope > ' + s); };
    var xh = q('.rtt-xh'), xd = q('details.rtt-xd'), book = q('a.rtt-pe-ride__book');
    [].forEach.call(c.querySelectorAll(':scope > .rtt-xc > li'), function (li) {
      var s = li.querySelector('.rtt-xc__sr'); if (!s || li.querySelector('.ex-k')) return;
      var k = d.createElement('span'); k.className = 'ex-k'; k.setAttribute('aria-hidden', 'true');
      k.textContent = s.textContent.replace(/[:\s]+$/, ''); li.insertBefore(k, li.firstChild);
    });
    if (xd) {
      xd.open = true; xd.classList.add('ex-story');
      if (xh) xh.parentNode.insertBefore(xd, xh.nextSibling);
      var tb = xd.querySelector('.rtt-ev__tip > b'); if (tb) tb.textContent = tb.textContent.replace(/:\s*$/, '');
      var dl = xd.querySelector('.rtt-xd__b > dl');
      if (dl) {
        dl.classList.add('ex-fine');
        [].forEach.call(dl.querySelectorAll('dt'), function (dt) { if (/^\s*address\s*$/i.test(dt.textContent)) { dt.classList.add('ex-dup'); if (dt.nextElementSibling) dt.nextElementSibling.classList.add('ex-dup'); } });
      }
    }
    var acts = d.createElement('div'); acts.className = 'ex-acts';
    ['.rtt-cal', 'a.rtt-alc-go', 'button.rtt-shc'].forEach(function (s) { var el = q(s); if (el) acts.appendChild(el); });
    var lbl = function (el, t) { if (el && !el.querySelector('.ex-lbl')) { var l = d.createElement('span'); l.className = 'ex-lbl'; l.setAttribute('aria-hidden', 'true'); l.textContent = t; el.appendChild(l); } };
    lbl(acts.querySelector('button.rtt-shc'), 'Share'); lbl(acts.querySelector('a.rtt-alc-go'), 'Weekly picks');
    // phones show short labels under the icons; the full words stay the accessible names
    var cb = acts.querySelector('.rtt-cal__b'); if (cb) { if (!cb.getAttribute('aria-label')) cb.setAttribute('aria-label', (cb.textContent || 'Add to calendar').trim()); lbl(cb, 'Calendar'); }
    var al = acts.querySelector('a.rtt-alc-go'); if (al && !al.getAttribute('aria-label')) al.setAttribute('aria-label', 'Get weekly emails of the best Christmas events');
    var sb = acts.querySelector('button.rtt-shc'); if (sb && !sb.getAttribute('aria-label')) { var st = sb.querySelector('.rtt-shc__t b'); sb.setAttribute('aria-label', st ? st.textContent : 'Share'); }
    if (acts.children.length) { if (book) book.parentNode.insertBefore(acts, book.nextSibling); else c.appendChild(acts); }
    var lv = q('a.rtt-mdl'); if (lv) { if (acts.parentNode) acts.parentNode.insertBefore(lv, acts.nextSibling); else c.appendChild(lv); }
    var fine = xd && xd.querySelector('dl.ex-fine'); if (fine) c.appendChild(fine);
  }
  function toggle(e, open, user) {
    if (open) { extras(e); try { tidy(e); } catch (x) {} }
    e.c.classList.toggle('ex-open', open); e.row.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open && user) cardAd(e);
    if (open && user) { try { history.replaceState(null, '', '#' + e.c.id); } catch (x) {} try { w.dispatchEvent(new Event('resize')); } catch (x) {} }
    if (!open && user && location.hash === '#' + e.c.id) { try { history.replaceState(null, '', location.pathname + location.search); } catch (x) {} }
    try { if (open && w.gtag) w.gtag('event', 'explorer_open', { event_name_rtt: e.name.slice(0, 90) }); } catch (x) {}
  }
  // the explorer panel takes the place (and the #find anchor) of the old filter box
  var old = d.getElementById('find'), at = old || (function () { var p = cards[0].previousElementSibling; while (p && p.tagName !== 'H2') p = p.previousElementSibling; return p; })();
  if (!at) return;
  var types = {}; ev.forEach(function (e) { e.ty.trim().split(/\s+/).forEach(function (t) { if (t) types[t] = (types[t] || 0) + 1; }); });
  var TN = { santa: 'Santa', lights: 'Lights', crafts: 'Crafts', outing: 'Outings', trains: 'Trains', show: 'Shows', story: 'Story time', market: 'Markets', food: 'Food', parade: 'Parades' };
  var box = d.createElement('div');
  box.className = 'ex'; box.setAttribute('role', 'search'); box.setAttribute('aria-label', 'Find events');
  box.innerHTML = '<div class="ex-h"><span class="ex-title">Find your event</span><span class="ex-n0" aria-live="polite"></span></div>' +
    '<div class="ex-chips" role="radiogroup" aria-label="When">' + [['all', 'Coming up'], ['today', 'Today'], ['week', 'This weekend'], ['7', 'Next 7 days']].map(function (x, i) { return '<button type="button" class="ex-chip' + (i ? '' : ' on') + '" role="radio" aria-checked="' + (i ? 'false' : 'true') + '" data-w="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>' +
    '<div class="ex-chips">' + [['free', 'Free'], ['paid', 'Paid'], ['indoor', 'Indoor'], ['little', 'Little ones']].map(function (x) { return '<button type="button" class="ex-chip ex-tog" aria-pressed="false" data-f="' + x[0] + '">' + x[1] + '</button>'; }).join('') +
    '<select class="ex-sel" aria-label="Type of event"><option value="">Every kind</option>' + Object.keys(TN).filter(function (k) { return types[k]; }).map(function (k) { return '<option value="' + k + '">' + TN[k] + ' (' + types[k] + ')</option>'; }).join('') + '</select></div>' +
    '<input class="ex-q" type="search" placeholder="Search Santa, skating, Nutcracker…" aria-label="Search events">' +
    '<p class="ex-empty" hidden>Nothing matches. <button type="button" class="ex-reset">Clear filters</button></p>';
  at.parentNode.insertBefore(box, at);
  if (old) { old.id = 'find-old'; old.classList.add('ex-hide'); }
  box.id = 'find';
  var st = { w: 'all', f: {}, t: '', q: '' };
  try { var sv = JSON.parse(sessionStorage.getItem('rtt-ex') || 'null'); if (sv && sv.p === location.pathname) { st.w = sv.w; st.f = sv.f || {}; st.t = sv.t || ''; } } catch (x) {}
  function apply() {
    var shown = 0;
    ev.forEach(function (e) {
      var ok = true;
      if (st.w !== 'all') ok = !e.past && (st.w === 'today' ? (e.next === today) : st.w === 'week' ? (e.ongoing ? e.until >= satIso : e.next >= satIso && e.next <= sunIso) || (e.next === today && today >= satIso) : e.next <= weekEnd);
      if (st.f.free && !e.free) ok = false;
      if (st.f.paid && e.free) ok = false;
      if (st.f.indoor && e.fl.indexOf(' indoor ') < 0) ok = false;
      if (st.f.little && e.fl.indexOf(' little ') < 0) ok = false;
      if (st.t && e.ty.indexOf(' ' + st.t + ' ') < 0) ok = false;
      if (st.q && e.text.indexOf(st.q) < 0) ok = false;
      e.c.classList.toggle('ex-x', !ok); if (ok && !e.past) shown++;
    });
    box.querySelector('.ex-n0').textContent = shown + (shown === 1 ? ' event' : ' events');
    box.querySelector('.ex-empty').hidden = shown > 0 || ev.some(function (e) { return !e.c.classList.contains('ex-x'); });
    [].forEach.call(box.querySelectorAll('[data-w]'), function (b) { var on = b.getAttribute('data-w') === st.w; b.classList.toggle('on', on); b.setAttribute('aria-checked', on ? 'true' : 'false'); });
    [].forEach.call(box.querySelectorAll('[data-f]'), function (b) { var on = !!st.f[b.getAttribute('data-f')]; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    box.querySelector('.ex-sel').value = st.t;
    try { sessionStorage.setItem('rtt-ex', JSON.stringify({ p: location.pathname, w: st.w, f: st.f, t: st.t })); } catch (x) {}
    try { w.dispatchEvent(new Event('resize')); } catch (x) {}
  }
  box.addEventListener('click', function (x) {
    var b = x.target.closest && x.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-w')) st.w = b.getAttribute('data-w');
    else if (b.hasAttribute('data-f')) { var f = b.getAttribute('data-f'); st.f[f] = !st.f[f]; if (f === 'free' && st.f.free) st.f.paid = false; if (f === 'paid' && st.f.paid) st.f.free = false; }
    else if (b.classList.contains('ex-reset')) { st = { w: 'all', f: {}, t: '', q: '' }; box.querySelector('.ex-q').value = ''; }
    else return;
    apply();
  });
  box.querySelector('.ex-sel').addEventListener('change', function () { st.t = this.value; apply(); });
  var qt; box.querySelector('.ex-q').addEventListener('input', function () { var v = this.value; clearTimeout(qt); qt = setTimeout(function () { st.q = v.trim().toLowerCase(); apply(); }, 120); });
  apply();
  // a link to one event (#ev-…) opens it; any other link into a card does too
  function openHash() {
    var id = decodeURIComponent((location.hash || '').slice(1)); if (!id) return;
    var t = d.getElementById(id), c = t && (t.closest ? t.closest('section.rtt-pe-ride') : null);
    var e = c && ev.filter(function (x) { return x.c === c; })[0];
    if (e) { e.c.classList.remove('ex-x'); toggle(e, true, false); setTimeout(function () { e.c.scrollIntoView({ block: 'start' }); }, 30); }
  }
  // a link into folded content (a section in a closed bar) opens the bar first
  function openFold() {
    var id = decodeURIComponent((location.hash || '').slice(1)); if (!id) return;
    var t = d.getElementById(id), f = t && t.closest ? t.closest('details.rtt-fold:not([open])') : null;
    if (f) { f.open = true; setTimeout(function () { t.scrollIntoView({ block: 'start' }); }, 30); }
  }
  // the kids' weather box (kidsWeather) carries data-until; a tab left open past it (7 pm, midnight, the hourly
  // forecast) swaps in the current box from the page, quietly, when the visitor is looking
  var kwxBusy = false;
  function kwxCheck() {
    var kb = d.querySelector('.rtt-kwx[data-until]'); if (!kb || kwxBusy || d.hidden) return;
    var u = Date.parse(kb.getAttribute('data-until')); if (!(u < Date.now())) return;
    kwxBusy = true;
    fetch(location.pathname, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (t) {
      var m = t.match(/<span class="rtt-kwx"[\s\S]*?<span class="rtt-kwx__src">[\s\S]*?<\/span><\/span>/); if (!m) return;
      var x = d.createElement('div'); x.innerHTML = m[0]; var nb = x.firstElementChild;
      if (nb && nb.getAttribute('data-until') !== kb.getAttribute('data-until')) kb.parentNode.replaceChild(nb, kb);
    }).catch(function () {}).then(function () { kwxBusy = false; });
  }
  setInterval(kwxCheck, 120000); d.addEventListener('visibilitychange', kwxCheck); w.addEventListener('pageshow', kwxCheck);
  w.addEventListener('hashchange', openHash); openHash();
  w.addEventListener('hashchange', openFold); openFold();
  // the gift guide box (added by another script after load) goes right under the green "Organizers run these
  // events" box, not between the explorer and the events (Matt, Dec 2 2026)
  (function () {
    var place = function () {
      var g = d.querySelector('.rtt-ad-gifts'), c = d.querySelector('.rtt-conf');
      if (!g || !c) return false;
      if (c.nextElementSibling !== g) c.parentNode.insertBefore(g, c.nextSibling);
      return true;
    };
    if (place() || !w.MutationObserver) return;
    var mo = new MutationObserver(function () { if (place()) mo.disconnect(); });
    mo.observe(d.body, { childList: true, subtree: true });
    setTimeout(function () { mo.disconnect(); }, 20000);
  })();
  d.documentElement.classList.add('ex-on');
})(window, document);
