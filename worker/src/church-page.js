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
  "src": "https://res.cloudinary.com/hxoymedx/image/fetch/f_auto,q_auto,c_limit,w_%W/https%3A%2F%2Fimages.squarespace-cdn.com%2Fcontent%2Fv1%2F6219161966192064132104f7%2Fa3124c40-0942-4759-8595-8734d23109af%2FRally%2BTakes%2BThe%2BTrain%2BPage%2B5.png",
  "alt": "Watercolor page 5 of Rally Takes the Train: Rally trots happily down the aisle between red train seats. Text: First it was time to find their seat. Look at all these people he could meet!"
 },
 "title": {
  "src": "https://res.cloudinary.com/hxoymedx/image/fetch/f_auto,q_auto,c_limit,w_%W/https%3A%2F%2Fimages.squarespace-cdn.com%2Fcontent%2Fv1%2F6219161966192064132104f7%2Fb740cd99-6841-44bd-b93f-b850393c1e6a%2FRally%2BTakes%2Bthe%2BTrain_TitlePage.png",
  "alt": "Title page of Rally Takes the Train: a watercolor portrait of Rally the corgi under the hand-lettered title. Written by Kelsey Lizee Cecil, illustrated by Leslie Dunn."
 },
 "cover": {
  "src": "https://res.cloudinary.com/hxoymedx/image/fetch/f_auto,q_auto,c_limit,w_%W/https%3A%2F%2Fimages.squarespace-cdn.com%2Fcontent%2Fv1%2F6219161966192064132104f7%2F9d98e958-0ab6-4ae0-9df6-409d3934ab47%2FRally%2BTakes%2BThe%2BTrain%2BCover%2B%25281200%2Bx%2B1200%2Bpx%2529.png",
  "alt": "Cover of Rally Takes the Train: a corgi peeks from the window of a red train on a watercolor coastline"
 }
};
const img = (k, w, alt, cls, lazy) => '<img class="' + (cls || '') + '" src="' + IMG[k].src.replace('%W', w) + '" width="' + w + '" height="' + w + '" alt="' + esc(alt) + '"' + (lazy ? ' loading="lazy"' : '') + ' decoding="async">';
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

