// The new train museum hub (Dec 29 2026, Matt: "completely redo the train museum hub", "search to work like our site
// search and be powered by a database", then "do it" on the preview). Three parts:
//   museumHub(html)        the page: adds the new hub above the old one. Until MUSEUM_HUB_LIVE is true it only shows at
//                          /train-museums?hub=new (the browser decides, so the cached page is the same for everyone).
//   museumHubData(env,ctx) what the hub searches: every museum and feature from D1 rally-events (mu_* tables), plus
//                          rides that can be booked on FareHarbor today from rally-offers. Kept an hour.
//   MH_JS                  the browser code (museum-hub.client.js + the site search's word reader), made by
//                          tools/museum-db/client.mjs.
// The state grid, the town list, the FAQ and the A to Z links are read from the old hub's own markup, so nothing is
// kept in two places. docs/museum-hub.md has the whole story and the launch steps.
import { MH_JS } from "./museum-hub.gen.js";

export const MUSEUM_HUB_LIVE = true;   // true: the new hub is what everyone sees (the old one stays reachable at ?hub=old)
export const HUB_PRICE_CAP = 0;         // a ride above this many dollars is not featured; 0 is no limit (Matt, Dec 29: "show experiences more than 150")
export const HUB_SKIP = new Set(["fareharbor:uprrmuseum:142567"]);   // school programs and the like that read as rides

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
// Mediavine places (Dec 29 2026, Matt: "optimize media vine placements"): the site's own empty slot, which mediavine.js
// tags and Mediavine fills. They are in the page from the start and never move: after the 4th, 12th and 24th result,
// beside the results on a computer (it follows the reader down the list), and between the sections below.
const ad = (n) => `<aside class="rtt-ad rtt-ad--mv" aria-label="Advertisement ${n}"></aside>`;
const CSS = `#rtt-mhub{--ink:#2b2622;--muted:#5f5650;--coral:#ee7b6c;--coral-d:#e0665b;--red:#9a3229;--cream:#fbf5ea;--sand:#f4ead8;--gold:#f6b34a;--line:rgba(43,38,34,.14);--card:#fff;--ok:#2f7d55}
#rtt-mhub *{box-sizing:border-box;min-width:0}
#rtt-mhub{max-width:1200px;margin:0 auto;padding:clamp(8px,2vw,24px) 0 24px;color:var(--ink);font:16px/1.5 Nunito,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;text-align:left}
#rtt-mhub h1,#rtt-mhub h2,#rtt-mhub h3{font-family:Fraunces,Georgia,serif;font-weight:600;letter-spacing:-.015em;line-height:1.08;margin:0;text-wrap:balance}
#rtt-mhub h2{font-size:clamp(27px,3.4vw,40px)}
#rtt-mhub a{color:var(--red)}
#rtt-mhub button{font:inherit;color:inherit;cursor:pointer}
#rtt-mhub img{max-width:100%;height:auto;display:block}
#rtt-mhub :focus-visible{outline:3px solid var(--red);outline-offset:2px}
#rtt-mhub .mh-band{padding:clamp(32px,5vw,64px) max(5vw,16px)}
#rtt-mhub .mh-in{max-width:1200px;margin:auto}
#rtt-mhub [hidden]{display:none!important}
#rtt-mhub .mh-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
#rtt-mhub .mh-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:46px;padding:0 22px;border-radius:99px;border:2px solid var(--coral);background:var(--coral);color:var(--ink);font-weight:800;text-decoration:none;white-space:nowrap}
#rtt-mhub .mh-btn:hover{background:var(--coral-d);border-color:var(--coral-d)}
#rtt-mhub .mh-btn.mh-k{background:var(--ink);border-color:var(--ink);color:var(--cream)}
#rtt-mhub .mh-btn.mh-k:hover{background:#463e38}
#rtt-mhub .mh-btn.mh-o{background:#fff;border-color:var(--ink)}
#rtt-mhub .mh-btn.mh-o:hover{background:var(--ink);color:var(--cream)}
@media(prefers-reduced-motion:reduce){#rtt-mhub *,#rtt-mhub *::before,#rtt-mhub *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
}
#rtt-mhub .mh-hero{padding-top:clamp(30px,5vw,64px);padding-bottom:10px}
#rtt-mhub .mh-eye{margin:0 0 10px;font:italic 500 clamp(18px,1.8vw,22px) Fraunces,serif;color:var(--red)}
#rtt-mhub .mh-hero h1{font-size:clamp(44px,6.6vw,84px);line-height:.96;letter-spacing:-.025em}
#rtt-mhub .mh-hero .mh-lede{margin:16px 0 0;font-size:clamp(17px,1.5vw,19px);max-width:36em;color:#3d3631}
#rtt-mhub #mh-stats{display:flex;flex-wrap:wrap;gap:6px 0;list-style:none;margin:16px 0 0;padding:0;font-weight:700;font-size:15px;color:#4f4741}
#rtt-mhub #mh-stats li{padding:0 14px;border-left:1px solid rgba(43,38,34,.22);line-height:1.2}
#rtt-mhub #mh-stats li:first-child{padding-left:0;border:0}
#rtt-mhub #mh-stats b{color:var(--ink);font-weight:800}
#rtt-mhub .mh-bar{position:sticky;top:0;z-index:20;padding:12px max(5vw,16px);transition:background .2s}
#rtt-mhub .mh-bar.mh-stuck{background:var(--cream);box-shadow:0 10px 20px -18px rgba(43,38,34,.6)}
#rtt-mhub .mh-box{display:flex;align-items:center;gap:6px;max-width:760px;background:#fff;border-radius:99px;padding:6px;box-shadow:0 14px 34px -16px rgba(43,38,34,.45),0 0 0 1px var(--line);position:relative}
#rtt-mhub .mh-box:focus-within{box-shadow:0 14px 34px -16px rgba(43,38,34,.45),0 0 0 2px var(--ink)}
#rtt-mhub .mh-bar .mh-in{display:flex}
#rtt-mhub .mh-fld{flex:1;position:relative}
#rtt-mhub .mh-fld svg{position:absolute;left:16px;top:15px;width:22px;height:22px;color:var(--red)}
#rtt-mhub #mh-q{width:100%;height:52px;border:0;border-radius:99px;background:none;padding:0 8px 0 50px;font:inherit;font-size:18px;font-weight:600;color:var(--ink);outline:0}
#rtt-mhub #mh-q::-webkit-search-cancel-button{display:none}
#rtt-mhub #mh-q::placeholder{color:#6d635c;opacity:1}
#rtt-mhub #mh-clr{flex:none;width:44px;height:44px;border:0;background:none;font-size:26px;line-height:1;color:var(--muted);border-radius:50%}
#rtt-mhub #mh-go{min-height:52px;padding:0 28px;font-size:17px}
#rtt-mhub #mh-ac{position:absolute;z-index:9;left:0;right:0;top:70px;margin:0;padding:6px;list-style:none;background:#fff;border-radius:20px;box-shadow:0 24px 60px -12px rgba(43,38,34,.5),0 0 0 1px var(--line);max-height:70vh;overflow:auto}
#rtt-mhub #mh-ac li{display:flex;justify-content:space-between;align-items:center;gap:12px;min-height:46px;padding:8px 14px;border-radius:12px;cursor:pointer}
#rtt-mhub #mh-ac li[aria-selected=true],#rtt-mhub #mh-ac li:hover{background:var(--sand)}
#rtt-mhub #mh-ac small{color:var(--muted);font-size:14px;text-align:right;flex:none}
#rtt-mhub #mh-ac b{font-weight:800}
#rtt-mhub #mh-ac .mh-cap{min-height:0;padding:8px 14px 2px;font-size:13px;font-weight:800;color:var(--muted);cursor:default;background:none!important}
#rtt-mhub .mh-sub{padding-top:2px;padding-bottom:22px}
#rtt-mhub #mh-msg{margin:0 0 10px;color:var(--red);font-weight:800}
#rtt-mhub .mh-qrow{display:flex;gap:8px;align-items:center}
#rtt-mhub #mh-me{flex:none;min-height:44px;padding:0 16px;font-size:15px}
#rtt-mhub #mh-me svg{width:16px;height:16px}
#rtt-mhub #mh-quick{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding:3px;flex:1;mask-image:linear-gradient(90deg,#000 calc(100% - 40px),transparent)}
#rtt-mhub .mh-pill{flex:none;min-height:44px;padding:0 16px;border-radius:99px;border:1.5px solid rgba(43,38,34,.22);background:#fff;font-weight:700;font-size:15px;white-space:nowrap}
#rtt-mhub .mh-pill small{color:var(--muted);font-size:13px;margin-left:5px}
#rtt-mhub .mh-pill:hover{border-color:var(--ink)}
#rtt-mhub .mh-pill[aria-pressed=true]{background:var(--ink);border-color:var(--ink);color:var(--cream)}
#rtt-mhub .mh-pill[aria-pressed=true] small{color:#d9cdbd}
#rtt-mhub .mh-pill:disabled{opacity:.4;cursor:default}
@media(max-width:600px){#rtt-mhub #mh-q{font-size:16px;height:48px;padding-left:44px}
#rtt-mhub .mh-fld svg{left:13px;top:13px}
#rtt-mhub #mh-go{min-height:48px;padding:0 18px;font-size:16px}
#rtt-mhub #mh-ac{top:64px}
#rtt-mhub .mh-bar{padding-block:10px}
#rtt-mhub .mh-nav{display:none}
#rtt-mhub #mh-stats li:nth-child(n+3){display:none}
}
#rtt-mhub .mh-feat{padding-top:10px;padding-bottom:40px}
#rtt-mhub .mh-fh{display:flex;justify-content:space-between;align-items:end;gap:12px;flex-wrap:wrap}
#rtt-mhub .mh-fh h2{font-size:clamp(26px,3vw,34px)}
#rtt-mhub .mh-fh p{margin:4px 0 0;color:var(--muted);font-size:15px}
#rtt-mhub .mh-nav{display:flex;gap:8px}
#rtt-mhub .mh-nav button{width:46px;height:46px;border-radius:50%;border:2px solid var(--ink);background:#fff;font-size:20px;line-height:1}
#rtt-mhub .mh-nav button:hover{background:var(--ink);color:var(--cream)}
#rtt-mhub #mh-strip{display:flex;gap:18px;margin:18px -6px 0;padding:6px 6px 18px;list-style:none;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding-left:6px;scrollbar-width:none}
#rtt-mhub #mh-strip li{flex:none;width:min(78vw,300px);scroll-snap-align:start;background:#fff;border-radius:22px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 18px 34px -24px rgba(43,38,34,.5),0 0 0 1px var(--line)}
#rtt-mhub #mh-strip .mh-im{position:relative;display:block}
#rtt-mhub #mh-strip img{width:100%;aspect-ratio:16/10;object-fit:cover}
#rtt-mhub #mh-strip .mh-when{position:absolute;left:12px;top:12px;background:#fff;color:var(--ink);font-size:13px;font-weight:800;padding:4px 11px;border-radius:99px}
#rtt-mhub #mh-strip .mh-tx{padding:16px 18px 18px;display:flex;flex-direction:column;gap:3px;flex:1}
#rtt-mhub #mh-strip h3{font-size:20px}
#rtt-mhub #mh-strip h3 a{color:inherit;text-decoration:none}
#rtt-mhub #mh-strip h3 a:hover{color:var(--red);text-decoration:underline}
#rtt-mhub #mh-strip .mh-rd{font-weight:700}
#rtt-mhub #mh-strip .mh-pl{color:var(--muted);font-size:14px;font-weight:700}
#rtt-mhub #mh-strip .mh-ft{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:auto;padding-top:14px}
#rtt-mhub #mh-strip .mh-pr{font:600 24px Fraunces,serif}
#rtt-mhub #mh-strip .mh-pr small{font:700 13px Nunito,sans-serif;color:var(--muted);margin-right:4px}
#rtt-mhub .mh-res{padding-top:36px;background:#fffdf8;border-top:1px solid var(--line)}
#rtt-mhub .mh-cols{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,440px);gap:44px;align-items:start}
#rtt-mhub .mh-hd{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;justify-content:space-between}
#rtt-mhub .mh-hd h2{font-size:clamp(24px,2.8vw,32px)}
#rtt-mhub .mh-tools{display:flex;gap:8px}
#rtt-mhub #mh-sort,#rtt-mhub #mh-fbtn{height:44px;border:1.5px solid rgba(43,38,34,.22);border-radius:99px;background:#fff;font:inherit;font-weight:700;padding:0 12px;color:var(--ink)}
#rtt-mhub #mh-fbtn{display:none}
#rtt-mhub #mh-fbtn b{background:var(--ink);color:var(--cream);border-radius:99px;padding:1px 8px;margin-left:6px;font-size:13px}
#rtt-mhub #mh-chips{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 0}
#rtt-mhub #mh-chips:empty{display:none}
#rtt-mhub #mh-chips button{min-height:44px;border:0;border-radius:99px;background:var(--ink);color:var(--cream);font-weight:700;font-size:15px;padding:0 14px}
#rtt-mhub #mh-chips .mh-all{background:none;color:var(--red);text-decoration:underline}
#rtt-mhub #mh-note{margin:14px 0 0;padding:12px 16px;background:var(--sand);border-radius:12px}
#rtt-mhub #mh-list{margin:16px 0 0}
#rtt-mhub #mh-list ul{display:grid;gap:12px}
#rtt-mhub #mh-list ul:not(:empty){margin-bottom:12px}
#rtt-mhub .mh-card{background:#fff;border:1px solid var(--line);border-radius:22px;box-shadow:0 14px 28px -26px rgba(43,38,34,.55);padding:16px 18px;display:grid;grid-template-columns:minmax(0,1fr);gap:0 16px}
#rtt-mhub .mh-card.mh-ph{grid-template-columns:clamp(104px,27%,200px) minmax(0,1fr)}
#rtt-mhub .mh-card .mh-im img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:14px}
#rtt-mhub .mh-top{display:flex;justify-content:space-between;gap:12px;align-items:start}
#rtt-mhub .mh-card h3{font-size:21px}
#rtt-mhub .mh-card h3 a{color:inherit;text-decoration:none}
#rtt-mhub .mh-card h3 a:hover{color:var(--red);text-decoration:underline;text-underline-offset:3px}
#rtt-mhub .mh-mi{flex:none;background:var(--sand);border-radius:99px;padding:2px 11px;font-weight:800;font-size:14px;white-space:nowrap}
#rtt-mhub .mh-pl{color:var(--muted);font-weight:700;font-size:15px;margin-top:2px}
#rtt-mhub .mh-st{display:flex;flex-wrap:wrap;gap:2px 14px;margin-top:8px;font-weight:700;font-size:15px}
#rtt-mhub .mh-st i{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:6px;background:#b9aea2}
#rtt-mhub .mh-st .mh-o i{background:var(--ok)}
#rtt-mhub .mh-st .mh-x{color:var(--red)}
#rtt-mhub .mh-mi{background:var(--sand)}
#rtt-mhub .mh-st .mh-x i{background:var(--red)}
#rtt-mhub .mh-has{margin:8px 0 0;font-size:15px;color:var(--muted)}
#rtt-mhub .mh-has b{color:var(--red);font-weight:800}
#rtt-mhub .mh-has span{color:var(--ink);font-weight:700}
#rtt-mhub .mh-act{display:flex;flex-wrap:wrap;align-items:center;gap:6px 16px;margin-top:12px}
#rtt-mhub .mh-lk{min-height:44px;display:inline-flex;align-items:center;gap:4px;border:0;background:none;padding:0;font-weight:800;color:var(--ink);text-decoration:underline;text-underline-offset:4px;text-decoration-color:var(--red);text-decoration-thickness:1.5px}
#rtt-mhub .mh-lk:hover{color:var(--red)}
#rtt-mhub .mh-ql{grid-column:1/-1;margin:12px 0 0;padding:14px 0 0;border-top:1px solid var(--line);display:grid;grid-template-columns:110px minmax(0,1fr);gap:8px 14px;font-size:15px}
#rtt-mhub .mh-ql dt{font-weight:800;color:var(--muted)}
#rtt-mhub .mh-ql dd{margin:0}
#rtt-mhub #mh-more{width:100%;min-height:52px;margin-top:16px;border:2px solid var(--ink);background:#fff;border-radius:99px;font-weight:800}
#rtt-mhub #mh-more:hover{background:var(--ink);color:var(--cream)}
#rtt-mhub .mh-side{position:sticky;top:98px;max-height:calc(100vh - 110px);overflow:auto;padding-right:4px}
#rtt-mhub .mh-side h2{font-size:22px}
#rtt-mhub .mh-sh,#rtt-mhub .mh-sf{display:none}
#rtt-mhub #mh-map{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:4px;margin-top:12px}
#rtt-mhub #mh-map button{aspect-ratio:1;border:0;border-radius:7px;padding:0;background:color-mix(in srgb,var(--coral) calc(var(--v)*1%),#f4ead8);display:grid;place-content:center;line-height:1.1;font-size:12px;font-weight:800;transition:background .3s}
#rtt-mhub #mh-map button small{font-size:11px;font-weight:700}
#rtt-mhub #mh-map button[data-z="1"]{color:#8b8077}
#rtt-mhub #mh-map button[aria-pressed=true]{background:var(--ink)!important;color:var(--cream)}
#rtt-mhub #mh-map button:hover{box-shadow:0 0 0 2px var(--ink)}
#rtt-mhub #mh-mapnote{margin:10px 0 0;color:var(--muted);font-size:14px}
#rtt-mhub #mh-groups h3{font-size:17px;margin:20px 0 8px}
#rtt-mhub #mh-groups div{display:flex;flex-wrap:wrap;gap:6px}
#rtt-mhub #mh-groups .mh-pill{font-size:14px;padding:0 13px}
#rtt-mhub #mh-shade{position:fixed;inset:0;z-index:29;background:rgba(43,38,34,.55)}
@media(max-width:960px){#rtt-mhub .mh-cols{grid-template-columns:minmax(0,1fr)}
#rtt-mhub #mh-fbtn{display:inline-flex;align-items:center}
#rtt-mhub .mh-side{position:fixed;z-index:30;inset:auto 0 0 0;top:auto;max-height:88dvh;background:var(--cream);border-radius:22px 22px 0 0;padding:0 16px;transform:translateY(105%);transition:transform .25s;visibility:hidden}
#rtt-mhub .mh-side.mh-open{transform:none;visibility:visible}
#rtt-mhub .mh-sh{display:flex;justify-content:space-between;align-items:center;position:sticky;top:0;background:var(--cream);padding:14px 0 8px;z-index:1}
#rtt-mhub .mh-sh button{width:44px;height:44px;border:0;background:var(--sand);border-radius:50%;font-size:22px;line-height:1}
#rtt-mhub .mh-sf{display:block;position:sticky;bottom:0;background:var(--cream);padding:12px 0 16px}
#rtt-mhub .mh-sf .mh-btn{width:100%;min-height:52px}
#rtt-mhub .mh-side h2.mh-d{display:none}
#rtt-mhub #mh-map button{font-size:clamp(10px,2.6vw,15px)}
#rtt-mhub #mh-map button small{font-size:clamp(9px,2.3vw,13px)}
}
@media(max-width:520px){#rtt-mhub .mh-card{padding:14px}
#rtt-mhub .mh-card.mh-ph{grid-template-columns:minmax(0,1fr)}
#rtt-mhub .mh-card.mh-ph .mh-im img{aspect-ratio:16/9;margin-bottom:12px}
#rtt-mhub .mh-ql{grid-template-columns:minmax(0,1fr);gap:2px}
#rtt-mhub .mh-ql dd{margin-bottom:8px}
#rtt-mhub .mh-act .mh-btn{width:100%}
}
#rtt-mhub .mh-ideas{background:var(--red);color:var(--cream)}
#rtt-mhub .mh-ideas h2{color:#fff}
#rtt-mhub #mh-ideas{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin-top:22px;border-top:1.5px solid rgba(251,245,234,.5)}
#rtt-mhub #mh-ideas button{text-align:left;border:0;border-bottom:1.5px solid rgba(251,245,234,.5);background:none;padding:16px 14px 18px 0;display:grid;gap:4px;align-content:start}
#rtt-mhub #mh-ideas b{font:600 clamp(38px,5vw,56px)/1 Fraunces,serif}
#rtt-mhub #mh-ideas strong{font-size:18px;font-weight:800;line-height:1.25}
#rtt-mhub #mh-ideas button:hover strong{text-decoration:underline;text-underline-offset:4px}
@media(max-width:860px){#rtt-mhub #mh-ideas{grid-template-columns:repeat(2,minmax(0,1fr))}
}
#rtt-mhub #mh-states{columns:4;column-gap:32px;list-style:none;padding:0;margin:20px 0 0}
#rtt-mhub #mh-states a{display:flex;justify-content:space-between;min-height:44px;align-items:center;border-bottom:1px solid var(--line);color:var(--ink);text-decoration:none;font-weight:700;break-inside:avoid}
#rtt-mhub #mh-states a:hover{color:var(--red)}
#rtt-mhub #mh-states span{color:var(--muted)}
@media(max-width:960px){#rtt-mhub #mh-states{columns:3}
}
@media(max-width:620px){#rtt-mhub #mh-states{columns:2;column-gap:20px}
#rtt-mhub #mh-states a{font-size:15px}
}
#rtt-mhub .mh-also{background:var(--cream);padding-block:8px}
#rtt-mhub .mh-also .mh-in{display:grid;grid-template-columns:1fr 1fr;gap:16px}
#rtt-mhub .mh-also a{display:block;background:#fff;border-radius:22px;padding:22px 24px;color:var(--ink);text-decoration:none;border:1px solid var(--line)}
#rtt-mhub .mh-also a:hover{border-color:var(--ink)}
#rtt-mhub .mh-also h2{font-size:24px}
#rtt-mhub .mh-also p{margin:6px 0 0;color:var(--muted)}
#rtt-mhub .mh-also span{display:inline-block;margin-top:10px;font-weight:800;color:var(--red)}
@media(max-width:700px){#rtt-mhub .mh-also .mh-in{grid-template-columns:minmax(0,1fr)}
}
#rtt-mhub #mh-faq{margin-top:16px;border-top:1px solid var(--line)}
#rtt-mhub #mh-faq details{border-bottom:1px solid var(--line)}
#rtt-mhub #mh-faq summary{padding:14px 0;font-weight:800;font-size:17px;cursor:pointer}
#rtt-mhub #mh-faq p{margin:0 0 18px;max-width:75ch}
#rtt-mhub footer{padding-block:22px;font-size:14px;background:var(--ink);color:#d9cdbd}
#rtt-mhub p{margin:0}
#rtt-mhub ul,#rtt-mhub ol{list-style:none;margin:0;padding:0}
#rtt-mhub li{margin:0}
#rtt-mhub h1,#rtt-mhub h2,#rtt-mhub h3{color:var(--ink);text-transform:none}
#rtt-mhub button,#rtt-mhub select,#rtt-mhub input{font-family:inherit;letter-spacing:0;text-transform:none;box-shadow:none}
#rtt-mhub #mh-q{-webkit-appearance:none;appearance:none;margin:0;box-shadow:none}
#rtt-mhub .mh-band{padding-inline:0}
#rtt-mhub .mh-hero{padding-top:0}
#rtt-mhub .mh-bar{padding-inline:0;margin-inline:-8px;padding-left:8px;padding-right:8px;border-radius:0 0 24px 24px}
#rtt-mhub .mh-res{background:none;border-top:1px solid var(--line)}
#rtt-mhub .mh-ideas{border-radius:28px;padding-inline:clamp(20px,4vw,44px)}
#rtt-mhub .mh-ideas h2{color:#fff}
#rtt-mhub .mh-ideas button{color:var(--cream)}
#rtt-mhub .mh-also{background:none}
#rtt-mhub .mh-foot{margin:8px 0 0;font-size:14px;color:var(--muted)}
#rtt-mhub .mh-eye,#rtt-mhub .mh-lede{margin-bottom:0}
#rtt-mhub #mh-groups{margin-top:16px;border-bottom:1px solid var(--line)}
#rtt-mhub #mh-groups details{border-top:1px solid var(--line)}
#rtt-mhub #mh-groups summary{min-height:50px;display:flex;align-items:center;justify-content:space-between;gap:10px;font:600 18px Fraunces,Georgia,serif;cursor:pointer;list-style:none}
#rtt-mhub #mh-groups summary::-webkit-details-marker{display:none}
#rtt-mhub #mh-groups summary::after{content:"+";font:600 22px Nunito,sans-serif;color:var(--muted)}
#rtt-mhub #mh-groups details[open] summary::after{content:"\\2212"}
#rtt-mhub #mh-groups summary b{margin-right:auto;background:var(--ink);color:var(--cream);border-radius:99px;padding:0 8px;font:800 13px/20px Nunito,sans-serif}
#rtt-mhub #mh-groups details>div{padding:2px 0 16px}
#rtt-mhub .mh-ad{text-align:center;overflow:hidden}
#rtt-mhub .mh-ad aside.rtt-ad--mv:has(*){margin:6px 0 18px!important}
#rtt-mhub .mh-adband aside.rtt-ad--mv:has(*){margin:8px 0 28px!important}
#rtt-mhub .mh-sidead{display:none}
@media(min-width:961px){#rtt-mhub .mh-cols{align-items:stretch}
#rtt-mhub .mh-side{position:static;max-height:none;overflow:visible;padding-right:0;display:flex;flex-direction:column}
#rtt-mhub .mh-sidead{display:block;flex:1;margin-top:22px;min-height:0}
#rtt-mhub .mh-sidead>div{position:sticky;top:104px;text-align:center}}
#rtt-mhub #mh-strip,#rtt-mhub #mh-quick,#rtt-mhub #mh-strip li,#rtt-mhub #mh-map button,#rtt-mhub .mh-card,#rtt-mhub .mh-fld{position:relative}
#rtt-mhub .mh-sr{clip:rect(0 0 0 0);white-space:nowrap;border:0;padding:0;margin:-1px}
#rtt-mhub .mh-skip{position:absolute;left:-9999px;top:0;z-index:30;background:var(--ink);color:var(--cream);padding:12px 18px;border-radius:0 0 12px 0;font-weight:800}
#rtt-mhub .mh-skip:focus{left:0}
#rtt-mhub #mh-count:focus,#rtt-mhub #mh-find:focus{outline:0}
#rtt-mhub .mh-btn:hover{background:#f39486;border-color:#f39486}
#rtt-mhub .mh-btn.mh-k:hover{background:#463e38;border-color:#463e38}
#rtt-mhub .mh-box{box-shadow:0 14px 34px -16px rgba(43,38,34,.45),0 0 0 1.5px #8a7f76}
#rtt-mhub .mh-box:focus-within{box-shadow:0 14px 34px -16px rgba(43,38,34,.45),0 0 0 3px var(--ink)}
#rtt-mhub .mh-pill,#rtt-mhub #mh-sort,#rtt-mhub #mh-fbtn,#rtt-mhub #mh-stsel{border-color:rgba(43,38,34,.55)}
#rtt-mhub .mh-pill:disabled{border-color:rgba(43,38,34,.22)}
#rtt-mhub #mh-map button[data-z="1"]{color:#6b6159}
#rtt-mhub .mh-ideas :focus-visible{outline-color:#fff}
#rtt-mhub .mh-stl{display:block;margin:12px 0 4px;font-weight:800;font-size:15px}
#rtt-mhub #mh-stsel{width:100%;height:48px;border-width:1.5px;border-style:solid;border-radius:14px;background:#fff;font-size:16px;font-weight:700;padding:0 12px;color:var(--ink)}
#rtt-mhub .mh-cv{content-visibility:auto;contain-intrinsic-size:auto 900px}
@media(max-width:600px){#rtt-mhub .mh-hero h1{font-size:clamp(36px,11vw,44px)}
#rtt-mhub #mh-strip li{width:min(82vw,300px)}
#rtt-mhub .mh-feat{padding-bottom:26px}
#rtt-mhub .mh-fh h2{font-size:26px}
#rtt-mhub .mh-hd{align-items:flex-start}
#rtt-mhub .mh-tools{width:100%}#rtt-mhub .mh-tools>*{flex:1}#rtt-mhub .mh-tools label,#rtt-mhub #mh-sort{width:100%}
#rtt-mhub #mh-fbtn{justify-content:center}
#rtt-mhub .mh-act{gap:2px 18px}
#rtt-mhub .mh-ideas{padding-inline:18px}#rtt-mhub #mh-ideas b{font-size:34px}#rtt-mhub #mh-ideas strong{font-size:16px}}
@media(max-width:600px){#rtt-mhub .mh-nav{display:none}#rtt-mhub #mh-stats li{border:0;padding:0 14px 0 0}}
@media(max-width:350px){#rtt-mhub #mh-fbtn{padding:0 8px;font-size:14px;white-space:nowrap}#rtt-mhub #mh-sort{padding:0 6px;font-size:14px}#rtt-mhub #mh-go{padding:0 14px}#rtt-mhub #mh-q{padding-left:40px}#rtt-mhub .mh-fld svg{left:11px}}
#rtt-mhub .mh-side{z-index:2147483000}
#rtt-mhub #mh-shade{z-index:2147482999}
#rtt-mhub #mh-states{columns:3;column-gap:28px;margin-top:20px}
#rtt-mhub #mh-states details{break-inside:avoid;border-bottom:1px solid var(--line)}
#rtt-mhub #mh-states summary{display:flex;justify-content:space-between;gap:10px;min-height:46px;align-items:center;font-weight:700;cursor:pointer;list-style:none}
#rtt-mhub #mh-states summary::-webkit-details-marker{display:none}
#rtt-mhub #mh-states summary span{color:var(--muted);font-weight:700}
#rtt-mhub #mh-states summary:hover{color:var(--red)}
#rtt-mhub #mh-states details ul{padding:0 0 12px}
#rtt-mhub #mh-states details li{padding:5px 0;font-size:15px;line-height:1.35}
#rtt-mhub #mh-states details li small{display:block;color:var(--muted);font-size:13px}
#rtt-mhub #mh-states details a{font-weight:700}
#rtt-mhub #mh-states .mh-sg{display:inline-block;margin:2px 0 6px;font-weight:800}
@media(max-width:960px){#rtt-mhub #mh-states{columns:2}}
@media(max-width:560px){#rtt-mhub #mh-states{columns:1}}
`;

