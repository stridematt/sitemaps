// "Watch Christmas Eve live" for a city guide (/christmas-eve-services/<city>), built from the same D1 rows as the church
// pages: ce_videos (replays and scheduled broadcasts), each church's profile stream (which services stream, and where) and
// ce_streams. One player plays any church's broadcast in place at service time, or last year's service until then.
// Styled like the church page watch module (green player, red pill buttons, video list with thumbnails).
import { fm, esc } from "./church-page.js";

const iso8601 = (n) => { n = Math.round(n || 0); const h = Math.floor(n / 3600), m = Math.floor((n % 3600) / 60), x = n % 60; return "PT" + (h ? h + "H" : "") + (m ? m + "M" : "") + (x || (!h && !m) ? x + "S" : ""); };
const dur = (n) => { const h = Math.floor(n / 3600), m = Math.floor((n % 3600) / 60); return h ? h + " hr " + m + " min" : m + " min"; };
const thumb = (id) => "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg";
const mins = (t) => +t.slice(0, 2) * 60 + +t.slice(3, 5);
const isYt = (u) => /youtube\.com|youtu\.be/.test(u || "");
const SITE = "https://www.rallytakesthetrain.com";
// the name people say: "Trinity", "St. John the Divine", "Riverside" (used on the buttons)
export const shortName = (n) => {
  const full = String(n || "").replace(/\s*\([^)]*\)/g, "").trim();
  if (/ - /.test(full)) return full.split(/\s+/).filter((w) => /^[A-Z]/.test(w)).map((w) => w[0]).join("");  // a parish of two churches: Saint Augustine - Saint Francis Xavier -> SASFX
  if (/^St\. Bartholomew's/.test(full)) return "St. Bart's";
  const s = full.replace(/^The /, "").replace(/^(Church|Cathedral) of (the )?/, "").replace(/ - .*$/, "").replace(/\s+(Roman Catholic |United Methodist |Presbyterian |Collegiate |Episcopal )?Church\b.*$/, "").replace(/ NYC$/, "").trim();
  return s.length >= 4 && !/^(Christ|First|Saint|St\.)$/.test(s) ? s : full;
};

