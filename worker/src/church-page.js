// Church page renderer, shared by the Worker (edge render from D1) and the local preview (tools/ce/page/preview.mjs).
// Generated from tools/ce/page/church_page.js on 2026-12-04, then maintained here. One data object in, content HTML + JSON-LD + head fields out.
// Church page v3 generator ("Plan your night" design). Data in, one self-contained HTML block out.
// Usage: node church_page.js <church_id>   -> out/<church_id>.html (standalone preview) and out/<church_id>.block.html (Squarespace code block)
// Inputs: ../data/overlays/<city>.json (verified services + sources), ../data/churches.json (address, geo),
//         profiles/<church_id>.json (tradition, language, transit, extras), ../../services/city_blocks/build_blocks.js (sunset).
// Nothing is inferred: every service line comes from the overlay, every extra from the profile, and both carry the church's own source.
const ORIGIN = 'https://www.rallytakesthetrain.com';
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fm = t => { const [h, m] = t.split(':').map(Number); return (h === 12 && m === 0) ? 'Noon' : (h % 12 || 12) + ':' + String(m).padStart(2, '0') + ' ' + (h >= 12 ? 'PM' : 'AM'); };
const mins = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
const hav = (a, b) => { const R = 6371, r = Math.PI / 180, dLa = (b.lat - a.lat) * r, dLo = (b.lng - a.lng) * r; const x = Math.sin(dLa / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLo / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); };
const miles = km => (km * 0.621371);
const IMG = {
 "p5": {
  "src": "https://www.rallytakesthetrain.com/img/book/image/fetch/f_auto,q_auto,c_limit,w_%W/https%3A%2F%2Fimages.squarespace-cdn.com%2Fcontent%2Fv1%2F6219161966192064132104f7%2Fa3124c40-0942-4759-8595-8734d23109af%2FRally%2BTakes%2BThe%2BTrain%2BPage%2B5.png",
  "alt": "Watercolor page 5 of Rally Takes the Train: Rally trots happily down the aisle between red train seats. Text: First it was time to find their seat. Look at all these people he could meet!"
 },
 "title": {
  "src": "https://www.rallytakesthetrain.com/img/book/image/fetch/f_auto,q_auto,c_limit,w_%W/https%3A%2F%2Fimages.squarespace-cdn.com%2Fcontent%2Fv1%2F6219161966192064132104f7%2Fb740cd99-6841-44bd-b93f-b850393c1e6a%2FRally%2BTakes%2Bthe%2BTrain_TitlePage.png",
  "alt": "Title page of Rally Takes the Train: a watercolor portrait of Rally the corgi under the hand-lettered title. Written by Kelsey Lizee Cecil, illustrated by Leslie Dunn."
 },
 "cover": {
  "src": "https://www.rallytakesthetrain.com/img/book/image/fetch/f_auto,q_auto,c_limit,w_%W/https%3A%2F%2Fimages.squarespace-cdn.com%2Fcontent%2Fv1%2F6219161966192064132104f7%2F9d98e958-0ab6-4ae0-9df6-409d3934ab47%2FRally%2BTakes%2BThe%2BTrain%2BCover%2B%25281200%2Bx%2B1200%2Bpx%2529.png",
  "alt": "Cover of Rally Takes the Train: a corgi peeks from the window of a red train on a watercolor coastline"
 }
};
const img = (k, w, alt, cls, lazy) => '<img class="' + (cls || '') + '" src="' + IMG[k].src.replace('%W', w) + '" width="' + w + '" height="' + w + '" alt="' + esc(alt) + '"' + (lazy ? ' loading="lazy"' : '') + ' decoding="async">';
const poss = n => /'s$/i.test(String(n)) ? n : /s$/i.test(String(n)) ? n + '\'' : n + '\'s';   // St. George's -> St. George's', Grace Church -> Grace Church's
const para = a => (a || []).map(x => '<p>' + esc(x) + '</p>').join('');

function lightOf(t, sun) { const d = mins(t) - sun; return d < -30 ? ['day', 'Daylight'] : d <= 30 ? ['dusk', 'Around sunset'] : ['dark', 'After dark']; }
function flags(s) { const x = (s.name + ' ' + (s.tags || []).join(' ') + ' ' + (s.note || '')).toLowerCase(); return { family: /family|children|pageant|kids/.test(x), candle: /candle/.test(x), comm: /eucharist|communion|mass/.test(x) }; }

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

