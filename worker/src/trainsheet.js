/* ---------- the train hub's search, in the header search's design (Dec 9 2026) ----------
   Matt: "optimize the search on /christmas-train-rides so that it is as good as christmas events for kids. make sure it
   is tailored for the actual results that we can serve so we can maximize usage. add quick selectors where they can more
   easily select their state or train. make the navigation next level. i like the design of the search in our header",
   then: "as good as our header ... i also want it to be more suggestive to drive them to the christmas train they should
   book, prioritizing those that earn commission through fare harbour".

   What changes on /christmas-train-rides (trHubLayer runs trSheet after trHubNight):
   - The ticket's text box becomes the header search's pill. Tapping it (or "Find trains") opens a sheet in the header
     search's design (the same tokens, rows, navy hero card, gold partner cards, chips and keyboard footer), built only
     from the rides the finder can show (R: no sold-out rides, no finished seasons), so it never offers a dead end.
   - Empty sheet: "Book instantly near <town>" first (rides with open seats through Rally's FareHarbor link, closest to
     the visitor by Cloudflare location, soonest when there is no location), then quick picks, the visitor's own state,
     every state with its count, and popular rides.
   - Typing: the query is read by the finder's own tsIntent (kinds, ZIP codes, near me, nicknames, states, towns, typos),
     and the answer is grouped: Book instantly (partner rides near the place or matching the words), Christmas trains,
     Places, then "See every train" (the finder's own submit, which also sends the search key event).
   - Quick selectors under the pill: Near me, Book instantly, This weekend, Polar Express, Pick your state, Pick a train.
   - Ranking everywhere in the sheet: a ride Rally earns on (bk) comes first when it is within 150 miles of the nearest
     match (the finder's own rule for its list), and every partner card has its own Book button.
   The finder underneath is unchanged: places and states still go through its pick(), so the list, the URL memory and
   the GA4 events it sends stay as they were. The finder's scope is reached through window.rttTF, set right before the
   state-menu hook trHubNight adds (window.rttTrainState).

   GA4: train_sheet_open (from, view), search (search_term, source: train_sheet; once per settled query),
   train_sheet_select (type, position, ride, bk, search_term), train_sheet_quick (pick). Book buttons carry
   data-buy-go="train_sheet", so the page's FareHarbor tracker (TR_FH_TRACK) sends fareharbor_paid_click for them. */

const TF_HOOK = "window.rttTF = { R: R, T: T, G: G, state: state, pick: pick, submit: submit, suggestions: suggestions, tsIntent: tsIntent, tsFilters: tsFilters, tsTown: tsTown, tsPlace: tsPlace, tsNear: tsNear, tsAt: tsAt, TS_Z3: TS_Z3, TS_ALIAS: TS_ALIAS, TS_ST: TS_ST, render: render, norm: norm, miles: miles, input: input };\n  ";

const IC = {
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  pin: '<path d="M12 21s-6.5-5.8-6.5-11a6.5 6.5 0 0 1 13 0c0 5.2-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>',
  cal: '<rect x="4" y="5.5" width="16" height="14.5" rx="2.5"/><path d="M8 3.5v4M16 3.5v4M4 10h16"/>',
  train: '<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 10.5h12M9.5 20.5l1-3.5M14.5 20.5l-1-3.5"/><circle cx="9.5" cy="13.5" r=".9" fill="currentColor"/><circle cx="14.5" cy="13.5" r=".9" fill="currentColor"/>',
  bolt: '<path d="M13 2.5 4.5 13.5H11l-1 8 8.5-11H12Z"/>',
  hat: '<path d="M4 18.5h16"/><path d="M5.5 18.5C6.5 12 9.5 7 14 7c2.6 0 4.3 1.6 4.8 4.3"/><circle cx="19" cy="13.6" r="1.7"/><path d="M5 21h14"/>',
  star: '<path d="m12 3.5 2.4 5 5.4.7-4 3.8 1 5.4L12 15.8l-4.8 2.6 1-5.4-4-3.8 5.4-.7Z"/>',
  steam: '<path d="M7 20.5h10M8 20.5v-6h8v6M10 14.5V10h4v4.5"/><path d="M9 7c0-1.4 1.2-2 2.2-2 .4-1.2 1.6-1.8 2.7-1.5"/>',
  tag: '<path d="M3.5 12.2V5a1.5 1.5 0 0 1 1.5-1.5h7.2L20.5 12 12 20.5Z"/><circle cx="8" cy="8" r="1.4"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/>',
  map: '<path d="M9 4.5 3.5 6.5v13L9 17.5l6 2 5.5-2v-13L15 6.5l-6-2Z"/><path d="M9 4.5v13M15 6.5v13"/>',
  list: '<path d="M8.5 6.5h12M8.5 12h12M8.5 17.5h12"/><circle cx="4.5" cy="6.5" r="1" fill="currentColor"/><circle cx="4.5" cy="12" r="1" fill="currentColor"/><circle cx="4.5" cy="17.5" r="1" fill="currentColor"/>',
  arrow: '<path d="m9.5 6 6 6-6 6"/>',
  down: '<path d="m6.5 9.5 5.5 5.5 5.5-5.5"/>',
  x: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
  locate: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3"/><circle cx="12" cy="12" r="7"/>'
};
const svg = (n, c) => `<svg class="${c || "tf-i"}" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${IC[n]}</svg>`;

/* the ticket: the header's pill in place of the text box, and the quick selectors under it */
const TF_PILL = `<div class="xn-fw tf-fw"><button type="button" class="tf-pill" id="tf-open" aria-haspopup="dialog" aria-controls="tf-r" aria-describedby="tf-pill-h">${svg("search", "tf-pill__i")}<span class="tf-pill__t" id="tf-pill-t">Town, ZIP, state or train</span><kbd class="tf-pill__k" aria-hidden="true">Find trains</kbd></button><span class="tf-vh" id="tf-pill-h">Opens the Christmas train search</span>`;
const TF_QUICK = `<ul class="xn-hints tf-quick" id="xn-hints" role="list" aria-label="Quick picks">`
  + `<li><button type="button" class="xn-hint xn-hint--near tf-q" id="xm-loc">${svg("locate")}<span>Near me</span></button></li>`
  + `<li><button type="button" class="tf-q tf-q--bk" data-tfq="bk">${svg("bolt")}<span>Book instantly</span></button></li>`
  + `<li><button type="button" class="tf-q tf-q--pk" data-tfq="states" aria-haspopup="dialog">${svg("map")}<span>Pick your state</span>${svg("down", "tf-i tf-dn")}</button></li>`
  + `<li><button type="button" class="tf-q" data-tfq="wk">${svg("cal")}<span>This weekend</span></button></li>`
  + `<li><button type="button" class="tf-q tf-q--pk" data-tfq="trains" aria-haspopup="dialog">${svg("train")}<span>Pick a train</span>${svg("down", "tf-i tf-dn")}</button></li>`
  + `<li><button type="button" class="tf-q" data-tfq="lic">${svg("star")}<span>Polar Express</span></button></li>`
  + `</ul>`;