export const GW_CSS = `.c2w{--wr:#b8443a;--wg:#1e6b3a;--wl:#e8dccb;--wm:#6f655d;background:#fbf5ea;border-radius:28px;margin:24px 12px 0;padding:40px 24px 30px;scroll-margin-top:90px}
.c2w>*{min-width:0}.c2w h2{margin:0 0 8px}.c2w .c2w-stat{margin:0 0 14px;font-size:17px}.c2w .c2w-stat small{display:block;color:var(--wm);font-size:14.5px;margin-top:2px}
.c2w .c2w-live{display:inline-block;background:var(--wr);color:#fff;border-radius:999px;padding:2px 10px;font-weight:800;font-size:13px;letter-spacing:.04em;text-transform:uppercase;margin-right:6px;vertical-align:2px}
.c2w-grid{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:26px;align-items:start}
.c2w-player{position:relative;aspect-ratio:16/9;border-radius:18px;background:#2b2622;overflow:hidden}
.c2w-player iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.c2w-play{all:unset;box-sizing:border-box;cursor:pointer;position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:8px;text-align:center;color:#fff;padding:16px;background-size:cover;background-position:center}
.c2w-play b{font:700 20px/1.2 Fraunces,Georgia,serif;max-width:30ch}.c2w-play i{font:14px Nunito,system-ui,sans-serif;opacity:.92;font-style:normal}
.c2w-play:focus-visible{outline:3px solid #f2c14e;outline-offset:-6px}
.c2w-tri{width:64px;height:64px;border-radius:50%;background:#f2c14e;position:relative}.c2w-tri:after{content:"";position:absolute;left:26px;top:20px;border-style:solid;border-width:12px 0 12px 19px;border-color:transparent transparent transparent #2b2622}
.c2w-note{color:var(--wm);font-size:14.5px;margin:10px 0 0}
.c2w h3{font:600 22px Fraunces,Georgia,serif;margin:0 0 10px}
.c2w-sch{list-style:none;margin:0;padding:0}.c2w-sch li{display:grid;grid-template-columns:78px minmax(0,1fr) auto;gap:10px;align-items:center;padding:10px 0;border-bottom:1px solid var(--wl);margin:0}
.c2w-sch li>b{font-variant-numeric:tabular-nums}.c2w-sch li span a{font-weight:800}.c2w-sch li span i{display:block;font-style:normal;color:var(--wm);font-size:14px}
.c2w-sch li.on{background:#fff3e0}.c2w-sch li.past{opacity:.55}
.c2w-btn{font:800 14px Nunito,system-ui,sans-serif;border-radius:999px;padding:8px 14px;border:2px solid var(--wr);background:#fff;color:var(--wr);cursor:pointer;text-decoration:none;min-height:44px;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;text-align:center;max-width:15em}
.c2w a.c2w-btn{text-decoration:none!important}.c2w-btn.p,.c2w li.on .c2w-btn{background:var(--wr);color:#fff}.c2w-btn:focus-visible{outline:3px solid #f2c14e;outline-offset:2px}
.c2w-vl{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:12px}
.c2w-sch li.c2w-x:not(.on),.c2w-vl li.c2w-x{display:none}.c2w.all .c2w-sch li.c2w-x{display:grid}.c2w.allv .c2w-vl li.c2w-x{display:block}
.c2w-more{margin:12px 0 0}.c2w.all .c2w-more.s,.c2w.allv .c2w-more.v{display:none}
.c2w-vi{display:grid;grid-template-columns:120px minmax(0,1fr);gap:12px;align-items:center;text-align:left;width:100%;background:#fff;border:2px solid var(--wl);border-radius:14px;padding:8px;cursor:pointer;font:inherit;color:inherit;min-height:44px;box-sizing:border-box}
.c2w-vi:hover,.c2w-vi:focus-visible{border-color:var(--wr)}.c2w-vi img{width:120px;height:68px;object-fit:cover;border-radius:8px;background:#2b2622}
.c2w-vi b{display:block;font:800 14.5px/1.3 Nunito,system-ui,sans-serif}.c2w-vi span{font-size:13px;color:var(--wm)}
.c2w-src{color:var(--wm);font-size:14px;margin:18px 0 0}
@media (max-width:760px){.c2w{margin:16px 0 0;border-radius:0;padding:30px 16px 22px}.c2w-grid{grid-template-columns:1fr}.c2w-player{margin:0 -16px;border-radius:0}.c2w-sch li{grid-template-columns:62px minmax(0,1fr);gap:4px 8px}.c2w-sch li .c2w-btn{grid-column:2;justify-self:start;max-width:100%;padding:6px 14px;font-size:14px}.c2w-vl{grid-template-columns:1fr}}`;

