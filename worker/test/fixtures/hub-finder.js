
(function () {
  var root = document.getElementById('rtt-christmas-events-kids'), dataEl = document.getElementById('xn-data');
  if (!root || !dataEl) return;
  var D; try { D = JSON.parse(dataEl.textContent); } catch (e) { return; }
  var BASE = '/christmas-events/';
  var $ = function (id) { return document.getElementById(id); };
  var input = $('xn-q'), clearBtn = $('xn-clear'), selC = $('xn-country'), selR = $('xn-region'), selRWrap = $('xn-region-wrap'), selRLabel = $('xn-region-label');
  var out = $('xn-out'), head = $('xn-head'), sub = $('xn-sub'), trail = $('xn-trail'), stat = $('xn-stat'), status = $('xn-status'), hints = $('xn-hints'), res = $('xn-results');
  if (!input || !out || !selC) return;

  var LN = {en: 'English', fr: 'French', de: 'German', es: 'Spanish', nl: 'Dutch', it: 'Italian', pt: 'Portuguese', ja: 'Japanese', ar: 'Arabic', am: 'Amharic', mg: 'Malagasy', hr: 'Croatian', el: 'Greek', da: 'Danish', et: 'Estonian', fi: 'Finnish', uk: 'Ukrainian', pl: 'Polish', ko: 'Korean', ro: 'Romanian', sv: 'Swedish', hu: 'Hungarian', nb: 'Norwegian', sk: 'Slovak', lt: 'Lithuanian', lv: 'Latvian', sl: 'Slovenian', is: 'Icelandic'};
  var UL = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en']).map(function (x) { x = String(x).toLowerCase().split('-')[0]; return x === 'no' || x === 'nn' ? 'nb' : x; });
  var NONWORD; try { NONWORD = new RegExp('[^\\p{L}\\p{N}]+', 'gu'); } catch (e) { NONWORD = /[\s!-\/:-@\[-`{-~ -¿‐-‧　-〿＀-／]+/g; }
  var SUBS = {'ß': 'ss', 'ø': 'o', 'æ': 'ae', 'œ': 'oe', 'ł': 'l', 'đ': 'd', 'ð': 'd', 'þ': 'th', 'ı': 'i'};
  function norm(s) {
    s = String(s || '').toLowerCase().replace(/[ßøæœłđðþı]/g, function (c) { return SUBS[c]; });
    try { s = s.normalize('NFD').replace(/[̀-ͯ]/g, '').normalize('NFC'); } catch (e) {}
    return s.replace(/['’`]/g, '').replace(NONWORD, ' ').replace(/\bsainte\b/g, 'ste').replace(/\bsaint\b/g, 'st').trim();
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]; }); }
  function num(n) { try { return Number(n).toLocaleString('en-US'); } catch (e) { return String(n); } }
  function plural(n, a, b) { return num(n) + ' ' + (n === 1 ? a : b); }
  function uniq(a) { var o = [], s = {}; a.forEach(function (x) { if (x && !s[x]) { s[x] = 1; o.push(x); } }); return o; }
  function pairs(s) { return s ? s.split(',').map(function (p) { var i = p.indexOf(':'); return {l: p.slice(0, i), s: p.slice(i + 1)}; }) : []; }
  function pick(list) { var i, j; for (i = 0; i < UL.length; i++) for (j = 0; j < list.length; j++) if (list[j].l === UL[i]) return list[j]; for (j = 0; j < list.length; j++) if (list[j].l === 'en') return list[j]; return list[0] || null; }
  function words(keys) { var w = []; keys.forEach(function (k) { k.split(' ').forEach(function (x) { if (x) w.push(x); }); }); return uniq(w); }

  // ---- model ----
  var C = [], CBY = {}, R = [], RBY = {}, P = [];
  D.c.forEach(function (a) {
    var c = {t: 'c', cc: a[0], name: a[1], native: a[2], hubs: pairs(a[4]), cities: a[5], live: a[6], regs: [], list: []};
    c.keys = uniq([norm(a[1])].concat(a[2] ? a[2].split(' / ').map(norm) : [], a[3] ? a[3].split('|').map(norm) : []));
    c.w = words(c.keys); C.push(c); CBY[c.cc] = c;
  });
  Object.keys(D.r).forEach(function (cc) {
    var c = CBY[cc]; if (!c) return; c.regLabel = D.r[cc][0];
    D.r[cc][1].forEach(function (a) {
      var r = {t: 'r', c: c, code: a[0], name: a[1], hub: a[2], events: a[3], cities: a[4], list: []};
      r.keys = uniq([norm(a[1])].concat(a[5] ? a[5].split('|').map(norm) : [])); r.codeKey = norm(a[0]); r.w = words(r.keys.concat([r.codeKey]));
      c.regs.push(r); R.push(r); RBY[cc + '-' + a[0]] = r;
    });
  });
  D.p.forEach(function (a) {
    var c = C[a[3]], r = a[4] ? RBY[c.cc + '-' + a[4]] : null;
    var p = {t: 'p', name: a[0], native: a[1], c: c, r: r, n: a[5], pages: pairs(a[6]), lat: a[7] == null ? null : a[7], lng: a[8] == null ? null : a[8]};
    p.keys = uniq([norm(a[0])].concat(a[1] ? a[1].split(' / ').map(norm) : [], a[2] ? a[2].split('|').map(norm) : []));
    p.w = words(p.keys); p.ctx = (r ? r.w : []).concat(c.w);
    p.page = pick(p.pages); p.url = BASE + p.page.s;
    if (p.native && p.page.l !== 'en' && p.page.l === UL[0]) { var nat = p.native.split(' / ')[0]; if (nat !== p.name) { p.native = p.name; p.name = nat; } }
    P.push(p); c.list.push(p); if (r) r.list.push(p);
  });
  function byName(a, b) { return a.name.localeCompare(b.name, 'en', {sensitivity: 'base'}); }
  C.forEach(function (c) { c.list.sort(byName); c.hub = pick(c.hubs); });
  R.forEach(function (r) { r.list.sort(byName); });
  var FLAG = [['FR', 'paris'], ['JP', 'tokyo'], ['US', 'new york city'], ['GB', 'london'], ['DE', 'berlin'], ['AU', 'sydney'], ['CA', 'toronto'], ['ES', 'madrid'], ['IT', 'rome'], ['BR', 'sao paulo'], ['MX', 'mexico city'], ['KR', 'seoul'], ['NL', 'amsterdam'], ['AT', 'vienna'], ['IE', 'dublin'], ['SE', 'stockholm'], ['NZ', 'auckland'], ['SG', 'singapore'], ['BE', 'brussels'], ['CH', 'zurich'], ['HK', 'hong kong'], ['DK', 'copenhagen']], FLAGS = [];
  FLAG.forEach(function (f) { var c = CBY[f[0]]; if (!c) return; for (var i = 0; i < c.list.length; i++) if (c.list[i].keys.indexOf(f[1]) > -1) { c.list[i].flag = 1; FLAGS.push(c.list[i]); break; } });
  var NEAR = '';
  function placeLabel(p) { return p.r ? (p.c.cc === 'US' ? p.r.name : p.r.name + ', ' + p.c.name) : p.c.name; }

  // ---- state ----
  var state = {cc: '', reg: '', q: '', auto: false, all: false, near: null, nearErr: false};
  var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>';
  var CHEV = '<svg class="xn-row__go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';

  function guessCountry() {
    var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
    var T = {'Europe/London': 'GB', 'Europe/Belfast': 'GB', 'Europe/Dublin': 'IE', 'Europe/Paris': 'FR', 'Europe/Berlin': 'DE', 'Europe/Busingen': 'DE', 'Europe/Madrid': 'ES', 'Atlantic/Canary': 'ES', 'Africa/Ceuta': 'ES', 'Europe/Rome': 'IT', 'Europe/Amsterdam': 'NL', 'Europe/Brussels': 'BE', 'Europe/Luxembourg': 'LU', 'Europe/Zurich': 'CH', 'Europe/Vienna': 'AT', 'Europe/Copenhagen': 'DK', 'Europe/Stockholm': 'SE', 'Europe/Oslo': 'NO', 'Europe/Helsinki': 'FI', 'Atlantic/Reykjavik': 'IS', 'Europe/Warsaw': 'PL', 'Europe/Budapest': 'HU', 'Europe/Bucharest': 'RO', 'Europe/Bratislava': 'SK', 'Europe/Ljubljana': 'SI', 'Europe/Zagreb': 'HR', 'Europe/Athens': 'GR', 'Asia/Nicosia': 'CY', 'Europe/Nicosia': 'CY', 'Asia/Famagusta': 'CY', 'Europe/Kiev': 'UA', 'Europe/Kyiv': 'UA', 'Europe/Uzhgorod': 'UA', 'Europe/Zaporozhye': 'UA', 'Europe/Tallinn': 'EE', 'Europe/Riga': 'LV', 'Europe/Vilnius': 'LT', 'Asia/Tokyo': 'JP', 'Asia/Seoul': 'KR', 'Asia/Manila': 'PH', 'Asia/Singapore': 'SG', 'Asia/Hong_Kong': 'HK', 'Asia/Beirut': 'LB', 'Africa/Addis_Ababa': 'ET', 'Indian/Antananarivo': 'MG', 'Pacific/Auckland': 'NZ', 'Pacific/Chatham': 'NZ', 'America/Bogota': 'CO', 'Pacific/Honolulu': 'US'};
    var cc = T[tz] || '';
    if (!cc && /^Australia\//.test(tz)) cc = 'AU';
    if (!cc && /^America\/(Toronto|Vancouver|Edmonton|Winnipeg|Halifax|St_Johns|Regina|Moncton|Glace_Bay|Goose_Bay|Iqaluit|Whitehorse|Yellowknife|Dawson|Dawson_Creek|Fort_Nelson|Swift_Current|Rankin_Inlet|Resolute|Cambridge_Bay|Inuvik|Montreal|Thunder_Bay|Nipigon|Rainy_River|Atikokan|Creston|Blanc-Sablon)$/.test(tz)) cc = 'CA';
    if (!cc && /^America\/(Mexico_City|Monterrey|Tijuana|Cancun|Merida|Chihuahua|Hermosillo|Mazatlan|Matamoros|Ojinaga|Ciudad_Juarez|Bahia_Banderas)$/.test(tz)) cc = 'MX';
    if (!cc && /^America\/(Sao_Paulo|Rio_Branco|Manaus|Belem|Fortaleza|Recife|Bahia|Cuiaba|Campo_Grande|Porto_Velho|Boa_Vista|Maceio|Araguaina|Santarem|Noronha|Eirunepe)$/.test(tz)) cc = 'BR';
    if (!cc && /^America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage|Detroit|Boise|Juneau|Sitka|Nome|Yakutat|Metlakatla|Adak|Menominee|Indiana\/.+|Kentucky\/.+|North_Dakota\/.+|Indianapolis|Louisville|Fort_Wayne)$/.test(tz)) cc = 'US';
    if (!cc && !tz) { var m = /-([a-z]{2})$/i.exec(navigator.language || ''); if (m) cc = m[1].toUpperCase(); }
    return CBY[cc] ? cc : '';
  }

  // ---- distance ----
  var MI = /-(US|GB|LR|MM)$/i.test(navigator.language || 'en-US');
  function hav(a, b, c, d) { var t = Math.PI / 180, h = Math.pow(Math.sin((c - a) * t / 2), 2) + Math.cos(a * t) * Math.cos(c * t) * Math.pow(Math.sin((d - b) * t / 2), 2); return 2 * 6371 * Math.asin(Math.sqrt(h)); }
  function distText(km) { var v = MI ? km * 0.6214 : km; return (v < 10 ? Math.round(v * 10) / 10 : num(Math.round(v))) + (MI ? ' mi' : ' km') + ' away'; }
  function nearest(lat, lng, k) {
    var a = []; P.forEach(function (p) { if (p.lat != null) a.push({p: p, d: hav(lat, lng, p.lat, p.lng)}); }); a.sort(function (x, y) { return x.d - y.d; });
    // half the list is the closest guides of any kind, the other half the closest with confirmed events
    var out = a.slice(0, Math.ceil(k / 2)), i = 0; for (; i < a.length && out.length < k; i++) if (a[i].p.n > 0 && out.indexOf(a[i]) < 0) out.push(a[i]);
    for (i = 0; i < a.length && out.length < k; i++) if (out.indexOf(a[i]) < 0) out.push(a[i]);
    return out.sort(function (x, y) { return x.d - y.d; });
  }

  // ---- search ----
  function scoreKeys(keys, q, wide) {
    var best = 0, i, k, s;
    for (i = 0; i < keys.length; i++) {
      k = keys[i]; s = 0;
      if (k === q) s = 100; else if (k.indexOf(q) === 0) s = 80; else if ((' ' + k).indexOf(' ' + q) > -1) s = 60; else if (wide && k.indexOf(q) > -1) s = 30;
      if (s > best) best = s; if (best === 100) break;
    }
    return best;
  }
  function pref(ws, t) { for (var i = 0; i < ws.length; i++) if (ws[i].indexOf(t) === 0) return true; return false; }
  function lev(a, b, max) {
    var la = a.length, lb = b.length; if (Math.abs(la - lb) > max) return max + 1;
    var p2 = null, p1 = [], cur, i, j, min, cost;
    for (j = 0; j <= lb; j++) p1[j] = j;
    for (i = 1; i <= la; i++) {
      cur = [i]; min = i;
      for (j = 1; j <= lb; j++) {
        cost = a.charCodeAt(i - 1) === b.charCodeAt(j - 1) ? 0 : 1;
        cur[j] = Math.min(p1[j] + 1, cur[j - 1] + 1, p1[j - 1] + cost);
        if (p2 && j > 1 && a.charCodeAt(i - 1) === b.charCodeAt(j - 2) && a.charCodeAt(i - 2) === b.charCodeAt(j - 1)) cur[j] = Math.min(cur[j], p2[j - 2] + 1);
        if (cur[j] < min) min = cur[j];
      }
      if (min > max) return max + 1; p2 = p1; p1 = cur;
    }
    return p1[lb];
  }
  function inScope(p) { return state.cc && p.c.cc === state.cc && (!state.reg || (p.r && p.r.code === state.reg)) ? 1 : 0; }
  function search(q) {
    var toks = q.split(' '), wide = q.length >= 3 || /[^\x00-\x7f]/.test(q), cities = [], places = [];
    P.forEach(function (p) {
      var s = scoreKeys(p.keys, q, wide);
      if (s < 60 && toks.length > 1) {
        var all = true, inCity = 0;
        for (var i = 0; i < toks.length; i++) { var a = pref(p.w, toks[i]), b = a || (toks[i].length < 3 ? p.ctx.indexOf(toks[i]) > -1 : pref(p.ctx, toks[i])); if (a) inCity++; if (!b) { all = false; break; } }
        if (all && inCity) s = Math.max(s, 55);
      }
      if (s) cities.push({e: p, s: s});
    });
    C.forEach(function (c) { var s = scoreKeys(c.keys, q, false); if (s) places.push({e: c, s: s}); });
    R.forEach(function (r) {
      var s = scoreKeys(r.keys, q, false); if (!s && r.codeKey === q) s = 70;
      if (s) places.push({e: r, s: s});
    });
    var fuzzy = false;
    if (!cities.length && !places.length && q.length >= 4) {
      var max = q.length <= 5 ? 1 : q.length <= 9 ? 2 : 3;
      var near = function (keys) { var best = 99; keys.forEach(function (k) { var d = Math.min(lev(q, k, max), k.length > q.length ? lev(q, k.slice(0, q.length), 1) + 0.5 : 99); if (d < best) best = d; }); return best; };
      P.forEach(function (p) { var d = near(p.keys); if (d <= max) cities.push({e: p, s: 20 - d}); });
      C.concat(R).forEach(function (x) { var d = near(x.keys); if (d <= max) places.push({e: x, s: 20 - d}); });
      fuzzy = cities.length + places.length > 0;
    }
    cities.sort(function (a, b) { return b.s - a.s || inScope(b.e) - inScope(a.e) || (b.e.c.cc === NEAR ? 1 : 0) - (a.e.c.cc === NEAR ? 1 : 0) || (b.e.flag || 0) - (a.e.flag || 0) || b.e.n - a.e.n || a.e.name.length - b.e.name.length || byName(a.e, b.e); });
    places.sort(function (a, b) { return b.s - a.s || (a.e.t === 'c' ? 0 : 1) - (b.e.t === 'c' ? 0 : 1) || b.e.cities - a.e.cities; });
    return {cities: cities, places: places, fuzzy: fuzzy};
  }

  // ---- rendering ----
  var LNN = {en: 'English', fr: 'Français', de: 'Deutsch', es: 'Español', it: 'Italiano', pt: 'Português', nl: 'Nederlands', ja: '日本語', ko: '한국어', uk: 'Українська', pl: 'Polski', sv: 'Svenska', nb: 'Norsk', da: 'Dansk', hu: 'Magyar'};
  var GO = '<svg class="xn-cta__ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>';
  function hi(name, q) {
    if (!q) return esc(name);
    var n = norm(name), i = (' ' + n).indexOf(' ' + q);
    if (i < 0 || n.length !== name.length) return esc(name);
    return esc(name.slice(0, i)) + '<mark>' + esc(name.slice(i, i + q.length)) + '</mark>' + esc(name.slice(i + q.length));
  }
  function foreign(p) { return p.page.l !== 'en' && p.page.l !== UL[0]; }
  function andList(a) { return a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1] : a[0] || ''; }
  function localLang(p) { for (var i = 0; i < p.pages.length; i++) if (p.pages[i].l !== 'en') return p.pages[i].l; return ''; }
  function nativeBit(p) { var l = localLang(p); return p.native ? ' <span class="xn-row__x"' + (l ? ' lang="' + esc(l) + '"' : '') + '>' + esc(p.native.split(' / ')[0]) + '</span>' : ''; }
  // which languages a guide comes in: both names when there are two versions
  function langText(p, mode) {
    if (p.pages.length > 1) return 'In ' + andList([p.page].concat(p.pages.filter(function (x) { return x !== p.page; })).map(function (x) { return LN[x.l] || x.l; }));
    if (mode === 'none' || mode === 'readable') return '';
    return foreign(p) ? 'In ' + (LN[p.page.l] || p.page.l) : '';
  }
  function cityAttrs(p, pg) { return ' href="' + esc(pg ? BASE + pg.s : p.url) + '" data-xn-city="' + esc(p.name) + '" data-xn-st="' + esc(p.r && p.c.cc === 'US' ? p.r.code : '') + '"'; }
  function langLink(p, x, cls) { return '<a' + (cls ? ' class="' + cls + '"' : '') + cityAttrs(p, x) + ' hreflang="' + esc(x.l) + '" lang="' + esc(x.l) + '">' + esc(LNN[x.l] || LN[x.l] || x.l) + '<span class="rtt-sr" lang="en"> version of the ' + esc(p.name) + ' guide</span></a>'; }
  function altLinks(p) {
    if (p.pages.length < 2) return '';
    return '<p class="xn-alt">Read it in ' + p.pages.map(function (x) { return langLink(p, x); }).join(' or ') + '</p>';
  }
  // language chips for guides with two versions: every language is an equal link to its own version
  function langChips(p) {
    if (p.pages.length < 2) return '';
    return '<span class="xn-langs">' + p.pages.map(function (x) { return langLink(p, x, 'xn-lang'); }).join('') + '</span>';
  }
  // the name is the real link or button and stretches over the whole card; the pill is its visible button
  function card(tag, cls, attrs, nameHtml, sub, cta, ctaCls, extra) {
    return '<li class="xn-item' + (cls ? ' ' + cls : '') + '"><span class="xn-row__t"><' + tag + ' class="xn-row"' + attrs + '><span class="xn-row__n">' + nameHtml + '</span><span class="rtt-sr">, ' + esc((sub ? sub + ', ' : '') + cta) + '</span></' + tag + '>' + (sub || extra ? '<span class="xn-row__s">' + (sub ? '<span aria-hidden="true">' + esc(sub) + '</span>' : '') + (extra || '') + '</span>' : '') + '</span><span class="xn-cta ' + ctaCls + '" aria-hidden="true">' + esc(cta) + GO + '</span></li>';
  }
  function cityRow(p, opt) {
    opt = opt || {};
    var subs = [], live = p.n > 0, two = p.pages.length > 1 && !opt.plain;
    if (opt.ctx === 'full') subs.push(placeLabel(p)); else if (opt.ctx === 'reg' && p.r) subs.push(p.r.name); else if (opt.ctx === 'country' && p.c.name !== p.name) subs.push(p.c.name);
    if (opt.dist != null) subs.push(distText(opt.dist));
    if (!live && !opt.noSoon) subs.push(subs.length ? 'events coming soon' : 'Events coming soon');
    if (!two && !opt.plain) { var lt = langText(p, opt.lang); if (lt) subs.push(subs.length ? lt.charAt(0).toLowerCase() + lt.slice(1) : lt); }
    return card('a', live ? '' : 'xn-item--soon', cityAttrs(p), hi(p.name, opt.q) + (opt.plain && !/[^\u0000-\u024f]/.test(p.native) ? '' : nativeBit(p)), subs.join(', '), live ? plural(p.n, 'event', 'events') : 'View guide', live ? 'xn-cta--go' : 'xn-cta--soon', two ? langChips(p) : '');
  }
  function placeRow(x, q, sub) {
    if (x.t === 'r' && !x.list.length && x.hub) return card('a', '', ' href="' + BASE + esc(x.hub) + '" data-xn-city="' + esc(x.name) + '"', hi(x.name, q), 'City guide', plural(x.events, 'event', 'events'), 'xn-cta--go');
    var n = x.t === 'c' ? x.cities : x.list.length;
    return card('button', 'xn-item--place', ' type="button" data-xn-cc="' + esc(x.t === 'c' ? x.cc : x.c.cc) + '" data-xn-reg="' + esc(x.t === 'r' ? x.code : '') + '"', hi(x.name, q) + (x.t === 'c' && x.native ? ' <span class="xn-row__x">' + esc(x.native) + '</span>' : ''), sub || (x.t === 'r' && q ? x.c.name : ''), plural(n, 'city', 'cities'), 'xn-cta--place');
  }
  function hubRow(label, slug, cta, sub) { return card('a', '', ' href="' + BASE + esc(slug) + '"', esc(label), sub, cta, 'xn-cta--go'); }
  function listing(list, opt) {
    // cities with confirmed events first (A to Z), then the ones still opening
    opt = opt || {};
    var live = list.filter(function (p) { return p.n > 0; }), soon = list.filter(function (p) { return !(p.n > 0); }), h = '';
    var far = list.filter(foreign), mode = '', note = '';
    if (far.length && far.length > list.length / 2) {
      var langs = uniq(far.map(function (p) { return p.page.l; })).map(function (l) { return LN[l] || l; }), ok = list.length - far.length;
      var okLang = ok ? uniq(list.filter(function (p) { return !foreign(p); }).map(function (p) { return p.page.l; }))[0] : '', okName = LN[okLang] || okLang;
      mode = ok ? 'readable' : 'none';
      var L = langs.length > 1 ? langs.slice(0, -1).join(', ') + ' or ' + langs[langs.length - 1] : langs[0];
      note = '<p class="xn-note xn-note--lang">' + (ok ? 'Most guides here are written in ' + esc(L) + ' only. <strong>' + plural(ok, 'city is', 'cities are') + ' available in both ' + esc(okName) + ' and ' + esc(L) + '</strong>, and their cards show both languages.' : (list.length === 1 ? 'This guide is' : 'These guides are') + ' written in ' + esc(L) + '.') + '</p>';
    }
    h += note;
    if (live.length || opt.lead) h += (soon.length && live.length ? '<h3 class="xn-grp">Confirmed 2026 events <span class="xn-grp__n">(' + plural(live.length, 'city', 'cities') + ')</span></h3>' : '') + '<ul class="xn-list" role="list">' + (opt.lead || '') + live.map(function (p) { return cityRow(p, {ctx: opt.ctx, lang: mode}); }).join('') + '</ul>';
    if (soon.length) h += '<h3 class="xn-grp">Events coming soon <span class="xn-grp__n">(' + plural(soon.length, 'city', 'cities') + ')</span></h3><p class="xn-note">We are confirming this season with every host. Each guide already has the city’s Christmas history and an email alert for the day its events go live.</p><ul class="xn-list" role="list">' + soon.map(function (p) { return cityRow(p, {ctx: opt.ctx, lang: mode, noSoon: true}); }).join('') + '</ul>';
    return h;
  }
  function topCity(p, label) {
    var lt = langText(p, '');
    return '<a class="xn-top"' + cityAttrs(p) + ' data-xn-top><span><span class="xn-top__k">' + esc(label) + '<span class="xn-top__kbd" aria-hidden="true">Enter ↵</span></span><span class="xn-top__n">' + esc(p.name) + '<span class="xn-top__x">, ' + esc(placeLabel(p)) + '</span></span><span class="xn-top__m">' + (p.n > 0 ? plural(p.n, 'confirmed Christmas event', 'confirmed Christmas events') + ' for kids in 2026' : 'Events are being confirmed. Christmas history and email alerts are ready now') + (lt ? '. ' + esc(lt.replace(/^In /, 'Available in ')) : '') + '</span></span><span class="xn-top__btn">Open the ' + esc(p.name) + ' guide ' + ARROW + '</span></a>' + altLinks(p);
  }
  function topPlace(x, label) {
    var n = x.t === 'c' ? x.cities : x.list.length;
    return '<button type="button" class="xn-top" data-xn-cc="' + esc(x.t === 'c' ? x.cc : x.c.cc) + '" data-xn-reg="' + esc(x.t === 'r' ? x.code : '') + '" data-xn-top><span><span class="xn-top__k">' + esc(label) + '<span class="xn-top__kbd" aria-hidden="true">Enter ↵</span></span><span class="xn-top__n">' + esc(x.name) + (x.t === 'r' ? '<span class="xn-top__x">, ' + esc(x.c.name) + '</span>' : '') + '</span><span class="xn-top__m">' + plural(n, 'city guide', 'city guides') + '</span></span><span class="xn-top__btn">Show ' + (n === 1 ? 'the city' : 'all ' + num(n) + ' cities') + ' ' + ARROW + '</span></button>';
  }
  function scopeBody(c, r) {
    var h = '';
    if (r) return listing(r.list, {lead: r.hub ? hubRow('All of ' + r.name, r.hub, plural(r.events, 'event', 'events'), 'Statewide guide') : ''});
    if (c.regs.length && c.list.length > 80) {
      var top = c.list.slice().sort(function (a, b) { return b.n - a.n || byName(a, b); }).slice(0, 12);
      h += '<h3 class="xn-grp">Choose your ' + esc((c.regLabel || 'region').toLowerCase()) + '</h3><ul class="xn-list" role="list">' + c.regs.map(function (x) { return placeRow(x, ''); }).join('') + '</ul>';
      h += '<h3 class="xn-grp">Cities with the most events</h3><ul class="xn-list" role="list">' + top.map(function (p) { return cityRow(p, {ctx: 'reg'}); }).join('') + '</ul>';
      return h;
    }
    return listing(c.list, {lead: c.hub && c.list.length > 1 ? hubRow('All of ' + c.name, c.hub.s, 'View guide', 'Country guide') : '', ctx: c.regs.length ? 'reg' : ''});
  }
  function popular(skip) {
    // well-known cities from many countries, so the first view spans the world
    skip = skip || [];
    var tops = FLAGS.filter(function (p) { return p.n > 0 && skip.indexOf(p) < 0; });
    if (tops.length < 12) C.forEach(function (c) { var b = null; c.list.forEach(function (p) { if (p.n > 0 && (!b || p.n > b.n)) b = p; }); if (b && tops.indexOf(b) < 0 && skip.indexOf(b) < 0 && !tops.some(function (t) { return t.c === c; })) tops.push(b); });
    return '<h3 class="xn-grp">Popular around the world</h3><ul class="xn-list xn-list--pop" role="list">' + tops.slice(0, 12).map(function (p) { return cityRow(p, {ctx: 'country', plain: true}); }).join('') + '</ul>';
  }
  function homeBody() {
    var h = '', gc = CBY[NEAR], t2 = [];
    if (gc) {
      t2 = gc.list.slice().sort(function (a, b) { return (b.flag || 0) - (a.flag || 0) || b.n - a.n || byName(a, b); }).slice(0, 2);
      h += '<h3 class="xn-grp">Near you</h3><ul class="xn-list" role="list">' + placeRow(gc, '', 'Your country') + t2.map(function (p) { return cityRow(p, {ctx: gc.regs.length ? 'reg' : 'country', plain: true}); }).join('') + '</ul>';
    }
    return h + popular(t2);
  }
  function mcLine(c) {
    var l = (D.mc && D.mc[c.cc]) || []; if (!l.length) return '';
    var nm = function (s) { return s.split('-').map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1); }).join(' '); };
    return '<p class="xn-mc">Heading to ' + esc(c.cc === 'GB' ? 'the United Kingdom' : c.cc === 'NL' ? 'the Netherlands' : c.cc === 'PH' ? 'the Philippines' : c.cc === 'US' ? 'the United States' : c.name) + '? Learn how to say Merry Christmas in ' + l.map(function (s) { return '<a href="/merry-christmas/' + esc(s) + '">' + esc(nm(s)) + '</a>'; }).join(' or ') + '.</p>';
  }
  function say(t) { if (status) status.textContent = t; }
  function setHead(h, s) { head.textContent = h; sub.textContent = s || ''; sub.hidden = !s; }
  function setTrail(c, r) {
    if (!trail) return;
    if (!c) { trail.hidden = true; trail.innerHTML = ''; return; }
    var b = function (label, cc, reg) { return '<li><button type="button" class="xn-trail__b" data-xn-cc="' + esc(cc) + '" data-xn-reg="' + esc(reg || '') + '">' + esc(label) + '</button></li>'; };
    trail.innerHTML = '<ol role="list">' + b('All countries', '') + (r ? b(c.name, c.cc) + '<li aria-current="location">' + esc(r.name) + '</li>' : '<li aria-current="location">' + esc(c.name) + '</li>') + '</ol>';
    trail.hidden = false;
  }

  function render() {
    var q = norm(state.q), c = CBY[state.cc], r = c && state.reg ? RBY[c.cc + '-' + state.reg] : null, h = '';
    clearBtn.hidden = !state.q; root.classList.toggle('xn-typing', !!q);
    if (stat) stat.hidden = !selRWrap.hidden;
    if (q) {
      var m = search(q), nC = m.cities.length, nP = m.places.length, top = null, topIsPlace = false;
      setTrail(null);
      if (!nC && !nP) {
        setHead('No guide matches “' + state.q.trim() + '” yet', '');
        out.innerHTML = '<div class="xn-empty"><p>Check the spelling, or try the nearest larger city. You can also choose a country below to see every city we cover there.</p><p>We add new cities every week.</p></div>' + popular();
        say('No matches'); return;
      }
      var cs = nC ? m.cities[0].s : 0, ps = nP ? m.places[0].s : 0;
      if (nP && ps > cs) { top = m.places[0].e; topIsPlace = true; } else if (nC) top = m.cities[0].e; else { top = m.places[0].e; topIsPlace = true; }
      var restC = m.cities.filter(function (x) { return x.e !== top; }), restP = m.places.filter(function (x) { return x.e !== top; });
      var total = nC + nP;
      setHead(m.fuzzy ? 'Did you mean one of these?' : (total === 1 ? '1 match' : num(total) + ' matches') + ' for “' + state.q.trim() + '”', '');
      h += topIsPlace ? topPlace(top, m.fuzzy ? 'Closest match' : 'Best match') : topCity(top, m.fuzzy ? 'Closest match' : 'Best match');
      if (restC.length) {
        var lim = state.all ? restC.length : 23, shown = restC.slice(0, lim);
        h += '<h3 class="xn-grp">' + (topIsPlace ? 'Cities' : 'More cities') + ' <span class="xn-grp__n">(' + num(restC.length) + ')</span></h3><ul class="xn-list" role="list">' + shown.map(function (x) { return cityRow(x.e, {ctx: 'full', q: q}); }).join('') + '</ul>';
        if (restC.length > lim) h += '<button type="button" class="xn-more" data-xn-all>Show all ' + num(restC.length) + ' cities</button>';
      }
      if (restP.length) h += '<h3 class="xn-grp">Countries and states</h3><ul class="xn-list" role="list">' + restP.slice(0, 12).map(function (x) { return placeRow(x.e, q); }).join('') + '</ul>';
      if (topIsPlace && (ps === 100 || (!nC && nP === 1))) {
        var tc = top.t === 'c' ? top : top.c, tr = top.t === 'r' ? top : null;
        if ((tr ? tr.list.length : tc.list.length) > 0) h += '<h3 class="xn-grp">City guides in ' + esc(top.name) + '</h3>' + scopeBody(tc, tr);
      }
      out.innerHTML = h;
      say((total === 1 ? '1 match' : num(total) + ' matches') + '. Best match: ' + top.name + '. Press Enter to open it.');
      return;
    }
    setTrail(c, r);
    if (c) {
      var tap = ' Tap a city to open its guide with dates, times, costs and a link to every host.';
      if (r) setHead('Christmas events for kids in ' + r.name, plural(r.list.length, 'city guide', 'city guides') + '.' + tap);
      else if (c.regs.length && c.list.length > 80) setHead('Christmas events for kids in ' + (c.cc === 'US' ? 'the United States' : c.name), plural(c.cities, 'city guide', 'city guides') + (c.cc === 'US' ? ' across all 50 states and DC' : '') + '. Choose your ' + (c.regLabel || 'region').toLowerCase() + ', or type your city above.');
      else setHead('Christmas events for kids in ' + (c.cc === 'GB' ? 'the United Kingdom' : c.cc === 'NL' ? 'the Netherlands' : c.cc === 'PH' ? 'the Philippines' : c.name), plural(c.cities, 'city guide', 'city guides') + (c.live && c.live < c.cities ? ', ' + num(c.live) + ' with confirmed 2026 events so far' : '') + '.' + tap);
      out.innerHTML = scopeBody(c, r) + mcLine(c);
      say(head.textContent);
      if (window.__xnMap) window.__xnMap();
      return;
    }
    if (window.__xnMap) window.__xnMap();
    if (state.near) {
      var nn = nearest(state.near.lat, state.near.lng, 12);
      if (trail) { trail.innerHTML = '<ol role="list"><li><button type="button" class="xn-trail__b" data-xn-cc="" data-xn-reg="">All countries</button></li><li aria-current="location">Near you</li></ol>'; trail.hidden = false; }
      setHead('Christmas events for kids near you', 'The ' + nn.length + ' city guides closest to you, nearest first. Your location is used on this page only and is never sent or saved.');
      out.innerHTML = '<ul class="xn-list" role="list">' + nn.map(function (x) { return cityRow(x.p, {ctx: 'full', dist: x.d}); }).join('') + '</ul>';
      say(nn.length + ' guides near you. Closest: ' + (nn[0] ? nn[0].p.name : ''));
      return;
    }
    if (state.nearErr) {
      setHead('We could not find your location', 'Allow location access in your browser and try again, or type your city in the box above.');
      out.innerHTML = popular(); say('Location not available'); return;
    }
    setHead('Christmas around the world', plural(P.length, 'city guide', 'city guides') + ' in ' + C.length + ' countries. Type your city above, start near you, or browse every country below.');
    out.innerHTML = homeBody();
    say('');
  }

  // ---- selectors ----
  function fillCountry() {
    var g = guessCountry(), h = '<option value="">All countries</option>';
    if (g) h += '<optgroup label="Near you"><option value="' + g + '">' + esc(CBY[g].name) + '</option></optgroup><optgroup label="All countries">';
    C.forEach(function (c) { h += '<option value="' + c.cc + '">' + esc(c.name) + (c.native && c.native !== c.name ? ' (' + esc(c.native) + ')' : '') + '</option>'; });
    if (g) h += '</optgroup>';
    selC.innerHTML = h;
  }
  function fillRegion() {
    var c = CBY[state.cc];
    if (!c || !c.regs.length) { selRWrap.hidden = true; selR.innerHTML = ''; return; }
    selRWrap.hidden = false; selRLabel.textContent = c.regLabel || 'Region';
    selR.innerHTML = '<option value="">' + (c.regLabel === 'State' ? 'All states' : c.regLabel === 'Province' ? 'All provinces' : 'All regions') + '</option>' + c.regs.slice().sort(byName).map(function (r) { return '<option value="' + r.code + '">' + esc(r.name) + '</option>'; }).join('');
    selR.value = state.reg || '';
  }
  function syncUrl() {
    try {
      var u = new URL(location.href), sp = u.searchParams;
      ['c', 'r', 'q'].forEach(function (k) { sp.delete(k); });
      if (state.q.trim()) sp.set('q', state.q.trim()); else if (state.cc && !state.auto) { sp.set('c', state.cc); if (state.reg) sp.set('r', state.reg); }
      history.replaceState(history.state, '', u.pathname + (sp.toString() ? '?' + sp.toString() : '') + u.hash);
    } catch (e) {}
  }
  function track(name, params) { try { if (typeof window.gtag === 'function') window.gtag('event', name, params || {}); } catch (e) {} }
  function setScope(cc, reg, o) {
    o = o || {};
    state.cc = CBY[cc] ? cc : ''; state.reg = state.cc && reg && RBY[cc + '-' + reg] ? reg : ''; state.auto = !!o.auto; state.all = false; state.near = null; state.nearErr = false;
    if (!o.keepQ) { state.q = ''; input.value = ''; }
    selC.value = state.cc;
    fillRegion(); render(); if (!o.silent) syncUrl();
    if (o.reveal) { try { res.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start'}); } catch (e) { res.scrollIntoView(); } try { head.focus({preventScroll: true}); } catch (e) {} }
    if (!o.auto && !o.silent && state.cc) track('events_nav_scope', {country: state.cc, region: state.reg});
  }

  // ---- events ----
  var tq = 0;
  input.addEventListener('input', function () {
    state.q = input.value; state.all = false; state.near = null; state.nearErr = false; render();
    clearTimeout(tq); tq = setTimeout(function () { syncUrl(); if (state.q.trim().length > 1) track('events_nav_search', {search_term: state.q.trim().slice(0, 60)}); }, 600);
  });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { var t = out.querySelector('[data-xn-top]'); if (t) { e.preventDefault(); t.click(); } }
    else if (e.key === 'ArrowDown') { var f = out.querySelector('.xn-top, .xn-row'); if (f) { e.preventDefault(); f.focus(); } }
    else if (e.key === 'Escape' && input.value) { e.preventDefault(); input.value = ''; state.q = ''; render(); syncUrl(); }
  });
  input.addEventListener('focus', function () { if (window.innerWidth < 720) { try { var t = input.getBoundingClientRect().top; if (t > 140) window.scrollBy({top: t - 84, behavior: 'smooth'}); } catch (e) {} } });
  clearBtn.addEventListener('click', function () { input.value = ''; state.q = ''; render(); syncUrl(); input.focus(); });
  selC.addEventListener('change', function () { setScope(selC.value, ''); });
  selR.addEventListener('change', function () { setScope(state.cc, selR.value); });
  function focusables() { return [].slice.call(out.querySelectorAll('.xn-top, .xn-row, a.xn-lang, .xn-alt a, .xn-more')); }
  root.addEventListener('keydown', function (e) {
    if ((e.key !== 'ArrowDown' && e.key !== 'ArrowUp') || !out.contains(e.target)) return;
    var f = focusables(), i = f.indexOf(e.target); if (i < 0) return;
    e.preventDefault(); var n = f[i + (e.key === 'ArrowDown' ? 1 : -1)]; if (n) n.focus(); else if (e.key === 'ArrowUp') input.focus();
  });
  root.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-xn-cc], [data-xn-city], [data-xn-all], [data-xn-try]') : null;
    if (!t || !root.contains(t)) return;
    if (t.hasAttribute('data-xn-all')) { state.all = true; render(); return; }
    if (t.hasAttribute('data-xn-try')) { input.value = t.getAttribute('data-xn-try'); state.q = input.value; render(); syncUrl(); input.focus(); return; }
    if (t.hasAttribute('data-xn-city')) {
      var name = t.getAttribute('data-xn-city'), st = t.getAttribute('data-xn-st') || '';
      try { localStorage.setItem('xn-last', JSON.stringify({n: name, u: t.getAttribute('href')})); localStorage.setItem('xm-last', name + (st ? ', ' + st : '')); } catch (err) {}
      track('events_nav_open', {city: name, link_url: t.getAttribute('href'), search_term: state.q.trim().slice(0, 60)});
      return; // normal link navigation
    }
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; // let people open hub pages in a new tab
    e.preventDefault();
    var cc = t.getAttribute('data-xn-cc'), reg = t.getAttribute('data-xn-reg') || '', rr = reg ? RBY[cc + '-' + reg] : null;
    if (rr && !rr.list.length && rr.hub) { location.href = BASE + rr.hub; return; }
    setScope(cc, reg, {reveal: true});
  });

  // ---- start ----
  NEAR = guessCountry();
  fillCountry();
  try {
    var last = JSON.parse(localStorage.getItem('xn-last') || 'null');
    if (last && last.n && /^\/christmas-events\/[a-z0-9-]+$/.test(last.u || '') && hints) {
      var li = document.createElement('li'); li.innerHTML = '<a class="xn-hint xn-hint--last" style="display:inline-flex;align-items:center;text-decoration:none" href="' + esc(last.u) + '">Back to ' + esc(last.n) + '</a>'; hints.insertBefore(li, hints.children[1] || null);
    }
  } catch (e) {}
  try {
    var now = new Date(), xmas = new Date(now.getFullYear(), 11, 25); if (now > xmas) xmas = new Date(now.getFullYear() + 1, 11, 25);
    var days = Math.ceil((xmas - now) / 864e5);
    [].forEach.call(document.querySelectorAll('[data-xn-sleeps]'), function (el) { el.textContent = days + (days === 1 ? ' sleep' : ' sleeps'); });
  } catch (e) {}
  // ---- near me ----
  function reveal() { try { res.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start'}); } catch (e) { res.scrollIntoView(); } try { head.focus({preventScroll: true}); } catch (e) {} }
  function locate(btn) {
    var fail = function () { state.near = null; state.nearErr = true; state.q = ''; input.value = ''; if (btn) btn.removeAttribute('aria-busy'); render(); reveal(); };
    if (!navigator.geolocation) { fail(); return; }
    if (btn) btn.setAttribute('aria-busy', 'true'); say('Finding your location');
    navigator.geolocation.getCurrentPosition(function (pos) {
      if (btn) btn.removeAttribute('aria-busy');
      state.cc = ''; state.reg = ''; state.q = ''; input.value = ''; selC.value = ''; fillRegion();
      state.near = {lat: pos.coords.latitude, lng: pos.coords.longitude}; state.nearErr = false;
      render(); syncUrl(); reveal(); track('events_nav_near', {});
    }, fail, {timeout: 12000, maximumAge: 600000});
  }
  [].forEach.call(root.querySelectorAll('[data-xn-near]'), function (b) { b.addEventListener('click', function () { locate(b); }); });

  // ---- map of lights ----
  (function () {
    var stage = $('xn-map-stage'), cv = $('xn-map-c'), tip = $('xn-map-tip'), mout = $('xn-map-out'), L = D.land;
    if (!stage || !cv || !cv.getContext || !L) return;
    var pts = [], hot = null, sel = null, prog = 0, shown = false, reduce = false;
    try { reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
    P.forEach(function (p) { if (p.lat != null && p.lat < L.lat0 && p.lat > L.lat1) pts.push({p: p, x: (p.lng + 180) / 360, y: (L.lat0 - p.lat) / (L.lat0 - L.lat1)}); });
    pts.sort(function (a, b) { return (a.p.n > 0 ? 1 : 0) - (b.p.n > 0 ? 1 : 0) || a.p.n - b.p.n; });
    function draw() {
      var w = stage.clientWidth, h = w * L.h / L.w, dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (!w) return;
      if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
      var g = cv.getContext('2d'), s = Math.max(0.6, Math.min(1, w / 900)), i, t, live, dim, r;
      g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
      for (i = 0; i < pts.length; i++) {
        t = pts[i]; if (t.x > prog) continue;
        live = t.p.n > 0; dim = state.cc && t.p.c.cc !== state.cc; r = live ? (1.5 + Math.min(2.4, Math.sqrt(t.p.n) / 3)) * s : 1.15 * s;
        g.beginPath(); g.arc(t.x * w, t.y * h, r, 0, 6.2832);
        if (live) { g.shadowColor = 'rgba(242,193,78,.95)'; g.shadowBlur = dim ? 0 : 7 * s; g.fillStyle = dim ? 'rgba(242,193,78,.25)' : '#f8d576'; }
        else { g.shadowBlur = 0; g.fillStyle = dim ? 'rgba(214,226,246,.14)' : 'rgba(214,226,246,.55)'; }
        g.fill();
      }
      g.shadowBlur = 0;
      [sel, hot].forEach(function (t) { if (!t) return; g.beginPath(); g.arc(t.x * w, t.y * h, 9 * s + 2, 0, 6.2832); g.lineWidth = 2; g.strokeStyle = '#fff'; g.stroke(); });
    }
    function at(e, reach) {
      var b = cv.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, best = null, bd = reach * reach, i, t, dx, dy, d;
      for (i = 0; i < pts.length; i++) { t = pts[i]; dx = t.x * b.width - x; dy = t.y * b.height - y; d = dx * dx + dy * dy; if (d > reach * reach) continue; d -= Math.min(t.p.n, 60) * reach * reach / 90; if (d < bd) { bd = d; best = t; } }
      return {t: best, fx: x / b.width, fy: y / b.height, x: x, y: y, w: b.width};
    }
    cv.addEventListener('pointermove', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      var a = at(e, 14);
      if (a.t !== hot) { hot = a.t; draw(); }
      if (hot) { tip.textContent = hot.p.name + ', ' + placeLabel(hot.p) + (hot.p.n > 0 ? ': ' + plural(hot.p.n, 'event', 'events') : ': events soon'); tip.hidden = false; tip.style.left = Math.max(70, Math.min(a.w - 70, a.x)) + 'px'; tip.style.top = (a.y - 14) + 'px'; cv.style.cursor = 'pointer'; }
      else { tip.hidden = true; cv.style.cursor = 'crosshair'; }
    });
    cv.addEventListener('pointerleave', function () { if (hot) { hot = null; draw(); } tip.hidden = true; });
    cv.addEventListener('click', function (e) {
      var a = at(e, 20), lat, lng, title;
      if (a.t) { lat = a.t.p.lat; lng = a.t.p.lng; title = 'Guides near ' + a.t.p.name; sel = a.t; }
      else { lng = a.fx * 360 - 180; lat = L.lat0 - a.fy * (L.lat0 - L.lat1); title = 'Guides nearest this spot'; sel = {x: a.fx, y: a.fy}; }
      var nn = nearest(lat, lng, 6);
      mout.innerHTML = '<h3 class="xn-grp xn-grp--night">' + esc(title) + '</h3><ul class="xn-list" role="list">' + nn.map(function (x) { return cityRow(x.p, {ctx: 'full', dist: x.d > 1 ? x.d : null, plain: true}); }).join('') + '</ul>';
      draw(); track('events_nav_map', {});
    });
    function start() {
      if (shown) return; shown = true;
      if (reduce) { prog = 1; draw(); return; }
      var t0 = null, step = function (ts) { if (t0 === null) t0 = ts; var k = Math.min(1, (ts - t0) / 1600); prog = 1 - Math.pow(1 - k, 3); draw(); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }
    if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { start(); io.disconnect(); } }, {threshold: 0.25}); io.observe(stage); } else start();
    var rz = 0; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(draw, 120); });
    window.__xnMap = function () { if (shown) draw(); };
    window.__xnLit = {pts: pts.filter(function (t) { return t.p.n > 0; }).map(function (t) { return [t.x, t.y, Math.min(1, Math.sqrt(t.p.n) / 7)]; }), ready: function () { return shown && prog >= 1; }};
  })();
  var sp = null; try { sp = new URL(location.href).searchParams; } catch (e) {}
  var q0 = sp && sp.get('q'), c0 = sp && (sp.get('c') || '').toUpperCase(), r0 = sp && (sp.get('r') || '').toUpperCase();
  var hm = /^#st-([a-z]{2})$/i.exec(location.hash || '');
  if (hm && RBY['US-' + hm[1].toUpperCase()]) { c0 = 'US'; r0 = hm[1].toUpperCase(); }
  if (c0 && CBY[c0]) setScope(c0, r0, {silent: true});
  else { fillRegion(); render(); }
  if (q0) { input.value = q0; state.q = q0; render(); }
  try { var sec = root.closest('.page-section'), cw = sec && sec.querySelector('.content-wrapper'); if (cw) cw.style.setProperty('padding-top', '10px', 'important'); if (!document.body.classList.contains('sqs-edit-mode-active')) { var fg = root.closest('.fluid-engine'), fb = root.closest('.fe-block'); if (fg) fg.style.setProperty('grid-template-rows', 'auto', 'important'); if (fb) fb.style.setProperty('grid-row', '1 / 2', 'important'); } } catch (e) {}
  root.classList.add('xn-ready');
})();