const FONTS_URL = 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Nunito:wght@400;700;800&display=swap';
export const CHURCH_CSS = `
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
.cp-card{display:grid;grid-template-columns:98px 1fr;gap:14px;background:var(--card);border:1px solid var(--line);border-radius:20px;padding:16px;box-shadow:0 2px 0 #e8dccb}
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
.cp-when time{font-size:25px}
.cp-prog{height:10px;background:#efe7d8;border-radius:99px;overflow:hidden;margin:10px 0 4px}.cp-prog i{display:block;height:100%;width:0;background:var(--green);border-radius:99px;transition:width .25s}.cp-progt{font:800 13px Nunito,sans-serif;color:var(--green)!important}
.cp-ck{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:4px}.cp-ck label{display:flex;gap:12px;align-items:flex-start;padding:8px 4px;min-height:44px;cursor:pointer;font-size:15.5px;line-height:1.4}.cp-ck input{width:24px;height:24px;flex:none;accent-color:var(--green);margin-top:1px}.cp-ck input:checked+span{text-decoration:line-through;color:var(--mut)}
.cp-bar{display:none;position:fixed;left:0;right:0;bottom:var(--cp-bot,0px);z-index:20;grid-auto-flow:column;grid-auto-columns:1fr;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom));background:#fffdf8ee;border-top:2px solid var(--line);backdrop-filter:blur(6px)}.cp-bar a,.cp-bar button{font:800 15px Nunito,sans-serif;min-height:46px;border-radius:999px;border:2px solid var(--red);background:#fff;color:var(--red);display:flex;align-items:center;justify-content:center;text-decoration:none;cursor:pointer}.cp-bar a{background:#fff;color:var(--red)}.cp-bar .w,.cp-bar>:first-child{background:var(--red);color:#fff}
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
@media(max-width:759px){.cp{padding-bottom:calc(96px + var(--cp-bot,0px))}.cp-bar{display:grid}.cp-btn,.cp-link,.cp-chips button,.cp-tools button{min-height:44px}}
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
.cp-story,.cp-box,.cp-find{border-radius:18px;padding:16px}.cp-card{grid-template-columns:76px 1fr;gap:12px;padding:14px;border-radius:18px}
.cp-chips{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin-left:calc(-1*var(--gx));margin-right:calc(-1*var(--gy));padding:0 var(--gy) 2px var(--gx)}.cp-chips::-webkit-scrollbar{display:none}.cp-chips>*{flex:none}
/* the bottom bar already has Directions and Share, and the answer line already gives the count and times: the hero stays short so the player is one swipe away */
.cp-cta{display:grid;grid-template-columns:1fr;gap:8px;margin-top:14px}.cp-cta>*{margin:0;justify-content:center;text-align:center}.cp .cp-cta>a:first-child,.cp .cp-cta>.cp-share,.cp-stats{display:none}.cp .cp-btn,.cp .cp-link{min-height:44px;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box}
.cp-cal{display:grid;grid-template-columns:1fr 1fr;gap:8px}.cp-cal label,.cp-cal select,.cp-cal #cp-gcal{grid-column:1/-1}.cp-cal .cp-btn{justify-content:center;text-align:center}.cp-cal>.cp-btn:last-child:nth-child(4){grid-column:1/-1}
.cp-acts{display:grid;grid-template-columns:1fr;gap:8px}.cp-acts .cp-btn{justify-content:center;text-align:center}
.cp-tl{margin-left:22px;margin-right:22px}
.cp-bar{gap:6px;padding:8px max(8px,env(safe-area-inset-right)) calc(8px + env(safe-area-inset-bottom)) max(8px,env(safe-area-inset-left));box-shadow:0 -6px 18px #0000001a}.cp-bar a,.cp-bar button{min-height:44px;font-size:14px;padding:0 4px}
.cp-play i{max-width:none}.cp-pf.pin{top:auto;bottom:calc(var(--cp-bot,0px) + 72px + env(safe-area-inset-bottom));right:max(8px,env(safe-area-inset-right));width:min(58vw,300px)}
.cp{padding-bottom:calc(84px + var(--cp-bot,0px) + env(safe-area-inset-bottom))}
.cp-sheetb{max-height:86vh;overflow:auto;overscroll-behavior:contain}
}
@media(max-width:359px){.cp-stats{grid-template-columns:repeat(2,1fr)}.cp-bar a,.cp-bar button{font-size:13px}.cp-card{grid-template-columns:1fr}}
@media(max-width:480px){.cp-play{padding:10px 14px;gap:6px}.cp-play b{font-size:17px;line-height:1.2;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.cp-play i{font-size:13px;line-height:1.3}.cp-dot span{font-size:10.5px}.cp-tri{width:50px;height:50px}.cp-tri:after{left:19px;top:12px;border-left-width:18px;border-top-width:13px;border-bottom-width:13px}.cp-vi{grid-template-columns:104px 1fr}.cp-vi img{width:104px;height:59px}.cp-wacts .cp-link,.cp-wacts .cp-btn{flex:1 1 100%;justify-content:center;text-align:center}.cp-cal select{width:100%;max-width:100%}.cp-bar{gap:6px;padding-left:8px;padding-right:8px}.cp-bar a,.cp-bar button{font-size:14px}}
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
function showAd(){if(!vad||!vad.hidden||!D.ad)return;vad.hidden=false;vad.innerHTML='<small>Advertisement</small><ins class="adsbygoogle" style="display:block" data-ad-format="fluid" data-ad-layout-key="'+D.ad.k+'" data-ad-client="'+D.ad.c+'" data-ad-slot="'+D.ad.s+'"></ins>';try{(window.adsbygoogle=window.adsbygoogle||[]).push({})}catch(e){}}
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
if(vplay&&vplay.isConnected&&was!==liveSvc){vplay.querySelector('b').textContent='Watch the '+(liveSvc.t?fmt(liveSvc.t)+' ':'')+'service live';vplay.querySelector('i').textContent='Live from '+D.church+'. Plays right here.';vplay.setAttribute('aria-label','Watch live: '+liveSvc.n)}}
else if(nx){var m=Math.round((dt(nx).getTime()-now)/60000),inx=m<60?m+' min':m<1440?Math.round(m/60)+' hr':Math.round(m/1440)+' days';wst.firstChild.textContent='Next livestream: '+fmt(nx.t)+' '+D.tz+' on Dec 24, in '+inx+'.';if(rm)rm.href=gw(nx);
if(was&&vplay&&vplay.isConnected){vplay.querySelector('b').textContent=vplay.dataset.t;vplay.setAttribute('aria-label','Play: '+vplay.dataset.t)}}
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

export function renderChurch(input) {
  const { churchId, prof, ov, ch, checked, assets } = input;
  const city = prof.city_id;
  if (!ov || !ch || !ov.services.length) throw new Error(churchId + ': needs verified services');
  const date = ov.services[0].date;
  const sun = sunset(ch.lat, ch.lng, date, prof.tz_hours);
  const svc = ov.services.slice().sort((a, b) => mins(a.time) - mins(b.time)).map(s => Object.assign({}, s, { f: flags(s), l: lightOf(s.time, sun), lang: s.lang || (prof.langs || {})[s.time] || 'English', blurb: (prof.svc_notes || {})[s.time] || null, link: (prof.svc_links || {})[s.time] || null, stream: !!s.online || !!(prof.stream && (prof.stream.services || []).indexOf(s.time) > -1) }));
  const dateLabel = new Date(date + 'T12:00:00Z').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  const checkedLabel = new Date(checked + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  const url = ORIGIN + '/churches/' + churchId, cityUrl = ORIGIN + prof.city_path;
  const addr = ch.street + ', ' + ch.locality + ', ' + ch.region + ' ' + ch.postal;
  const first = svc[0], last = svc[svc.length - 1];
  const kids = svc.filter(s => s.f.family), candle = svc.filter(s => s.f.candle), spanish = svc.filter(s => s.lang !== 'English');
  const list = a => a.length <= 1 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  const times = svc.map(s => fm(s.time));
  const near = input.near || [];
  // Search head: city in the title, times first in the description, and a tradition word only when a service really has it.
  const loc = ch.locality ? ch.locality + (ch.region ? ', ' + ch.region : '') : prof.city_name;
  const mk = n => 'Christmas Eve at ' + n + ', ' + loc + ' (2026): service times';
  // Title: "... (2026): service times" when it fits in 80 characters; a longer one drops the suffix instead of being cut mid-word by Google.
  // A name that already says its city ("The First Baptist Church in the City of New York") does not get the city twice.
  const nm0 = ch.short_name || ch.name, saysCity = !!ch.locality && nm0.toLowerCase().includes(ch.locality.toLowerCase());
  const short = n => 'Christmas Eve at ' + n + (saysCity && n === nm0 ? (ch.region ? ', ' + ch.region : '') : ', ' + loc) + ' (2026)';
  const titleText = [ch.name, ch.short_name].filter(Boolean).map(mk).find(t => t.length <= 66) || (!saysCity && mk(nm0).length <= 80 ? mk(nm0) : short(nm0) + (short(nm0).length <= 65 ? ': service times' : ''));
  const has = re => svc.some(s => re.test(s.name + ' ' + (s.tags || []).join(' ')));
  const trad = [has(/midnight mass/i) ? 'Midnight Mass' : '', has(/lessons\s*(and|&)\s*carols/i) ? 'lessons and carols' : '', has(/love feast/i) ? 'love feast' : '', candle.length ? 'candlelight' : '', kids.length ? 'family services' : '', spanish.length ? 'Spanish' : ''].filter(Boolean);
  const descText = 'Christmas Eve 2026 at ' + ch.name + ' in ' + loc + ': ' + list(times) + ' ' + prof.tz_label + (trad.length ? '. ' + trad[0].charAt(0).toUpperCase() + trad[0].slice(1) + (trad.length > 1 ? ', ' + list(trad.slice(1)) : '') : '') + '. Confirmed on the church\'s own page ' + checkedLabel + '.';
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
  const KIND = { christmas_eve_service: 'Christmas Eve service', sermon: 'Sermon', concert: 'Concert', livestream: 'Livestream', other: 'Video' };
  const vmeta = v => KIND[v.kind] + (v.year ? ', Christmas ' + v.year : '') + ' · ' + durTxt(v.seconds);
  const ytThumb = id => 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg';
  const AD_ATTR = { c: 'ca-pub-9969492367151468', s: '8923300643', k: '-hh+z+68-1u-8p' };

  const faq = [
    ['What time is Christmas Eve at ' + ch.name + ' in 2026?', 'On ' + dateLabel + ', ' + ch.name + ' holds ' + svc.length + ' services, starting at ' + list(times) + ' ' + prof.tz_label + '.'],
    kids.length ? ['Is there a service for families with children at ' + ch.name + '?', 'Yes. ' + list(kids.map(s => s.name + ' at ' + fm(s.time))) + '.'] : null,
    candle.length ? ['Is there a candlelight service at ' + ch.name + '?', 'Yes. ' + list(candle.map(s => s.name + ' at ' + fm(s.time))) + ' is the candlelight service.'] : null,
    spanish.length ? ['Is there a Christmas Eve service in Spanish at ' + ch.name + '?', 'Yes. ' + list(spanish.map(s => s.name + ' at ' + fm(s.time))) + '.'] : null,
    ['Which is the earliest and which is the latest Christmas Eve service at ' + ch.name + '?', 'The earliest is ' + first.name + ' at ' + fm(first.time) + '. The latest is ' + last.name + ' at ' + fm(last.time) + '.'],
    ['What is the address of ' + ch.name + '?', ch.name + ' is at ' + addr + '. ' + (prof.transit || '')],
    ...(prof.faq_extra || []),
    ['Where do the ' + ch.name + ' times come from?', 'From ' + prof.website_label + ', ' + ch.name + '\'s own page, checked ' + checkedLabel + '. A time is listed as confirmed only when that page gives it for 2026, so check with ' + (ch.short_name || ch.name) + ' before you go in case plans change.']
  ].filter(Boolean);

  // ---------- schema ----------
  const orgId = url + '#church';
  const church = { '@type': 'Church', '@id': orgId, name: ch.name, url: prof.church_page, address: { '@type': 'PostalAddress', streetAddress: ch.street, addressLocality: ch.locality, addressRegion: ch.region, postalCode: ch.postal, addressCountry: 'US' }, geo: { '@type': 'GeoCoordinates', latitude: ch.lat, longitude: ch.lng }, knowsLanguage: prof.languages, event: [] };
  const events = svc.map(s => {
    const node = { '@type': 'Event', '@id': cityUrl + '#svc-' + churchId + '-' + s.date.slice(5) + '-' + s.time.replace(':', ''), name: 'Christmas Eve ' + s.name + ', ' + ch.name, startDate: s.date + 'T' + s.time + ':00' + prof.tz_offset };
    if (s.end) node.endDate = s.date + 'T' + s.end + ':00' + prof.tz_offset;
    node.eventStatus = 'https://schema.org/EventScheduled'; node.eventAttendanceMode = s.stream ? 'https://schema.org/MixedEventAttendanceMode' : 'https://schema.org/OfflineEventAttendanceMode';
    node.description = s.name + ' at ' + ch.name + ', ' + addr + '. ' + dateLabel + ' at ' + fm(s.time) + ' ' + prof.tz_label + '. Time confirmed on the church\'s own page ' + checkedLabel + '; check with the church before you go.';
    node.location = s.stream ? [{ '@type': 'Church', name: ch.name, address: church.address, geo: church.geo }, { '@type': 'VirtualLocation', url: prof.stream.channel_url }] : { '@type': 'Church', name: ch.name, address: church.address, geo: church.geo };
    if (s.link) node.sameAs = s.link;
    node.organizer = { '@type': 'Church', name: ch.name, url: prof.church_page };
    node.url = url; node.inLanguage = s.lang === 'Spanish' ? 'es' : 'en';
    node.about = { '@type': 'Thing', name: 'Christmas Eve service' };
    node.isPartOf = { '@id': cityUrl + '#page' };
    return node;
  });
  church.event = events.map(e => ({ '@id': e['@id'] }));
  const videoNodes = vids.map(v => ({ '@type': 'VideoObject', '@id': url + '#video-' + v.id, name: v.title, description: v.description || v.title, thumbnailUrl: [ytThumb(v.id)], uploadDate: v.published, duration: iso8601(v.seconds), embedUrl: 'https://www.youtube.com/embed/' + v.id, inLanguage: 'en', publisher: { '@id': orgId }, about: { '@id': orgId }, isPartOf: { '@id': url + '#page' }, potentialAction: { '@type': 'WatchAction', target: 'https://www.youtube.com/watch?v=' + v.id }, ...(v.kind === 'livestream' ? { publication: { '@type': 'BroadcastEvent', isLiveBroadcast: true, startDate: v.published, endDate: new Date(new Date(v.published).getTime() + v.seconds * 1000).toISOString() } } : {}) }));
  const graph = [
    { '@type': 'WebPage', '@id': url + '#page', url, name: titleText, description: descText, inLanguage: 'en', dateModified: checked, lastReviewed: checked, relatedLink: [].concat(prof.nearby_events || [], prof.trains || [], prof.hubs || []).map(x => ORIGIN + x.url), about: { '@id': orgId }, breadcrumb: { '@id': url + '#crumbs' }, video: videoNodes.map(v => ({ '@id': v['@id'] })), isPartOf: { '@type': 'WebSite', name: 'Rally Takes the Train', url: ORIGIN } },
    { '@type': 'BreadcrumbList', '@id': url + '#crumbs', itemListElement: [['Home', ORIGIN + '/']].concat((prof.crumbs && prof.crumbs.length ? prof.crumbs : [{ name: 'Christmas Eve services', path: '/christmas-eve-services-near-me' }, { name: prof.city_name, path: prof.city_path }]).map(c => [c.name, ORIGIN + c.path]), [[ch.name, url]]).map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x[0], item: x[1] })) },
    church, ...events, ...videoNodes,
    { '@type': 'FAQPage', '@id': url + '#faq', mainEntity: faq.map(q => ({ '@type': 'Question', name: q[0], acceptedAnswer: { '@type': 'Answer', text: q[1] } })) }
  ];
  const ld = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');

  // ---------- html ----------
  const tag = (c, t) => '<span class="cp-tag ' + c + '">' + t + '</span>';
  const cards = svc.map((s, i) => {
    const tags = [tag('l-' + s.l[0], s.l[1]), s.f.family ? tag('t-fam', 'Families') : '', s.f.candle ? tag('t-can', 'Candlelight') : '', s.lang !== 'English' ? tag('t-lang', s.lang) : '', s.stream ? tag('t-live', 'Livestream online') : '', s.f.comm && !s.f.candle ? tag('t-com', 'Communion') : ''].join('');
    return '<li class="cp-card L-' + s.l[0] + '" data-i="' + i + '" data-f="' + [s.f.family ? 'family' : '', s.f.candle ? 'candle' : '', s.lang !== 'English' ? 'spanish' : '', mins(s.time) >= 21 * 60 ? 'late' : ''].join(' ').trim() + '"><div class="cp-when"><time datetime="' + s.date + 'T' + s.time + ':00' + prof.tz_offset + '">' + fm(s.time) + '</time>' + (s.end ? '<em>to ' + fm(s.end) + '</em>' : '') + '<span>' + prof.tz_label.replace(' Time', '') + '</span></div><div class="cp-what"><h3>' + esc(s.name) + '</h3>' +
      (s.blurb ? '<p>' + esc(s.blurb) + '</p>' : '') + (s.note && !s.blurb ? '<p>' + esc(s.note) + '</p>' : '') + '<div class="cp-tags">' + tags + '</div><div class="cp-acts"><a class="cp-btn p" href="' + esc(gcal(s)) + '" target="_blank" rel="noopener">Add to Google Calendar</a><button type="button" class="cp-btn" data-ics="' + i + '">Apple or Outlook (.ics)</button>' + (s.link ? '<a class="cp-lnk" href="' + esc(s.link) + '" target="_blank" rel="noopener">Church\'s page for this service</a>' : '') + '</div></div></li>';
  }).join('');
  const chips = [['all', 'All ' + svc.length], kids.length ? ['family', 'With kids'] : null, candle.length ? ['candle', 'Candlelight'] : null, spanish.length ? ['spanish', 'En español'] : null, svc.some(s => mins(s.time) >= 21 * 60) ? ['late', 'Late night'] : null].filter(Boolean)
    .map((c, i) => '<button type="button" class="cp-chip" data-filter="' + c[0] + '" aria-pressed="' + (i === 0 ? 'true' : 'false') + '">' + c[1] + '</button>').join('');
  const also = (prof.also || []).map(a => '<li><b>' + esc(a.when) + '</b><span>' + (a.url ? '<a href="' + esc(a.url) + '" target="_blank" rel="noopener">' + esc(a.what) + '</a>' : esc(a.what)) + ' <i>at ' + esc(a.where) + (a.note ? ' · ' + esc(a.note) : '') + '</i></span></li>').join('');
  const nearHtml = near.map(n => '<li><a href="' + (n.page || '#') + '"' + (n.page ? '' : ' aria-disabled="true"') + '><b>' + esc(n.name) + '</b><span>' + esc(n.times.join(' · ')) + '</span><i>' + miles(n.km).toFixed(1) + ' mi away</i></a></li>').join('');
  const faqHtml = faq.map(q => '<details><summary>' + esc(q[0]) + '</summary><p>' + esc(q[1]) + '</p></details>').join('');
  const liveVid = vids.find(v => v.kind === 'livestream');
  const emb = prof.embed && prof.embed.src ? prof.embed : null;
  const data = { ad: AD_ATTR, live: { ch: prof.stream && prof.stream.channel_id && /youtube\.com|youtu\.be/.test(prof.stream.channel_url || 'youtube.com') ? prof.stream.channel_id : '', v: liveVid ? liveVid.id : '', vs: liveVid ? liveVid.published : '', vn: liveVid ? liveVid.seconds : 0, l: vids.filter(v => v.kind === 'livestream').map(v => ({ v: v.id, s: v.published, n: v.seconds })), e: emb && emb.live ? emb.src : '', alt: prof.stream ? (prof.stream.videos_url || prof.stream.channel_url || '') : '' }, svc: svc.map(s => ({ d: s.date, t: s.time, e: endOf(s).t, x: endOf(s).d, ee: endOf(s).est ? 1 : 0, n: s.name, f: s.f.family ? 1 : 0, c: s.f.candle ? 1 : 0, g: s.lang, s: s.stream ? 1 : 0, l: s.l[0] })), map: mapUrl, url, slug: churchId, off: prof.tz_offset, church: ch.name, addr, sun, tz: prof.tz_label, tzid: prof.tzid };

  const sunLabel = fm(String(Math.floor(sun / 60)).padStart(2, '0') + ':' + String(sun % 60).padStart(2, '0'));
  const alt = { title: 'Watercolor portrait of Rally the corgi from the picture book Rally Takes the Train', p5: 'Watercolor illustration of Rally the corgi trotting down the aisle of a red train', cover: 'Cover of the picture book Rally Takes the Train, a corgi peeking out of a red train window' };
  const sec = (id, title, inner, lead, tease, open) => '<details class="cp-sec"' + (open ? ' open' : '') + '><summary><div class="cp-sh"><h2 id="' + id + '">' + esc(title) + '</h2>' + (tease ? '<p class="cp-tease">' + esc(tease) + '</p>' : '') + '</div></summary>' + (lead ? '<p class="cp-lead">' + esc(lead) + '</p>' : '') + inner + '</details>';
  const cite = o => o && o.source ? '<p class="cp-cite">Source: <a href="' + esc(o.source.url) + '" target="_blank" rel="noopener">' + esc(o.source.label) + '</a>, the church\'s own page.</p>' : '';
  const story = prof.story ? sec('cp-s', prof.story.title, '<div class="cp-story">' + para(prof.story.paras) + cite(prof.story) + '</div>', '', clip((prof.story.paras || [])[0], 125)) : '';
  const know = (prof.know || []).length ? sec('cp-k', 'Before you go', '<div class="cp-two">' + prof.know.map(k => '<div class="cp-box"><h3>' + esc(k.h) + '</h3><p>' + esc(k.p) + '</p></div>').join('') + '</div>', '', prof.know.map(k => k.h).join(' · ')) : '';
  const fam = prof.families ? sec('cp-fa', prof.families.title, '<div class="cp-story">' + para(prof.families.paras) + '<p class="cp-links" style="margin-top:14px">' + (prof.families.links || []).map(l => '<a class="cp-link" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + '</a>').join('') + '</p></div>', '', clip((prof.families.paras || [])[0], 125)) : '';
  const replays = vids.filter(v => v.kind !== 'livestream');
  const feat = replays[0] || vids[0], ytCh = prof.stream && /youtube\.com|youtu\.be/.test(prof.stream.channel_url || '');
  const subUrl = prof.stream ? (ytCh ? prof.stream.channel_url + (prof.stream.channel_url.indexOf('?') > -1 ? '&' : '?') + 'sub_confirmation=1' : prof.stream.channel_id ? 'https://www.youtube.com/channel/' + prof.stream.channel_id + '?sub_confirmation=1' : '') : '';
  const chName = prof.stream && prof.stream.channel_name || ch.name;
  const vdate = v => new Date(v.published.slice(0, 10) + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  // a church that does not post on YouTube: its own player (BoxCast) plays in place, or its own audio
  const embPlayer = !feat && emb ? (emb.kind === 'audio'
    ? '<div class="cp-vid"><div class="cp-aud"><b>' + esc(emb.title) + '</b><audio controls preload="none" src="' + esc(emb.src) + '"></audio></div><p class="cp-vnote">' + esc(emb.note || '') + '</p></div>'
    : '<div class="cp-vid"><div class="cp-player" id="cp-player"><div class="cp-pf" id="cp-pf"><button type="button" class="cp-play" id="cp-play" data-src="' + esc(emb.src) + '" data-t="' + esc(emb.title) + '" aria-label="Play: ' + esc(emb.title) + '"><span class="cp-tri" aria-hidden="true"></span><b>' + esc(emb.title) + '</b><i>' + esc(emb.label || 'Plays right here.') + '</i></button></div></div><p class="cp-vnote" id="cp-vnote">' + esc(emb.note || '') + '</p><div class="cp-vad" id="cp-vad" hidden></div></div>') : '';
  const player = feat ? '<div class="cp-vid"><div class="cp-player" id="cp-player"><div class="cp-pf" id="cp-pf"><button type="button" class="cp-play" id="cp-play" data-id="' + esc(feat.id) + '" data-t="' + esc(feat.title) + '" aria-label="Play: ' + esc(feat.title) + '" style="background:linear-gradient(rgba(20,72,42,.5),rgba(20,72,42,.78)),url(' + ytThumb(feat.id) + ') center/cover"><span class="cp-tri" aria-hidden="true"></span><b>' + esc(clip(feat.title, 80)) + '</b><i>' + esc(vmeta(feat) + ' · ' + vdate(feat)) + '. Plays right here.</i></button></div></div>' + '<p class="cp-vnote" id="cp-vnote">' + esc(feat.note) + '</p><div class="cp-vad" id="cp-vad" hidden></div>' + (replays.length > 1 ? '<ul class="cp-vlist" aria-label="More videos from ' + esc(chName) + '">' + replays.map(v => '<li><button type="button" class="cp-vi" data-id="' + esc(v.id) + '" data-t="' + esc(v.title) + '" data-n="' + esc(v.note) + '"><img src="' + ytThumb(v.id) + '" width="120" height="68" alt="" loading="lazy" decoding="async"><span><b>' + esc(clip(v.title, 90)) + '</b>' + esc(vmeta(v) + ' · ' + vdate(v)) + '</span></button></li>').join('') + '</ul>' : '') + '</div>' : '';
  const streamed = svc.filter(s => s.stream), nm1 = ch.short_name || ch.name;
  const D_live_here = !!(data.live.ch || data.live.v || data.live.e);
  const wDefault = streamed.length
    ? 'Livestreamed on Christmas Eve: ' + list(streamed.map(s => fm(s.time))) + ' ' + esc(prof.tz_label) + '.<small>' + (feat ? (D_live_here ? 'Press play at service time to watch live right here.' : 'At service time, use the ' + (/facebook\.com/.test((prof.stream || {}).channel_url || '') ? 'Facebook' : 'church\'s') + ' link below to watch live.') + ' Until then, the player has ' + (feat.kind === 'christmas_eve_service' && feat.year ? 'the ' + feat.year + ' Christmas Eve service' : feat.kind === 'concert' ? 'Christmas music from the church' : 'a past service') + '.' : emb && emb.kind !== 'audio' ? 'Press play at service time to watch live right here, on the church\'s own player.' : 'Use the button below at service time.') + '</small>'
    : (feat ? 'Watch ' + (feat.kind === 'christmas_eve_service' && feat.year ? 'the ' + feat.year + ' Christmas Eve service' : feat.kind === 'concert' ? 'Christmas music' : 'a past service') + ' from ' + esc(nm1) + '.<small>The church has not said whether this year\'s services will be streamed.</small>' : emb ? esc(emb.status || ('Watch ' + nm1 + ' online.')) : 'Follow ' + esc(nm1) + ' online.');
  const watchSec = (prof.stream || feat || emb) ? '<section class="cp-watch" aria-labelledby="cp-w"><div class="cp-wh"><h2 id="cp-w" tabindex="-1">Watch Christmas Eve at ' + esc(nm1) + '</h2><span class="cp-live" id="cp-live" hidden>Live now</span></div><p class="cp-wstat" id="cp-wstat" role="status">' + wDefault + '</p>' + (player || embPlayer) +
    '<div class="cp-wacts">' + (streamed.length ? '<a class="cp-btn p" id="cp-remind" href="' + esc(gcal(streamed[0])) + '" target="_blank" rel="noopener">Remind me to watch live</a>' : '') + (subUrl ? '<a class="cp-link' + (streamed.length ? '' : ' p') + '" href="' + esc(subUrl) + '" target="_blank" rel="noopener">Watch online and subscribe on YouTube</a>' : prof.stream ? '<a class="cp-link p" href="' + esc(prof.stream.channel_url) + '" target="_blank" rel="noopener">' + (/facebook\.com/.test(prof.stream.channel_url) ? 'Watch on Facebook' : 'Watch online') + '</a>' : '') + (prof.stream && prof.stream.videos_url && prof.stream.videos_url !== prof.stream.channel_url ? '<a class="cp-link" href="' + esc(prof.stream.videos_url) + '" target="_blank" rel="noopener">' + esc(prof.stream.videos_label || 'Worship videos on the church site') + '</a>' : '') + '</div>' +
    ((prof.stream && (prof.stream.basis || prof.stream.regular)) ? '<p class="cp-wsrc">' + esc(((prof.stream.basis || '') + ' ' + (prof.stream.regular || '')).trim()) + '</p>' : '') + '</section>' : '';
  const who = [['soon', 'Next one starting'], kids.length ? ['kids', 'With little kids'] : null, candle.length ? ['candle', 'Candlelight'] : null, spanish.length ? ['spanish', 'En español'] : null, ['late', 'Latest service'], prof.stream ? ['home', 'Watching from home'] : null].filter(Boolean);
  const PICK = '<div class="cp-find"><p class="cp-eye">Not sure which one?</p><h3>Find your service in 10 seconds</h3><p>Who is coming with you?</p><div class="cp-who" role="group" aria-label="Who is coming">' + who.map(w => '<button type="button" data-w="' + w[0] + '" aria-pressed="false">' + w[1] + '</button>').join('') + '</div><div id="cp-rec" class="cp-rec" aria-live="polite" hidden></div></div>';
  // The checklist is built only from this church's own confirmed details, so every item is true for this page.
  const ckItems = ['Pick your service and add it to your calendar', prof.transit ? 'Plan your ride. ' + prof.transit : 'Plan your route to ' + addr, kids.length ? 'Bringing children? Families are welcome at the ' + list(kids.map(s => fm(s.time))) + ' service' + (kids.length > 1 ? 's' : '') : null, ...(prof.ready || []), candle.length ? 'Candlelight is at ' + list(candle.map(s => fm(s.time))) + ': arrive early for a seat' : null, (prof.stream || feat) ? 'Save the livestream link in case you cannot make it in person' : null, 'Check ' + prof.website_label + ' the day before in case plans change'].filter(Boolean);
  const MAGIC = sec('cp-m', 'Your Christmas Eve checklist', '<div class="cp-box"><div class="cp-prog"><i id="cp-prog"></i></div><p class="cp-progt" id="cp-progt"></p><ul class="cp-ck">' + ckItems.map(t => '<li><label><input type="checkbox"><span>' + esc(t) + '</span></label></li>').join('') + '</ul></div>', 'Built from ' + (ch.short_name || ch.name) + '\'s confirmed details. Your ticks stay on this device.', ckItems.length + ' quick things to sort before you leave');
  const appleUrl = 'https://maps.apple.com/?daddr=' + encodeURIComponent(ch.name + ', ' + addr), transitUrl = mapUrl + '&travelmode=transit';
  const GET = sec('cp-p', 'Getting there', '<div class="cp-two"><div class="cp-box"><h3>Directions</h3><p>' + esc(addr) + '</p>' + (prof.transit ? '<p>' + esc(prof.transit) + '</p>' : '') + (prof.train_tip ? '<p>' + esc(prof.train_tip) + '</p>' : '') + '<p class="cp-links" style="margin-top:12px"><a class="cp-link p" href="' + esc(mapUrl) + '" target="_blank" rel="noopener">Google Maps</a><a class="cp-link" href="' + esc(transitUrl) + '" target="_blank" rel="noopener">By transit</a><a class="cp-link" href="' + esc(appleUrl) + '" target="_blank" rel="noopener">Apple Maps</a><button type="button" class="cp-btn" data-copy="' + esc(ch.name + ', ' + addr) + '">Copy address</button></p></div>' + ((prof.trains || []).length ? '<div class="cp-box"><h3>Christmas trains to ride</h3><p>Make the trip part of the night.</p><p class="cp-links">' + prof.trains.slice(0, 3).map(t => '<a class="cp-link" href="' + esc(t.url) + '">' + esc(t.title) + '</a>').join('') + '</p></div>' : '') + (prof.stream || !prof.watch ? '' : '<div class="cp-box"><h3>Watching from home?</h3><p>' + esc(prof.watch.note) + '</p><p><a href="' + esc(prof.watch.url) + '" target="_blank" rel="noopener">' + esc(prof.watch.label) + '</a></p></div>') + '</div><p class="cp-links" style="margin-top:12px"><a class="cp-link" href="/update-christmas-eve-service?city=' + esc(city) + '">Spotted a change? Tell us</a></p>', '', 'Directions in Google Maps, Apple Maps and by transit');
  const BAR = '<nav class="cp-bar" aria-label="Quick actions">' + ((prof.stream || feat || emb) ? '<button type="button" id="cp-barw" class="w">Watch</button>' : '') + '<a href="' + esc(mapUrl) + '" target="_blank" rel="noopener">Directions</a><button type="button" id="cp-all2">Calendar</button><button type="button" class="cp-share">Share</button></nav>';
  const stats = '<div class="cp-stats"><div><b>' + svc.length + '</b><span>services</span></div><div><b>' + fm(first.time) + '</b><span>first</span></div><div><b>' + fm(last.time) + '</b><span>last</span></div><div><b>' + sunLabel + '</b><span>sunset</span></div></div>';
  const evCards = (prof.nearby_events || []).map(e => '<li><a href="' + esc(e.url) + '"><span class="cp-pill">' + esc(e.tag) + '</span><b>' + esc(e.title) + '</b><i>' + esc(e.when) + ' · ' + esc(e.where) + '</i><span>' + esc(e.note) + '</span></a></li>').join('');
  const trCards = (prof.trains || []).map(e => '<li><a href="' + esc(e.url) + '"><span class="cp-pill t">Train</span><b>' + esc(e.title) + '</b><span>' + esc(e.note) + '</span></a></li>').join('');
  const hubBtns = (prof.hubs || []).map(h => '<a class="cp-link" href="' + esc(h.url) + '">' + esc(h.label) + '</a>').join('');
  const MORE = (evCards || trCards) ? sec('cp-e', 'Make a night of it', '<div class="cp-two cp-more">' + (evCards ? '<div><h3 class="cp-h3">Christmas events nearby</h3><ul class="cp-near cp-evl">' + evCards + '</ul></div>' : '') + (trCards ? '<div><h3 class="cp-h3">Christmas trains to ride</h3><ul class="cp-near cp-evl">' + trCards + '</ul></div>' : '') + '</div><p class="cp-links" style="margin-top:14px">' + hubBtns + '</p>', 'Handpicked and checked by Rally Takes the Train. Each one near ' + esc(ch.short_name || ch.name) + ' is free or has its dates on its own page.', [(prof.nearby_events || []).length ? (prof.nearby_events || []).length + ' Christmas events nearby' : '', (prof.trains || []).length ? (prof.trains || []).length + ' Christmas trains' : ''].filter(Boolean).join(' · ')) : '';
  const t0 = Math.floor((mins(first.time) - 60) / 60) * 60, pct = m => Math.max(0, Math.min(100, (m - t0) / (1440 - t0) * 100)), sp = pct(sun);
  let prevX = -99, lo = 0;
  const dots = svc.map((s, i) => { const x = pct(mins(s.time)); lo = (x - prevX < 11) ? 1 - lo : 0; prevX = x; return '<button type="button" class="cp-dot' + (lo ? ' alt' : '') + '" style="left:' + x.toFixed(1) + '%" data-go="' + i + '" aria-label="Go to the ' + fm(s.time) + ' service"><span>' + fm(s.time).replace(' ', '&nbsp;') + '</span></button>'; }).join('');
  const ticks = []; for (let m = Math.ceil(t0 / 180) * 180; m < 1440; m += 180) ticks.push('<i style="left:' + pct(m).toFixed(1) + '%"></i>');
  const TL = '<div class="cp-tl" role="group" aria-label="Services along the evening, with sunset"><div class="cp-bar2" style="background:linear-gradient(90deg,#f7d98a 0,#f7d98a ' + Math.max(0, sp - 7).toFixed(1) + '%,#e8895a ' + sp.toFixed(1) + '%,#3b4a8f ' + Math.min(100, sp + 9).toFixed(1) + '%,#1d2757 100%)"></div>' + ticks.join('') + '<span class="cp-sunm" style="left:' + sp.toFixed(1) + '%">Sunset ' + sunLabel + '</span>' + dots + '</div><p class="cp-tlnote">Tap a dot to jump to that service. The bar runs from ' + fm(String(Math.floor(t0 / 60)).padStart(2, '0') + ':00') + ' to midnight.</p>';
  const jumps = [['cp-t', 'Services'], (prof.stream || vids.length || emb) ? ['cp-w', 'Watch online'] : null, prof.families ? ['cp-fa', 'Families'] : null, ['cp-m', 'Checklist'], (prof.nearby_events || prof.trains) ? ['cp-e', 'Events & trains'] : null, ['cp-p', 'Getting there'], ['cp-f', 'FAQ']].filter(Boolean);
  const JUMP = '<nav class="cp-jump" aria-label="On this page">' + jumps.map(j => '<a href="#' + j[0] + '">' + j[1] + '</a>').join('') + '</nav>';
  const pills = '<div class="cp-pills">' + [prof.stream ? 'Livestreamed' : '', spanish.length ? 'English + ' + spanish[0].lang : '', kids.length ? 'Family services' : '', candle.length ? 'Candlelight' : ''].filter(Boolean).map(t => '<span>' + esc(t) + '</span>').join('') + '</div>';
  const adUnit = (first, n) => '<aside class="cp-ad" aria-label="Advertisement ' + n + '"><small>Advertisement</small>' + (first ? '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9969492367151468" crossorigin="anonymous"></' + 'script>' : '') + '<ins class="adsbygoogle" style="display:block" data-ad-format="fluid" data-ad-layout-key="' + AD_ATTR.k + '" data-ad-client="' + AD_ATTR.c + '" data-ad-slot="' + AD_ATTR.s + '"></ins><script>(adsbygoogle = window.adsbygoogle || []).push({});</' + 'script></aside>';
  const AD = adUnit(true, 1), AD2 = adUnit(false, 2), AD3 = adUnit(false, 3);
  const block = '<script type="application/ld+json">' + ld + '</script>' +
    (assets && assets.css ? '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="stylesheet" href="' + FONTS_URL + '"><link rel="stylesheet" href="' + assets.css + '">' : '<style>' + CHURCH_CSS + '</style>') +
    '<div class="cp" id="c3v2"><div class="cp-next" id="cp-next" role="status" aria-live="polite">Next service: <b>' + fm(svc[0].time) + '</b> · ' + esc(new Date(date + 'T12:00:00Z').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' })) + '</div>' +
    '<header class="cp-hero"><div><nav class="cp-crumbs" aria-label="Breadcrumb"><ol>' + [{ name: 'Home', path: '/' }].concat(prof.crumbs && prof.crumbs.length ? prof.crumbs : [{ name: 'Christmas Eve services', path: '/christmas-eve-services-near-me' }, { name: prof.city_name, path: prof.city_path }]).map(c => '<li><a href="' + esc(c.path) + '">' + esc(c.name) + '</a></li>').join('') + '<li><span aria-current="page">' + esc(ch.short_name || ch.name) + '</span></li></ol></nav>' +
    '<p class="cp-eye" style="margin-top:14px">' + esc(new Date(date + 'T12:00:00Z').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })) + ' · ' + esc(prof.tradition) + ' · ' + esc(prof.area) + '</p><h2 class="cp-h1 cp-vh">Christmas Eve at ' + esc(ch.name) + ', ' + esc(loc) + '</h2><p class="cp-sub">' + esc(addr) + '</p>' +
    '<p class="cp-answer"><b>' + svc.length + ' service' + (svc.length > 1 ? 's' : '') + '</b> on ' + esc(dateLabel) + ': <b>' + esc(list(times)) + '</b> ' + esc(prof.tz_label) + '. ' +
    (kids.length ? 'Families: ' + esc(list(kids.map(s => fm(s.time)))) + '. ' : '') + (candle.length ? 'Candlelight: ' + esc(list(candle.map(s => fm(s.time)))) + '.' : '') + '</p>' +
    '<p class="cp-verify">Confirmed on the church\'s own page · ' + esc(checkedLabel) + '</p>' +
    pills + stats + '<div class="cp-cta"><a class="cp-link p" href="' + esc(mapUrl) + '" target="_blank" rel="noopener">Get directions</a><div class="cp-cal" id="cp-cal"><label for="cp-calsel">Add a service to your calendar</label><select id="cp-calsel">' + svc.map((s, i) => '<option value="' + i + '">' + fm(s.time) + ' · ' + esc(s.name) + '</option>').join('') + '</select><a class="cp-btn p" id="cp-gcal" href="' + esc(gcal(svc[0])) + '" target="_blank" rel="noopener">Add to Google Calendar</a><button type="button" class="cp-btn" id="cp-all">Apple or Outlook (.ics)</button>' + (svc.length > 1 ? '<button type="button" class="cp-btn" id="cp-allics">All ' + svc.length + ' (.ics)</button>' : '') + '</div><a class="cp-link" href="' + esc(prof.church_page) + '" target="_blank" rel="noopener">Church\'s Christmas page</a><button type="button" class="cp-btn cp-share">Share</button></div></div>' +
    '<div class="cp-art">' + img('title', 500, alt.title, '', false) + '</div></header>' +
    watchSec + JUMP + '<div class="cp-tools"><button type="button" id="cp-exp">Expand all</button><button type="button" id="cp-col">Collapse all</button><button type="button" id="cp-print">Print</button></div><div class="cp-main">' + sec('cp-t', 'Pick your service', PICK + '<h3 class="cp-h3">Your evening at a glance</h3>' + TL + '<div class="cp-chips" role="group" aria-label="Filter services">' + chips + '</div><ol class="cp-list">' + cards + '</ol><p class="cp-sun">Sunset in ' + esc(prof.city_name) + ' on Dec 24 is about <b>' + sunLabel + '</b>, so ' + svc.filter(s => s.l[0] === 'day').length + ' of these start in daylight and ' + svc.filter(s => s.l[0] === 'dark').length + ' start after dark.</p>', 'Every Christmas Eve service in order. Tap a filter to find the right ' + esc(ch.short_name || ch.name) + ' service for your family.', '', true) +
    AD + story + AD2 + fam + know + MAGIC + GET + AD3 + MORE +
    (also ? sec('cp-a', 'More Christmas at ' + ch.name, '<ul class="cp-also">' + also + '</ul>', 'Other services and events this season, from the church\'s own page.', (prof.also || []).length + ' more things happening this season') : '') +
    (nearHtml ? sec('cp-n', 'Nearby Christmas Eve services', '<ul class="cp-near">' + nearHtml + '</ul><p class="cp-links" style="margin-top:12px"><a class="cp-link" href="' + prof.city_path + '">All ' + esc(prof.city_name) + ' services</a>' + (prof.tradition_path ? '<a class="cp-link" href="' + prof.tradition_path + '">' + esc(prof.tradition) + ' services in ' + esc(prof.city_name) + '</a>' : '') + '</p>', '', near.map(n => n.name).slice(0, 3).join(' · ')) : '') +
    sec('cp-f', 'Questions about Christmas Eve at ' + ch.name, faqHtml + '<p class="cp-src">Source: ' + esc(prof.website_label) + ', the church\'s own page, checked ' + esc(checkedLabel) + '. Confirmed here means ' + esc(ch.name) + '\'s own page gives the time for 2026.</p>', '', faq.length + ' quick answers: times, families, address and where the times come from') + '</div>' +
    BAR + '<div class="cp-pr"><b>' + esc(ch.name) + '</b> · ' + esc(addr) + '<br>' + esc(list(times)) + ' ' + esc(prof.tz_label) + ' on ' + esc(dateLabel) + '. Confirmed ' + esc(checkedLabel) + '. Updated list: ' + esc(url) + '</div><p class="cp-fine">A free public list. We do not endorse any church or faith, and no church pays to be listed.</p></div>' +
    '<script type="application/json" id="cp-data">' + JSON.stringify(data).replace(/</g, '\\u003c') + '</script>' + (assets && assets.js ? '<script defer src="' + assets.js + '"></' + 'script>' : '<script>' + CHURCH_JS + '</' + 'script>');
  const page = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + esc(titleText) + '</title><meta name="description" content="' + esc(descText) + '"><link rel="canonical" href="' + url + '"><link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Nunito:wght@400;700;800&display=swap" rel="stylesheet"></head><body style="margin:0;background:#fbf5ea">' + block + '</body></html>';
  const head = { title: titleText, description: descText, canonical: url, jsonld: ld };
  return { page, block, head, svc: svc.length, h1: 'Christmas Eve at ' + ch.name + ', ' + loc + ' (2026)' };
}

export { fm, esc, mins, hav, miles, ORIGIN };
