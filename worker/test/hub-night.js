// The hub night hero script as the hub code block had it on Dec 13 2026 (before hubPerf), for test/hubperf.test.mjs.
// It matches the copy src/trains-night.js had then, with the hub root id.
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