/* ---------- the page ---------- */
const SWITCH = `<style id="rtt-mhub-sw-css">#rtt-mhub{display:none}.rtt-mhub-on #rtt-mhub{display:block}.rtt-mhub-on #rtt-train-museums{display:none!important}</style><script id="rtt-mhub-sw">(function(){try{var h=new URLSearchParams(location.search).get("hub"),live=${MUSEUM_HUB_LIVE};if(h==="new"||(live&&h!=="old"))document.documentElement.classList.add("rtt-mhub-on")}catch(e){}})();</script>`;
const ICON = { search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>', pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/></svg>' };

// what the old hub already holds: the state grid, the towns, the FAQ and a link to every museum
export function readOldHub(old) {
  const tiles = [...old.matchAll(/class="rtt-mh-tile" href="\/museums\/train-museums-([a-z-]+)" style="grid-column:(\d+);grid-row:(\d+);[^"]*" aria-label="Train museums in ([^:"]+): (\d+)"><b>([A-Z]{2})/g)].map((x) => ({ u: x[1], c: +x[2], r: +x[3], n: x[4].replace(/&amp;/g, "&"), k: +x[5], s: x[6] }));
  let g = null; try { g = JSON.parse((old.match(/id="rtt-mh-data"[^>]*>([\s\S]*?)<\/script>/) || [])[1]).g; } catch (e) { }
  const fq = old.indexOf('<div class="rtt-lp__faq">'), faq = fq < 0 ? [] : [...old.slice(fq).matchAll(/<details[^>]*><summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)].slice(0, 30).map((x) => [x[1], x[2]]);
  const li = old.indexOf('id="rtt-mh-list"'), end = li < 0 ? -1 : old.indexOf("</ul>", li), by = {};
  if (end > 0) for (const x of old.slice(li, end).matchAll(/<li data-g="[^"]*" data-s="([A-Z]{2})"><a href="(\/museums\/[a-z0-9-]+)">([\s\S]*?)<\/a><small>([\s\S]*?)<\/small><\/li>/g)) (by[x[1]] ||= []).push([x[2], x[3], x[4]]);
  return { tiles, g, faq, by };
}

export function hubHtml({ tiles, g, faq, by }) {
  const geo = JSON.stringify({ tiles: tiles.map(({ u, c, r, n, s }) => ({ u, c, r, n, s })) }).replace(/</g, "\\u003c");
  const states = tiles.slice().sort((a, b) => a.n.localeCompare(b.n)).map((t) => { const L = by[t.s] || []; return `<details><summary>${esc(t.n)}<span>${L.length || t.k}</span></summary><a class="mh-sg" href="/museums/train-museums-${t.u}">${esc(t.n)} guide</a><ul>${L.map(([u, n, w]) => `<li><a href="${u}">${n}</a><small>${w}</small></li>`).join("")}</ul></details>`; }).join("");
  return `<div id="rtt-mhub"><style>${CSS}</style>
<a class="mh-skip" href="#mh-find">Skip to the museum list</a>
<header class="mh-band mh-hero"><p class="mh-eye">Rally Takes the Train</p><h1>Find a train museum near you</h1><p class="mh-lede">Steam trains you can ride, trolleys back on their old routes, historic depots and railroad museums in every state. Each of our 650 guides tells the story behind the place, what to see, hours, tickets and tips for a day out with kids. Search a town, a name, or what your kid loves.</p><ul id="mh-stats"></ul></header>
<div id="mh-sen"></div><div class="mh-bar"><div class="mh-in"><form class="mh-box" id="mh-f" role="search" style="flex:1"><div class="mh-fld">${ICON.search}<label class="mh-sr" for="mh-q">Search train museums</label><input id="mh-q" type="search" autocomplete="off" spellcheck="false" enterkeyhint="search" placeholder="Search a town, a train or a museum" role="combobox" aria-expanded="false" aria-controls="mh-ac" aria-autocomplete="list"></div><button type="button" id="mh-clr" aria-label="Clear the search" hidden>×</button><button type="submit" id="mh-go" class="mh-btn">Search</button><ul id="mh-ac" role="listbox" aria-label="Suggestions" hidden></ul></form></div></div><p id="mh-sugn" class="mh-sr" role="status"></p>
<div class="mh-band mh-sub"><p id="mh-msg" role="status" hidden></p><div class="mh-qrow"><button type="button" id="mh-me" class="mh-btn mh-k">${ICON.pin}Near me</button><div id="mh-quick" role="group" aria-label="Popular filters"></div></div></div>
<section class="mh-band mh-feat" id="mh-feat" aria-labelledby="mh-feat-h" hidden><div class="mh-fh"><div><h2 id="mh-feat-h">Book a train ride</h2><p>Real seats you can book now. We may earn a commission when you book.</p></div><div class="mh-nav"><button type="button" id="mh-prev" aria-label="Earlier rides">‹</button><button type="button" id="mh-next" aria-label="More rides">›</button></div></div><ul id="mh-strip" aria-label="Train rides you can book"></ul></section>
<section class="mh-band mh-res" id="mh-find" aria-labelledby="mh-count" tabindex="-1"><div class="mh-cols"><div><div class="mh-hd"><h2 id="mh-count" aria-live="polite" tabindex="-1">Loading every museum</h2><div class="mh-tools"><button type="button" id="mh-fbtn" aria-expanded="false" aria-controls="mh-side">Map and filters</button><label><span class="mh-sr">Sort by</span><select id="mh-sort"><option value="best">Best match</option><option value="near">Closest first</option><option value="name">A to Z</option></select></label></div></div><div id="mh-chips"></div><p id="mh-note" role="status" hidden></p><div id="mh-list"><ul id="mh-l1"></ul><div class="mh-ad" id="mh-ad1">${ad(1)}</div><ul id="mh-l2"></ul><div class="mh-ad" id="mh-ad2" hidden>${ad(2)}</div><ul id="mh-l3"></ul><div class="mh-ad" id="mh-ad3" hidden>${ad(3)}</div><ul id="mh-l4"></ul></div><button id="mh-more" type="button" hidden>Show more</button></div>
<div class="mh-side" id="mh-side" role="region" aria-label="Map and filters"><div class="mh-sh"><h2>Map and filters</h2><button type="button" id="mh-shx" aria-label="Close">×</button></div><h2 class="mh-d">Pick a state</h2><label class="mh-stl" for="mh-stsel">State</label><select id="mh-stsel"><option value="">Every state</option>${tiles.slice().sort((a, b) => a.n.localeCompare(b.n)).map((t) => `<option value="${t.s}">${esc(t.n)}</option>`).join("")}</select><div id="mh-map" role="group" aria-label="States on a map. The list above does the same."></div><p id="mh-mapnote"></p><div id="mh-groups"></div><div class="mh-sidead"><div>${ad(4)}</div></div><div class="mh-sf"><button type="button" class="mh-btn mh-k" id="mh-done">Show museums</button></div></div></div></section><div id="mh-shade" hidden></div>
<section class="mh-band mh-ideas" aria-labelledby="mh-ideas-h"><h2 id="mh-ideas-h">Start with what they love</h2><div id="mh-ideas"></div></section>
<div class="mh-ad mh-adband">${ad(5)}</div>
<section class="mh-band mh-cv" aria-labelledby="mh-states-h"><h2 id="mh-states-h">Every museum, state by state</h2><div id="mh-states">${states}</div></section>
<div class="mh-ad mh-adband">${ad(6)}</div>
<section class="mh-band mh-also" aria-label="More from Rally Takes the Train"><div class="mh-in"><a href="/the-book"><h2>Read it, then go ride one</h2><p>Rally Takes the Train is our picture book about a brave little corgi on a train. Read it the night before you go.</p><span>See the book</span></a><a href="/whistle-stop"><h2>Can’t pick one?</h2><p>Whistle Stop is our free swipe through the museums, with photos, fun facts and quizzes.</p><span>Ride Whistle Stop</span></a></div></section>
${faq.length ? `<section class="mh-band mh-cv" aria-labelledby="mh-faq-h"><h2 id="mh-faq-h">Questions families ask about train museums</h2><div id="mh-faq">${faq.map(([q, a]) => `<details><summary>${q}</summary>${a}</details>`).join("")}</div></section>` : ""}
<div class="mh-ad mh-adband">${ad(7)}</div>
<p class="mh-foot">Ride prices and dates come from each railroad’s FareHarbor page and can change. We may earn a commission when you book, at no cost to you.</p>
<script type="application/json" id="mh-geo">${geo}</script><script id="rtt-mhub-js">${MH_JS}</script></div>`;
}

export function museumHub(html) {
  const src = String(html || "");
  if (src.includes('id="rtt-mhub"')) return src;
  const a = src.indexOf('<article class="rtt-lp" id="rtt-train-museums"'); if (a < 0) return src;
  const e = src.indexOf("</article>", a); if (e < 0) return src;
  const old = readOldHub(src.slice(a, e));
  if (old.tiles.length < 51 || !old.g || Object.keys(old.by).length < 51) return src;   // not the hub we know: leave it alone
  return src.slice(0, a) + SWITCH + hubHtml(old) + src.slice(a);
}

/* ---------- the data ---------- */
const clean = (t) => String(t || "").replace(/\s+[\u2013\u2014]\s+/g, ", ").replace(/\u2014/g, ", ").replace(/!/g, ".").trim();
const cut = (t, n) => { t = clean(t); if (t.length <= n) return t; const p = t.slice(0, n).search(/[.;](?=[^.;]*$)/); return p > 30 ? t.slice(0, p) + "." : t.slice(0, n).replace(/\s+\S*$/, "") + "…"; };
const said = (e) => clean(e).replace(/^[^?.!]{5,140}\?\s*/, "").replace(/^(yes|no)\b[.,;:]?\s*/i, "").replace(/^[a-z]/, (c) => c.toUpperCase());
const miles = (a, b, c, d) => { const r = Math.PI / 180, x = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2; return 7918 * Math.asin(Math.sqrt(x)); };

// one museum, as the browser wants it (short keys keep 650 of them small)
export function hubMuseums(ms, feats) {
  const fx = {}; for (const f of feats) (fx[f.slug] ||= {})[f.key] = f;
  return ms.map((x) => {
    const F = fx[x.slug] || {}, f = [], l = {}, no = {};
    for (const k in F) { if (F[k].value === "no") { if (F[k].ev) no[k] = cut(said(F[k].ev), 130); continue; } f.push(k); if (F[k].value === "limited" && F[k].ev) l[k] = cut(said(F[k].ev), 110); }
    const adm = String(x.admission_text || "");
    const m = { s: x.slug, n: x.name, t: x.town || "", st: x.state, sn: x.state_name || "", la: x.lat == null ? null : +(+x.lat).toFixed(3), lo: x.lng == null ? null : +(+x.lng).toFixed(3), k: x.kind || "", z: x.status, p: x.prominence,
      fr: x.is_free && !/\boutside\b|exterior|booths/i.test(adm) ? (/\btrain fares?\b|\btickets? (sold|needed|\$)|need a ticket|ticketed|\$\d/i.test(adm) ? 2 : 1) : 0,
      $: x.price_for === "admission" && x.price_adult > 0 && x.price_adult <= 40 ? x.price_adult : null, d: x.open_days || "", mo: x.open_months || "", h: cut(x.hours_text, 90), v: x.visit_min ? [x.visit_min, x.visit_max || x.visit_min] : 0, ver: x.verified, f, l, no, a: cut(x.admission_text, 110), b: cut(x.summary, 190) };
    for (const k of Object.keys(m)) if (m[k] === 0 || m[k] === "" || m[k] == null || ((k === "l" || k === "no") && !Object.keys(m[k]).length)) delete m[k];
    return m;
  });
}
// words from each museum's own page that few museums share ("galloping goose", "4-8-4"), as word -> museum numbers
export function hubWords(m, texts) {
  const at = new Map(m.map((x, i) => [x.s, i])), W = new Map();
  for (const x of texts) { const i = at.get(x.slug); if (i == null) continue; for (const w of new Set(String(x.t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f'’]/g, "").match(/[a-z]{4,}|\d-\d{1,2}-\d(?:-\d)?|\d{3,4}/g) || [])) { let s = W.get(w); if (!s) W.set(w, s = new Set()); s.add(i); } }
  const w = {}; for (const [k, s] of W) if (s.size <= 30) w[k] = [...s].map((n) => n.toString(36)).join(".");
  return w;
}
// which museum a FareHarbor listing belongs to, and the one ride to show for it
const OP_STOP = new Set("the and of at in for a an to inc llc co company corporation association society dba railroad railroads railway railways rail road train trains museum museums scenic historic historical heritage depot station tours tour trolley trolleys rides ride park center foundation preservation line lines valley mountain central western eastern northern southern north south east west new old city county state national".split(" "));
const toks = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f'’.]/g, "").split(/[^a-z0-9]+/).filter((x) => x.length > 3 && !OP_STOP.has(x));
const NOT_A_RIDE = /\b(group|groups|homeschool|school|scouts?|scouting|merit badge|bus|field trips?|picnic|charter|private|rental|gift ?cards?|membership|donation|package|luau|segway)\b|\(K-|\dth-/i;
const SCHOOLISH = /\b(program|workshop|class|camp|conversations?)\b/i;   // cheap ones are school visits; dear ones are experiences ("Run One Program": drive a locomotive)
export function pickFeatured(offers, m, cap = HUB_PRICE_CAP) {
  const best = new Map();
  for (const o of offers) {
    if (!(o.p > 0) || (cap > 0 && o.p > cap) || o.lat == null || NOT_A_RIDE.test(o.name || "") || (o.p < 25 && SCHOOLISH.test(o.name || "")) || HUB_SKIP.has(o.id)) continue;
    let near = null; for (let i = 0; i < m.length; i++) { const x = m[i]; if (x.la == null || x.z === "closed" || Math.abs(x.la - o.lat) > 0.12) continue; const d = miles(o.lat, o.lng, x.la, x.lo); if (!near || d < near.d) near = { i, d }; }
    if (!near || near.d > 5) continue;
    const x = m[near.i], place = new Set([...toks(x.t), ...toks(x.sn)]), op = toks(o.op).filter((w) => !place.has(w)), name = new Set(toks(x.n));
    if (!(op.some((w) => name.has(w)) || (near.d <= 0.4 && /rail|train|trolley|depot|museum|locomotive/i.test(o.op || "")))) continue;
    const img = /^https:\/\//.test(o.img || "") ? o.img : /^[A-Za-z0-9_-]{8,64}$/.test(o.img || "") ? "https://cdn.filestackcontent.com/resize=width:720,height:450,fit:crop/" + o.img : "";
    if (!img) continue;
    const score = (/train|ride|rail|excursion|local|limited|express|trolley|steam/i.test(o.name) ? 50 : 0) + Math.min(o.od || 0, 60) - (/admission|exhibit|tour\b/i.test(o.name) ? 20 : 0);
    const was = best.get(near.i); if (!was || score > was.score) best.set(near.i, { score, bk: { id: o.id, n: clean(o.name).replace(/\s*[•|]\s*.*$/, "").replace(/\s*&\s*/g, " and ").replace(/\s*\+\s*/g, " and "), p: +o.p, nx: o.nx, dur: /^\d/.test(o.dur || "") ? o.dur : "", img } });
  }
  for (const [i, v] of best) m[i].bk = v.bk;
  return best.size;
}

const KEY = "https://rtt.internal/museum-hub/v1";
let MEMO = { at: 0, v: null };
export async function buildHub(env, now = Date.now()) {
  const db = env && env.EVENTS_DB; if (!db) throw new Error("no database");
  const all = (d, sql, ...b) => (b.length ? d.prepare(sql).bind(...b) : d.prepare(sql)).all().then((r) => r.results || []);
  const [ms, feats, defs, texts] = await Promise.all([
    all(db, "SELECT slug, name, kind, town, state, state_name, lat, lng, status, hours_text, open_days, open_months, admission_text, is_free, price_adult, price_for, visit_min, visit_max, prominence, verified, summary FROM mu_museums ORDER BY prominence DESC, name"),
    all(db, "SELECT slug, key, value, CASE WHEN value <> 'yes' THEN substr(evidence, 1, 320) END ev FROM mu_features"),
    all(db, "SELECT key, grp, label FROM mu_feature_defs"),
    all(db, "SELECT slug, text t FROM mu_things UNION ALL SELECT slug, value FROM mu_terms UNION ALL SELECT slug, alias FROM mu_aliases UNION ALL SELECT slug, name FROM mu_rides"),
  ]);
  if (ms.length < 600 || feats.length < 3000 || !defs.length) throw new Error("museum tables look empty");
  const m = hubMuseums(ms, feats), w = hubWords(m, texts);
  let booked = 0;
  try {   // the rides are extra: without them the hub still answers
    const day = new Date(now - 8 * 36e5).toISOString().slice(0, 10), odb = env.OFFERS_DB;
    if (odb) booked = pickFeatured(await all(odb, "SELECT o.id AS id, o.name AS name, o.operator AS op, o.image AS img, o.duration AS dur, o.lat AS lat, o.lng AS lng, a.price_low AS p, a.next_open AS nx, a.open_days AS od FROM offers o JOIN offer_avail a ON a.offer_id = o.id WHERE o.provider = 'fareharbor' AND o.status = 'live' AND o.cc = 'US' AND o.basis = 'person' AND (' ' || o.kinds || ' ') LIKE '% train %' AND (' ' || o.kinds || ' ') NOT LIKE '% private %' AND a.open_days > 0 AND a.next_open >= ?1 AND a.price_low > 0 ORDER BY o.id LIMIT 600", day), m);
  } catch (e) { console.log("hub rides", e && e.message); }
  for (const x of m) delete x.sn;
  return { at: now, m, defs, w, booked };
}
// kept an hour here and at the edge; a database error serves the last good copy, however old
export async function museumHubData(env, ctx, now = Date.now()) {
  if (MEMO.v && now - MEMO.at < 6e5) return MEMO.v;
  let old = null;
  try { const c = await caches.default.match(KEY); if (c) { old = await c.json(); if (old && old.m && now - old.at < 36e5) { MEMO = { at: now, v: old }; return old; } } } catch (e) { }
  try {
    const v = await buildHub(env, now); MEMO = { at: now, v };
    const put = caches.default.put(KEY, new Response(JSON.stringify(v), { headers: { "content-type": "application/json", "cache-control": "public, max-age=604800" } })).catch(() => { });
    if (ctx && ctx.waitUntil) ctx.waitUntil(put);
    return v;
  } catch (e) { console.log("hub data", e && e.message); return old && old.m ? old : null; }
}
export { MH_JS };