export const FONTS_URL = 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Nunito:wght@400;700;800&display=swap';
export const MV_SLOT = '<aside class="rtt-ad rtt-ad--mv mv-ad-slot" aria-label="Advertisement"></aside>';
export const CHURCH_CSS = `.cp aside.mv-ad-slot:has(*){margin:30px 0 0;text-align:center;overflow:hidden}.cp .cp-notes{margin:0;padding:0 0 0 20px}.cp .cp-notes li{margin:0 0 8px}.blog-item-inner-wrapper:has(.cp){width:auto!important;max-width:940px!important;margin-left:auto!important;margin-right:auto!important}.cp-pend-near{padding:28px var(--gx,22px) 6px}.cp-pend-near h2{font-size:clamp(23px,4.6vw,30px);margin:0 0 8px}.cp-pend-near .cp-lead{margin:0 0 12px}
.cp{--ink:#2b2622;--mut:#6f655d;--bg:#fbf5ea;--card:#fffdf8;--paper:#f7efe0;--line:#e8dccb;--red:#b8443a;--red2:#c2463f;--gold:#f2c14e;--green:#1e6b3a;font:17px/1.65 Nunito,system-ui,-apple-system,'Segoe UI',sans-serif;color:var(--ink);background:var(--bg);max-width:900px;margin:0 auto;padding:0 0 64px}
.cp *{box-sizing:border-box}.cp a{color:var(--red)}.cp h1,.cp h2,.cp h3{font-family:Fraunces,Georgia,serif;line-height:1.18;margin:0;font-weight:700}
.cp :focus-visible{outline:3px solid #1b4f9c;outline-offset:2px;box-shadow:0 0 0 5px #fff}
.cp-next{position:sticky;top:var(--cp-top,0px);z-index:5;background:var(--red);color:#fff;font:700 14px Nunito,system-ui,sans-serif;padding:10px 16px;text-align:center}.cp-next[hidden]{display:none}.cp-next b{font-size:15px}
.cp-hero{display:grid;grid-template-columns:1fr;gap:18px;padding:30px 22px 26px;background:linear-gradient(180deg,var(--paper),var(--bg));border-bottom:2px dotted var(--line)}
.cp-crumbs{font-size:14px;color:var(--mut);margin:0}.cp-crumbs a{color:var(--mut)}.cp-crumbs ol{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:2px 0}.cp-crumbs li+li::before{content:'›';margin:0 7px;color:var(--mut)}.cp-crumbs [aria-current]{color:var(--ink,inherit);font-weight:600}
.cp-eye{font:800 12px/1.2 Nunito,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--red);margin:0 0 8px}
.cp h1{font-size:clamp(30px,6.5vw,46px);letter-spacing:-.01em}.cp .cp-vh{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
.cp-sub{margin:6px 0 0;color:var(--mut)}
.cp-art{display:none}
.cp-answer{margin:16px 0 0;font-size:19px;line-height:1.5}.cp-answer b{background:linear-gradient(transparent 62%,#f2c14e88 62%)}
.cp-verify{display:inline-flex;gap:8px;align-items:center;margin:14px 0 0;background:#e6f2e8;color:#14502a;border-radius:999px;padding:7px 14px;font:800 13px Nunito,sans-serif}
.cp-verify:before{content:"✓";background:var(--green);color:#fff;border-radius:50%;width:18px;height:18px;display:grid;place-items:center;font-size:11px}
.cp-cta{display:flex;gap:10px;flex-wrap:wrap;margin:16px 0 0}
.cp-btn,.cp-link{font:800 15px Nunito,system-ui,sans-serif;border-radius:999px;padding:11px 18px;border:2px solid var(--red);background:#fff;color:var(--red);cursor:pointer;text-decoration:none;min-height:44px;display:inline-flex;align-items:center}
.cp-btn.p,.cp-link.p{background:var(--red);border-color:var(--red);color:#fff}
.cp-cal{display:flex;gap:8px;align-items:center;flex-wrap:wrap;width:100%;margin:2px 0 0}.cp-cal label{font:800 13px Nunito,sans-serif;color:var(--ink,#3b2a24);flex-basis:100%}.cp-cal select{flex:1 1 220px;min-width:0;max-width:100%;min-height:44px;border:2px solid var(--red);border-radius:999px;padding:0 14px;font:700 16px Nunito,sans-serif;background:#fff;color:var(--ink,#3b2a24)}
.cp-sec{padding:34px 22px 0}.cp-sec h2{font-size:clamp(23px,4.6vw,30px);margin:0 0 8px}.cp-lead{color:var(--mut);margin:0 0 16px}
.cp-chips{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 14px}
.cp-chip{font:800 14px Nunito,sans-serif;border:2px solid var(--line);background:#fff;border-radius:999px;padding:9px 15px;min-height:44px;cursor:pointer;color:var(--ink)}
.cp-chip[aria-pressed=true]{background:var(--green);border-color:var(--green);color:#fff}
.cp-list{list-style:none;margin:0;padding:0;display:grid;gap:12px}
.cp-card{display:grid;grid-template-columns:120px 1fr;gap:14px;background:var(--card);border:1px solid var(--line);border-radius:20px;padding:16px;box-shadow:0 2px 0 #e8dccb}
.cp-card[hidden]{display:none}.cp-card.now{border-color:var(--red);box-shadow:0 0 0 3px #b8443a33}
.cp-when{text-align:center;border-right:2px dotted var(--line);padding-right:12px}
.cp-when time{display:block;font:700 23px/1.1 Fraunces,Georgia,serif;color:var(--red)}.cp-when em{display:block;font:700 12px Nunito,sans-serif;color:var(--mut);font-style:normal;margin-top:2px}.cp-lnk{margin-left:12px;font:800 14px Nunito,sans-serif}.cp-when span{font-size:12px;color:var(--mut)}
.cp-what h3{font-size:20px}.cp-what p{margin:5px 0 0;color:var(--mut);font-size:15.5px;line-height:1.5}
.cp-tags{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 0}
.cp-tag{font:800 12px Nunito,sans-serif;border-radius:999px;padding:4px 10px;background:#efe7d8;color:#4a3f35}
.cp-tag.l-day{background:#fdf0c6;color:#6a4b00}.cp-tag.l-dusk{background:#fbdcc6;color:#7a3300}.cp-tag.l-dark{background:#dde2f4;color:#22306b}
.cp-tag.t-live{background:#dff1f7;color:#0e4d63}.cp-tag.t-fam{background:#e1f2e4;color:#14502a}.cp-tag.t-can{background:#fbdede;color:#8a1c24}.cp-tag.t-lang{background:#eadff8;color:#3f2a7a}
.cp-acts{margin:12px 0 0}.cp-acts .cp-btn{font-size:14px;padding:7px 14px;min-height:40px}
.cp-sun{margin:14px 0 0;font-size:15px;color:var(--mut)}
.cp-story{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:22px}
.cp-story p{margin:10px 0 0}.cp-cite{font-size:13px;color:var(--mut)}
.cp-two{display:grid;gap:12px}.cp-player{position:relative;aspect-ratio:16/9;margin:14px 0 0;border-radius:18px;background:#2b2622}.cp-pf{position:absolute;inset:0;border-radius:inherit;overflow:hidden;background:#2b2622}.cp-pf iframe{position:absolute;inset:0;width:100%;height:100%;border:0}.cp-play{all:unset;box-sizing:border-box;cursor:pointer;position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:8px;text-align:center;color:#fff;padding:16px;background:linear-gradient(135deg,#1e6b3a,#14482a)}.cp-play b{font:700 20px Fraunces,Georgia,serif}.cp-play i{font:14px Nunito,sans-serif;opacity:.9;font-style:normal;max-width:34ch}.cp-tri{width:64px;height:64px;border-radius:50%;background:#f2c14e;position:relative}.cp-tri:after{content:'';position:absolute;left:25px;top:18px;border-left:22px solid #2b2622;border-top:14px solid transparent;border-bottom:14px solid transparent}.cp-play:focus-visible{outline:3px solid #f2c14e;outline-offset:-6px}
.cp-box{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:18px}
.cp-box h3{font-size:19px;margin:0 0 6px}.cp-box p{margin:6px 0}
.cp-also{list-style:none;margin:0;padding:0;display:grid;gap:12px}.cp-also li{display:grid;grid-template-columns:170px 1fr;gap:12px;padding:0 0 12px;border-bottom:1px dotted var(--line)}.cp-also b{font:800 14px Nunito,sans-serif;color:var(--red)}.cp-also i{color:var(--mut)}
.cp-near{list-style:none;margin:0;padding:0;display:grid;gap:10px}.cp-near a{display:grid;gap:2px;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px;text-decoration:none;color:var(--ink)}.cp-near a:hover{border-color:var(--red)}.cp-near b{font-family:Fraunces,Georgia,serif}.cp-near span{color:var(--mut);font-size:14.5px}.cp-near i{font:800 12px Nunito,sans-serif;color:var(--green);font-style:normal}
.cp details:not(.cp-sec){background:var(--card);border:1px solid var(--line);border-radius:16px;margin:0 0 8px}.cp details:not(.cp-sec)>summary{cursor:pointer;padding:15px 16px;font-weight:800;min-height:44px}.cp details:not(.cp-sec) p{margin:0;padding:0 16px 16px}
.cp-sec>summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:44px;padding:4px 0 8px;border-bottom:2px dotted var(--line);margin:0 0 14px}.cp-sec>summary::-webkit-details-marker{display:none}.cp-sec>summary h2{margin:0!important}.cp-sec>summary:after{content:'';flex:none;width:34px;height:34px;border-radius:50%;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23b8443a' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E") center/18px no-repeat;border:2px solid var(--line);transition:transform .2s}.cp-sec[open]>summary:after{transform:rotate(180deg)}.cp-sec:not([open]){padding-top:18px}.cp-sec:not([open])>summary{margin-bottom:0;padding-bottom:12px}.cp-sh{min-width:0}.cp-tease{margin:3px 0 0;font:600 14.5px/1.4 Nunito,sans-serif;color:var(--mut)}.cp-sec[open] .cp-tease{display:none}.cp-sec>summary:hover:after{border-color:var(--red)}
.cp-tools{display:flex;justify-content:flex-end;gap:8px;padding:14px 22px 0}.cp-tools button{font:800 13px Nunito,sans-serif;background:none;border:0;color:var(--red);cursor:pointer;text-decoration:underline;min-height:44px;padding:0 6px}
.cp-ad{margin:34px 22px 0;text-align:center}.cp-ad small{display:block;font:700 11px Nunito,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--mut);margin:0 0 6px}.cp-ad ins{min-height:120px}
.cp-src{font-size:13.5px;color:var(--mut);margin:12px 0 0}
.cp-links{display:flex;gap:10px;flex-wrap:wrap}
.cp-fine{margin:16px 22px 0;font-size:13px;color:var(--mut)}
.cp-hero{background:radial-gradient(circle at 85% 10%,#fff6d8 0,transparent 38%),linear-gradient(180deg,var(--paper),var(--bg))}
.cp-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:16px 0 0}.cp-stats div{background:#fff;border:1px solid var(--line);border-radius:14px;padding:9px 6px;text-align:center}.cp-stats b{display:block;font:700 18px/1.1 Fraunces,Georgia,serif;color:var(--red)}.cp-stats span{font:700 11px Nunito,sans-serif;color:var(--mut);text-transform:uppercase;letter-spacing:.08em}
.cp-find{background:linear-gradient(135deg,#1e6b3a,#14482a);color:#fff;border-radius:22px;padding:20px;margin:0 0 18px}.cp-find .cp-eye{color:var(--gold)}.cp-find h3{font-size:24px;color:#fff}.cp-find>p{margin:6px 0 0;opacity:.92}
.cp-who{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 0}.cp-who button{font:800 14px Nunito,sans-serif;border:2px solid #ffffff55;background:#ffffff1a;color:#fff;border-radius:999px;padding:9px 15px;min-height:44px;cursor:pointer}.cp-who button:hover{background:#ffffff33}.cp-who button[aria-pressed=true]{background:var(--gold);border-color:var(--gold);color:#3a2a00}
.cp-rec{background:#fffdf8;color:var(--ink);border-radius:18px;padding:16px;margin:14px 0 0}.cp-rec[hidden]{display:none}.cp-rec h3{font-size:22px;color:var(--ink)}.cp-rec p{margin:6px 0 0}.cp-rec .cp-eye{color:var(--red);margin:0}.cp-rec .cp-acts{display:flex;gap:10px;flex-wrap:wrap;align-items:center}.cp-rec a{color:var(--red)}
.cp-card{border-left:6px solid var(--line);transition:transform .15s,box-shadow .15s}.cp-card:hover{transform:translateY(-2px);box-shadow:0 6px 16px #0001}.cp-card.L-day{border-left-color:#f2c14e}.cp-card.L-dusk{border-left-color:#e8895a}.cp-card.L-dark{border-left-color:#3b4a8f}.cp-card.rec{box-shadow:0 0 0 4px #f2c14e88}
.cp-when time{font-size:24px;white-space:nowrap}
.cp-prog{height:10px;background:#efe7d8;border-radius:99px;overflow:hidden;margin:10px 0 4px}.cp-prog i{display:block;height:100%;width:0;background:var(--green);border-radius:99px;transition:width .25s}.cp-progt{font:800 13px Nunito,sans-serif;color:var(--green)!important}
.cp-ck{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:4px}.cp-ck label{display:flex;gap:12px;align-items:flex-start;padding:8px 4px;min-height:44px;cursor:pointer;font-size:15.5px;line-height:1.4}.cp-ck input{width:24px;height:24px;flex:none;accent-color:var(--green);margin-top:1px}.cp-ck input:checked+span{text-decoration:line-through;color:var(--mut)}
.cp-bar{display:none;position:fixed;left:0;right:0;bottom:calc(var(--cp-bot,0px) + var(--rtt-anch,0px));z-index:20;grid-auto-flow:column;grid-auto-columns:1fr;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:#fffdf8ee;border-top:2px solid var(--line);backdrop-filter:blur(6px)}.cp-bar a,.cp-bar button{font:800 15px Nunito,sans-serif;min-height:46px;border-radius:999px;border:2px solid var(--red);background:#fff;color:var(--red);display:flex;align-items:center;justify-content:center;text-decoration:none;cursor:pointer}.cp-bar a{background:#fff;color:var(--red)}.cp-bar .w,.cp-bar>:first-child{background:var(--red);color:#fff}
.cp-h3{font-size:19px;margin:0 0 10px}.cp-evl{grid-template-columns:1fr!important}.cp-evl a{gap:4px}.cp-evl i{font:700 13px Nunito,sans-serif;color:var(--green);font-style:normal}.cp-pill{justify-self:start;font:800 11px Nunito,sans-serif;letter-spacing:.06em;text-transform:uppercase;background:#e1f2e4;color:#14502a;border-radius:999px;padding:3px 9px}.cp-pill.t{background:#fbdede;color:#8a1c24}
.cp-hero{background:radial-gradient(circle at 12% 20%,#fff 0 2px,transparent 3px),radial-gradient(circle at 78% 12%,#fff 0 2px,transparent 3px),radial-gradient(circle at 92% 70%,#fff 0 3px,transparent 4px),radial-gradient(circle at 85% 10%,#fff6d8 0,transparent 38%),linear-gradient(180deg,var(--paper),var(--bg))}
.cp-pills{display:flex;flex-wrap:wrap;gap:6px;margin:14px 0 0}.cp-pills span{font:800 12px Nunito,sans-serif;background:#fff;border:1px solid var(--line);border-radius:999px;padding:5px 11px;color:#4a3f35}
.cp-jump{display:flex;gap:8px;overflow-x:auto;padding:12px 22px;scrollbar-width:none;position:sticky;top:calc(var(--cp-top,0px) + var(--cp-nx,0px));z-index:4;background:#fbf5eaf2;backdrop-filter:blur(6px);border-bottom:1px solid var(--line)}.cp-jump::-webkit-scrollbar{display:none}.cp-jump a{flex:none;font:800 13px Nunito,sans-serif;text-decoration:none;background:#fff;border:2px solid var(--line);color:var(--ink);border-radius:999px;padding:8px 14px;min-height:40px;display:inline-flex;align-items:center}.cp-jump a:hover{border-color:var(--red);color:var(--red)}
.cp-tl{position:relative;height:112px;margin:8px 30px 4px}.cp-bar2{position:absolute;left:0;right:0;top:44px;height:14px;border-radius:99px;box-shadow:inset 0 0 0 1px #0001}.cp-tl>i{position:absolute;top:60px;width:1px;height:6px;background:var(--line)}
.cp-sunm{position:absolute;top:0;transform:translateX(-50%);font:800 11px Nunito,sans-serif;color:#7a3300;white-space:nowrap;background:#fbdcc6;border-radius:999px;padding:3px 9px}.cp-sunm:after{content:"";position:absolute;left:50%;top:100%;width:2px;height:20px;background:#e8895a;transform:translateX(-50%)}
.cp-dot{position:absolute;top:37px;width:28px;height:28px;margin-left:-14px;border-radius:50%;border:3px solid #fff;background:var(--red);box-shadow:0 2px 6px #0004;cursor:pointer;padding:0}.cp-dot:before{content:"";position:absolute;inset:-9px}.cp-dot:hover{background:#8f2f27}
.cp-dot span{position:absolute;top:32px;left:50%;transform:translateX(-50%);font:800 12px Nunito,sans-serif;color:var(--ink);white-space:nowrap;pointer-events:none}.cp-dot.alt span{top:50px}
.cp-tlnote{font-size:13px;color:var(--mut);margin:0 0 18px;text-align:center}
.cp-cal{align-items:stretch}.cp-cal .cp-btn{font-size:14px;padding:9px 14px}.cp-btn.p{background:var(--red);border-color:var(--red);color:#fff}.cp-acts{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.cp-vid{margin:14px 0 0}.cp-aud{background:linear-gradient(135deg,#1e6b3a,#14482a);color:#fff;border-radius:18px;padding:18px;display:grid;gap:10px}.cp-aud b{font:700 19px Fraunces,Georgia,serif}.cp-aud audio{width:100%}.cp-vnote{margin:10px 0 0;font-size:15px;color:var(--mut)}.cp-vad{margin:12px 0 0;text-align:center;min-height:120px}.cp-vad small{display:block;font:700 11px Nunito,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--mut);margin:0 0 6px}.cp-vad[hidden]{display:none}
.cp-vlist{list-style:none;margin:14px 0 0;padding:0;display:grid;gap:10px}.cp-vi{display:grid;grid-template-columns:120px 1fr;gap:12px;align-items:center;text-align:left;width:100%;background:#fff;border:2px solid var(--line);border-radius:14px;padding:8px;cursor:pointer;font:inherit;color:var(--ink)}.cp-vi:hover{border-color:var(--red)}.cp-vi img{width:120px;height:68px;object-fit:cover;border-radius:8px;background:#2b2622}.cp-vi b{display:block;font:800 14.5px/1.3 Nunito,sans-serif}.cp-vi span{font-size:13px;color:var(--mut)}
.cp-sheet{position:fixed;inset:0;z-index:100;background:#2b262299;display:flex;align-items:flex-end;justify-content:center}.cp-sheet[hidden]{display:none}.cp-sheetb{background:#fffdf8;width:100%;max-width:460px;border-radius:22px 22px 0 0;padding:18px 18px calc(18px + env(safe-area-inset-bottom));box-shadow:0 -8px 30px #0004}.cp-sheetb p{margin:4px 0 12px;color:var(--mut);font-size:15px}.cp-sheeth{display:flex;justify-content:space-between;align-items:center}.cp-sheeth b{font:700 20px Fraunces,Georgia,serif}.cp-x{all:unset;cursor:pointer;width:44px;height:44px;display:grid;place-items:center;font-size:26px;color:var(--mut)}
.cp-shg{display:grid;grid-template-columns:1fr 1fr;gap:8px}.cp-shg a,.cp-shg button{font:800 15px Nunito,sans-serif;min-height:46px;border-radius:14px;border:2px solid var(--line);background:#fff;color:var(--ink);display:flex;align-items:center;justify-content:center;text-decoration:none;cursor:pointer}.cp-shg a:hover,.cp-shg button:hover{border-color:var(--red);color:var(--red)}.cp-shg .w{grid-column:1/-1;background:var(--red);border-color:var(--red);color:#fff}
@media(min-width:760px){.cp-sheet{align-items:center}.cp-sheetb{border-radius:22px}}
@media print{.cp-sheet,.cp-vid,.cp-tease,.cp-watch{display:none!important}}
/* a grid or flex child is as wide as its longest unbreakable line unless told otherwise: the visually hidden heading is one long line,
   and without this the whole page was 628px wide on a 390px phone */
.cp-hero>*,.cp-sec>*,.cp-watch>*,.cp-card>*{min-width:0}.cp{overflow-wrap:break-word}
.cp-watch{padding:26px 22px 8px;scroll-margin-top:calc(var(--cp-top,0px) + 70px)}.cp-wh{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.cp-wh h2{font-size:clamp(23px,5.4vw,30px);margin:0}
.cp-live{display:inline-flex;align-items:center;gap:7px;background:#b3261e;color:#fff;font:800 13px Nunito,sans-serif;letter-spacing:.08em;text-transform:uppercase;border-radius:999px;padding:5px 12px}.cp-live[hidden]{display:none}.cp-live:before{content:"";width:9px;height:9px;border-radius:50%;background:#fff;animation:cp-pulse 1.4s infinite}@keyframes cp-pulse{50%{opacity:.25}}
.cp-wstat{margin:8px 0 0;font:700 16px/1.45 Nunito,sans-serif;color:var(--ink)}.cp-wstat small{display:block;font:400 14.5px/1.45 Nunito,sans-serif;color:var(--mut)}
.cp-wacts{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 0}.cp-wsrc{font-size:14px;color:var(--mut);margin:14px 0 0}
.cp-pf.pin{position:fixed;inset:auto;top:calc(var(--cp-top,0px) + 8px);right:8px;width:min(64vw,340px);aspect-ratio:16/9;z-index:30;border-radius:12px;box-shadow:0 8px 28px #0007}
.cp-unpin{display:none;position:absolute;top:0;right:0;z-index:2;width:44px;height:44px;border:0;border-radius:0 0 0 12px;background:#000b;color:#fff;font-size:22px;line-height:1;cursor:pointer}.cp-pf.pin .cp-unpin{display:block}
.cp-vi{min-height:44px}.cp-lnk{display:inline-flex;align-items:center;min-height:44px}.cp-jump a{min-height:44px;display:inline-flex;align-items:center}
@media(max-width:759px){.cp{padding-bottom:calc(96px + var(--cp-bot,0px) + var(--rtt-anch,0px))}.cp-bar{display:grid}.cp-btn,.cp-link,.cp-chips button,.cp-tools button{min-height:44px}}
/* ---------- phones: edge to edge, nothing that slides ---------- */
/* a section link must not land its heading under the site's fixed header */
.cp [id]{scroll-margin-top:calc(var(--cp-top,0px) + var(--cp-nx,0px) + 84px)}
html:has(.cp){overflow-x:hidden}body:has(.cp){overflow-x:clip}
.cp{-webkit-text-size-adjust:100%;text-size-adjust:100%}.cp button,.cp a,.cp summary,.cp select,.cp label{touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.cp-jump,.cp-chips{overscroll-behavior-x:contain}
.cp-bar{transition:bottom .25s ease}.cp-next{min-height:41px;box-sizing:border-box}
@media(max-width:759px){
.cp [id]{scroll-margin-top:calc(var(--cp-top,0px) + 14px)}
.cp{--gx:max(16px,env(safe-area-inset-left));--gy:max(16px,env(safe-area-inset-right));width:100vw;max-width:100vw;margin-left:calc(50% - 50vw);margin-right:calc(50% - 50vw);overflow-x:clip;box-sizing:border-box}
.cp-next,.cp-jump{position:static}
.cp-hero{padding:18px var(--gy) 20px var(--gx)}.cp-sec{padding:26px var(--gy) 0 var(--gx)}.cp-watch{padding:22px var(--gy) 6px var(--gx)}.cp-tools{padding:10px var(--gy) 0 var(--gx)}.cp-ad{margin:26px var(--gy) 0 var(--gx)}.cp-fine{margin:16px var(--gy) 0 var(--gx)}
.cp-jump{padding:10px var(--gy) 10px var(--gx);scroll-padding-left:var(--gx);scroll-snap-type:x proximity}.cp-jump a{scroll-snap-align:start}
.cp-watch .cp-player{margin-left:calc(-1*var(--gx));margin-right:calc(-1*var(--gy));border-radius:0}
.cp-story,.cp-box,.cp-find{border-radius:18px;padding:16px}.cp-card{grid-template-columns:1fr;gap:10px;padding:14px 16px;border-radius:18px}.cp-when{display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 10px;text-align:left;border-right:0;padding:0 0 10px;border-bottom:2px dotted var(--line)}.cp-when time{display:inline;font-size:26px;white-space:nowrap}.cp-when em{display:inline;margin:0;font-size:13px}.cp-when span{font-size:13px}
.cp-chips{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin-left:calc(-1*var(--gx));margin-right:calc(-1*var(--gy));padding:0 var(--gy) 2px var(--gx)}.cp-chips::-webkit-scrollbar{display:none}.cp-chips>*{flex:none}
/* the bottom bar already has Directions and Share, and the answer line already gives the count and times: the hero stays short so the player is one swipe away */
.cp-cta{display:grid;grid-template-columns:1fr;gap:8px;margin-top:14px}.cp-cta>*{margin:0;justify-content:center;text-align:center}.cp .cp-cta>a:first-child,.cp .cp-cta>.cp-share,.cp-stats{display:none}.cp .cp-btn,.cp .cp-link{min-height:44px;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box}
.cp-cal{display:grid;grid-template-columns:1fr 1fr;gap:8px}.cp-cal label,.cp-cal select{grid-column:1/-1}.cp-cal .cp-btn{justify-content:center;text-align:center}.cp-cal>#cp-allics{grid-column:1/-1}
.cp-acts{display:grid;grid-template-columns:1fr 1fr;gap:8px}.cp-acts>.cp-lnk{grid-column:1/-1}.cp-acts .cp-btn{justify-content:center;text-align:center}
.cp-tl{margin-left:22px;margin-right:22px}
.cp-bar{gap:6px;padding:8px max(8px,env(safe-area-inset-right)) calc(8px + env(safe-area-inset-bottom)) max(8px,env(safe-area-inset-left));box-shadow:0 -6px 18px #0000001a}.cp-bar a,.cp-bar button{min-height:44px;font-size:14px;padding:0 4px}
.cp-play i{max-width:none}.cp-pf.pin{top:auto;bottom:calc(var(--cp-bot,0px) + var(--rtt-anch,0px) + 72px + env(safe-area-inset-bottom));right:max(8px,env(safe-area-inset-right));width:min(58vw,300px)}
.cp{padding-bottom:calc(84px + var(--cp-bot,0px) + env(safe-area-inset-bottom))}
.cp-sheetb{max-height:86vh;overflow:auto;overscroll-behavior:contain}
}
@media(max-width:359px){.cp-stats{grid-template-columns:repeat(2,1fr)}.cp-bar a,.cp-bar button{font-size:13px}.cp-card{grid-template-columns:1fr}}
@media(max-width:480px){.cp-play{padding:10px 14px;gap:6px}.cp-play b{font-size:17px;line-height:1.2;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.cp-play i{font-size:13px;line-height:1.3}.cp-dot span{font-size:12px}.cp-tri{width:50px;height:50px}.cp-tri:after{left:19px;top:12px;border-left-width:18px;border-top-width:13px;border-bottom-width:13px}.cp-vi{grid-template-columns:104px 1fr}.cp-vi img{width:104px;height:59px}.cp-wacts .cp-link,.cp-wacts .cp-btn{flex:1 1 100%;justify-content:center;text-align:center}.cp-cal select{width:100%;max-width:100%}.cp-bar{gap:6px;padding-left:8px;padding-right:8px}.cp-bar a,.cp-bar button{font-size:14px}}
@media(min-width:760px){.cp-hero{grid-template-columns:1fr 250px;align-items:center}.cp-art{display:block}.cp-art img{width:100%;height:auto;border-radius:20px;border:5px solid #fff;box-shadow:0 6px 18px #0002;transform:rotate(2deg)}.cp-two{grid-template-columns:1fr 1fr}.cp-near{grid-template-columns:repeat(3,1fr)}}
@media(max-width:480px){.cp-also li{grid-template-columns:1fr;gap:2px}}
@media(prefers-reduced-motion:reduce){.cp *{animation:none!important;transition:none!important}}
@page{margin:14mm 13mm}
.cp-pr{display:none}
@media print{
body:has(.cp) header:not(.cp-hero),body:has(.cp) footer,body:has(.cp) nav:not(.cp-crumbs),body:has(.cp) [id*=cookie],body:has(.cp) [class*=cookie],body:has(.cp) [class*=Header],body:has(.cp) [class*=Footer]{display:none!important}
.cp-jump,.cp-tl,.cp-tlnote,.cp-bar,.cp-find,.cp-ad,.cp-tools,.cp-sec>summary:after,.cp-next,.cp-chips,.cp-acts,.cp-cta,.cp-art,.cp-pills,.cp-stats,.cp-verify,.cp-cal,.cp-player,.cp-rec,.cp-near,.cp-crumbs,.cp-sun,.cp-who,.cp-prog,.cp-progt,.cp-btn,.cp-link,.cp-share,.cp-lnk{display:none!important}
.cp{background:#fff!important;color:#000;font-size:11.5pt;line-height:1.45;max-width:none;padding:0}
.cp-hero{display:block;padding:0 0 8pt;background:none!important;border-bottom:1.5pt solid #000}
.cp h1,.cp .cp-vh{position:static!important;width:auto!important;height:auto!important;margin:0 0 4pt!important;clip:auto!important;overflow:visible!important;white-space:normal!important}.cp h1{font-size:22pt}.cp-answer{font-size:12pt;margin:6pt 0 0}.cp-answer b{background:none}
.cp-sec{padding:12pt 0 0;break-inside:auto}.cp-sec>summary{border-bottom:1pt solid #999;margin:0 0 6pt;padding:0 0 3pt;min-height:0}.cp-sec h2{font-size:14pt;break-after:avoid}
.cp-list{display:block}.cp-card{display:grid;grid-template-columns:70pt 1fr;gap:8pt;border:1pt solid #999;border-left:1pt solid #999;border-radius:0;box-shadow:none;padding:6pt 8pt;margin:0 0 6pt;break-inside:avoid;transform:none}
.cp-card[hidden]{display:grid!important}.cp-when{border-right:1pt dotted #999}.cp-when time{font-size:14pt;color:#000}
.cp-story,.cp-box{border:0;padding:0;background:none}.cp-two{display:block}.cp-box{margin:0 0 8pt;break-inside:avoid}
.cp-ck label{min-height:0;padding:2pt 0}.cp details:not(.cp-sec){border:0;margin:0 0 4pt;break-inside:avoid}
.cp a{color:#000;text-decoration:none}.cp-sec a[href^=http]:after{content:" (" attr(href) ")";font-size:8.5pt;color:#444;word-break:break-all}
.cp-pr{display:block;margin:10pt 0 0;font-size:10pt;border-top:1pt solid #999;padding-top:6pt}
}
`;
export const CHURCH_JS = `(function(){var D=JSON.parse(document.getElementById('cp-data').textContent),root=document.querySelector('.cp');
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
function ics(list){var L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Rally Takes the Train//EN'];list.forEach(function(s){var a=s.d.replace(/-/g,'')+'T'+s.t.replace(':','')+'00',en=s.x.replace(/-/g,'')+'T'+s.e.replace(':','')+'00';L.push('BEGIN:VEVENT','UID:'+a+'-'+D.church.replace(/\\W/g,'')+'@rallytakesthetrain.com','DTSTAMP:20261203T000000Z','DTSTART;TZID='+D.tzid+':'+a,'DTEND;TZID='+D.tzid+':'+en,'SUMMARY:Christmas Eve: '+s.n+' ('+D.church+')','LOCATION:'+(D.church+', '+D.addr).replace(/,/g,'\\\\,'),'DESCRIPTION:'+(s.ee?'The end time is an estimate. ':'')+'Confirm with the church before you go. '+D.url,'URL:'+D.url,'END:VEVENT')});L.push('END:VCALENDAR');return L.join('\\r\\n')}
function dl(name,txt){var a=document.createElement('a');a.href='data:text/calendar;charset=utf-8,'+encodeURIComponent(txt);a.download=name;document.body.appendChild(a);a.click();a.remove()}
root.querySelectorAll('[data-ics]').forEach(function(b){b.addEventListener('click',function(){var s=D.svc[+b.dataset.ics];dl('christmas-eve-'+s.t.replace(':','')+'.ics',ics([s]))})});
var all=document.getElementById('cp-all'),sel=document.getElementById('cp-calsel'),gc=document.getElementById('cp-gcal'),al=document.getElementById('cp-allics');
function one(){return D.svc[sel?+sel.value:0]}
if(sel){var n0=0;for(var i0=0;i0<D.svc.length;i0++){if(dt(D.svc[i0]).getTime()+3600000>Date.now()){n0=i0;break}}sel.value=String(n0);function gu(i){var a=cards[i]&&cards[i].querySelector('a.cp-btn.p');return a?a.href:'#'}if(gc)gc.href=gu(n0);sel.addEventListener('change',function(){if(gc)gc.href=gu(+sel.value)})}
if(all)all.addEventListener('click',function(){var s=one();dl('christmas-eve-'+s.t.replace(':','')+'.ics',ics([s]))});
if(al)al.addEventListener('click',function(){dl('christmas-eve-services.ics',ics(D.svc))});
function edges(){var h=document.querySelector('#header,header.header'),t=0,b=0;if(h){var hs=getComputedStyle(h),hr=h.getBoundingClientRect();if((hs.position==='fixed'||hs.position==='sticky')&&hr.top<=0&&hr.bottom>0&&hr.height<160)t=Math.round(hr.bottom)}
[].forEach.call(document.querySelectorAll('.rpl-bar'),function(e){var r=e.getBoundingClientRect(),c=getComputedStyle(e);if(c.position==='fixed'&&c.display!=='none'&&c.visibility!=='hidden'&&r.height>0&&r.height<140&&r.top>innerHeight*.6&&r.top<innerHeight)b=Math.max(b,Math.round(innerHeight-r.top))});
var k=t+'|'+b+'|'+(bar&&!bar.hidden?bar.offsetHeight:0);if(k===edges.k)return;edges.k=k;root.style.setProperty('--cp-top',t+'px');root.style.setProperty('--cp-bot',b+'px');root.style.setProperty('--cp-nx',k.split('|')[2]+'px')}
edges();addEventListener('resize',edges);addEventListener('scroll',edges,{passive:true});setInterval(edges,3000);
var vad=document.getElementById('cp-vad'),vplay=document.getElementById('cp-play'),pf=document.getElementById('cp-pf'),pw=document.getElementById('cp-player'),wst=document.getElementById('cp-wstat'),lv=document.getElementById('cp-live'),rm=document.getElementById('cp-remind'),playing=false,unpinned=false,liveSvc=null;
function showAd(){if(!vad||!vad.hidden||!D.ad||window.rttOldAdsOff)return;vad.hidden=false;vad.innerHTML='<small>Advertisement</small><ins class="adsbygoogle" style="display:block" data-ad-format="fluid" data-ad-layout-key="'+D.ad.k+'" data-ad-client="'+D.ad.c+'" data-ad-slot="'+D.ad.s+'"></ins>';try{(window.adsbygoogle=window.adsbygoogle||[]).push({})}catch(e){}}
function mount(src,title){if(!pf)return;var f=document.createElement('iframe');f.src=src+(src.indexOf('?')>-1?'&':'?')+'autoplay=1&rel=0&modestbranding=1&playsinline=1';f.title=title;f.allow='accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.setAttribute('playsinline','');
var x=document.createElement('button');x.type='button';x.className='cp-unpin';x.setAttribute('aria-label','Return the video to its place');x.innerHTML='&times;';x.addEventListener('click',function(){unpinned=true;pf.classList.remove('pin')});
pf.innerHTML='';pf.appendChild(f);pf.appendChild(x);playing=true;unpinned=false;showAd()}
function yt(id){return 'https://www.youtube-nocookie.com/embed/'+id}
function pickLive(){var a=(D.live||{}).l||[],now=Date.now(),b=null,bd=1e15,i,s;for(i=0;i<a.length;i++){s=new Date(a[i].s).getTime();if(now>=s-600000&&now<=s+(a[i].n||5400)*1000+1200000&&Math.abs(now-s)<bd){b=a[i];bd=Math.abs(now-s)}}return b}
function liveSrc(){var L=D.live||{},p=pickLive();if(p)return yt(p.v);if(L.ch)return 'https://www.youtube.com/embed/live_stream?channel='+L.ch;if(L.e)return L.e;if(L.v)return yt(L.v);return ''}
function play(){if(liveSvc&&liveSrc())mount(liveSrc(),'Live: '+liveSvc.n+' at '+D.church);else if(vplay)mount(vplay.dataset.src||yt(vplay.dataset.id),vplay.dataset.t)}
if(vplay)vplay.addEventListener('click',play);
root.querySelectorAll('.cp-vi').forEach(function(b){b.addEventListener('click',function(){mount(yt(b.dataset.id),b.dataset.t);var n=document.getElementById('cp-vnote');if(n)n.textContent=b.dataset.n||'';if(pw&&pw.scrollIntoView)pw.scrollIntoView({behavior:'smooth',block:'center'})})});
if(pw&&'IntersectionObserver' in window)new IntersectionObserver(function(en){var out=!en[0].isIntersecting;if(!out)unpinned=false;pf.classList.toggle('pin',out&&playing&&!unpinned)},{threshold:.15}).observe(pw);
var bw=document.getElementById('cp-barw');if(bw)bw.addEventListener('click',function(){var h=document.getElementById('cp-w');if(!h)return;h.scrollIntoView({behavior:'smooth',block:'start'});if(vplay&&vplay.isConnected)setTimeout(function(){vplay.focus({preventScroll:true})},500);else h.focus({preventScroll:true})});
function gw(s){return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent('Watch live: '+s.n+' ('+D.church+')')+'&dates='+(s.d+'T'+s.t).replace(/[-:]/g,'')+'00/'+(s.x+'T'+s.e).replace(/[-:]/g,'')+'00&ctz='+encodeURIComponent(D.tzid)+'&details='+encodeURIComponent('Watch the livestream here: '+D.url+'#cp-w')+'&location='+encodeURIComponent(D.url+'#cp-w')}
function end(s){return new Date(s.x+'T'+s.e+':00'+D.off).getTime()}
function wtick(){if(!wst)return;var now=Date.now(),st=D.svc.filter(function(s){return s.s}),L=D.live||{},cur=null,nx=null,i;
for(i=0;i<st.length;i++){var a=dt(st[i]).getTime();if(now>=a-600000&&now<=end(st[i])+1200000){cur=st[i];break}if(a-600000>now&&!nx)nx=st[i]}
if(!cur&&pickLive())cur={n:'Christmas Eve livestream',t:''};
var was=liveSvc;liveSvc=cur&&liveSrc()?cur:null;if(lv)lv.hidden=!liveSvc;
if(liveSvc){wst.innerHTML='<b></b><small>Press play to watch live right here. If the player says the video is unavailable, the church is streaming on its own site'+(L.alt?': <a target="_blank" rel="noopener"></a>':'.')+'</small>';wst.firstChild.textContent='Live now: '+liveSvc.n+(liveSvc.t?' ('+fmt(liveSvc.t)+')':'');var al=wst.querySelector('a');if(al){al.href=L.alt;al.textContent='open the church\\'s stream'}
if(vplay&&vplay.isConnected&&was!==liveSvc){vplay.querySelector('b').textContent='Watch the '+(liveSvc.t?fmt(liveSvc.t)+' ':'')+'service live';vplay.querySelector('i').textContent='Live from '+D.church+'. Plays right here.';vplay.removeAttribute('aria-label')}}
else if(nx){var m=Math.round((dt(nx).getTime()-now)/60000),inx=m<60?m+' min':m<1440?Math.round(m/60)+' hr':Math.round(m/1440)+' days';wst.firstChild.textContent='Next livestream: '+fmt(nx.t)+' '+D.tz+' on Dec 24, in '+inx+'.';if(rm)rm.href=gw(nx);
if(was&&vplay&&vplay.isConnected){vplay.querySelector('b').textContent=vplay.dataset.t;vplay.removeAttribute('aria-label')}}
else if(st.length&&now>end(st[st.length-1])){wst.textContent='This year\\'s Christmas Eve livestreams have ended. Watch a past service below.';if(rm)rm.hidden=true}}
wtick();setInterval(wtick,30000);
if(location.hash==='#cp-w'){var hw=document.getElementById('cp-w');if(hw)setTimeout(function(){hw.scrollIntoView()},300)}
var rec=document.getElementById('cp-rec'),LB={day:"starts in daylight",dusk:"starts around sunset",dark:"starts after dark"},cur=null,curI=0;
function X(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function choose(w){var L=D.svc,m=[],why="";
if(w==="kids"){m=L.filter(function(s){return s.f});why="The church marks this one for families."}
else if(w==="candle"){m=L.filter(function(s){return s.c});why="This is the candlelight service."}
else if(w==="spanish"){m=L.filter(function(s){return s.g!=="English"});why="This service is in "+(m[0]?m[0].g:"Spanish")+"."}
else if(w==="late"){m=[L[L.length-1]];why="The latest service of the night."}
else if(w==="home"){m=L.filter(function(s){return s.s});why="Streamed live online. Scroll down to Watch online for the player."}
else{var n=Date.now();m=L.filter(function(s){return dt(s).getTime()+3600000>n}).slice(0,1);why="The next one starting."}
return {m:m,why:why}}
root.querySelectorAll('.cp-who button').forEach(function(b){b.addEventListener('click',function(){
root.querySelectorAll('.cp-who button').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
cards.forEach(function(c){c.classList.remove('rec')});var r=choose(b.dataset.w),m=r.m;rec.hidden=false;
if(!m.length||!m[0]){rec.innerHTML="<p>All of this year's services have finished. Merry Christmas!</p>";cur=null;return}
cur=m[0];curI=D.svc.indexOf(cur);cards[curI].classList.add('rec');
rec.innerHTML='<p class="cp-eye">Best fit</p><h3>'+fmt(cur.t)+(cur.e?' to '+fmt(cur.e):'')+': '+X(cur.n)+'</h3><p>'+X(r.why)+' It '+LB[cur.l]+'.'+(m.length>1?' Also at '+m.slice(1).map(function(s){return fmt(s.t)}).join(', ')+'.':'')+'</p><div class="cp-acts"><button type="button" class="cp-btn p" data-r="ics">Add to calendar</button><a class="cp-link" href="'+X(D.map)+'" target="_blank" rel="noopener">Directions</a><a class="cp-lnk" href="#" data-r="go">See this service</a></div>'})});
if(rec)rec.addEventListener('click',function(e){var t=e.target.closest('[data-r]');if(!t||!cur)return;if(t.dataset.r==="ics")dl('christmas-eve-'+cur.t.replace(':','')+'.ics',ics([cur]));else{e.preventDefault();cards[curI].scrollIntoView({behavior:"smooth",block:"center"})}});
var KEY="cp-ck-"+D.slug,saved={};try{saved=JSON.parse(localStorage.getItem(KEY)||"{}")}catch(e){}
var cks=[].slice.call(root.querySelectorAll('.cp-ck input')),pb=document.getElementById('cp-prog'),pt=document.getElementById('cp-progt');
function prog(){var n=cks.filter(function(c){return c.checked}).length;if(pb)pb.style.width=(100*n/cks.length)+"%";if(pt)pt.textContent=n===cks.length?"All set. Merry Christmas!":n+" of "+cks.length+" ready"}
cks.forEach(function(c,i){c.checked=!!saved[i];c.addEventListener('change',function(){saved[i]=c.checked;try{localStorage.setItem(KEY,JSON.stringify(saved))}catch(e){}prog()})});prog();
var a2=document.getElementById('cp-all2');if(a2)a2.addEventListener('click',function(){var c=document.getElementById('cp-cal');if(c&&c.scrollIntoView){c.scrollIntoView({behavior:'smooth',block:'center'});if(sel)sel.focus({preventScroll:true})}else dl('christmas-eve-services.ics',ics(D.svc))});
var sh=document.createElement('div'),opener=null;sh.className='cp-sheet';sh.hidden=true;sh.setAttribute('role','dialog');sh.setAttribute('aria-modal','true');sh.setAttribute('aria-label','Share this page');
var su=encodeURIComponent(D.url),st='Christmas Eve at '+D.church+' (2026): service times',sx=encodeURIComponent(st),sb=encodeURIComponent(st+' '+D.url);
sh.innerHTML='<div class="cp-sheetb"><div class="cp-sheeth"><b>Share this page</b><button type="button" class="cp-x" aria-label="Close">&times;</button></div><p>Share it with a friend and plan Christmas Eve together.</p><div class="cp-shg">'+(navigator.share?'<button type="button" class="w" data-s="native">Share with your apps</button>':'')+'<button type="button" data-s="copy">Copy link</button><a href="https://wa.me/?text='+sb+'" target="_blank" rel="noopener">WhatsApp</a><a href="https://www.facebook.com/sharer/sharer.php?u='+su+'" target="_blank" rel="noopener">Facebook</a><a href="https://twitter.com/intent/tweet?text='+sx+'&url='+su+'" target="_blank" rel="noopener">X</a><a href="mailto:?subject='+sx+'&body='+sb+'">Email</a><a href="sms:?&body='+sb+'">Text message</a></div></div>';
root.appendChild(sh);
function closeSh(){sh.hidden=true;if(opener)opener.focus()}
sh.addEventListener('click',function(e){if(e.target===sh||e.target.closest('.cp-x'))return closeSh();var t=e.target.closest('[data-s]');if(!t)return;if(t.dataset.s==='native'){navigator.share({title:st,text:st,url:D.url}).then(closeSh).catch(function(){})}else{var done=function(){t.textContent='Link copied';setTimeout(function(){t.textContent='Copy link'},2200)};if(navigator.clipboard)navigator.clipboard.writeText(D.url).then(done);else{var ta=document.createElement('textarea');ta.value=D.url;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');done()}catch(x){}ta.remove()}}});
document.addEventListener('keydown',function(e){if(sh.hidden)return;if(e.key==='Escape')return closeSh();if(e.key==='Tab'){var fs=sh.querySelectorAll('a,button'),f0=fs[0],f1=fs[fs.length-1];if(e.shiftKey&&document.activeElement===f0){e.preventDefault();f1.focus()}else if(!e.shiftKey&&document.activeElement===f1){e.preventDefault();f0.focus()}}});
root.querySelectorAll('.cp-share').forEach(function(b){b.addEventListener('click',function(){opener=b;sh.hidden=false;var f=sh.querySelector('button.w,button[data-s]');if(f)f.focus()})});
root.querySelectorAll('[data-copy]').forEach(function(b){b.addEventListener('click',function(){var o=b.textContent,v=b.dataset.copy,ok=function(){b.textContent='Address copied';setTimeout(function(){b.textContent=o},1800)};if(navigator.clipboard)navigator.clipboard.writeText(v).then(ok)})});
root.querySelectorAll('.cp-dot').forEach(function(d){d.addEventListener('click',function(){var c=cards[+d.dataset.go];cards.forEach(function(x){x.hidden=false;x.classList.remove('rec')});root.querySelectorAll('.cp-chip').forEach(function(x){x.setAttribute('aria-pressed',x.dataset.filter==='all'?'true':'false')});c.classList.add('rec');c.scrollIntoView({behavior:"smooth",block:"center"})})});
root.querySelectorAll('.cp-jump a').forEach(function(a){a.addEventListener('click',function(e){var t=document.getElementById(a.getAttribute('href').slice(1));if(!t)return;e.preventDefault();var dd=t.closest('details');if(dd)dd.open=true;t.scrollIntoView({behavior:"smooth",block:"start"})})});
var secs=[].slice.call(root.querySelectorAll('details.cp-sec'));function setAll(o){secs.forEach(function(d){d.open=o})}
var ex=document.getElementById('cp-exp'),co=document.getElementById('cp-col');if(ex)ex.addEventListener('click',function(){setAll(true)});if(co)co.addEventListener('click',function(){setAll(false)});
var was=[];window.addEventListener('beforeprint',function(){was=secs.map(function(d){return d.open});setAll(true)});window.addEventListener('afterprint',function(){secs.forEach(function(d,i){d.open=was[i]})});
if(location.hash){var t=document.querySelector(location.hash.replace(/[^#\\w-]/g,''));if(t){var dd=t.closest&&t.closest('details.cp-sec');if(dd)dd.open=true}}
var pr=document.getElementById('cp-print');if(pr)pr.addEventListener('click',function(){window.print()});
})();`;