const GW_JS = `(function(){var W=document.getElementById('c2w');if(!W)return;var D=JSON.parse(document.getElementById('c2w-data').textContent),pf=document.getElementById('c2w-pf'),st=document.getElementById('c2w-stat'),pl=document.getElementById('c2w-play');
function at(s){return new Date(D.date+'T'+s.t+':00'+D.off).getTime()}function win(s){var a=at(s);return [a-600000,a+(s.n||5400)*1000+1200000]}
function yt(id){return 'https://www.youtube-nocookie.com/embed/'+id}function src(s){return s.v?yt(s.v):s.ch?'https://www.youtube.com/embed/live_stream?channel='+s.ch:s.e||''}
function mount(u,title){if(!pf||!u)return;var f=document.createElement('iframe');f.src=u+(u.indexOf('?')>-1?'&':'?')+'autoplay=1&rel=0&modestbranding=1&playsinline=1';f.title=title;f.allow='accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.setAttribute('playsinline','');pf.innerHTML='';pf.appendChild(f)}
function S(m,sm,lv){st.textContent='';if(lv){var x=document.createElement('span');x.className='c2w-live';x.textContent='Live now';st.appendChild(x)}st.appendChild(document.createTextNode(m));if(sm){var y=document.createElement('small');y.textContent=sm;st.appendChild(y)}}
function fmt(t){var h=+t.slice(0,2),m=t.slice(3,5);return (h%12||12)+':'+m+' '+(h<12?'AM':'PM')}
function onNow(){var now=Date.now(),a=[],i,w;for(i=0;i<D.svc.length;i++){w=win(D.svc[i]);if(now>=w[0]&&now<=w[1])a.push(D.svc[i])}a.sort(function(x,y){return at(y)-at(x)});return a.filter(src).concat(a.filter(function(s){return !src(s)}))}
function live(){return onNow()[0]||null}
function tick(){var now=Date.now(),L=live(),nx=null,i;var rows=W.querySelectorAll('.c2w-sch li');for(i=0;i<D.svc.length;i++){var w=win(D.svc[i]),li=rows[i];if(li){li.classList.toggle('on',now>=w[0]&&now<=w[1]);li.classList.toggle('past',now>w[1])}if(!nx&&at(D.svc[i])-600000>now)nx=D.svc[i]}
if(L){var more=onNow().length-1;S(L.c+', '+fmt(L.t)+' '+L.s,(src(L)?'Press play to watch it right here.':'This church streams on its own site. Use its button below.')+(more>0?' '+more+' more '+(more>1?'services are':'service is')+' streaming now: pick one in the schedule.':''),1);if(pl&&pl.isConnected){pl.dataset.live='1';pl.querySelector('b').textContent='Watch '+L.c+' live';pl.querySelector('i').textContent=fmt(L.t)+' '+D.tz+'. Plays right here.'}}
else if(nx){var m=Math.round((at(nx)-now)/60000),inx=m<60?m+' min':m<1440?Math.round(m/60)+' hr':Math.round(m/1440)+' days';S('Next livestream: '+nx.c+' at '+fmt(nx.t)+' '+D.tz+' on Dec 24, in '+inx+'.',D.sm);if(pl&&pl.isConnected)pl.dataset.live=''}
else if(D.svc.length&&now>win(D.svc[D.svc.length-1])[1]){S('This year\\'s Christmas Eve livestreams have ended. Watch a past service below.','')}}
if(pl)pl.addEventListener('click',function(){var L=live();if(pl.dataset.live&&L&&src(L))mount(src(L),'Live: '+L.c);else mount(yt(pl.dataset.id),pl.dataset.t)});
W.querySelectorAll('.c2w-go').forEach(function(b){b.addEventListener('click',function(e){var s=D.svc[+b.dataset.i],w=win(s),now=Date.now();if(now>=w[0]&&now<=w[1]&&src(s)){e.preventDefault();mount(src(s),'Live: '+s.c)}else if(b.dataset.r){e.preventDefault();mount(yt(b.dataset.r),b.dataset.rt)}else return;var p=document.getElementById('c2w-player');if(p&&p.scrollIntoView)p.scrollIntoView({behavior:'smooth',block:'center'})})});
W.querySelectorAll('.c2w-vi').forEach(function(b){b.addEventListener('click',function(){mount(yt(b.dataset.id),b.dataset.t);var p=document.getElementById('c2w-player');if(p&&p.scrollIntoView)p.scrollIntoView({behavior:'smooth',block:'center'})})});
W.querySelectorAll('.c2w-more').forEach(function(b){b.addEventListener('click',function(){W.classList.add(b.dataset.k)})});
tick();setInterval(tick,30000)})();`;