const TF_CSS = `<style id="rtt-tf-css">
.rtt-xm .tf-fw{display:block}
.rtt-xm .tf-fw .xn-field,.rtt-xm .tf-fw>#xm-go{display:none!important}
.rtt-xm .tf-pill{display:flex;align-items:center;gap:12px;width:100%;min-height:58px;margin:0;padding:0 8px 0 18px;border:1.5px solid #d9dde6;border-radius:999px;background:#fff;color:#14213d;font:inherit;font-size:17px;text-align:left;cursor:pointer;box-shadow:0 1px 2px rgba(20,33,61,.06),0 8px 22px -16px rgba(20,33,61,.45);transition:border-color .15s,box-shadow .15s,transform .15s;-webkit-tap-highlight-color:transparent}
.rtt-xm .tf-pill:hover{border-color:#b9c1d1;box-shadow:0 1px 2px rgba(20,33,61,.08),0 12px 26px -16px rgba(20,33,61,.5)}
.rtt-xm .tf-pill:focus-visible{outline:3px solid #1f3762;outline-offset:3px}
.rtt-xm .tf-pill:active{transform:scale(.995)}
.tf-pill__i{flex:none;width:22px;height:22px;color:#b4232a}
.tf-pill__t{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#6b7387;font-weight:500}
.tf-pill--on .tf-pill__t{color:#14213d;font-weight:700}
.rtt-xm .tf-pill__k{flex:none;display:inline-flex;align-items:center;min-height:42px;padding:0 20px;border:0;border-radius:999px;background:#e8735f;color:#fff;font:800 15px/1 inherit;font-family:inherit;letter-spacing:.01em;box-shadow:0 6px 14px -6px rgba(200,70,50,.6)}
.rtt-xm .tf-quick{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 0!important;padding:0!important;list-style:none}
.rtt-xm .tf-quick>li{margin:0!important;padding:0!important;list-style:none}
.rtt-xm .tf-quick>li::before,.rtt-xm .tf-quick>li::marker{content:none}
.rtt-xm .tf-q,.rtt-xm .tf-quick .xn-hint{display:inline-flex;align-items:center;gap:7px;min-height:42px;margin:0;padding:0 15px 0 12px;border:1px solid #dfe3ea;border-radius:999px;background:#fff;color:#14213d;font:700 14.5px/1 inherit;font-family:inherit;cursor:pointer;white-space:nowrap;transition:background .12s,border-color .12s,transform .12s}
.rtt-xm .tf-q:hover{border-color:#c4cad6;background:#f4f6fa}.rtt-xm .tf-q:active{transform:scale(.97)}
.rtt-xm .tf-q:focus-visible{outline:3px solid #1f3762;outline-offset:2px}
.rtt-xm .tf-q .tf-i,.rtt-xm .tf-quick .xn-hint svg{width:17px;height:17px;flex:none;color:#1f3762}
.rtt-xm .tf-quick .xn-hint--near{background:#14213d;border-color:#14213d;color:#fff}.rtt-xm .tf-quick .xn-hint--near svg{color:#fff}
.rtt-xm .tf-q--bk{border-color:#f2c14e;background:#fff8e6}.rtt-xm .tf-q--bk .tf-i{color:#c98a00}
.rtt-xm .tf-q[aria-pressed=true]{background:#c8102e;border-color:#c8102e;color:#fff}.rtt-xm .tf-q[aria-pressed=true] .tf-i{color:#fff}
.rtt-xm .tf-q .tf-dn{width:15px;height:15px;margin-left:-2px;color:#8a93a6}
.tf-vh{position:absolute!important;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
@media (max-width:560px){.rtt-xm .tf-pill{min-height:54px;padding:0 6px 0 14px;gap:10px;font-size:16px}.rtt-xm .tf-pill__k{min-height:40px;padding:0 14px;font-size:14px}.rtt-xm .tf-quick{flex-wrap:nowrap;overflow-x:auto;margin:12px -16px 0!important;padding:0 16px 4px!important;scrollbar-width:none;-webkit-overflow-scrolling:touch}.rtt-xm .tf-quick::-webkit-scrollbar{display:none}}
.tf-r{position:fixed;inset:0 0 var(--tf-ad,0px) 0;z-index:2147483000;display:flex;justify-content:center;align-items:flex-start;color:#14213d;font-family:"Nunito",system-ui,-apple-system,sans-serif;-webkit-font-smoothing:antialiased;--tf-ink:#14213d;--tf-sub:#55607a;--tf-line:#e7eaf0;--tf-soft:#f4f6fa;--tf-acc:#1f3762;--tf-red:#b4232a;--tf-grn:#146c34}
.tf-r[hidden]{display:none}
.tf-r *,.tf-r *::before,.tf-r *::after,.rtt-xm .tf-pill,.rtt-xm .tf-q{box-sizing:border-box}
.tf-sc{position:absolute;inset:0;background:rgba(10,16,32,.42);-webkit-backdrop-filter:blur(6px) saturate(120%);backdrop-filter:blur(6px) saturate(120%);animation:tf-f .18s ease-out}
.tf-p{position:relative;display:flex;flex-direction:column;width:min(700px,94vw);max-height:min(calc(92vh - var(--tf-ad,0px) - 16px),760px);margin-top:min(8vh,calc(100vh - var(--tf-ad,0px) - 460px));background:#fff;border-radius:20px;box-shadow:0 1px 0 rgba(255,255,255,.6) inset,0 30px 80px -20px rgba(10,16,32,.45),0 0 0 1px rgba(10,16,32,.06);overflow:hidden;animation:tf-in .2s cubic-bezier(.2,.8,.2,1)}
@keyframes tf-f{from{opacity:0}}@keyframes tf-in{from{opacity:0;transform:translateY(-10px) scale(.985)}}
.tf-bar{flex:none;display:flex;align-items:center;gap:4px;margin:0;padding:12px 10px 12px 18px;border-bottom:1px solid var(--tf-line)}
.tf-bar>.tf-i{width:22px;height:22px;flex:none;color:var(--tf-red)}
.tf-r .tf-in{flex:1;min-width:0;height:44px;margin:0;border:0;outline:0;background:transparent;padding:0 6px;font-family:inherit;font-size:19px;font-weight:600;color:var(--tf-ink);-webkit-appearance:none;appearance:none;caret-color:var(--tf-red);box-shadow:none}
.tf-r .tf-in::placeholder{color:#8a93a6;font-weight:500}.tf-in::-webkit-search-cancel-button{display:none}
.tf-b{display:inline-flex;align-items:center;justify-content:center;flex:none;min-width:44px;min-height:44px;margin:0;padding:0 10px;border:0;border-radius:12px;background:transparent;color:var(--tf-sub);font:inherit;font-size:15px;font-weight:700;cursor:pointer}
.tf-b:hover{background:var(--tf-soft);color:var(--tf-ink)}.tf-b .tf-i{width:20px;height:20px}.tf-b[hidden]{display:none}
.tf-cn{display:none}.tf-k{font:600 12px/1 ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--tf-sub);border:1px solid var(--tf-line);border-bottom-width:2px;border-radius:6px;padding:4px 7px;background:#fff}
.tf-ls{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:4px 0 14px}
.tf-g{padding:8px 0 0}
.tf-h{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:0;padding:12px 18px 6px;font-size:12px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--tf-sub);font-family:inherit}
.tf-h small{display:inline-flex;align-items:center;gap:4px;font-size:12px;font-weight:700;letter-spacing:0;text-transform:none;color:var(--tf-sub)}
.tf-qk{display:flex;flex-wrap:wrap;gap:8px;padding:4px 18px 8px}
.tf-ch{display:inline-flex;align-items:center;gap:8px;min-height:42px;margin:0;padding:0 15px 0 12px;border:1px solid var(--tf-line);border-radius:999px;background:#fff;color:var(--tf-ink);font:inherit;font-size:14.5px;font-weight:700;line-height:1;cursor:pointer;text-decoration:none;white-space:nowrap}
.tf-ch .tf-i{width:17px;height:17px;flex:none;color:var(--tf-acc)}
.tf-ch b{font-weight:800;color:var(--tf-sub);font-size:13px}
.tf-ch--bk{border-color:#f2c14e;background:#fff8e6}.tf-ch--bk .tf-i{color:#c98a00}
@media (hover:hover){.tf-ch:hover{background:var(--tf-soft);border-color:#c9cfdb}.tf-ch--bk:hover{background:#ffefc7}}
.tf-ch[aria-selected=true]{box-shadow:0 0 0 2px var(--tf-acc)}
.tf-sts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;padding:4px 14px 8px}
.tf-st{display:flex;align-items:center;justify-content:space-between;gap:6px;min-height:44px;margin:0;padding:0 12px;border:1px solid var(--tf-line);border-radius:12px;background:#fff;color:var(--tf-ink);font:inherit;font-size:14.5px;font-weight:700;text-align:left;cursor:pointer}
.tf-st span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tf-st b{flex:none;display:inline-flex;align-items:center;gap:3px;font-size:12.5px;font-weight:800;color:var(--tf-sub)}
.tf-st b .tf-i{width:12px;height:12px;color:#c98a00}.tf-sbk{display:inline-flex;align-items:center;gap:2px;margin-right:6px;padding:2px 6px;border-radius:999px;background:#ffefc7;color:#8a5a00;font-style:normal;font-size:12px;font-weight:800}
.tf-st--bk{border-color:#f5dd9e;background:#fffcf3}
@media (hover:hover){.tf-st:hover{background:var(--tf-soft);border-color:#c9cfdb}}
.tf-st[aria-selected=true]{box-shadow:0 0 0 2px var(--tf-acc)}
.tf-o{position:relative;display:flex;align-items:center;gap:14px;min-height:58px;padding:9px 18px;color:inherit;text-decoration:none;cursor:pointer;-webkit-tap-highlight-color:transparent}
.tf-o:active{background:var(--tf-soft)}@media (hover:hover){.tf-o:hover{background:var(--tf-soft)}}
.tf-o[aria-selected=true]{background:#edf1f8;box-shadow:inset 3px 0 0 var(--tf-acc)}
.tf-ib{flex:none;width:40px;height:40px;border-radius:12px;background:var(--tf-soft);display:flex;align-items:center;justify-content:center;color:var(--tf-acc)}.tf-ib .tf-i{width:20px;height:20px}
.tf-dt{flex:none;width:42px;height:46px;border-radius:12px;border:1px solid var(--tf-line);background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1}
.tf-dt b{font-size:10px;font-weight:800;letter-spacing:.08em;color:var(--tf-red);text-transform:uppercase}.tf-dt i{font-style:normal;font-size:18px;font-weight:800;margin-top:3px;color:var(--tf-ink)}
.tf-dt--now{background:#ecf7ef;border-color:#cbe9d4}.tf-dt--now b{color:var(--tf-grn)}
.tf-t{flex:1;min-width:0}
.tf-on{display:block;font-size:16px;font-weight:700;line-height:1.3;color:var(--tf-ink);overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.tf-on mark{background:none;color:inherit;font-weight:800;text-decoration:underline;text-decoration-color:#f0b429;text-decoration-thickness:2px;text-underline-offset:3px}
.tf-om{display:block;margin-top:2px;font-size:14px;line-height:1.35;color:var(--tf-sub);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tf-tg{display:inline-block;margin-left:6px;padding:2px 7px;border-radius:6px;font-size:11px;font-weight:800;line-height:1.4;vertical-align:2px}
.tf-tg--lic{background:#fdeceb;color:#a3201b}.tf-tg--today{background:#e6f5ea;color:var(--tf-grn)}.tf-tg--wk{background:#fff3d6;color:#8a5a00}
.tf-ar{flex:none;width:18px;height:18px;color:#a3abbb}
.tf-gx{margin:6px 0 4px;padding:6px 0 8px;background:linear-gradient(180deg,#fff8eb,rgba(255,248,235,0))}
.tf-gx .tf-h{color:#8a5a00;font-size:13px;letter-spacing:.05em;justify-content:flex-start}
.tf-gx .tf-h>span{display:flex;align-items:center;gap:7px}.tf-hs{width:15px;height:15px;color:#c98a00;flex:none}
.tf-xp{display:flex;align-items:center;gap:12px;margin:8px 12px;padding:12px;border:1px solid #f0dcb4;border-radius:16px;background:#fff;box-shadow:0 1px 2px rgba(16,24,40,.04),0 6px 16px rgba(138,90,0,.08)}
.tf-xp[aria-selected=true]{box-shadow:0 0 0 2px #c98a00}
.tf-xm{flex:1;min-width:0;display:flex;align-items:center;gap:12px;color:inherit;text-decoration:none;cursor:pointer}
.tf-xp .tf-on{font-size:16px;font-weight:800}
.tf-xb{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;margin-top:5px}
.tf-xpr{font-size:14px;font-weight:800;color:var(--tf-ink)}.tf-xnx{font-size:13.5px;font-weight:700;color:var(--tf-grn)}
.tf-bk{flex:none;display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 16px;border-radius:999px;background:#c8102e;color:#fff!important;font-size:14.5px;font-weight:800;text-decoration:none!important;white-space:nowrap;box-shadow:0 6px 14px -6px rgba(200,16,46,.6)}
.tf-bk:hover{background:#a50d26}.tf-bk .tf-i{width:15px;height:15px;color:#fff}.tf-bk:focus-visible{outline:3px solid #14213d;outline-offset:2px}
.tf-bk[aria-selected=true]{outline:3px solid #14213d;outline-offset:2px}
.tf-fine{margin:2px 18px 0!important;font-size:12.5px!important;line-height:1.45!important;color:var(--tf-sub)!important}
.tf-hg{padding:12px 12px 2px}
.tf-hero{position:relative;overflow:hidden;display:flex;align-items:center;gap:14px;min-height:92px;padding:14px 14px 14px 16px;border-radius:20px;color:#fff;background:radial-gradient(120% 140% at 100% 0%,#2f4f9f 0%,#15275a 42%,#0b1532 100%);box-shadow:0 10px 28px rgba(11,21,50,.32),inset 0 1px 0 rgba(255,255,255,.12)}
.tf-hero:before{content:"";position:absolute;width:3px;height:3px;top:16px;right:120px;border-radius:50%;background:#fff;opacity:.55;box-shadow:38px 22px 0 -0.5px #fff,-60px 40px 0 0 rgba(255,255,255,.7),-140px 12px 0 -0.5px rgba(255,255,255,.6),22px 58px 0 0 rgba(255,255,255,.55);pointer-events:none}
.tf-hero[aria-selected=true],.tf-hero:has([aria-selected=true]){outline:3px solid #f2c14e;outline-offset:2px}
.tf-hx{position:relative;flex:none;display:grid;place-items:center;width:52px;height:52px;border-radius:16px;background:linear-gradient(180deg,#ffd76a,#f2b736);color:#14213d;box-shadow:0 6px 14px rgba(242,183,54,.35)}.tf-hx .tf-i{width:28px;height:28px}
.tf-hero .tf-xm{color:#fff}
.tf-hk{display:block;margin-bottom:3px;font-size:11.5px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#f2c14e}
.tf-hero .tf-on{font-size:18px;line-height:1.2;font-weight:800;color:#fff}
.tf-hero .tf-om{color:rgba(255,255,255,.8);white-space:normal}
.tf-hero .tf-bk{background:#f2c14e;color:#14213d!important;box-shadow:0 6px 14px -6px rgba(242,193,78,.7)}.tf-hero .tf-bk .tf-i{color:#14213d}.tf-hero .tf-bk:hover{background:#ffd76a}
.tf-all{display:flex;align-items:center;justify-content:center;gap:8px;margin:10px 12px 2px;min-height:52px;border:1px solid var(--tf-line);border-radius:14px;color:var(--tf-acc);font-size:15px;font-weight:800;cursor:pointer;text-decoration:none}
.tf-all .tf-i{width:18px;height:18px}.tf-all[aria-selected=true]{box-shadow:0 0 0 2px var(--tf-acc);background:#edf1f8}
.tf-nt{margin:0!important;padding:14px 18px!important;color:var(--tf-sub)!important;font-size:15px!important;line-height:1.5!important}
.tf-ft{flex:none;display:flex;gap:14px;align-items:center;padding:10px 18px;border-top:1px solid var(--tf-line);color:var(--tf-sub);font-size:12.5px}.tf-ft .tf-k{margin-right:4px}.tf-ft span:last-child{margin-left:auto}
@media (max-width:640px){.tf-r{align-items:stretch}.tf-sc{display:none}.tf-p{width:100%;max-height:none;height:100%;height:calc(100dvh - var(--tf-ad,0px));margin:0;border-radius:0;box-shadow:none;animation:tf-up .2s cubic-bezier(.2,.8,.2,1)}
@keyframes tf-up{from{opacity:0;transform:translateY(16px)}}
.tf-bar{padding:calc(8px + env(safe-area-inset-top)) 6px 8px 14px}.tf-r .tf-in{font-size:18px}.tf-ls{padding-bottom:calc(24px + env(safe-area-inset-bottom))}.tf-ft,.tf-k{display:none}.tf-cn{display:inline;color:var(--tf-acc);font-size:16px;font-weight:800}
.tf-sts{grid-template-columns:repeat(2,minmax(0,1fr))}.tf-xp{flex-wrap:wrap}.tf-xp .tf-bk{width:100%;justify-content:center}.tf-hero{flex-wrap:wrap}.tf-hero .tf-bk{width:100%;justify-content:center}}
@media (prefers-reduced-motion:reduce){.tf-p,.tf-sc{animation:none}.rtt-xm .tf-pill,.rtt-xm .tf-q{transition:none}}
@media (forced-colors:active){.tf-o[aria-selected=true],.tf-xp[aria-selected=true]{outline:2px solid Highlight}}
</style>`;