/* ---- Christmas magic: snow, stars, the little train and map sparkles ---- */
(function () {
  var a1 = document.getElementById('rtt-christmas-events-kids'); if (!a1 || !window.requestAnimationFrame) return;
  var roots = [a1].concat([].slice.call(document.querySelectorAll('.rtt-xn2')));
  var reduce = false, still = false, dpr = Math.min(window.devicePixelRatio || 1, 2);
  try { reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  try { still = localStorage.getItem('xnStill') === '1'; } catch (e) {}
  roots.forEach(function (r) { r.classList.add('xn-magic'); });
  var btns = []; roots.forEach(function (r) { [].push.apply(btns, r.querySelectorAll('[data-xn-still]')); });
  function rnd(a, b) { return a + Math.random() * (b - a); }

  // ---- snow and stars ----
  var fields = [];
  [].forEach.call(document.querySelectorAll('canvas[data-xn-snow]'), function (cv) {
    if (!cv.getContext) return;
    fields.push({cv: cv, host: cv.parentNode, g: cv.getContext('2d'), w: 0, h: 0, vis: false, fl: [], st: []});
  });
  function seed(f) {
    var n = Math.max(16, Math.min(90, Math.round(f.w * f.h / 9500))), m = Math.max(12, Math.min(56, Math.round(f.w * f.h / 15000))), i;
    f.fl = []; f.st = [];
    for (i = 0; i < n; i++) f.fl.push({x: rnd(0, f.w), y: rnd(-10, f.h), r: rnd(0.9, 3), v: rnd(14, 42), a: rnd(0.35, 0.95), sw: rnd(0.4, 1.3), ph: rnd(0, 6.28), amp: rnd(6, 20)});
    for (i = 0; i < m; i++) f.st.push({x: rnd(0, f.w), y: rnd(0, f.h * 0.6), r: rnd(0.5, 1.5), a: rnd(0.45, 1), sp: rnd(0.7, 2.4), ph: rnd(0, 6.28), gold: Math.random() < 0.22});
  }
  function size(f) {
    var w = f.host.clientWidth, h = f.host.clientHeight; if (!w || !h) return false;
    if (w !== f.w || h !== f.h) { f.w = w; f.h = h; f.cv.width = Math.round(w * dpr); f.cv.height = Math.round(h * dpr); seed(f); }
    return true;
  }
  function paint(f, dt, now) {
    if (!size(f)) return;
    var g = f.g, i, s, k, a, t = now / 1000;
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, f.w, f.h);
    for (i = 0; i < f.st.length; i++) {
      s = f.st[i]; a = s.a * (0.55 + 0.45 * Math.sin(t * s.sp + s.ph));
      g.globalAlpha = a; g.fillStyle = s.gold ? '#ffe9a8' : '#fff';
      g.beginPath(); g.arc(s.x, s.y, s.r, 0, 6.2832); g.fill();
      if (s.r > 1.15) { g.fillRect(s.x - s.r * 3.2, s.y - 0.35, s.r * 6.4, 0.7); g.fillRect(s.x - 0.35, s.y - s.r * 3.2, 0.7, s.r * 6.4); }
    }
    g.fillStyle = '#fff';
    for (i = 0; i < f.fl.length; i++) {
      k = f.fl[i]; k.y += k.v * dt; if (k.y > f.h + 6) { k.y = -6; k.x = rnd(0, f.w); }
      g.globalAlpha = k.a; g.beginPath(); g.arc(k.x + Math.sin(t * k.sw + k.ph) * k.amp, k.y, k.r, 0, 6.2832); g.fill();
    }
    g.globalAlpha = 1;
  }

  // ---- the little Christmas train on the hill ----
  var train = a1.querySelector('.xn-train'), track = a1.querySelector('#xn-track'), cars = train ? train.querySelectorAll('.xn-car') : [], offs = [], tl = 0, sc = 1.45, ts = 0, tail = 0;
  try { if (track && track.getTotalLength) { tl = track.getTotalLength(); sc = parseFloat(train.getAttribute('data-scale')) || sc; [].forEach.call(cars, function (c) { var o = parseFloat(c.getAttribute('data-o')) || 0; offs.push(o); tail = Math.max(tail, o); }); ts = tl * 0.62; } } catch (e) { tl = 0; }
  // keep the train inside the part of the scene this screen shows, so Rally is never away for long
  var sMin = 0, sMax = 0;
  function span(first) {
    if (!tl) return;
    var svg = track.ownerSVGElement, b = svg.getBoundingClientRect(), k = Math.max(b.width / 1080, b.height / 190) || 1, vw = Math.min(1080, b.width / k), left = 540 - vw / 2;
    var len = function (x) { return (x + 80) / 1240 * tl; };
    sMin = Math.max(0, len(left - 70)); sMax = Math.min(tl, len(left + vw + 50)) + tail;
    if (first) ts = len(left + vw * (vw > 800 ? 0.7 : 0.6));
  }
  function placeTrain() {
    for (var i = 0; i < cars.length; i++) {
      var d = Math.max(0, Math.min(tl, ts - offs[i])), p = track.getPointAtLength(d), q = track.getPointAtLength(Math.min(tl, d + 3)), an = d >= tl - 3 ? 0 : Math.atan2(q.y - p.y, q.x - p.x) * 57.2958;
      cars[i].setAttribute('transform', 'translate(' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + ') rotate(' + an.toFixed(1) + ') scale(' + sc + ')');
    }
  }

  // ---- sparkles on the map of lights ----
  var sp = document.getElementById('xn-map-s'), stage = document.getElementById('xn-map-stage'), glints = [], lastG = 0, mapVis = false, sg = sp && sp.getContext ? sp.getContext('2d') : null, sw = 0, sh = 0;
  function sparkle(now) {
    var L = window.__xnLit; if (!sg || !L || !L.pts.length) return;
    var w = stage.clientWidth, h = stage.clientHeight, i, q, k, a, len, x, y;
    if (!w) return;
    if (w !== sw || h !== sh) { sw = w; sh = h; sp.width = Math.round(w * dpr); sp.height = Math.round(h * dpr); }
    sg.setTransform(dpr, 0, 0, dpr, 0, 0); sg.clearRect(0, 0, w, h);
    if (L.ready() && now - lastG > 130 && glints.length < 16) { lastG = now; q = L.pts[Math.floor(Math.random() * L.pts.length)]; glints.push({x: q[0], y: q[1], s: 0.5 + q[2] * 0.8, t0: now, life: rnd(800, 1500)}); }
    for (i = glints.length - 1; i >= 0; i--) {
      q = glints[i]; k = (now - q.t0) / q.life; if (k >= 1) { glints.splice(i, 1); continue; }
      a = Math.sin(3.1416 * k); len = (4 + 8 * q.s) * a; x = q.x * w; y = q.y * h;
      sg.globalAlpha = a; sg.strokeStyle = '#fffbe6'; sg.lineWidth = 1.1; sg.lineCap = 'round';
      sg.beginPath(); sg.moveTo(x - len, y); sg.lineTo(x + len, y); sg.moveTo(x, y - len); sg.lineTo(x, y + len); sg.stroke();
      sg.fillStyle = '#fff'; sg.beginPath(); sg.arc(x, y, 1.2 + q.s * a, 0, 6.2832); sg.fill();
    }
    sg.globalAlpha = 1;
  }

  // ---- one animation loop, running only while something is on screen ----
  var raf = 0, last = 0;
  function moving() { return !reduce && !still && !document.hidden; }
  function frame(now) {
    raf = 0; var dt = Math.min(0.05, Math.max(0, (now - last) / 1000)), any = false, i; last = now;
    for (i = 0; i < fields.length; i++) if (fields[i].vis) { paint(fields[i], dt, now); any = true; }
    if (tl && fields[0] && fields[0].vis) { ts += 26 * dt; if (ts > sMax + 90) ts = sMin; placeTrain(); }
    if (mapVis) { sparkle(now); any = true; }
    if (any && moving()) raf = requestAnimationFrame(frame);
  }
  function kick() { if (!raf && moving()) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  function freeze() { var now = performance.now(), i; for (i = 0; i < fields.length; i++) paint(fields[i], 0, now); if (sg && sw) { sg.setTransform(dpr, 0, 0, dpr, 0, 0); sg.clearRect(0, 0, sw, sh); glints = []; } }
  function label() {
    btns.forEach(function (b) { var t = b.getAttribute(still ? 'data-off' : 'data-on'), s = b.querySelector('span'); if (s) s.textContent = t; b.hidden = reduce; });
    roots.forEach(function (r) { r.classList.toggle('xn-still', still); });
  }
  btns.forEach(function (b) { b.addEventListener('click', function () { still = !still; try { localStorage.setItem('xnStill', still ? '1' : '0'); } catch (e) {} label(); if (still) freeze(); else kick(); }); });
  span(!reduce && !still); if (tl && !reduce && !still) placeTrain();
  label(); freeze();
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) {
        if (e.target === stage) mapVis = e.isIntersecting;
        else fields.forEach(function (f) { if (f.host === e.target) f.vis = e.isIntersecting; });
      });
      kick();
    }, {threshold: 0.02});
    fields.forEach(function (f) { io.observe(f.host); });
    if (stage && sg) io.observe(stage);
  } else { fields.forEach(function (f) { f.vis = true; }); mapVis = !!sg; kick(); }
  document.addEventListener('visibilitychange', kick);
  var rz = 0; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { span(false); if (!moving()) freeze(); }, 150); });
})();