// churches: ce_churches rows; services: verified Dec 24 rows (church_id, start_time, title); videos: ce_videos rows;
// profiles: { church_id: profile json }; streams: ce_streams rows. Returns null when no church in the city has anything to watch.
export function guideWatch({ cityName, city, churches, services, videos, profiles, streams, date, off, tzLabel }) {
  const byId = new Map(churches.filter((c) => c.status === "live").map((c) => [c.church_id, c]));
  const pageUrl = SITE + city.guide_path;
  const streamOf = (id) => {
    const p = profiles[id] || {}; if (p.stream) return p.stream;
    const r = streams.find((x) => x.church_id === id && (x.channel_id || x.channel_url));
    return r ? { channel_id: r.channel_id || "", channel_url: r.channel_url || "", services: [] } : null;
  };
  const vids = videos.filter((v) => byId.has(v.church_id));
  // the services that stream this year, with the broadcast that matches each (within 45 minutes of the start)
  const svc = [];
  for (const s of services.slice().sort((a, b) => mins(a.start_time) - mins(b.start_time))) {
    const c = byId.get(s.church_id); const S = streamOf(s.church_id);
    if (!c || !S || (S.services || []).indexOf(s.start_time) < 0) continue;
    const at = mins(s.start_time);
    const lv = vids.filter((v) => v.church_id === s.church_id && v.kind === "livestream").map((v) => ({ v, d: Math.abs(mins(new Date(new Date(v.published_at).getTime() + off * 60000).toISOString().slice(11, 16)) - at) })).filter((x) => x.d <= 45).sort((a, b) => a.d - b.d)[0];
    const ch = isYt(S.channel_url) || (S.channel_id && !S.channel_url) ? S.channel_id || "" : "";
    const rep = vids.find((v) => v.church_id === s.church_id && v.kind !== "livestream");
    const P = profiles[s.church_id] || {}, e = P.embed && P.embed.live && P.embed.kind !== "audio" ? P.embed.src : "";
    svc.push({ c, s, S, v: lv ? lv.v : null, ch, e, rep, alt: ch ? "" : S.channel_url || "" });
  }
  // one replay per church (its best by rank), churches that stream this year first
  const seen = new Set(), reps = [];
  const order = [...new Set(svc.map((x) => x.c.church_id))].concat([...byId.keys()]);
  for (const id of order) { if (seen.has(id)) continue; seen.add(id); const v = vids.find((x) => x.church_id === id && x.kind !== "livestream"); if (v) reps.push(v); }
  if (!svc.length && !reps.length) return null;
  const nameOf = (id) => (byId.get(id) || {}).name || "";
  const link = (c, frag) => (c.page_path ? '<a href="' + esc(SITE + c.page_path + (frag || "")) + '">' + esc(c.name) + "</a>" : esc(c.name));
  const feat = reps[0];
  const churchesLive = new Set(svc.map((x) => x.c.church_id)).size;
  const lead = svc.length
    ? churchesLive + " churches in " + cityName + " stream Christmas Eve this year, " + svc.length + " services in all. Press play at service time to watch live right here, or watch last year's service now."
    : "Watch last year's Christmas Eve services from churches in " + cityName + ", right here.";
  const statDefault = svc.length ? "Next livestream: " + esc(svc[0].c.name) + " at " + fm(svc[0].s.start_time) + " " + esc(tzLabel) + " on Dec 24." : "Watch a past service below.";
  const player = feat ? '<div class="c2w-player" id="c2w-player"><div id="c2w-pf"><button type="button" class="c2w-play" id="c2w-play" data-id="' + esc(feat.video_id) + '" data-t="' + esc(feat.title) + '" style="background-image:linear-gradient(rgba(20,72,42,.55),rgba(20,72,42,.82)),url(' + thumb(feat.video_id) + ')" aria-label="Play: ' + esc(feat.title) + '"><span class="c2w-tri" aria-hidden="true"></span><b>' + esc(nameOf(feat.church_id)) + ": " + esc(feat.christmas_year && feat.kind === "christmas_eve_service" ? feat.christmas_year + " Christmas Eve service" : "Christmas at the church") + "</b><i>" + esc(dur(feat.duration_sec)) + ". Plays right here.</i></button></div></div>" : "";
  const rows = svc.map((x, i) => {
    const r = x.rep, sn = shortName(x.c.name), here = SITE + (x.c.page_path || city.guide_path) + "#cp-w";
    const playable = x.ch || x.v || x.e;
    const watch = playable
      ? '<a class="c2w-btn c2w-go" data-i="' + i + '"' + (r ? ' data-r="' + esc(r.video_id) + '" data-rt="' + esc(r.title) + '"' : "") + ' href="' + esc(here) + '">Watch ' + esc(sn) + "</a>"
      : '<a class="c2w-btn" href="' + esc(here) + '">' + esc(sn) + "'s stream</a>";
    const where = x.ch || x.v ? "" : x.e ? ", on the church's own player" : /facebook\.com/.test(x.alt) ? ", streamed on Facebook" : ", streamed on the church site";
    return "<li" + (i >= 6 ? ' class="c2w-x"' : "") + "><b>" + fm(x.s.start_time) + "</b><span>" + link(x.c, "#cp-w") + "<i>" + esc(x.s.title) + where + "</i></span>" + watch + "</li>";
  }).join("");
  const list = reps.map((v, i) => '<li' + (i >= 6 ? ' class="c2w-x"' : '') + '><button type="button" class="c2w-vi" data-id="' + esc(v.video_id) + '" data-t="' + esc(v.title) + '"><img src="' + thumb(v.video_id) + '" alt="" width="120" height="68" loading="lazy" decoding="async"><span><b>' + esc(nameOf(v.church_id)) + "</b>" + esc(v.christmas_year ? v.christmas_year + (v.kind === "christmas_eve_service" ? " Christmas Eve service" : v.kind === "concert" ? " Christmas music" : " Christmas service") : "Christmas") + " · " + esc(dur(v.duration_sec)) + "</span></button></li>").join("");
  const data = { sm: "The player shows each church's own YouTube broadcast. Times are " + tzLabel + ".", date, off: (off < 0 ? "-" : "+") + String(Math.floor(Math.abs(off) / 60)).padStart(2, "0") + ":" + String(Math.abs(off) % 60).padStart(2, "0"), tz: tzLabel,
    svc: svc.map((x) => ({ t: x.s.start_time, c: x.c.name, s: x.s.title, v: x.v ? x.v.video_id : "", n: x.v ? x.v.duration_sec : 0, ch: x.ch, e: x.e, u: x.c.page_path ? SITE + x.c.page_path + "#cp-w" : "" })) };
  const html = '<section class="c2w" id="c2w" aria-labelledby="c2w-h"><h2 id="c2w-h" tabindex="-1">Watch Christmas Eve live from ' + esc(cityName) + " churches</h2>" +
    '<p class="c2q-lead">' + esc(lead) + "</p>" +
    '<p class="c2w-stat" id="c2w-stat" role="status">' + statDefault + "<small>The player shows each church's own YouTube broadcast. Times are " + esc(tzLabel) + ".</small></p>" +
    '<div class="c2w-grid"><div>' + player + (feat ? '<p class="c2w-note">Until a service starts, the player has ' + esc(nameOf(feat.church_id)) + "'s " + esc(feat.christmas_year || "") + " Christmas Eve service. Pick any church below.</p>" : "") + "</div>" +
    (rows ? '<div><h3>Livestream schedule, Dec 24</h3><ul class="c2w-sch">' + rows + "</ul>" + (svc.length > 6 ? '<button type="button" class="c2w-btn c2w-more s" data-k="all">Show all ' + svc.length + " livestreams</button>" : "") + "</div>" : "") + "</div>" +
    (list ? '<h3 style="margin-top:30px">Watch last year\'s services now</h3><ul class="c2w-vl" aria-label="Past Christmas Eve services">' + list + "</ul>" + (reps.length > 6 ? '<button type="button" class="c2w-btn c2w-more v" data-k="allv">Show all ' + reps.length + " videos</button>" : "") : "") +
    '<p class="c2w-src">Streams and videos come from each church\'s own YouTube channel and website. Open a church\'s page for its full schedule.</p>' +
    '<script type="application/json" id="c2w-data">' + JSON.stringify(data).replace(/</g, "\\u003c") + "</script><script>" + GW_JS + "</script></section>";
  // schema: a VideoObject per video on the guide, live broadcasts with their BroadcastEvent
  const pub = (id) => { const c = byId.get(id); return { "@type": "Church", name: c.name, url: c.page_path ? SITE + c.page_path : undefined }; };
  const node = (v) => {
    const n = { "@type": "VideoObject", "@id": pageUrl + "#video-" + v.video_id, name: v.title, description: v.description || v.title, thumbnailUrl: [thumb(v.video_id)], uploadDate: v.published_at, embedUrl: "https://www.youtube.com/embed/" + v.video_id, url: "https://www.youtube.com/watch?v=" + v.video_id, inLanguage: "en", publisher: pub(v.church_id), isPartOf: { "@id": pageUrl + "#page" } };
    if (v.kind !== "livestream") n.duration = iso8601(v.duration_sec);
    else n.publication = { "@type": "BroadcastEvent", isLiveBroadcast: true, startDate: v.published_at, endDate: new Date(Date.parse(v.published_at) + (v.duration_sec || 5400) * 1000).toISOString() };
    return n;
  };
  const shown = reps.concat(svc.filter((x) => x.v).map((x) => x.v));
  const ld = { "@context": "https://schema.org", "@graph": shown.map(node) };
  return { html, ld, css: GW_CSS, count: { streams: svc.length, videos: reps.length } };
}

// put the section after the times section (or before the church list), the CSS in <head>, and a "Watch live" button in the hero
export function injectGuideWatch(html, w) {
  if (!w || html.indexOf('id="c2w"') > -1) return html;
  const anchors = ['<section class="c2q-sec" aria-labelledby="c2q-day">', '<section class="c2q-book"', '<section class="c2q-sec" aria-labelledby="c2-list">'];
  const a = anchors.find((x) => html.indexOf(x) > -1);
  if (!a) return html;
  let out = html.replace(a, w.html + '<script type="application/ld+json">' + JSON.stringify(w.ld).replace(/</g, "\\u003c") + "</script>" + a);
  out = out.indexOf("</head>") > -1 ? out.replace("</head>", '<style id="c2w-css">' + w.css + "</style></head>") : '<style id="c2w-css">' + w.css + "</style>" + out;
  out = out.replace(/(<div class="c2q-cta">[\s\S]*?)(<\/div>)/, (m, p, e) => (p.indexOf("#c2w") > -1 ? m : p + '<a class="c2q-btn" href="#c2w">Watch live</a>' + e));
  return out;
}