/* the sheet; it reads the finder (or, on a state page, the ride data) through window.rttTF and keeps no state of its own between visits */
function tfClient(IC, C, tries) {
  // C: { mode: "hub" | "page", st: the page's state code ("" for every state), hub: the hub's address }.
  // The hub's finder sets window.rttTF; on a state page tfPage sets it once the ride data has loaded. Cloudflare's
  // Rocket Loader can run either one after this script: wait for it (up to 15 seconds on the hub; pages wait for a tap).
  var w = window, d = document, F = w.rttTF; if (d.getElementById("tf-r")) return;
  if (!F) { if ((tries || 0) < 150) setTimeout(function () { tfClient(IC, C, (tries || 0) + 1); }, 100); return; }
  var HUBM = C.mode !== "page", SC = C.st || "", HUB = C.hub || "/christmas-train-rides";
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var KIND = { lic: "Polar Express", santa: "Santa on board", steam: "Steam trains", u30: "Under $30", short: "An hour or less", after: "After Christmas", sensory: "Sensory-friendly" };
  function ic(n, c) { return '<svg class="' + (c || "tf-i") + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + IC[n] + "</svg>"; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function track(n, p) { try { p = p || {}; p.page_path = location.pathname; if (!HUBM) p.surface = "state_page"; if (w.gtag) w.gtag("event", n, p); else if (w.dataLayer) w.dataLayer.push(Object.assign({ event: n }, p)); } catch (e) {} }
  function mark(s, q) { s = esc(s); var ws = String(q || "").toLowerCase().split(/\s+/).filter(function (x) { return x.length > 1; }).map(function (x) { return x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }); if (!ws.length) return s; try { return s.replace(new RegExp("\\b(" + ws.join("|") + ")", "gi"), "<mark>$1</mark>"); } catch (e) { return s; } }
  function ymd(t) { return t.getFullYear() + "-" + ("0" + (t.getMonth() + 1)).slice(-2) + "-" + ("0" + t.getDate()).slice(-2); }
  var TODAY = ymd(new Date());
  function dt(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function nextOf(r) { for (var i = 0; i < (r.nx || []).length; i++) if (r.nx[i] >= TODAY) return r.nx[i]; return r.start && r.start > TODAY ? r.start : ""; }
  function when(r) { var n = nextOf(r); if (r.stt === "today" || n === TODAY) return "Running today"; if (n) { var t = dt(n); return "Next: " + WD[t.getDay()] + ", " + MON[t.getMonth()] + " " + t.getDate(); } return r.when || ""; }
  function tile(r) { var n = nextOf(r); if (r.stt === "today" || n === TODAY) return '<span class="tf-dt tf-dt--now"><b>Today</b><i>' + new Date().getDate() + "</i></span>"; if (!n) return '<span class="tf-ib">' + ic("train") + "</span>"; var t = dt(n); return '<span class="tf-dt"><b>' + MON[t.getMonth()] + "</b><i>" + t.getDate() + "</i></span>"; }
  function price(r) { return r.fr || (r.low === 0 ? "Free" : r.low > 0 ? "From $" + r.low : ""); }
  function mi(r) { return r.d != null ? (r.d < 1 ? "under 1 mi" : Math.round(r.d).toLocaleString() + " mi") : ""; }

  // the rides that can be served (sold-out and finished rides are left out by the Worker; ended in the browser's own
  // day too), and every state with them
  var RS = F.R.filter(function (r) { return r.stt !== "sold" && r.stt !== "ended" && (!r.end || r.end >= TODAY); });
  var ST = {}, NAME2ST = {};
  Object.keys(F.G.s).forEach(function (k) { NAME2ST[F.G.s[k]] = k; });
  RS.forEach(function (r) { var s = ST[r.st] || (ST[r.st] = { n: 0, bk: 0 }); s.n++; if (r.bk) s.bk++; });
  var STATES = Object.keys(ST).filter(function (k) { return F.G.s[k]; }).sort(function (a, b) { return F.G.s[a].localeCompare(F.G.s[b]); });
  var SN = SC ? F.G.s[SC] || "" : "";
  var IN = SC ? RS.filter(function (r) { return r.st === SC; }) : RS;
  // the middle of the page's state (for "near <state>" when it has no partner ride of its own)
  var MID = null; if (SC && IN.length) { var la = 0, lo = 0; IN.forEach(function (r) { la += r.lat; lo += r.lon; }); MID = { lat: la / IN.length, lon: lo / IN.length }; }

  // the visitor: the town the finder is set to, a "Near me" answer, else Cloudflare's guess (near.json, no prompt)
  var LOC = null, locWait = null, GPS = null;
  function loc(cb) {
    if (GPS) return cb(GPS);
    if (F.state.origin && F.state.label && F.state.label !== "you") return cb({ lat: F.state.origin.lat, lon: F.state.origin.lon, where: F.state.label, st: "" });
    if (F.state.origin) return cb({ lat: F.state.origin.lat, lon: F.state.origin.lon, where: "you", st: LOC && LOC.st || "" });
    if (LOC !== null) return cb(LOC || null);
    if (locWait) { locWait.push(cb); return; }
    locWait = [cb];
    F.tsNear(function (j) { LOC = j ? { lat: j.lat, lon: j.lng, where: j.where || "", st: NAME2ST[j.st] || "" } : false; var q = locWait; locWait = null; q.forEach(function (f) { f(LOC || null); }); });
  }
  function dist(list, o) { list.forEach(function (r) { r.d = o ? F.miles(o.lat, o.lon, r.lat, r.lon) : null; }); return list; }
  // Rally's partner rides first, the finder's own rule: a bk ride goes ahead when it is within 150 miles (or any
  // distance when nothing places the list); the rest by distance, else soonest
  function rank(list, o) {
    dist(list, o);
    return list.sort(function (a, b) {
      var ab = a.bk && (!o || a.d <= 150) ? 1 : 0, bb = b.bk && (!o || b.d <= 150) ? 1 : 0; if (ab !== bb) return bb - ab;
      if (o) return a.d - b.d;
      return (nextOf(a) || "9999").localeCompare(nextOf(b) || "9999") || a.ev.localeCompare(b.ev);
    });
  }
  // on a state page, distances only when the visitor is near the state (no "2,140 mi" on a guide read from afar)
  function nearState(o) { if (!o || !SC) return o; for (var i = 0; i < IN.length; i++) if (F.miles(o.lat, o.lon, IN[i].lat, IN[i].lon) <= 150) return o; return null; }
  function whereOf(o) { return o && o.where && o.where !== "you" ? o.where : o ? "you" : ""; }

  /* ---------- the sheet ---------- */
  var root = d.createElement("div"); root.className = "tf-r"; root.id = "tf-r"; root.hidden = true;
  root.innerHTML = '<div class="tf-sc" data-tf-x></div><div class="tf-p" role="dialog" aria-modal="true" aria-label="' + (SN ? "Find a Christmas train in " + esc(SN) : "Find a Christmas train") + '">'
    + '<div class="tf-bar">' + ic("search") + '<input class="tf-in" id="tf-q" type="search" role="combobox" aria-autocomplete="list" aria-expanded="true" aria-controls="tf-ls" autocomplete="off" spellcheck="false" enterkeyhint="search" placeholder="' + (SN ? "Town, ZIP or train in " + esc(SN) : "Town, ZIP code, state or train") + '" aria-label="Search Christmas trains">'
    + '<button type="button" class="tf-b" data-tf-clr hidden aria-label="Clear the search">' + ic("x") + '</button><button type="button" class="tf-b" data-tf-x aria-label="Close the search"><span class="tf-k">Esc</span><span class="tf-cn">Cancel</span></button></div>'
    + '<div class="tf-ls" id="tf-ls" role="listbox" aria-label="Christmas trains, states and towns"></div>'
    + '<div class="tf-vh" role="status" aria-live="polite" data-tf-live></div>'
    + '<div class="tf-ft" aria-hidden="true"><span><span class="tf-k">&uarr;</span><span class="tf-k">&darr;</span>move</span><span><span class="tf-k">Enter</span>open</span><span><span class="tf-k">Esc</span>close</span><span>Every ride checked on the railroad&rsquo;s own site</span></div></div>';
  d.body.appendChild(root);
  var qi = root.querySelector("#tf-q"), ls = root.querySelector("#tf-ls"), clr = root.querySelector("[data-tf-clr]"), live = root.querySelector("[data-tf-live]");
  var opener = null, act = -1, opts = [], inerted = [], seq = 0, tmr = 0, sentQ = "", openedAt = 0, PL = [], curView = "";

  // option markup: every choosable thing carries data-o and an id, and its action in data-a ("ride:i", "bk:i", ...)
  var oid = 0;
  function opt(a, cls, inner, tag) { oid++; tag = tag || "div"; return "<" + tag + ' class="' + cls + '" role="option" aria-selected="false" id="tf-o' + oid + '" data-o data-a="' + esc(a) + '">' + inner + "</" + tag + ">"; }
  function bkBtn(r, pos, hero) {
    oid++;
    return '<a class="tf-bk" role="option" aria-selected="false" id="tf-o' + oid + '" data-o data-a="bk:' + r.i + '" data-pos="' + pos + '" href="' + esc(r.bk) + '" target="_blank" rel="sponsored noopener" data-tr-book data-ke-skip data-no-rbo data-buy-go="' + (HUBM ? "train_sheet" : "state_search") + '" data-ride="' + esc(r.rid || "") + '" data-name="' + esc(r.ev + " (" + r.town + ")") + '">' + ic("bolt") + (hero ? "Book now" : "Book") + '<span class="tf-vh"> ' + esc(r.ev) + " in " + esc(r.town) + " (opens FareHarbor in a new tab)</span></a>";
  }
  function link(a, cls, inner, r) { return opt(a, cls, inner, "a").replace("<a ", '<a href="' + esc(r.pg) + '" '); }
  function rideMeta(r) { return esc(r.town) + ", " + esc(r.st) + (r.d != null ? " &middot; " + mi(r) : "") + (r.op ? " &middot; " + esc(r.op) : ""); }
  function tags(r) { var t = ""; if (r.stt === "today") t += '<span class="tf-tg tf-tg--today">Today</span>'; else if (r.stt === "wk") t += '<span class="tf-tg tf-tg--wk">This weekend</span>'; return t; }
  function card(r, pos, q) {   // a partner ride: gold card, the ride's page on the left, Book on the right
    var p = price(r), nx = when(r);
    return '<div class="tf-xp">' + link("ride:" + r.i, "tf-xm", tile(r) + '<span class="tf-t"><span class="tf-on">' + mark(r.ev, q) + tags(r) + '</span><span class="tf-om">' + rideMeta(r) + '</span><span class="tf-xb">' + (p ? '<span class="tf-xpr">' + esc(p) + "</span>" : "") + (nx ? '<span class="tf-xnx">' + esc(nx) + "</span>" : "") + "</span></span>", r) + bkBtn(r, pos) + "</div>";
  }
  function hero(r, kicker) {
    var p = price(r), nx = when(r);
    return '<div class="tf-hg"><div class="tf-hero">' + link("ride:" + r.i, "tf-xm", '<span class="tf-hx">' + ic("train") + '</span><span class="tf-t"><span class="tf-hk">' + esc(kicker) + '</span><span class="tf-on">' + esc(r.ev) + '</span><span class="tf-om">' + rideMeta(r) + (p ? " &middot; " + esc(p) : "") + (nx ? " &middot; " + esc(nx) : "") + "</span></span>", r) + bkBtn(r, 0, true) + "</div></div>";
  }
  function row(r, q) { return link("ride:" + r.i, "tf-o", tile(r) + '<span class="tf-t"><span class="tf-on">' + mark(r.ev, q) + tags(r) + '</span><span class="tf-om">' + rideMeta(r) + (price(r) ? " &middot; " + esc(price(r)) : "") + "</span></span>" + ic("arrow", "tf-ar"), r); }
  function head(t, right, gx) { return '<p class="tf-h" role="presentation">' + (gx ? "<span>" + ic("bolt", "tf-hs") + t + "</span>" : t) + (right ? "<small>" + right + "</small>" : "") + "</p>"; }
  function group(label, rows, right) { return rows.length ? '<div class="tf-g" role="group" aria-label="' + esc(label) + '">' + head(esc(label), right) + rows.join("") + "</div>" : ""; }
  function bkGroup(list, title, q, max) {
    if (!list.length) return "";
    return '<div class="tf-g tf-gx" role="group" aria-label="' + esc(title) + '">' + head(esc(title), list.length > max ? list.length + " with open seats" : "", true) + list.slice(0, max).map(function (r, i) { return card(r, i + 1, q); }).join("") + '<p class="tf-fine">Partner rides with seats open through Rally&rsquo;s FareHarbor link. Rally may earn a commission at no cost to you.</p></div>';
  }
  function stateGrid() {
    return '<div class="tf-sts">' + STATES.map(function (k) { var s = ST[k]; return opt("st:" + k, "tf-st" + (s.bk ? " tf-st--bk" : "") + (k === SC ? " tf-st--on" : ""), "<span>" + esc(F.G.s[k]) + "</span><b>" + (s.bk ? '<em class="tf-sbk">' + ic("bolt") + s.bk + "</em>" : "") + s.n + '<span class="tf-vh"> Christmas trains' + (s.bk ? ", " + s.bk + " to book instantly" : "") + "</span></b>", "button").replace("<button ", '<button type="button" '); }).join("") + "</div>";
  }
  function stateBlock(title) { return '<div class="tf-g" role="group" aria-label="' + esc(title) + '">' + head(esc(title), ic("bolt", "tf-hs") + " to book instantly, then every train") + stateGrid() + "</div>"; }
  function chip(a, icn, label, cls) { return opt(a, "tf-ch" + (cls ? " " + cls : ""), ic(icn) + label, "button").replace("<button ", '<button type="button" '); }
  function o0(a, icon, t, m) { return opt(a, "tf-o", '<span class="tf-ib">' + icon + '</span><span class="tf-t"><span class="tf-on">' + t + '</span><span class="tf-om">' + m + "</span></span>" + ic("arrow", "tf-ar")); }
  function allBtn(label, a) { return opt(a || "all:", "tf-all", label + ic("arrow"), "div"); }

  function paint(html, n) {
    ls.innerHTML = html; opts = [].slice.call(ls.querySelectorAll("[data-o]")); act = -1; qi.removeAttribute("aria-activedescendant");
    if (n != null) live.textContent = n ? n + (n === 1 ? " result" : " results") : "No matches";
  }
  // partner rides for the page: the state's own, else the closest ones to the state (or to the visitor)
  function partners(o, list) {
    var bk = list.filter(function (r) { return r.bk && (!o || r.d <= 250); });
    if (bk.length || !SC) return { list: bk, label: SC ? " in " + SN : o ? " near " + whereOf(o) : "" };
    var c = o || MID; return { list: rank(RS.filter(function (r) { return r.bk; }), c).filter(function (r) { return r.d <= 200; }), label: " near " + (o ? whereOf(o) : SN) };
  }
  var QUICK = function () { return '<div class="tf-g" role="group" aria-label="Quick picks">' + head("Quick picks") + '<div class="tf-qk">'
    + chip("near:", "locate", "Near me") + chip("view:wk", "cal", "This weekend") + chip("kind:bk", "bolt", "Book instantly", "tf-ch--bk") + chip("kind:santa", "hat", "Santa on board") + chip("kind:steam", "steam", "Steam trains") + chip("kind:u30", "tag", "Under $30") + chip("kind:sensory", "heart", "Sensory-friendly") + chip("kind:lic", "train", "Polar Express")
    + "</div></div>"; };

  /* views */
  function home(view) {
    var my = ++seq;
    loc(function (o0v) {
      if (my !== seq) return;
      var o = view === "near" ? o0v : nearState(o0v), scope = view === "near" ? RS : IN;
      var all = rank(scope.slice(), o), P = partners(o, all), bk = P.list, h = "";
      var inS = SN ? " in " + SN : "", W = whereOf(o);
      if (view === "states") { paint(stateBlock(SC ? "Christmas trains in another state" : "Pick your state"), STATES.length); return; }
      if (view === "bk") {
        h += bkGroup(bk, "Book instantly" + P.label, "", 12);
        if (!bk.length) h += '<p class="tf-nt">No partner rides with open seats right now. Every train' + esc(inS) + " is below, closest first.</p>" + group("Every Christmas train" + inS, all.slice(0, 12).map(function (r) { return row(r, ""); }));
        paint(h, bk.length); return;
      }
      if (view === "trains" || view === "near") {
        h += bkGroup(bk, "Book instantly" + (view === "near" && W ? " near " + W : P.label), "", 3);
        var rest = all.filter(function (r) { return bk.slice(0, 3).indexOf(r) < 0; });
        h += group(view === "near" ? "Christmas trains near " + (W || "you") : "Every Christmas train" + inS, rest.slice(0, view === "near" ? 15 : 60).map(function (r) { return row(r, ""); }), o ? "closest first" : "soonest first");
        if (view === "trains" && HUBM && rest.length > 60) h += allBtn("See all " + all.length + " trains in the list");
        paint(h, all.length); return;
      }
      if (view === "wk") {
        var wk = all.filter(function (r) { return r.stt === "today" || r.stt === "wk"; }), wbk = wk.filter(function (r) { return r.bk && (!o || r.d <= 250); });
        h += bkGroup(wbk, "Book instantly for this weekend", "", 3);
        h += group("Running this weekend" + inS, wk.filter(function (r) { return wbk.indexOf(r) < 0; }).slice(0, 15).map(function (r) { return row(r, ""); }), o ? "closest first" : "");
        if (!wk.length) h = '<p class="tf-nt">No Christmas trains run' + esc(inS) + " this weekend. Here is what runs next.</p>" + bkGroup(bk, "Book instantly" + P.label, "", 3) + group("Coming up" + inS, all.slice(0, 8).map(function (r) { return row(r, ""); }));
        paint(h, wk.length); return;
      }
      if (view && view.indexOf("k:") === 0) {
        var k = view.slice(2), kl = all.filter(function (r) { return r.tags.indexOf(k) > -1; });
        if (!kl.length && SC) kl = rank(RS.filter(function (r) { return r.tags.indexOf(k) > -1; }), o || MID).slice(0, 8);
        var kb = kl.filter(function (r) { return r.bk; });
        h += bkGroup(kb, "Book instantly: " + KIND[k], "", 3);
        h += group(KIND[k] + (kl.length && kl[0].st === SC ? inS : " nearby"), kl.filter(function (r) { return kb.slice(0, 3).indexOf(r) < 0; }).slice(0, 12).map(function (r) { return row(r, ""); }));
        if (!kb.length && bk.length) h += bkGroup(bk.slice(0, 2), "Or book instantly" + P.label, "", 2);
        if (!kl.length) h = '<p class="tf-nt">No ' + esc(KIND[k]) + " rides here this season.</p>" + bkGroup(bk, "Book instantly" + P.label, "", 3);
        paint(h, kl.length); return;
      }
      // the home sheet: the best ride to book, more to book, quick picks, then the state's trains or every state
      if (bk.length) h += hero(bk[0], SC ? (bk[0].st === SC ? "Top pick in " + SN : "Top pick near " + SN) : W ? "Top pick near " + W : "Top pick to book now") + bkGroup(bk.slice(1), "More to book instantly" + P.label, "", 3);
      h += QUICK();
      if (SC) {
        var rest2 = all.filter(function (r) { return bk.slice(0, 4).indexOf(r) < 0; });
        h += group("Every Christmas train" + inS, rest2.slice(0, 8).map(function (r) { return row(r, ""); }), o ? "closest first" : "soonest first");
        if (rest2.length > 8) h += allBtn("See all " + IN.length + " Christmas trains" + esc(inS), "view:trains");
        h += stateBlock("Christmas trains in another state");
      } else {
        var mine = o && o.st && ST[o.st] ? o.st : "";
        if (mine) h += '<div class="tf-g" role="group" aria-label="Your state">' + head("Your state") + o0("st:" + mine, ic("map"), "Christmas trains in " + esc(F.G.s[mine]), ST[mine].n + (ST[mine].n === 1 ? " ride" : " rides") + (ST[mine].bk ? ", " + ST[mine].bk + " to book instantly" : "")) + "</div>";
        h += stateBlock("Pick your state");
        var pop = all.filter(function (r) { return !r.bk && r.tags.indexOf("lic") > -1; }).slice(0, 4);
        h += group("The Polar Express", pop.map(function (r) { return row(r, ""); }), o ? "closest first" : "");
      }
      paint(h, null);
    });
  }

  // a place for the query: a ZIP area, a nickname, a state, a town with a ride (else null; the U.S. place list is
  // asked next, so any town works)
  function place(I) {
    if (I.zip) { var c = F.TS_Z3[I.zip.slice(0, 3)]; if (c) return { lat: c[0], lon: c[1], label: "ZIP " + I.zip }; }
    var q = I.q; if (!q) return null;
    if (F.TS_ALIAS[q]) { var a = F.TS_ALIAS[q].split("|"), t0 = F.tsTown(F.norm(a[0]), a[1]); if (t0) return { lat: t0.lat, lon: t0.lon, label: t0.n + ", " + t0.st, town: t0 }; }
    if (F.TS_ST[q] && F.TS_ST[q].length === 2) return { st: F.TS_ST[q], label: F.G.s[F.TS_ST[q]] };
    var te = F.tsTown(q, null); if (te) return { lat: te.lat, lon: te.lon, label: te.n + ", " + te.st, town: te };
    var w = q.split(" "); if (w.length > 1 && F.TS_ST[w[w.length - 1]] && F.TS_ST[w[w.length - 1]].length === 2) { var t1 = F.tsTown(w.slice(0, -1).join(" "), F.TS_ST[w[w.length - 1]]); if (t1) return { lat: t1.lat, lon: t1.lon, label: t1.n + ", " + t1.st, town: t1 }; }
    var s = F.suggestions(q).filter(function (x) { return x.type === "town"; })[0]; if (s && F.norm(s.t.n).indexOf(q) === 0) return { lat: s.t.lat, lon: s.t.lon, label: s.label, town: s.t };
    return null;
  }
  function results(v, P0) {
    var my = ++seq, raw = F.norm(v), I = F.tsIntent(v), P = P0 || place(I), kinds = I.kinds;
    // on a state page, kinds alone ("santa", "polar express") stay in the state
    if (!P && !I.q && SC) P = { st: SC, label: SN };
    var go = function (o) {
      if (my !== seq) return;
      if (P && P.st && SC) o = nearState(o);
      var base = RS.filter(function (r) { return kinds.every(function (k) { return r.tags.indexOf(k) > -1; }); });
      var words = I.q, named = [], nearL = [], h = "", n = 0, label = "";
      // rides named by the words (name, railroad, town), unless the words were a place
      if (words && words.length > 1 && !(P && !P.st && P.town && F.norm(P.town.n) === words)) named = base.filter(function (r) { var s = F.norm(r.ev + " " + r.op + " " + r.town); return words.split(" ").every(function (x) { return s.indexOf(x) > -1; }); });
      if (P && P.st) { nearL = rank(base.filter(function (r) { return r.st === P.st; }), o); label = P.label; }
      else if (P) { nearL = rank(base.slice(), P).filter(function (r) { return r.d <= 200; }); if (nearL.length < 3) nearL = rank(base.slice(), P).slice(0, 6); label = P.label; }
      else if (!words) { nearL = rank(base.slice(), o); label = whereOf(o); }
      named = rank(named, P && !P.st ? P : o);
      if (SC) named.sort(function (a, b) { return (b.st === SC) - (a.st === SC); });
      var bk = [], seen = {};
      named.concat(nearL).forEach(function (r) { if (r.bk && !seen[r.i] && ((P && P.st && r.st === P.st) || r.d == null || r.d <= 250)) { seen[r.i] = 1; bk.push(r); } });
      var other = named.concat(nearL).filter(function (r) { if (seen[r.i]) return false; seen[r.i] = 1; return true; });
      var kl = kinds.map(function (k) { return KIND[k]; }).filter(Boolean).join(", ");
      var lab = label ? (P && P.st ? " in " : " near ") + label : "";
      h += bkGroup(bk, "Book instantly" + lab, words, 3);
      var rowsL = bk.slice(3).concat(other).slice(0, 8);
      h += group((kl || "Christmas trains") + lab, rowsL.map(function (r) { return row(r, words); }), P && !P.st ? "closest first" : "");
      n = bk.length + other.length;
      // nothing to book among the matches (every Polar Express sells on its railroad's own site): the closest partner
      // rides of any kind follow the matches, so there is always a ride to book in the sheet
      var pick2 = "";
      if (!bk.length && n) {
        var ctr = P && !P.st ? P : o || MID, alt = rank(RS.filter(function (r) { return r.bk && (!P || !P.st || r.st === P.st); }), ctr).filter(function (r) { return !ctr || r.d <= 250; }).slice(0, 2);
        pick2 = bkGroup(alt, "Or book instantly" + (P && P.st ? " in " + P.label : P ? " near " + P.label : o ? " near " + whereOf(o) : ""), "", 2);
      }
      // places: towns and states from the suggestions
      var pl = I.q ? F.suggestions(I.q).filter(function (s) { return s.type !== "ride"; }).slice(0, 4) : [];
      h += group("Places", pl.map(function (s, i) { return o0((s.type === "state" ? "st:" + s.st : "town:" + i), ic(s.type === "state" ? "map" : "pin"), mark(s.label, I.q), s.type === "state" ? ((ST[s.st] ? ST[s.st].n : 0) + " Christmas trains in the state") : "Christmas trains closest to " + esc(s.label)); }));
      PL = pl; h += pick2;
      if (!n && !pl.length) {
        // not a ride or a town with a ride: any U.S. town, from the place list, then the answer again
        if (!P0 && words && F.tsPlace) { var st0 = null, nm = words, ww = words.split(" "); if (ww.length > 1 && F.TS_ST[ww[ww.length - 1]] && F.TS_ST[ww[ww.length - 1]].length === 2) { st0 = F.TS_ST[ww[ww.length - 1]]; nm = ww.slice(0, -1).join(" "); }
          F.tsPlace(nm, st0, function (p) { if (my === seq && p) results(v, { lat: p[2], lon: p[3], label: p[0] + ", " + p[1] }); }); }
        h = '<p class="tf-nt">Nothing by that name yet. Try a town, a ZIP code or the name of a ride.</p>';
        var tb = partners(o, rank(IN.slice(), o));
        h += bkGroup(tb.list, "Book instantly" + tb.label, "", 3) + stateBlock(SC ? "Christmas trains in another state" : "Pick your state");
      }
      h += allBtn(HUBM ? "See every train for &ldquo;" + esc(v) + "&rdquo;" : "Search every Christmas train for &ldquo;" + esc(v) + "&rdquo;");
      paint(h, n);
      clearTimeout(tmr); tmr = setTimeout(function () { if (raw && raw !== sentQ) { sentQ = raw; track("search", { search_term: raw.slice(0, 80), source: HUBM ? "train_sheet" : "state_search", results: n }); } }, 1400);
    };
    if (P && !P.st) go(null); else loc(go);
  }
  function update() { var v = qi.value; clr.hidden = !v; if (v.trim().length >= 2) results(v.trim()); else home(curView); }

  /* actions */
  function toList() { close(); setTimeout(function () { var h = d.getElementById("xm-head"); if (h) h.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }); }, 30); }
  function setKind(k) {
    var b = d.querySelector('.rtt-xm [data-f="' + k + '"]');
    if (b && b.getAttribute("aria-pressed") !== "true") b.click(); else if (!b) { F.tsFilters([k]); F.render(false); }
  }
  function view(v) { curView = v; qi.value = ""; clr.hidden = true; home(v); qi.focus(); }
  function nearMe() {
    if (!navigator.geolocation) { view("near"); return; }
    paint('<p class="tf-nt">Finding the Christmas trains closest to you&hellip;</p>', null);
    navigator.geolocation.getCurrentPosition(function (p) { GPS = { lat: p.coords.latitude, lon: p.coords.longitude, where: "you", st: "" }; view("near"); }, function () { view("near"); }, { timeout: 8000, maximumAge: 6e5 });
  }
  function run(el, how) {
    var a = (el.getAttribute("data-a") || "").split(":"), t = a[0], v = a.slice(1).join(":"), pos = opts.indexOf(el);
    var base = { type: t, position: pos + 1, search_term: F.norm(qi.value).slice(0, 80) };
    if (t === "ride") { var r = F.R[+v]; track("train_sheet_select", Object.assign(base, { ride: r.rid || r.ev, bk: r.bk ? 1 : 0 })); if (how === "key") location.href = r.pg; return; }
    if (t === "bk") { var rb = F.R[+v]; track("train_sheet_select", Object.assign(base, { ride: rb.rid || rb.ev, bk: 1 })); if (how === "key") { w.open(el.href, "_blank", "noopener"); } return; }
    track("train_sheet_select", base);
    if (t === "view") { track("train_sheet_quick", { pick: v }); view(v); return; }
    if (HUBM) {
      if (t === "st") { F.input.value = F.G.s[v]; F.pick({ type: "state", st: v, label: F.G.s[v] }, true); toList(); return; }
      if (t === "town") { var s = PL[+v]; if (s) { F.pick(s, true); toList(); } return; }
      if (t === "near") { close(); var nb = d.getElementById("xm-loc"); if (nb) nb.click(); toList(); return; }
      if (t === "kind") { track("train_sheet_quick", { pick: v }); setKind(v); toList(); return; }
      if (t === "all") { var q = qi.value.trim(); close(); if (q) { F.input.value = q; F.submit(); } toList(); return; }
      return;
    }
    // a state page: everything answers inside the sheet, other states open their guide
    if (t === "st") { if (v === SC) view("trains"); else location.href = F.G.g[v] || HUB; return; }
    if (t === "town") { var s2 = PL[+v]; if (s2) { qi.value = s2.label; clr.hidden = false; results(s2.label, s2.type === "state" ? { st: s2.st, label: s2.label } : { lat: s2.t.lat, lon: s2.t.lon, label: s2.label }); } return; }
    if (t === "near") { track("train_sheet_quick", { pick: "near" }); nearMe(); return; }
    if (t === "kind") { track("train_sheet_quick", { pick: v }); view(v === "bk" ? "bk" : "k:" + v); return; }
    if (t === "all") { var q2 = qi.value.trim(); location.href = HUB + (q2 ? "?q=" + encodeURIComponent(q2) : ""); return; }
  }
  ls.addEventListener("click", function (e) {
    var el = e.target.closest && e.target.closest("[data-o]"); if (!el) return;
    var t = (el.getAttribute("data-a") || "").split(":")[0];
    if (t === "ride" || t === "bk") { run(el, "click"); return; }   // links follow their own href
    e.preventDefault(); run(el, "click");
  });
  function move(n) {
    if (!opts.length) return; if (act > -1 && opts[act]) opts[act].setAttribute("aria-selected", "false");
    act = (act + n + opts.length) % opts.length; var el = opts[act]; el.setAttribute("aria-selected", "true"); qi.setAttribute("aria-activedescendant", el.id); el.scrollIntoView({ block: "nearest" });
  }
  qi.addEventListener("input", function () { curView = ""; update(); });
  root.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { e.preventDefault(); close(); return; }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); move(e.key === "ArrowDown" ? 1 : -1); return; }
    if (e.key === "Enter" && e.target === qi) { e.preventDefault(); if (act > -1 && opts[act]) run(opts[act], "key"); else if (qi.value.trim()) { var first = ls.querySelector('[data-a^="bk:"],[data-a^="ride:"]'); run(HUBM || !first ? ls.querySelector('[data-a="all:"]') || qi : first, "key"); } return; }
    if (e.key === "Tab") { var f = [].slice.call(root.querySelectorAll("input,button:not([hidden]),a[href]")).filter(function (x) { return x.offsetParent !== null; }); if (!f.length) return; var i = f.indexOf(d.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } }
  });
  root.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("[data-tf-x]")) close(); });
  clr.addEventListener("click", function () { qi.value = ""; curView = ""; update(); qi.focus(); });

  function open(v, from, btn) {
    if (!root.hidden) return;
    opener = btn || d.activeElement; curView = v || ""; openedAt = Date.now(); sentQ = "";
    var cur = HUBM && F.input.value && F.state.label && F.input.value !== F.state.label ? F.input.value : "";
    qi.value = v ? "" : cur; root.hidden = false; d.documentElement.style.overflow = "hidden"; room(); clearInterval(roomT); roomT = setInterval(room, 1500);
    inerted = [].filter.call(d.body.children, function (x) { return x !== root && !x.inert && x.tagName !== "SCRIPT"; }); inerted.forEach(function (x) { x.inert = true; });
    if (v === "near") nearMe(); else update();
    setTimeout(function () { qi.focus(); if (v === "states") { var g = ls.querySelector(".tf-sts"); if (g) g.scrollIntoView({ block: "start" }); } }, 20);
    track("train_sheet_open", { from: from || "pill", view: v || "home" });
  }
  function close() {
    if (root.hidden) return; root.hidden = true; d.documentElement.style.overflow = ""; clearInterval(roomT); inerted.forEach(function (x) { x.inert = false; }); inerted = [];
    clearTimeout(tmr); var raw = F.norm(qi.value); if (raw && raw !== sentQ && Date.now() - openedAt > 800) { sentQ = raw; track("search", { search_term: raw.slice(0, 80), source: HUBM ? "train_sheet" : "state_search" }); }
    if (opener && opener.focus && d.contains(opener)) { try { opener.focus({ preventScroll: true }); } catch (e) {} }
  }
  // an anchor ad at the bottom of the window (Google's, Mediavine's) sits above every page layer: the sheet ends above
  // it instead of under it, and follows it when it opens, closes or changes size
  function room() {
    if (root.hidden) return; var h = 0, H = w.innerHeight;
    [].forEach.call(d.querySelectorAll('ins.adsbygoogle,[id*="adhesion"],[class*="adhesion"],[id*="anchor"]'), function (x) { if (root.contains(x)) return; var r = x.getBoundingClientRect(); if (r.height > 20 && r.width > 100 && r.bottom >= H - 4 && r.top > H / 2 && getComputedStyle(x).visibility !== "hidden") h = Math.max(h, Math.round(H - r.top)); });
    root.style.setProperty("--tf-ad", h + "px");
  }
  var roomT = 0; w.addEventListener("resize", room);
  w.rttTrainSheet = { open: open, close: close };

  /* the hero: the pill opens the sheet; the quick selectors act on the list (hub) or open a view (both) */
  var pill = d.getElementById("tf-open"), pt = d.getElementById("tf-pill-t");
  if (pill) pill.addEventListener("click", function () { open("", "pill", pill); });
  function syncPill() { if (!pt || !HUBM) return; var l = F.state.label && F.state.label !== "you" ? F.state.label : F.state.label === "you" ? "Near you" : ""; pt.textContent = l || "Town, ZIP, state or train"; pill.classList.toggle("tf-pill--on", !!l); syncQuick(); }
  function syncQuick() { [].forEach.call(d.querySelectorAll("[data-tfq]"), function (b) { var k = b.getAttribute("data-tfq"); if (KIND[k] || k === "bk") b.setAttribute("aria-pressed", F.state.filters[k] ? "true" : "false"); }); }
  [].forEach.call(d.querySelectorAll("[data-tfq]"), function (b) {
    var k = b.getAttribute("data-tfq");
    b.addEventListener("click", function () {
      track("train_sheet_quick", { pick: k, where: "hero" });
      if (!HUBM) { open(k === "lic" ? "k:lic" : k, "quick_" + k, b); return; }
      if (k === "states" || k === "trains" || k === "wk") { open(k, "quick_" + k, b); return; }
      var f = d.querySelector('.rtt-xm [data-f="' + k + '"]'); if (f) f.click(); else { F.state.filters[k] = !F.state.filters[k]; F.render(false); }
      F.state.bkAuto = false; syncQuick();
      var h = d.getElementById("xm-head"); if (h) h.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
  // the finder's heading changes on every render: the pill and the chips follow it
  var hd = d.getElementById("xm-head"); if (HUBM && hd && w.MutationObserver) new MutationObserver(syncPill).observe(hd, { childList: true, characterData: true, subtree: true });
  syncPill();
  // a tap that came before the data: open now
  if (w.__tfWant) { var wv = w.__tfWant; w.__tfWant = null; open(wv[0], wv[1], wv[2]); }
  // warm the visitor's location while the page is idle, so the first open shows rides near them at once
  (w.requestIdleCallback || setTimeout)(function () { loc(function () {}); });
}

/* a state page has no finder: this builds the same interface from /christmas-train-rides/sheet.json */
function tfPage(J) {
  var w = window;
  function norm(s) { return (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\bsaint\b/g, "st").replace(/[^a-z0-9]+/g, " ").trim(); }
  function miles(a, b, c, d) { var t = Math.PI / 180, h = Math.pow(Math.sin((c - a) * t / 2), 2) + Math.cos(a * t) * Math.cos(c * t) * Math.pow(Math.sin((d - b) * t / 2), 2); return 2 * 3958.8 * Math.asin(Math.sqrt(h)); }
  var R = J.r.map(function (a, i) { return { i: i, ev: a[0], town: a[1], st: a[2], lat: a[3], lon: a[4], start: a[5], end: a[6], when: a[7], low: a[8], tags: a[9] ? a[9].split(",") : [], op: a[10], pg: a[11], nx: a[12] || [], stt: a[13] || "", fr: a[14] || "", bk: a[15] || "", rid: a[16] || "" }; });
  var TOWNS = [], seenT = {}; R.forEach(function (r) { var k = norm(r.town) + "|" + r.st; if (!seenT[k]) { seenT[k] = 1; TOWNS.push({ n: r.town, st: r.st, lat: r.lat, lon: r.lon }); } });
  var TS_ST = {}; Object.keys(J.s).forEach(function (k) { TS_ST[norm(J.s[k])] = k; TS_ST[k.toLowerCase()] = TS_ST[k.toLowerCase()] || k; });
  var KIND = [[/ (the )?polar express | polar /, "lic"], [/ steam( engine| locomotive)?s? /, "steam"], [/ santa( claus)?s? | north pole /, "santa"], [/ sensory( friendly)? | autism | autistic /, "sensory"], [/ after christmas | new years? /, "after"], [/ cheap | budget | affordable | under (\$ )?30 /, "u30"], [/ short | toddlers? | an hour or less | under an hour /, "short"]];
  var FILL = {}; ("christmas xmas holiday holidays train trains ride rides railroad railway railroads excursion excursions trip trips near nearby around in for kids kid family families the a an best closest nearest top tickets ticket to with and of on at my area show find me 2026 2027 events event").split(" ").forEach(function (x) { FILL[x] = 1; });
  function tsIntent(v) {
    var n = " " + norm(v) + " ", I = { kinds: [], near: false, zip: null, q: "" };
    var z = n.match(/ (\d{5})( \d{4})? /); if (z) { I.zip = z[1]; n = n.replace(z[0], " "); }
    if (/ (near me|nearby|close to me|closest to me|around me|my location|close by) /.test(n)) { I.near = true; n = n.replace(/ (near me|nearby|close to me|closest to me|around me|my location|close by) /g, " "); }
    KIND.forEach(function (k) { if (k[0].test(n)) { I.kinds.push(k[1]); n = n.replace(k[0], " "); } });
    var ws = n.trim().split(/\s+/).filter(Boolean); I.q = ws.join(" "); if (!J.a[I.q]) I.q = ws.filter(function (x) { return !FILL[x]; }).join(" ");
    return I;
  }
  function tsTown(name, st) { for (var i = 0; i < TOWNS.length; i++) if (norm(TOWNS[i].n) === name && (!st || TOWNS[i].st === st)) return TOWNS[i]; return null; }
  function suggestions(q) {
    var n = norm(q); if (n.length < 2) return []; var out = [];
    Object.keys(J.s).forEach(function (k) { if (norm(J.s[k]).indexOf(n) === 0 || k.toLowerCase() === n) out.push({ type: "state", st: k, label: J.s[k] }); });
    for (var i = 0; i < TOWNS.length && out.length < 6; i++) if (norm(TOWNS[i].n).indexOf(n) === 0) out.push({ type: "town", t: TOWNS[i], label: TOWNS[i].n + ", " + TOWNS[i].st });
    return out;
  }
  function tsPlace(name, st, cb) {
    if (!w.fetch || name.length < 3) { cb(null); return; }
    fetch("/rtt/geo/us/" + name.slice(0, 2) + ".json").then(function (r) { return r.ok ? r.json() : null; }).then(function (S) { var rows = S && S[name]; if (rows && st) rows = rows.filter(function (r) { return r[1] === st; }); cb(rows && rows.length ? rows[0] : null); }, function () { cb(null); });
  }
  function tsNear(cb) { if (!w.fetch) { cb(null); return; } fetch("/christmas-train-rides/near.json", { credentials: "omit" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { cb(j && j.lat != null ? j : null); }, function () { cb(null); }); }
  w.rttTF = { R: R, T: TOWNS, G: { s: J.s, g: J.g }, state: { origin: null, label: "", filters: {} }, tsIntent: tsIntent, tsTown: tsTown, tsPlace: tsPlace, tsNear: tsNear, suggestions: suggestions, TS_Z3: J.z, TS_ALIAS: J.a, TS_ST: TS_ST, norm: norm, miles: miles, render: function () {}, tsFilters: function () {} };
}

// Wrangler's build (keepNames) puts __name(...) calls inside functions; this one is sent to the page as text, where that
// helper does not exist, so the page script brings its own (it only names the function, which nothing here needs)
export const TF_JS = `<script id="rtt-tf-js">(function(){var __name=function(f){return f};(${tfClient.toString()})(${JSON.stringify(IC)},{mode:"hub"});})();</script>`;

// Apply to the hub page after trHubNight. Each step checks its anchor and does nothing when it is missing, so a
// Squarespace edit to the ticket leaves the old search working rather than half replaced.
export function trSheet(html) {
  if (html.includes('id="rtt-tf-js"')) return html;
  const hook = "window.rttTrainState = function (st)";
  if (!html.includes(hook) || !html.includes("function tsIntent(") || !html.includes('id="xm-q"')) return html;
  let out = html.replace(hook, TF_HOOK + hook);
  // the pill in front of the (hidden) text box; the finder keeps #xm-q, #xm-sug and #xm-go
  out = out.replace(/<div class="xn-fw">(?=<div class="xn-field">)/, TF_PILL);
  if (!out.includes('id="tf-open"')) return html;
  out = out.replace(/<label class="xn-label" for="xm-q">([^<]*)<\/label>/, '<p class="xn-label" id="tf-l">$1</p>');
  // the quick selectors in place of "Near me or try <cities>" (#xm-loc keeps its id and the finder's handler)
  out = out.replace(/<ul class="xn-hints" id="xn-hints" role="list">[\s\S]*?<\/ul>/, TF_QUICK);
  out = out.replace("</head>", TF_CSS + "</head>");
  const b = out.lastIndexOf("</body>");
  return b > 0 ? out.slice(0, b) + TF_JS + out.slice(b) : out + TF_JS;
}

/* ---------- the same search in the hero of every state guide (Dec 9 2026) ----------
   Matt: "i want this search functionality in the hero section of every state page so they can just search, click train
   and book. prioritize instant book and fareharbor". trGuideTop (trains.js) calls trSheetHero on every state guide and
   on the by-state guide. The guide has no finder underneath, so the sheet reads /christmas-train-rides/sheet.json (every
   ride that can be served, built by trSheetData in trains.js) on the first tap or when the browser is idle, and answers
   everything inside the sheet: the state's partner rides first (else the closest ones to the state), then every train
   in the state, this weekend, near me, kinds, any town or ZIP; another state opens its guide. */
const tfPill = (sn) => `<div class="tf-fw"><button type="button" class="tf-pill" id="tf-open" aria-haspopup="dialog" aria-describedby="tf-pill-h">${svg("search", "tf-pill__i")}<span class="tf-pill__t" id="tf-pill-t">${sn ? `<span class="tf-l">Search Christmas trains in ${sn}</span><span class="tf-s">Search ${sn}</span>` : "Town, ZIP, state or train"}</span><kbd class="tf-pill__k" aria-hidden="true">Find trains</kbd></button><span class="tf-vh" id="tf-pill-h">Opens the Christmas train search</span></div>`;
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function tfHeroHtml(o) {
  const sn = esc(o.sn || ""), q = (k, ic, label, n, cls) => `<li><button type="button" class="tf-q${cls ? " " + cls : ""}" data-tfq="${k}"${k === "trains" || k === "states" ? ' aria-haspopup="dialog"' : ""}>${svg(ic)}<span>${label}</span>${n ? `<b class="tf-qn">${n}</b>` : ""}${k === "trains" || k === "states" ? svg("down", "tf-i tf-dn") : ""}</button></li>`;
  return `<div class="tf-gh" role="search" aria-label="${sn ? `Find a Christmas train in ${sn}` : "Find a Christmas train"}">${tfPill(o.sn ? sn : "")}`
    + `<ul class="tf-quick" role="list" aria-label="Quick picks">`
    + q("bk", "bolt", o.nbk ? "Book instantly" : "Book instantly nearby", o.nbk || 0, "tf-q--bk")
    + (o.nwk ? q("wk", "cal", "This weekend", o.nwk) : "")
    + q("near", "locate", "Near me")
    + q("trains", "train", o.st ? "Pick a train" : "Every train")
    + q("states", "map", o.st ? "Other states" : "Pick your state")
    + `</ul></div>`;
}
const TF_GH_CSS = `<style id="rtt-tf-gh-css">
.rtt-gh .tf-gh{position:relative;z-index:2;margin:18px 0 6px;max-width:640px;width:100%}
.rtt-gh>.tf-gh{order:3!important}
.rtt-gh .tf-pill{display:flex;align-items:center;gap:12px;width:100%;min-height:58px;margin:0;padding:0 8px 0 18px;border:0;border-radius:999px;background:#fff;color:#14213d;font:inherit;font-family:"Nunito",system-ui,sans-serif;font-size:17px;text-align:left;cursor:pointer;box-shadow:0 10px 30px -12px rgba(0,0,0,.55);transition:box-shadow .15s,transform .15s;-webkit-tap-highlight-color:transparent;box-sizing:border-box}
.rtt-gh .tf-pill:hover{box-shadow:0 14px 34px -12px rgba(0,0,0,.65)}.rtt-gh .tf-pill:active{transform:scale(.995)}
.rtt-gh .tf-pill:focus-visible{outline:3px solid #f2c14e;outline-offset:3px}
.rtt-gh .tf-s{display:none}
.rtt-gh .tf-pill__i{flex:none;width:22px;height:22px;color:#b4232a}
.rtt-gh .tf-pill__t{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#55607a;font-weight:600}
.rtt-gh .tf-pill__k{flex:none;display:inline-flex;align-items:center;min-height:42px;padding:0 20px;border:0;border-radius:999px;background:#c8102e;color:#fff;font:800 15px/1 "Nunito",system-ui,sans-serif;letter-spacing:.01em}
.rtt-gh .tf-quick{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 0!important;padding:0!important;list-style:none}
.rtt-gh .tf-quick>li{margin:0!important;padding:0!important;list-style:none}.rtt-gh .tf-quick>li::before,.rtt-gh .tf-quick>li::marker{content:none}
.rtt-gh .tf-q{display:inline-flex;align-items:center;gap:7px;min-height:42px;margin:0;padding:0 14px 0 12px;border:1px solid rgba(255,255,255,.28);border-radius:999px;background:rgba(255,255,255,.1);color:#fff;font:700 14.5px/1 "Nunito",system-ui,sans-serif;cursor:pointer;white-space:nowrap;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);transition:background .12s,transform .12s;box-sizing:border-box}
.rtt-gh .tf-q:hover{background:rgba(255,255,255,.18)}.rtt-gh .tf-q:active{transform:scale(.97)}.rtt-gh .tf-q:focus-visible{outline:3px solid #f2c14e;outline-offset:2px}
.rtt-gh .tf-q .tf-i{width:17px;height:17px;flex:none;color:#f2c14e}.rtt-gh .tf-q .tf-dn{width:15px;height:15px;margin-left:-2px;color:rgba(255,255,255,.7)}
.rtt-gh .tf-q--bk{background:#f2c14e;border-color:#f2c14e;color:#14213d}.rtt-gh .tf-q--bk .tf-i{color:#14213d}.rtt-gh .tf-q--bk:hover{background:#ffd76a}
.rtt-gh .tf-qn{display:inline-grid;place-items:center;min-width:22px;height:22px;padding:0 6px;border-radius:999px;background:rgba(255,255,255,.2);font-size:12.5px;font-weight:800}.rtt-gh .tf-q--bk .tf-qn{background:#14213d;color:#f2c14e}
.tf-vh{position:absolute!important;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
.tf-st--on{box-shadow:inset 0 0 0 2px #1f3762}
@media (max-width:560px){.rtt-gh .tf-l{display:none}.rtt-gh .tf-s{display:inline}.rtt-gh .tf-gh{margin:14px 0 4px}.rtt-gh .tf-pill{min-height:54px;padding:0 6px 0 14px;gap:10px;font-size:16px}.rtt-gh .tf-pill__k{min-height:40px;padding:0 14px;font-size:14px}.rtt-gh .tf-quick{flex-wrap:nowrap;overflow-x:auto;margin:12px -24px 0!important;padding:0 24px 4px!important;scrollbar-width:none;-webkit-overflow-scrolling:touch}.rtt-gh .tf-quick::-webkit-scrollbar{display:none}}
@media (prefers-reduced-motion:reduce){.rtt-gh .tf-pill,.rtt-gh .tf-q{transition:none}}
</style>`;
// the sheet's own styles (shared with the hub): everything in TF_CSS that is not the hub's ticket
const TF_SHEET_CSS = TF_CSS.replace(/^\.rtt-xm [^\n]*\n/gm, "").replace(/^@media \(max-width:560px\)\{\.rtt-xm[^\n]*\n/m, "").replace('id="rtt-tf-css"', 'id="rtt-tf-sheet-css"');
const tfPageJs = (st) => `<script id="rtt-tf-js">(function(){var __name=function(f){return f};var IC=${JSON.stringify(IC)},C={mode:"page",st:${JSON.stringify(st || "")},hub:"/christmas-train-rides"};
var tfClient=${tfClient.toString()};
var tfPage=${tfPage.toString()};
var go=0,d=document;function load(){if(go)return;go=1;fetch("/christmas-train-rides/sheet.json").then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(J){tfPage(J);tfClient(IC,C)}).catch(function(){go=0;var p=d.getElementById("tf-open");if(window.__tfWant&&p){window.__tfWant=null;location.href="/christmas-train-rides"}})}
d.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest("#tf-open,[data-tfq]");if(!b||window.rttTrainSheet)return;e.preventDefault();e.stopPropagation();var k=b.getAttribute("data-tfq")||"";window.__tfWant=[k==="lic"?"k:lic":k,b.id==="tf-open"?"pill":"quick_"+k,b];load()},true);
(window.requestIdleCallback||function(f){setTimeout(f,2500)})(load,{timeout:4000});})();</script>`;

// the hero search on a state guide (o: { st: the state code, "" for every state; sn: its name; nbk: rides to book
// instantly; nwk: rides this weekend }). Goes right after the guide's <h1>, before the "Live on Christmas Eve" link.
export function trSheetHero(html, o) {
  if (html.includes('id="rtt-tf-js"') || !html.includes('class="blog-item-top-wrapper rtt-gh"')) return html;
  const at = html.indexOf('class="blog-item-top-wrapper rtt-gh"'), h1 = html.indexOf("</h1></div>", at); if (h1 < 0) return html;
  const cut = h1 + "</h1></div>".length;
  let out = html.slice(0, cut) + tfHeroHtml(o) + html.slice(cut);
  out = out.replace("</head>", TF_SHEET_CSS + TF_GH_CSS + "</head>");
  const b = out.lastIndexOf("</body>");
  return b > 0 ? out.slice(0, b) + tfPageJs(o.st) + out.slice(b) : out + tfPageJs(o.st);
}