// The short name people use: "Church of the Heavenly Rest" -> "Heavenly Rest". Shared with the city guide.
export const shortName = (n) => {
  const full = String(n || "").replace(/\s*\([^)]*\)/g, "").trim();
  if (/ - /.test(full)) return full.split(/\s+/).filter((w) => /^[A-Z]/.test(w)).map((w) => w[0]).join("");  // a parish of two churches: Saint Augustine - Saint Francis Xavier -> SASFX
  if (/^St\. Bartholomew's/.test(full)) return "St. Bart's";
  const s = full.replace(/^The /, "").replace(/^(Church|Cathedral) of (the )?/, "").replace(/ - .*$/, "").replace(/\s+(Roman Catholic |United Methodist |Presbyterian |Collegiate |Episcopal )?Church\b.*$/, "").replace(/ NYC$/, "").trim();
  return s.length >= 4 && !/^(Christ|First|Saint|St\.)$/.test(s) ? s : full;
};

// The visible breadcrumb is the same trail as the BreadcrumbList: Home > Christmas Eve > United States > state > city guide (> borough) > church,
// so a reader (and a crawler) can walk up the hierarchy and back down. Short labels; the schema keeps the full names.
const CRUMB_SHORT = { "Christmas Eve services": "Christmas Eve" };
function crumbNav(prof) {
  const trail = [{ name: 'Home', path: '/' }].concat(prof.crumbs && prof.crumbs.length ? prof.crumbs : [{ name: prof.city_name, path: prof.city_path }]);
  return '<nav class="cp-crumbs" aria-label="Breadcrumb"><ol>' + trail.map(c => '<li><a href="' + esc(c.path) + '">' + esc(CRUMB_SHORT[c.name] || c.name) + '</a></li>').join('');
}
export function renderChurch(input) {
  const { churchId, prof, ov, ch, checked, assets } = input;
  const city = prof.city_id;
  if (!ov || !ch || !ov.services.length) throw new Error(churchId + ': needs verified services');
  const date = ov.services[0].date;
  // no map position (a page read from its own body, eve-from-page.js): no sunset is claimed anywhere on the page
  const hasGeo = ch.lat != null && ch.lng != null, pg = !!prof.from_page;
  const sun = hasGeo ? sunset(ch.lat, ch.lng, date, prof.tz_hours) : null;
  const svc = ov.services.slice().sort((a, b) => mins(a.time) - mins(b.time)).map(s => Object.assign({}, s, { f: flags(s), l: sun == null ? [mins(s.time) >= 1050 ? 'dark' : 'day', ''] : lightOf(s.time, sun), lang: s.lang || (prof.langs || {})[s.time] || 'English', blurb: (prof.svc_notes || {})[s.time] || null, link: (prof.svc_links || {})[s.time] || null, stream: !!s.online || !!(prof.stream && (prof.stream.services || []).indexOf(s.time) > -1) }));
  const dateLabel = new Date(date + 'T12:00:00Z').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  const checkedLabel = new Date(checked + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  const url = ORIGIN + (prof.base_path || '/churches/') + churchId, cityUrl = ORIGIN + prof.city_path;
  // outside the United States the page's own address line is used as it stands (prof.address_line)
  const addr = prof.address_line || ch.street + ', ' + ch.locality + ', ' + ch.region + ' ' + ch.postal;
  const first = svc[0], last = svc[svc.length - 1];
  const kids = svc.filter(s => s.f.family), candle = svc.filter(s => s.f.candle), spanish = svc.filter(s => s.lang !== 'English');
  const list = a => a.length <= 1 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  const times = [...new Set(svc.map(s => fm(s.time)))];   // two services can share a start time (two rooms, two churches)
  const near = input.near || [];
  const nm = ch.short_name || (ch.name.length > 32 ? shortName(ch.name) : ch.name);
  // City-wide links (trains, hubs) are the same for every church in a city, so each page shows a different one: the pages stay unique and the links spread across the city.
  const seed = [...churchId].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  const rot = (a, n) => (a || []).length ? Array.from({ length: Math.min(n, a.length) }, (_, i) => a[(seed + i) % a.length]) : [];
  // Search head (Dec 7, from Search Console): people search "<church> christmas eve services", "christmas eve mass times",
  // "christmas eve service nyc". So the church name leads, a Catholic church says Mass, and New York City is "NYC".
  const loc = ch.locality ? ch.locality + (ch.region ? ', ' + ch.region : '') : prof.city_name;
  const place = ch.region === 'NY' && /^(New York|New York City|Manhattan)$/i.test(ch.locality || '') ? 'NYC' : ch.region === 'NY' && /^Brooklyn$/i.test(ch.locality || '') ? 'Brooklyn, NY' : loc;
  const isMass = /catholic|orthodox/i.test(prof.tradition || '') || svc.filter(s => /\bmass\b/i.test(s.name)).length * 2 > svc.length;
  const what = isMass ? 'Mass' : 'Services', whatT = isMass ? 'Mass Times' : 'Service Times', whatL = isMass ? 'Mass' : 'service';
  const dn = n => String(n || '').replace(/ - /g, ' & ');   // a parish of two churches: "Saint Augustine & Saint Francis Xavier"
  const saysNY = n => /\bNYC\b|New York/.test(n);
  const has = re => svc.some(s => re.test(s.name + ' ' + (s.tags || []).join(' ')));
  const nmT = [dn(ch.name), dn(ch.name).replace(/\bSaint\b/g, 'St.'), dn(ch.short_name), nm].filter((x, i, a) => x && !/^[A-Z]{4,}$/.test(x) && a.indexOf(x) === i);
  // Title: the longest form that fits in 60 characters (Google shows about 60), never cut mid-word.
  const tCands = [];
  for (const n of nmT) tCands.push(...(saysNY(n) && place === 'NYC' ? [] : [n + ' Christmas Eve ' + whatT + ' 2026, ' + place, n + ' Christmas Eve ' + what + ' 2026, ' + place]), n + ' Christmas Eve ' + whatT + ' 2026', n + ' Christmas Eve ' + what + ' 2026');
  for (const n of nmT) tCands.push(n + ': Christmas Eve 2026');
  const titleText = tCands.find(t => t.length <= 60) || tCands[tCands.length - 1];
  const trad = [has(/midnight mass/i) ? 'Midnight Mass' : '', has(/lessons\s*(and|&)\s*carols/i) ? 'Lessons and Carols' : '', has(/love feast/i) ? 'a love feast' : '', candle.length && !has(/midnight mass/i) ? 'candlelight' : '', kids.length ? 'a family ' + whatL : '', spanish.length ? 'a ' + spanish[0].lang + ' ' + whatL : ''].filter(Boolean);
  // Description: times first, then what kind of evening it is, then streaming and the source, in at most 155 characters.
  const dParts = [nm + ' on Christmas Eve 2026: ' + (svc.length === 1 ? fm(first.time) : list(times)) + '.', trad.length ? (trad.length > 1 ? trad.slice(0, -1).join(', ') + ' and ' + trad[trad.length - 1] : trad[0]).replace(/^./, c => c.toUpperCase()) + '.' : '', svc.some(s => s.stream) ? 'Livestreamed.' : '', 'Times from ' + prof.website_label + ', checked ' + checkedLabel.replace(/, \d{4}$/, '') + '.', (prof.tradition && /^[A-Z]/.test(prof.area || '') && prof.area !== ch.locality ? prof.tradition + ' church ' + (/^(Upper|Lower)/.test(prof.area) ? 'on the ' : /^(East Village|West Village|Financial District|Flatiron)/.test(prof.area) ? 'in the ' : 'in ') + prof.area + '.' : '')];
  let descText = dParts[0];
  for (const x of dParts.slice(1)) if (x && (descText + ' ' + x).length <= 155) descText += ' ' + x;
  const h1Text = 'Christmas Eve ' + what + ' at ' + dn(ch.name) + (saysNY(ch.name) && place === 'NYC' ? '' : ', ' + place) + ' (2026)';
  const mapUrl = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(ch.name + ', ' + addr);
  const clip = (t, n) => { t = String(t || '').replace(/\s+/g, ' ').trim(); return t.length <= n ? t : t.slice(0, n).replace(/\s+\S*$/, '') + '…'; };
  // a service's end: the church's own end time, else one hour (and the calendar says it is an estimate). 11 PM runs past midnight.
  const endOf = s => {
    if (s.end) return { d: s.date, t: s.end, est: false };
    const m = mins(s.time) + 60, hh = x => String(Math.floor(x / 60) % 24).padStart(2, '0') + ':' + String(x % 60).padStart(2, '0');
    if (m < 1440) return { d: s.date, t: hh(m), est: true };
    const nd = new Date(s.date + 'T12:00:00Z'); nd.setUTCDate(nd.getUTCDate() + 1);
    return { d: nd.toISOString().slice(0, 10), t: hh(m), est: true };
  };
  const stamp = (d, t) => d.replace(/-/g, '') + 'T' + t.replace(':', '') + '00';
  // Google Calendar "create event" link, filled in for each service (same pattern as the event cards)
  const gcal = s => { const e = endOf(s); return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent('Christmas Eve: ' + s.name + ' (' + ch.name + ')') + '&dates=' + stamp(s.date, s.time) + '/' + stamp(e.d, e.t) + '&ctz=' + encodeURIComponent(prof.tzid) + '&details=' + encodeURIComponent(s.name + ' at ' + ch.name + ' on ' + dateLabel + '.' + (e.est ? ' The end time is an estimate; the church has not published one.' : '') + '\nConfirm with the church before you go: ' + (prof.church_page || url) + '\nAll the details: ' + url) + '&location=' + encodeURIComponent(ch.name + ', ' + addr); };
  // videos from the database (YouTube data, checked on a stated day)
  const vids = (prof.videos || []).filter(v => v && v.id && v.title && v.seconds > 0);
  const iso8601 = n => { const h = Math.floor(n / 3600), m = Math.floor(n % 3600 / 60), x = n % 60; return 'PT' + (h ? h + 'H' : '') + (m ? m + 'M' : '') + (x || (!h && !m) ? x + 'S' : ''); };
  const durTxt = n => { const h = Math.floor(n / 3600), m = Math.floor(n % 3600 / 60), x = n % 60; return h ? h + ':' + String(m).padStart(2, '0') + ':' + String(x).padStart(2, '0') : m + ':' + String(x).padStart(2, '0'); };
  const KIND = { christmas_eve_service: 'Christmas Eve service', service: 'Church service', sermon: 'Sermon', concert: 'Concert', livestream: 'Livestream', tour: 'Inside the church', other: 'Video' };
  const liveAt = v => { const p = new Intl.DateTimeFormat('en-US', { timeZone: prof.tzid, weekday: 'long', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' }).formatToParts(new Date(v.published)), g = k => (p.find(x => x.type === k) || {}).value; return 'Live ' + g('weekday') + ', ' + g('month') + ' ' + g('day') + ' at ' + g('hour') + ':' + g('minute') + ' ' + g('dayPeriod'); };
  const vmeta = v => v.kind === 'livestream' ? liveAt(v) : KIND[v.kind] + (v.year ? ', Christmas ' + v.year : '') + ' · ' + durTxt(v.seconds);
  const ytThumb = id => 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg';
  const AD_ATTR = { c: 'ca-pub-9969492367151468', s: '8923300643', k: '-hh+z+68-1u-8p' };

  const faq = [
    [isMass ? 'What time is Christmas Eve Mass at ' + nm + ' in 2026?' : 'What time are ' + poss(nm) + ' Christmas Eve services in 2026?', (svc.length === 1 ? 'Just one, at ' + fm(first.time) : (svc.length === 2 ? 'Two' : 'There are ' + svc.length) + ': ' + list(times)) + '.'],
    ...kids.filter(s => s !== first || svc.length > 1).slice(0, 2).map(s => ['When is ' + s.name + ' at ' + nm + '?', fm(s.time) + ' on Christmas Eve. ' + (s.blurb || nm + ' marks it as the service for families with children.')]),
    ...candle.filter(s => kids.indexOf(s) < 0).slice(0, 1).map(s => ['When is ' + s.name + ' at ' + nm + '?', fm(s.time) + ' on Christmas Eve, by candlelight. ' + (s.blurb || '')]),
    ...spanish.slice(0, 1).map(s => ['When is ' + poss(nm) + ' ' + s.lang + ' service on Christmas Eve?', s.name + ' at ' + fm(s.time) + '.']),
    svc.length > 1 && kids.indexOf(last) < 0 && candle.indexOf(last) < 0 ? ['What is ' + poss(nm) + ' last service of the night?', last.name + ', ' + fm(last.time) + '.'] : null,
    ['Where is ' + ch.name + '?', addr + (prof.area && !addr.includes(prof.area) ? ', in ' + prof.area : '') + '.'],
    ...(prof.faq_extra || [])
  ].filter((q, i, all) => q && all.findIndex(o => o && o[0] === q[0]) === i).map(q => [q[0], q[1].trim()]);

  // ---------- schema ----------
  // One image for search and sharing: a still from the church's own video when it has one, else Rally's title art.
  const vid0 = vids.find(v => v.kind !== 'livestream') || vids[0];
  const pageImg = vid0 ? 'https://i.ytimg.com/vi/' + vid0.id + '/hqdefault.jpg' : IMG.title.src.replace('%W', 1200);
  const imgNode = { '@type': 'ImageObject', url: pageImg, ...(vid0 ? { width: 480, height: 360, caption: vid0.title } : { width: 1200, height: 1200, caption: 'Rally the corgi, from the picture book Rally Takes the Train' }) };
  const orgId = url + '#church';
  const church = { '@type': 'Church', '@id': orgId, name: ch.name, url: prof.church_page, image: pageImg, ...(ch.phone ? { telephone: ch.phone } : {}), address: { '@type': 'PostalAddress', ...(ch.street && ch.street !== addr && ch.street !== ch.locality ? { streetAddress: ch.street } : {}), addressLocality: ch.locality, ...(ch.region ? { addressRegion: ch.region } : {}), ...(ch.postal ? { postalCode: ch.postal } : {}), addressCountry: prof.country || 'US' }, ...(hasGeo ? { geo: { '@type': 'GeoCoordinates', latitude: ch.lat, longitude: ch.lng } } : {}), knowsLanguage: prof.languages, event: [] };
  const events = svc.map(s => {
    const node = { '@type': 'Event', '@id': cityUrl + '#svc-' + churchId + '-' + s.date.slice(5) + '-' + s.time.replace(':', ''), name: 'Christmas Eve ' + s.name + ', ' + ch.name, startDate: s.date + 'T' + s.time + ':00' + prof.tz_offset };
    if (s.end) node.endDate = s.date + 'T' + s.end + ':00' + prof.tz_offset;
    node.eventStatus = 'https://schema.org/EventScheduled'; node.eventAttendanceMode = s.stream ? 'https://schema.org/MixedEventAttendanceMode' : 'https://schema.org/OfflineEventAttendanceMode';
    node.description = s.name + ' at ' + ch.name + ', ' + addr + '. ' + dateLabel + ' at ' + fm(s.time) + ' ' + prof.tz_label + '. Time confirmed on the church\'s own page ' + checkedLabel + '; check with the church before you go.';
    node.location = s.stream ? [{ '@type': 'Church', name: ch.name, address: church.address, geo: church.geo }, { '@type': 'VirtualLocation', url: prof.stream.channel_url }] : { '@type': 'Church', name: ch.name, address: church.address, geo: church.geo };
    if (s.link) node.sameAs = s.link;
    node.organizer = { '@type': 'Church', name: ch.name, url: prof.church_page };
    node.performer = { '@type': 'PerformingGroup', name: ch.name };
    node.image = [pageImg];
    node.url = url; node.inLanguage = s.lang === 'Spanish' ? 'es' : 'en';
    node.about = { '@type': 'Thing', name: 'Christmas Eve service' };
    node.isPartOf = { '@id': cityUrl + '#page' };
    return node;
  });
  church.event = events.map(e => ({ '@id': e['@id'] }));
  const videoNodes = vids.map(v => ({ '@type': 'VideoObject', '@id': url + '#video-' + v.id, name: v.title, description: v.description || v.title, thumbnailUrl: [ytThumb(v.id)], uploadDate: v.published, duration: iso8601(v.seconds), embedUrl: 'https://www.youtube.com/embed/' + v.id, inLanguage: 'en', publisher: v.by ? { '@type': 'Organization', name: v.by } : { '@id': orgId }, about: { '@id': orgId }, isPartOf: { '@id': url + '#page' }, potentialAction: { '@type': 'WatchAction', target: 'https://www.youtube.com/watch?v=' + v.id }, ...(v.kind === 'livestream' ? { publication: { '@type': 'BroadcastEvent', isLiveBroadcast: true, startDate: v.published, endDate: new Date(new Date(v.published).getTime() + v.seconds * 1000).toISOString() } } : {}) }));
  const graph = [
    { '@type': 'WebPage', '@id': url + '#page', url, name: titleText, description: descText, inLanguage: 'en', primaryImageOfPage: imgNode, image: pageImg, dateModified: checked, lastReviewed: checked, relatedLink: [].concat(prof.nearby_events || [], prof.trains || [], prof.hubs || []).map(x => ORIGIN + x.url), about: { '@id': orgId }, breadcrumb: { '@id': url + '#crumbs' }, video: videoNodes.map(v => ({ '@id': v['@id'] })), isPartOf: { '@type': 'WebSite', name: 'Rally Takes the Train', url: ORIGIN } },
    { '@type': 'BreadcrumbList', '@id': url + '#crumbs', itemListElement: [['Home', ORIGIN + '/']].concat((prof.crumbs && prof.crumbs.length ? prof.crumbs : [{ name: 'Christmas Eve services', path: '/christmas-eve-services-near-me' }, { name: prof.city_name, path: prof.city_path }]).map(c => [c.name, ORIGIN + c.path]), [[ch.name, url]]).map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x[0], item: x[1] })) },
    church, ...events, ...videoNodes,
    { '@type': 'FAQPage', '@id': url + '#faq', mainEntity: faq.map(q => ({ '@type': 'Question', name: q[0], acceptedAnswer: { '@type': 'Answer', text: q[1] } })) }
  ];
  const ld = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');

  // ---------- html ----------
  const tag = (c, t) => '<span class="cp-tag ' + c + '">' + t + '</span>';
  const cards = svc.map((s, i) => {
    const tags = [s.l[1] ? tag('l-' + s.l[0], s.l[1]) : '', s.f.family ? tag('t-fam', 'Families') : '', s.f.candle ? tag('t-can', 'Candlelight') : '', s.lang !== 'English' ? tag('t-lang', s.lang) : '', s.stream ? tag('t-live', 'Streamed') : '', s.f.comm && !s.f.candle ? tag('t-com', 'Communion') : ''].join('');
    return '<li class="cp-card L-' + s.l[0] + '" data-i="' + i + '" data-f="' + [s.f.family ? 'family' : '', s.f.candle ? 'candle' : '', s.lang !== 'English' ? 'spanish' : '', mins(s.time) >= 21 * 60 ? 'late' : ''].join(' ').trim() + '"><div class="cp-when"><time datetime="' + s.date + 'T' + s.time + ':00' + prof.tz_offset + '">' + fm(s.time) + '</time>' + (s.end ? '<em>to ' + fm(s.end) + '</em>' : '') + '<span>' + prof.tz_label.replace(' Time', '') + '</span></div><div class="cp-what"><h3>' + esc(s.name) + '</h3>' +
      (s.blurb ? '<p>' + esc(s.blurb) + '</p>' : '') + (s.note && !s.blurb ? '<p>' + esc(s.note) + '</p>' : '') + '<div class="cp-acts"><a class="cp-btn p" href="' + esc(gcal(s)) + '" target="_blank" rel="noopener" aria-label="Add to Google Calendar">Google</a><button type="button" class="cp-btn" data-ics="' + i + '" aria-label="Add to Apple or Outlook calendar">Apple</button>' + (s.link ? '<a class="cp-lnk" href="' + esc(s.link) + '" target="_blank" rel="noopener">' + esc(s.name) + ' on ' + esc(prof.website_label) + '</a>' : '') + '</div><div class="cp-tags">' + tags + '</div></div></li>';
  }).join('');
  const chips = [['all', 'All ' + svc.length], kids.length ? ['family', 'With kids'] : null, candle.length ? ['candle', 'Candlelight'] : null, spanish.length ? ['spanish', 'En español'] : null, svc.some(s => mins(s.time) >= 21 * 60) ? ['late', 'Late night'] : null].filter(Boolean)
    .map((c, i) => '<button type="button" class="cp-chip" data-filter="' + c[0] + '" aria-pressed="' + (i === 0 ? 'true' : 'false') + '">' + c[1] + '</button>').join('');
  const also = (prof.also || []).map(a => '<li><b>' + esc(a.when) + '</b><span>' + (a.url ? '<a href="' + esc(a.url) + '" target="_blank" rel="noopener">' + esc(a.what) + '</a>' : esc(a.what)) + (a.where || a.note ? ' <i>' + (a.where ? 'at ' + esc(a.where) : '') + (a.where && a.note ? ' · ' : '') + esc(a.note || '') + '</i>' : '') + '</span></li>').join('');
  const nearHtml = near.map(n => '<li><a href="' + (n.page || '#') + '"' + (n.page ? '' : ' aria-disabled="true"') + '><b>' + esc(shortName(n.name)) + '</b>' + (pg && n.times && n.times.length ? '<span>' + esc(n.times.join(' · ')) + '</span>' : '') + (n.km == null ? '' : '<i>' + (/^(US|GB)$/.test(prof.country || 'US') ? miles(n.km).toFixed(1) + ' mi' : n.km.toFixed(1) + ' km') + '</i>') + '</a></li>').join('');
  const faqHtml = faq.map(q => '<details open><summary>' + esc(q[0]) + '</summary><p>' + esc(q[1]) + '</p></details>').join('');
  const liveVid = vids.find(v => v.kind === 'livestream');
  const emb = prof.embed && prof.embed.src ? prof.embed : null;
  const data = { ad: AD_ATTR, live: { ch: prof.stream && prof.stream.channel_id && /youtube\.com|youtu\.be/.test(prof.stream.channel_url || 'youtube.com') ? prof.stream.channel_id : '', v: liveVid ? liveVid.id : '', vs: liveVid ? liveVid.published : '', vn: liveVid ? liveVid.seconds : 0, l: vids.filter(v => v.kind === 'livestream').map(v => ({ v: v.id, s: v.published, n: v.seconds })), e: emb && emb.live ? emb.src : '', alt: prof.stream ? (prof.stream.videos_url || prof.stream.channel_url || '') : '' }, svc: svc.map(s => ({ d: s.date, t: s.time, e: endOf(s).t, x: endOf(s).d, ee: endOf(s).est ? 1 : 0, n: s.name, f: s.f.family ? 1 : 0, c: s.f.candle ? 1 : 0, g: s.lang, s: s.stream ? 1 : 0, l: s.l[0] })), map: mapUrl, url, slug: churchId, off: prof.tz_offset, church: ch.name, addr, sun, tz: prof.tz_label, tzid: prof.tzid };

  const sunLabel = sun == null ? '' : fm(String(Math.floor(sun / 60)).padStart(2, '0') + ':' + String(sun % 60).padStart(2, '0'));
  const alt = { title: 'Watercolor portrait of Rally the corgi from the picture book Rally Takes the Train', p5: 'Watercolor illustration of Rally the corgi trotting down the aisle of a red train', cover: 'Cover of the picture book Rally Takes the Train, a corgi peeking out of a red train window' };
  // every section starts open (Dec 24 2026): folded, they put 95px of page between two ads, and Mediavine fills by the length of the page
  const sec = (id, title, inner, lead, tease) => '<details class="cp-sec" open><summary><div class="cp-sh"><h2 id="' + id + '">' + esc(title) + '</h2>' + (tease ? '<p class="cp-tease">' + esc(tease) + '</p>' : '') + '</div></summary>' + (lead ? '<p class="cp-lead">' + esc(lead) + '</p>' : '') + inner + '</details>';
  const cite = o => { const l = o ? [o.source].concat(o.sources || []).filter(x => x && x.url) : []; return l.length ? '<p class="cp-cite">From ' + l.map(x => '<a href="' + esc(x.url) + '" target="_blank" rel="noopener">' + esc(x.label) + '</a>').join(', ') + '.</p>' : ''; };
  const story = prof.story ? sec('cp-s', prof.story.title, '<div class="cp-story">' + para(prof.story.paras) + cite(prof.story) + '</div>', '', clip((prof.story.paras || [])[0], 125)) : '';
  const know = (prof.know || []).length ? sec('cp-k', 'Before you go', '<div class="cp-two">' + prof.know.map(k => '<div class="cp-box"><h3>' + esc(k.h) + '</h3><p>' + esc(k.p) + '</p></div>').join('') + '</div>', '', prof.know.map(k => k.h).join(' · ')) : '';
  const fam = prof.families ? sec('cp-fa', /^For families with children$/i.test(prof.families.title || '') ? 'Children at ' + nm + ' on Christmas Eve' : prof.families.title, '<div class="cp-story">' + para(prof.families.paras) + '<p class="cp-links" style="margin-top:14px">' + (prof.families.links || []).map(l => '<a class="cp-link" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + '</a>').join('') + '</p></div>', '', clip((prof.families.paras || [])[0], 125)) : '';
  // what the church's own page adds (parking, seating, childcare), and how to reach it: only for pages read from their own body
  const ct = prof.contact || {}, SOC = u => /youtu/.test(u) ? 'YouTube' : /facebook/.test(u) ? 'Facebook' : /instagram/.test(u) ? 'Instagram' : /tiktok/.test(u) ? 'TikTok' : /(twitter|\/\/(www\.)?x)\.com/.test(u) ? 'X' : '';
  const NOTES = (prof.notes || []).length ? sec('cp-no', 'What ' + nm + ' says about Christmas Eve', '<ul class="cp-notes">' + prof.notes.map(t => '<li>' + esc(t) + '</li>').join('') + '</ul>', '', clip(prof.notes[0], 110)) : '';
  const CONTACT = ct.phone || ct.email || (ct.social || []).length ? '<div class="cp-box"><h3>Contact ' + esc(nm) + '</h3>' + (ct.phone ? '<p><a href="tel:' + esc(ct.phone.replace(/[^0-9+]/g, '')) + '">' + esc(ct.phone) + '</a></p>' : '') + (ct.email ? '<p><a href="mailto:' + esc(ct.email) + '">' + esc(ct.email) + '</a></p>' : '') + ((ct.social || []).some(SOC) ? '<p>' + ct.social.filter(SOC).map(u => '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + SOC(u) + '</a>').join(' · ') + '</p>' : '') + '</div>' : '';
  // recorded videos lead; a church with only scheduled broadcasts lists those
  const recorded = vids.filter(v => v.kind !== 'livestream'), eveLive = vids.filter(v => v.kind === 'livestream' && Math.abs(new Date(v.published) - new Date(date + 'T18:00:00' + prof.tz_offset)) < 43200000), replays = recorded.length ? recorded.concat(svc.some(s => s.stream) ? [] : eveLive) : vids;
  const feat = replays[0] || vids[0], ytCh = prof.stream && /youtube\.com|youtu\.be/.test(prof.stream.channel_url || '');
  const subUrl = prof.stream ? (ytCh ? prof.stream.channel_url + (prof.stream.channel_url.indexOf('?') > -1 ? '&' : '?') + 'sub_confirmation=1' : prof.stream.channel_id ? 'https://www.youtube.com/channel/' + prof.stream.channel_id + '?sub_confirmation=1' : '') : '';
  const chName = prof.stream && prof.stream.channel_name || ch.name;
  const vdate = v => new Date(v.published.slice(0, 10) + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  // a church that does not post on YouTube: its own player (BoxCast) plays in place, or its own audio
  const embPlayer = !feat && emb ? (emb.kind === 'audio'
    ? '<div class="cp-vid"><div class="cp-aud"><b>' + esc(emb.title) + '</b><audio controls preload="none" src="' + esc(emb.src) + '"></audio></div><p class="cp-vnote">' + esc(emb.note || '') + '</p></div>'
    : '<div class="cp-vid"><div class="cp-player" id="cp-player"><div class="cp-pf" id="cp-pf"><button type="button" class="cp-play" id="cp-play" data-src="' + esc(emb.src) + '" data-t="' + esc(emb.title) + '"><span class="cp-tri" aria-hidden="true"></span><span class="cp-vh">Play: </span><b>' + esc(emb.title) + '</b><i>' + esc(emb.label || 'Plays right here.') + '</i></button></div></div><p class="cp-vnote" id="cp-vnote">' + esc(emb.note || '') + '</p><div class="cp-vad" id="cp-vad" hidden></div></div>') : '';
  const player = feat ? '<div class="cp-vid"><div class="cp-player" id="cp-player"><div class="cp-pf" id="cp-pf"><button type="button" class="cp-play" id="cp-play" data-id="' + esc(feat.id) + '" data-t="' + esc(feat.title) + '" style="background:linear-gradient(rgba(20,72,42,.5),rgba(20,72,42,.78)),url(' + ytThumb(feat.id) + ') center/cover"><span class="cp-tri" aria-hidden="true"></span><span class="cp-vh">Play: </span><b>' + esc(clip(feat.title, 80)) + '</b><i>' + esc(feat.kind === 'livestream' ? liveAt(feat) : durTxt(feat.seconds) + ' · ' + vdate(feat)) + '</i></button></div></div>' + '<p class="cp-vnote" id="cp-vnote">' + esc(feat.note) + '</p><div class="cp-vad" id="cp-vad" hidden></div>' + (replays.length > 1 ? '<ul class="cp-vlist" aria-label="More videos from ' + esc(chName) + '">' + replays.map(v => '<li><button type="button" class="cp-vi" data-id="' + esc(v.id) + '" data-t="' + esc(v.title) + '" data-n="' + esc(v.note) + '"><img src="' + ytThumb(v.id) + '" width="120" height="68" alt="" loading="lazy" decoding="async"><span><b>' + esc(clip(v.title, 90)) + '</b>' + esc(vmeta(v) + (v.kind === 'livestream' ? '' : ' · ' + vdate(v))) + '</span></button></li>').join('') + '</ul>' : '') + '</div>' : '';
  const streamed = svc.filter(s => s.stream), nm1 = ch.short_name || ch.name;
  const D_live_here = !!(data.live.ch || data.live.v || data.live.e);
  const wDefault = streamed.length
    ? esc(nm1) + ' streams ' + list(streamed.map(s => fm(s.time))) + '.<small>' + (feat ? (D_live_here ? 'At ' + fm(streamed[0].time) + ', press play to join ' + esc(nm1) + ' live.' : 'At service time, use the ' + (/facebook\.com/.test((prof.stream || {}).channel_url || '') ? 'Facebook' : 'church\'s') + ' link below to watch live.') + '' : emb && emb.kind !== 'audio' ? 'Press play at service time to watch live right here, on the church\'s own player.' : 'Use the button below at service time.') + '</small>'
    : eveLive.length ? esc(nm1) + ' has scheduled a Christmas Eve livestream.<small>' + esc(eveLive.map(liveAt).join('. ')) + '. Press play then to watch right here.</small>'
    : (feat ? 'Watch ' + (feat.kind === 'christmas_eve_service' && feat.year ? 'the ' + feat.year + ' Christmas Eve service' : feat.kind === 'concert' ? 'Christmas music' : feat.kind === 'sermon' ? 'a sermon' : feat.kind === 'tour' ? 'a visit' : 'a past service') + (feat.kind === 'tour' ? ' to ' : ' from ') + esc(nm1) + '.<small>' + (pg ? 'We have not seen a 2026 Christmas Eve livestream listed yet' + (ytCh ? ', so check the channel below on the day.' : '.') : esc(nm1) + ' has not said yet whether it will stream this year.') + '</small>' : emb ? esc(emb.status || ('Watch ' + nm1 + ' online.')) : 'Follow ' + esc(nm1) + ' online.');
  const watchSec = (prof.stream || feat || emb) ? '<section class="cp-watch" aria-labelledby="cp-w"><div class="cp-wh"><h2 id="cp-w" tabindex="-1">Watch Christmas Eve at ' + esc(nm1) + '</h2><span class="cp-live" id="cp-live" hidden>Live now</span></div><p class="cp-wstat" id="cp-wstat" role="status">' + wDefault + '</p>' + (player || embPlayer) +
    '<div class="cp-wacts">' + (streamed.length ? '<a class="cp-btn p" id="cp-remind" href="' + esc(gcal(streamed[0])) + '" target="_blank" rel="noopener">Remind me at ' + fm(streamed[0].time) + '</a>' : '') + (subUrl ? '<a class="cp-link' + (streamed.length ? '' : ' p') + '" href="' + esc(subUrl) + '" target="_blank" rel="noopener">Subscribe to ' + esc(chName) + '</a>' : prof.stream ? '<a class="cp-link p" href="' + esc(prof.stream.channel_url) + '" target="_blank" rel="noopener">' + (/facebook\.com/.test(prof.stream.channel_url) ? 'Watch on Facebook' : 'Watch online') + '</a>' : '') + (prof.stream && prof.stream.videos_url && prof.stream.videos_url !== prof.stream.channel_url ? '<a class="cp-link" href="' + esc(prof.stream.videos_url) + '" target="_blank" rel="noopener">' + esc(prof.stream.videos_label || 'Worship videos on the church site') + '</a>' : '') + '</div>' +
    ((prof.stream && (prof.stream.basis || prof.stream.regular)) ? '<p class="cp-wsrc">' + esc(((prof.stream.basis || '') + ' ' + (prof.stream.regular || '')).trim()) + '</p>' : '') + '</section>' : '';
  const who = [['soon', 'Next one'], kids.length ? ['kids', 'Little kids · ' + fm(kids[0].time)] : null, candle.length ? ['candle', 'Candlelight · ' + fm(candle[0].time)] : null, spanish.length ? ['spanish', 'En español · ' + fm(spanish[0].time)] : null, ].filter(Boolean);
  const PICK = '<div class="cp-find"><p class="cp-eye">' + (svc.length > 1 ? svc.length + (isMass ? ' Masses at ' : ' services at ') + esc(nm) : esc(nm)) + '</p><h3>Who is coming with you?</h3><div class="cp-who" role="group" aria-label="Who is coming">' + who.map(w => '<button type="button" data-w="' + w[0] + '" aria-pressed="false">' + w[1] + '</button>').join('') + '</div><div id="cp-rec" class="cp-rec" aria-live="polite" hidden></div></div>';
  // The checklist is built only from this church's own confirmed details, so every item is true for this page.
  const ckItems = [...(prof.ready || []), candle.length ? list([...new Set(candle.map(s => s.name))]) + ' at ' + list([...new Set(candle.map(s => fm(s.time)))]) + ' is by candlelight, so come early for a seat' : null, 'Before you leave, look at ' + prof.website_label + ' for any change from ' + nm, (prof.stream && prof.stream.channel_url) ? 'If you stay home: watch with ' + (prof.stream.channel_name || nm) + ' online' : null].filter(Boolean);
  const MAGIC = sec('cp-m', 'Before Christmas Eve at ' + nm, '<div class="cp-box"><div class="cp-prog"><i id="cp-prog"></i></div><p class="cp-progt" id="cp-progt"></p><ul class="cp-ck">' + ckItems.map(t => '<li><label><input type="checkbox"><span>' + esc(t) + '</span></label></li>').join('') + '</ul></div>', '', clip(ckItems[0], 70));
  const appleUrl = 'https://maps.apple.com/?daddr=' + encodeURIComponent(ch.name + ', ' + addr), transitUrl = mapUrl + '&travelmode=transit';
  const GET = sec('cp-p', 'Getting to ' + nm, '<div class="cp-two"><div class="cp-box"><h3>' + esc(ch.street) + '</h3>' + (ch.street === addr ? '' : '<p>' + esc(addr) + '</p>') + (prof.transit ? '<p>' + esc(prof.transit) + '</p>' : '') + '<p class="cp-links" style="margin-top:12px"><a class="cp-link p" href="' + esc(mapUrl) + '" target="_blank" rel="noopener">Directions to ' + esc(nm) + '</a><a class="cp-link" href="' + esc(transitUrl) + '" target="_blank" rel="noopener">Transit</a><a class="cp-link" href="' + esc(appleUrl) + '" target="_blank" rel="noopener">Apple Maps</a></p>' + (prof.train_tip ? '<p>' + esc(prof.train_tip) + '</p>' : '') + '</div>' + (prof.stream || !prof.watch ? '' : '<div class="cp-box"><h3>Watching from home?</h3><p>' + esc(prof.watch.note) + '</p><p><a href="' + esc(prof.watch.url) + '" target="_blank" rel="noopener">' + esc(prof.watch.label) + '</a></p></div>') + CONTACT + '</div><p class="cp-links" style="margin-top:12px"><a class="cp-link" href="/update-christmas-eve-service?city=' + esc(city) + '">Spotted a change at ' + esc(nm) + '? Tell us</a></p>', '', ch.street + (prof.area ? ', ' + prof.area : ''));
  const BAR = '<nav class="cp-bar" aria-label="Quick actions">' + ((prof.stream || feat || emb) ? '<button type="button" id="cp-barw" class="w">Watch</button>' : '') + '<a href="' + esc(mapUrl) + '" target="_blank" rel="noopener">Directions</a><button type="button" id="cp-all2">Calendar</button><button type="button" class="cp-share">Share</button></nav>';
  const evCards = (prof.nearby_events || []).map(e => '<li><a href="' + esc(e.url) + '"><span class="cp-pill">' + esc(e.tag) + '</span><b>' + esc(e.title) + '</b><i>' + esc(e.when) + '</i><span>' + esc(e.miles != null ? (e.miles < 0.35 ? 'A few minutes on foot from ' + nm : 'About ' + e.miles + (e.miles === 1 ? ' mile' : ' miles') + ' from ' + nm) : e.note) + '</span></a></li>').join('');
  const trCards = rot(prof.trains, 1).map(e => '<li><a href="' + esc(e.url) + '"><span class="cp-pill t">Train</span><b>' + esc(e.title) + '</b></a></li>').join('');
  const hubBtns = rot(prof.hubs, 1).map(h => '<a class="cp-link" href="' + esc(h.url) + '">' + esc(h.label) + '</a>').join('');
  const MORE = (evCards || trCards) ? sec('cp-e', 'Near ' + nm + ' this Christmas', '<div class="cp-two cp-more">' + (evCards ? '<div><ul class="cp-near cp-evl">' + evCards + '</ul></div>' : '') + (trCards ? '<div><ul class="cp-near cp-evl">' + trCards + '</ul></div>' : '') + '</div><p class="cp-links" style="margin-top:14px">' + hubBtns + '</p>', '', 'Around ' + (prof.area || ch.locality)) : '';
  const t0 = Math.floor((mins(first.time) - 60) / 60) * 60, pct = m => Math.max(0, Math.min(100, (m - t0) / (1440 - t0) * 100)), sp = pct(sun == null ? 1020 : sun);
  let prevX = -99, lo = 0;
  const dots = svc.map((s, i) => { const x = pct(mins(s.time)); lo = (x - prevX < 11) ? 1 - lo : 0; prevX = x; return '<button type="button" class="cp-dot' + (lo ? ' alt' : '') + '" style="left:' + x.toFixed(1) + '%" data-go="' + i + '" aria-label="Go to the ' + fm(s.time).replace(':00 ', ' ') + ' service"><span>' + fm(s.time).replace(':00 ', ' ').replace(' ', '&nbsp;') + '</span></button>'; }).join('');
  const ticks = []; for (let m = Math.ceil(t0 / 180) * 180; m < 1440; m += 180) ticks.push('<i style="left:' + pct(m).toFixed(1) + '%"></i>');
  const TL = '<div class="cp-tl" role="group" aria-label="Services along the evening' + (sun == null ? '' : ', with sunset') + '"><div class="cp-bar2" style="background:linear-gradient(90deg,#f7d98a 0,#f7d98a ' + Math.max(0, sp - 7).toFixed(1) + '%,#e8895a ' + sp.toFixed(1) + '%,#3b4a8f ' + Math.min(100, sp + 9).toFixed(1) + '%,#1d2757 100%)"></div>' + ticks.join('') + (sun == null ? '' : '<span class="cp-sunm" style="left:' + sp.toFixed(1) + '%" aria-label="Sunset ' + sunLabel + '">☀</span>') + dots + '</div><p class="cp-tlnote"></p>';
  const jumps = [['cp-t', 'Times'], (prof.stream || vids.length || emb) ? ['cp-w', 'Watch'] : null, prof.families ? ['cp-fa', 'Kids'] : null, ['cp-p', 'Directions'], ['cp-f', 'FAQ']].filter(Boolean);
  const JUMP = '<nav class="cp-jump" aria-label="On this page">' + jumps.map(j => '<a href="#' + j[0] + '">' + j[1] + '</a>').join('') + '</nav>';
  // Mediavine slots (Dec 21 2026, Matt: at least 5 on every Christmas Eve church page). They sit between sections, never in a card or
  // a closed section, and take no room until Mediavine fills them. At least five on every page: docs/mediavine.md
  const AD = MV_SLOT;
  const block = '<script type="application/ld+json">' + ld + '</script>' +
    (assets && assets.css ? '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="stylesheet" href="' + FONTS_URL + '"><link rel="stylesheet" href="' + assets.css + '">' : '<style>' + CHURCH_CSS + '</style>') +
    '<div class="cp mv-dual-edge" id="c3v2"><div class="cp-next" id="cp-next" role="status" aria-live="polite">Next service: <b>' + fm(svc[0].time) + '</b></div>' +
    '<header class="cp-hero"><div>' + crumbNav(prof) + '<li><span aria-current="page">' + esc(ch.short_name || ch.name) + '</span></li></ol></nav>' +
    '<p class="cp-eye" style="margin-top:14px">' + esc(new Date(date + 'T12:00:00Z').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })) + (prof.tradition ? ' · ' + esc(prof.tradition) : '') + ' · ' + esc(prof.area) + '</p><p class="cp-h1 cp-vh" aria-hidden="true">' + esc(h1Text) + '</p><p class="cp-sub">' + esc(addr) + '</p>' +
    '<p class="cp-answer"><b>' + svc.length + (isMass ? (svc.length > 1 ? ' Masses' : ' Mass') : svc.length > 1 ? ' services' : ' service') + '</b> on ' + esc(dateLabel) + ': <b>' + esc(list(times)) + '</b> ' + esc(prof.tz_label) + '. ' +
    (kids.length ? 'Families: ' + esc(list(kids.map(s => fm(s.time)))) + '. ' : '') + (candle.length ? 'Candlelight: ' + esc(list(candle.map(s => fm(s.time)))) + '.' : '') + '</p>' +
    '<p class="cp-verify">Times from ' + esc(prof.website_label) + ', checked ' + esc(checkedLabel) + '</p>' +
    '<div class="cp-cta"><a class="cp-link p" href="' + esc(mapUrl) + '" target="_blank" rel="noopener">Get directions</a><div class="cp-cal" id="cp-cal">' + (svc.length > 1 ? '<label for="cp-calsel">Add a ' + esc(nm) + ' service to your calendar</label><select id="cp-calsel">' + svc.map((s, i) => '<option value="' + i + '">' + fm(s.time) + '</option>').join('') + '</select>' : '<label>Add the ' + fm(svc[0].time) + ' service to your calendar</label>') + '<a class="cp-btn p" id="cp-gcal" href="' + esc(gcal(svc[0])) + '" target="_blank" rel="noopener">Google Calendar</a><button type="button" class="cp-btn" id="cp-all">Apple/Outlook</button>' + (svc.length > 1 ? '<button type="button" class="cp-btn" id="cp-allics">All ' + svc.length + '</button>' : '') + '</div><a class="cp-link" href="' + esc(prof.church_page) + '" target="_blank" rel="noopener">' + esc(poss(nm)) + ' Christmas page</a><button type="button" class="cp-btn cp-share">Share</button></div></div>' +
    '<div class="cp-art">' + img('title', 500, alt.title, '', false) + '</div></header>' +
    watchSec + (watchSec ? AD : '') + JUMP + '<div class="cp-main">' + sec('cp-t', (svc.length > 1 ? svc.length + (isMass ? ' Masses' : ' services') : isMass ? 'One Mass' : 'One service') + ' at ' + nm, (pg && svc.length < 2 ? '' : PICK + '<h3 class="cp-h3">' + esc(poss(nm)) + ' evening</h3>' + TL + '<div class="cp-chips" role="group" aria-label="Filter services">' + chips + '</div>') + '<ol class="cp-list">' + cards + '</ol>', '', '', true) +
    AD + (story ? story + AD : '') + (fam || know || NOTES ? fam + know + NOTES + AD : '') + MAGIC + AD + GET + AD + MORE +
    (also ? sec('cp-a', 'More Christmas at ' + ch.name, '<ul class="cp-also">' + also + '</ul>', 'From ' + esc(prof.website_label) + '.', clip((prof.also || [])[0] && prof.also[0].what, 70)) : '') +
    (nearHtml ? sec('cp-n', 'Churches near ' + nm, '<ul class="cp-near">' + nearHtml + '</ul><p class="cp-links" style="margin-top:12px"><a class="cp-link" href="' + prof.city_path + '">' + esc(prof.city_name) + ' Christmas Eve guide</a>' + (prof.tradition_path ? '<a class="cp-link" href="' + prof.tradition_path + '">' + esc(prof.tradition) + ' services in ' + esc(prof.city_name) + '</a>' : '') + '</p>', '', near.every(n => n.km != null) ? near.length + ' within ' + (/^(US|GB)$/.test(prof.country || 'US') ? miles(Math.max(...near.map(n => n.km))).toFixed(1) + ' mi' : Math.max(...near.map(n => n.km)).toFixed(1) + ' km') : near.length + ' with 2026 times') : pg ? '<p class="cp-links" style="margin:22px 0 0"><a class="cp-link" href="' + prof.city_path + '">' + esc(prof.city_name) + ' Christmas Eve guide</a></p>' : '') +
    AD +
    sec('cp-f', nm + ' on Christmas Eve: your questions', faqHtml + '<p class="cp-src">Every time here is from ' + esc(prof.website_label) + ', ' + esc(poss(nm)) + ' own site, checked ' + esc(checkedLabel) + '.</p>', '', clip(faq[faq.length - 1][0], 80)) + AD + '</div>' +
    BAR + '<p class="cp-fine">Rally lists ' + esc(nm) + ' for free and endorses no church.</p></div>' +
    '<script type="application/json" id="cp-data">' + JSON.stringify(data).replace(/</g, '\\u003c') + '</script>' + (assets && assets.js ? '<script defer src="' + assets.js + '"></' + 'script>' : '<script>' + CHURCH_JS + '</' + 'script>');
  const page = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + esc(titleText) + '</title><meta name="description" content="' + esc(descText) + '"><link rel="canonical" href="' + url + '"><link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Nunito:wght@400;700;800&display=swap" rel="stylesheet"></head><body style="margin:0;background:#fbf5ea">' + block + '</body></html>';
  const head = { title: titleText, description: descText, canonical: url, jsonld: ld, image: pageImg };
  return { page, block, head, svc: svc.length, h1: h1Text };
}

export { fm, esc, mins, hav, miles, ORIGIN };

// A church on the site that has not posted this year's Christmas Eve times. Same design, honest about what is not known,
// and useful anyway: where it is, its own story, and the nearest churches whose times are confirmed. Always served noindex
// (churchLayer), so a thin page never reaches search; it becomes a full page the day its times go into the database.
export function renderPending(input) {
  const { churchId, prof, ch, assets } = input;
  const near = input.near || [];
  const nm = ch.short_name || (ch.name.length > 32 ? shortName(ch.name) : ch.name);
  const url = ORIGIN + '/churches/' + churchId;
  const place = ch.region === 'NY' && /^(New York|New York City|Manhattan)$/i.test(ch.locality || '') ? 'NYC' : (ch.locality ? ch.locality + (ch.region ? ', ' + ch.region : '') : prof.city_name);
  const addr = [ch.street, ch.locality, (ch.region || '') + (ch.postal ? ' ' + ch.postal : '')].filter(Boolean).join(', ');
  const checked = prof.pending_checked ? new Date(prof.pending_checked + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }) : '';
  const site = prof.church_page || prof.website || '';
  const siteLabel = site ? (prof.website_label || site.replace(/^https?:\/\/(www\.)?/, '').replace(/\/.*$/, '')) : '';
  const h1 = 'Christmas Eve at ' + String(ch.name).replace(/ - /g, ' & ') + (/\bNYC\b|New York/.test(ch.name) && place === 'NYC' ? '' : ', ' + place) + ' (2026)';
  const title = !(/\bNYC\b|New York/.test(nm) && place === 'NYC') && (nm + ' Christmas Eve 2026, ' + place).length <= 60 ? nm + ' Christmas Eve 2026, ' + place : nm + ' Christmas Eve 2026';
  const description = (nm + ' has not posted its 2026 Christmas Eve times yet' + (checked ? ' (checked ' + checked.replace(/, \d{4}$/, '') + ')' : '') + '. Address, directions and the nearest churches with confirmed times.').slice(0, 155);
  const mapUrl = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(ch.name + ', ' + addr);
  const sec = (id, t, inner, tease) => '<details class="cp-sec" open><summary><div class="cp-sh"><h2 id="' + id + '">' + esc(t) + '</h2>' + (tease ? '<p class="cp-tease">' + esc(tease) + '</p>' : '') + '</div></summary>' + inner + '</details>';
  const nearHtml = near.map(n => '<li><a href="' + (n.page || '#') + '"><b>' + esc(shortName(n.name)) + '</b><span>' + esc(n.times.join(' · ')) + '</span><i>' + miles(n.km).toFixed(1) + ' mi</i></a></li>').join('');
  const faq = [
    ['When is Christmas Eve at ' + ch.name + ' in 2026?', nm + ' has not posted its 2026 Christmas Eve times' + (checked ? ' as of ' + checked : '') + '. This page shows them as soon as it does' + (siteLabel ? '; ' + siteLabel + ' is the place to check' : '') + '.'],
    ['Where is ' + ch.name + '?', addr + (prof.area && !addr.includes(prof.area) ? ', in ' + prof.area : '') + '.'],
    near[0] ? ['Which church nearby has confirmed Christmas Eve times?', shortName(near[0].name) + ', ' + miles(near[0].km).toFixed(1) + ' miles away: ' + near[0].times.join(', ') + '.'] : null,
  ].filter(Boolean);
  const orgId = url + '#church';
  const graph = [
    { '@type': 'WebPage', '@id': url + '#page', url, name: title, description, inLanguage: 'en', about: { '@id': orgId }, breadcrumb: { '@id': url + '#crumbs' }, isPartOf: { '@type': 'WebSite', name: 'Rally Takes the Train', url: ORIGIN } },
    { '@type': 'BreadcrumbList', '@id': url + '#crumbs', itemListElement: [['Home', ORIGIN + '/']].concat((prof.crumbs && prof.crumbs.length ? prof.crumbs : [{ name: prof.city_name, path: prof.city_path }]).map(c => [c.name, ORIGIN + c.path]), [[ch.name, url]]).map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x[0], item: x[1] })) },
    { '@type': 'Church', '@id': orgId, name: ch.name, ...(site ? { url: site } : {}), address: { '@type': 'PostalAddress', streetAddress: ch.street, addressLocality: ch.locality, addressRegion: ch.region, postalCode: ch.postal, addressCountry: 'US' }, geo: { '@type': 'GeoCoordinates', latitude: ch.lat, longitude: ch.lng } },
    { '@type': 'FAQPage', '@id': url + '#faq', mainEntity: faq.map(q => ({ '@type': 'Question', name: q[0], acceptedAnswer: { '@type': 'Answer', text: q[1] } })) },
  ];
  const ld = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  const story = prof.story ? sec('cp-s', prof.story.title, '<div class="cp-story">' + para(prof.story.paras) + (prof.story.source ? '<p class="cp-cite">From <a href="' + esc(prof.story.source.url) + '" target="_blank" rel="noopener">' + esc(prof.story.source.label) + '</a>.</p>' : '') + '</div>', '') : '';
  const block = '<script type="application/ld+json">' + ld + '</script>' +
    (assets && assets.css ? '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="stylesheet" href="' + FONTS_URL + '"><link rel="stylesheet" href="' + assets.css + '">' : '<style>' + CHURCH_CSS + '</style>') +
    '<div class="cp cp-pending mv-dual-edge" id="c3v2"><header class="cp-hero"><div>' + crumbNav(prof) + '<li><span aria-current="page">' + esc(nm) + '</span></li></ol></nav>' +
    '<p class="cp-eye" style="margin-top:14px">' + esc(prof.tradition) + (prof.area ? ' · ' + esc(prof.area) : '') + '</p><p class="cp-h1 cp-vh" aria-hidden="true">' + esc(h1) + '</p><p class="cp-sub">' + esc(addr) + '</p>' +
    '<p class="cp-answer"><b>Times not posted yet.</b> ' + esc(nm) + ' has not published its 2026 Christmas Eve times' + (checked ? ' as of ' + esc(checked) : '') + '. They go on this page as soon as it does.</p>' +
    '<div class="cp-cta"><a class="cp-link p" href="' + esc(mapUrl) + '" target="_blank" rel="noopener">Directions to ' + esc(nm) + '</a>' + (site ? '<a class="cp-link" href="' + esc(site) + '" target="_blank" rel="noopener">' + esc(poss(nm)) + ' website</a>' : '') + '<a class="cp-link" href="' + esc(prof.city_path) + '">' + esc(prof.city_name) + ' Christmas Eve guide</a></div></div></header>' +
    '<div class="cp-main">' +
    (nearHtml ? '<section class="cp-pend-near" aria-labelledby="cp-n"><h2 id="cp-n">Confirmed times nearby</h2><p class="cp-lead">The closest churches that have posted 2026 Christmas Eve times.</p><ul class="cp-near">' + nearHtml + '</ul></section>' : '') +
    MV_SLOT + (story ? story + MV_SLOT : '') +
    sec('cp-p', 'Getting to ' + nm, '<div class="cp-box"><h3>' + esc(ch.street || nm) + '</h3><p>' + esc(addr) + '</p>' + (prof.transit ? '<p>' + esc(prof.transit) + '</p>' : '') + '<p class="cp-links" style="margin-top:12px"><a class="cp-link p" href="' + esc(mapUrl) + '" target="_blank" rel="noopener">Directions to ' + esc(nm) + '</a><a class="cp-link" href="' + esc(mapUrl + '&travelmode=transit') + '" target="_blank" rel="noopener">Transit</a></p></div>', prof.area || ch.locality) +
    MV_SLOT +
    sec('cp-f', nm + ' on Christmas Eve: your questions', faq.map(q => '<details open><summary>' + esc(q[0]) + '</summary><p>' + esc(q[1]) + '</p></details>').join(''), clip2(faq[0][0], 80)) + MV_SLOT +
    '</div><p class="cp-fine">Rally lists ' + esc(nm) + ' for free and endorses no church.</p></div>';
  return { block, head: { title, description, canonical: url, jsonld: ld }, h1 };
}
const clip2 = (t, n) => { t = String(t || ''); return t.length <= n ? t : t.slice(0, n).replace(/\s+\S*$/, '') + '…'; };
