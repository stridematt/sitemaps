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
.tf-r{position:fixed;inset:0;z-index:2147483000;display:flex;justify-content:center;align-items:flex-start;color:#14213d;font-family:"Nunito",system-ui,-apple-system,sans-serif;-webkit-font-smoothing:antialiased;--tf-ink:#14213d;--tf-sub:#55607a;--tf-line:#e7eaf0;--tf-soft:#f4f6fa;--tf-acc:#1f3762;--tf-red:#b4232a;--tf-grn:#146c34}
.tf-r[hidden]{display:none}
.tf-r *,.tf-r *::before,.tf-r *::after,.rtt-xm .tf-pill,.rtt-xm .tf-q{box-sizing:border-box}
.tf-sc{position:absolute;inset:0;background:rgba(10,16,32,.42);-webkit-backdrop-filter:blur(6px) saturate(120%);backdrop-filter:blur(6px) saturate(120%);animation:tf-f .18s ease-out}
.tf-p{position:relative;display:flex;flex-direction:column;width:min(700px,94vw);max-height:min(82vh,760px);margin-top:8vh;background:#fff;border-radius:20px;box-shadow:0 1px 0 rgba(255,255,255,.6) inset,0 30px 80px -20px rgba(10,16,32,.45),0 0 0 1px rgba(10,16,32,.06);overflow:hidden;animation:tf-in .2s cubic-bezier(.2,.8,.2,1)}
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
@media (max-width:640px){.tf-r{align-items:stretch}.tf-sc{display:none}.tf-p{width:100%;max-height:none;height:100%;height:100dvh;margin:0;border-radius:0;box-shadow:none;animation:tf-up .2s cubic-bezier(.2,.8,.2,1)}
@keyframes tf-up{from{opacity:0;transform:translateY(16px)}}
.tf-bar{padding:calc(8px + env(safe-area-inset-top)) 6px 8px 14px}.tf-r .tf-in{font-size:18px}.tf-ls{padding-bottom:calc(24px + env(safe-area-inset-bottom))}.tf-ft,.tf-k{display:none}.tf-cn{display:inline;color:var(--tf-acc);font-size:16px;font-weight:800}
.tf-sts{grid-template-columns:repeat(2,minmax(0,1fr))}.tf-xp{flex-wrap:wrap}.tf-xp .tf-bk{width:100%;justify-content:center}.tf-hero{flex-wrap:wrap}.tf-hero .tf-bk{width:100%;justify-content:center}}
@media (prefers-reduced-motion:reduce){.tf-p,.tf-sc{animation:none}.rtt-xm .tf-pill,.rtt-xm .tf-q{transition:none}}
@media (forced-colors:active){.tf-o[aria-selected=true],.tf-xp[aria-selected=true]{outline:2px solid Highlight}}
</style>`;

/* the sheet; it reads the finder through window.rttTF and keeps no state of its own between visits */
function tfClient(IC, tries) {
  // Cloudflare's Rocket Loader can run the finder's script after this one: wait for it (up to 15 seconds)
  var w = window, d = document, F = w.rttTF; if (d.getElementById("tf-r")) return;
  if (!F) { if ((tries || 0) < 150) setTimeout(function () { tfClient(IC, (tries || 0) + 1); }, 100); return; }
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var KIND = { lic: "Polar Express", santa: "Santa on board", steam: "Steam trains", u30: "Under $30", short: "An hour or less", after: "After Christmas", sensory: "Sensory-friendly" };
  function ic(n, c) { return '<svg class="' + (c || "tf-i") + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + IC[n] + "</svg>"; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function track(n, p) { try { p = p || {}; p.page_path = location.pathname; if (w.gtag) w.gtag("event", n, p); else if (w.dataLayer) w.dataLayer.push(Object.assign({ event: n }, p)); } catch (e) {} }
  function mark(s, q) { s = esc(s); var ws = String(q || "").toLowerCase().split(/\s+/).filter(function (x) { return x.length > 1; }).map(function (x) { return x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }); if (!ws.length) return s; try { return s.replace(new RegExp("\\b(" + ws.join("|") + ")", "gi"), "<mark>$1</mark>"); } catch (e) { return s; } }
  function ymd(t) { return t.getFullYear() + "-" + ("0" + (t.getMonth() + 1)).slice(-2) + "-" + ("0" + t.getDate()).slice(-2); }
  var TODAY = ymd(new Date());
  function dt(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function nextOf(r) { for (var i = 0; i < (r.nx || []).length; i++) if (r.nx[i] >= TODAY) return r.nx[i]; return r.start && r.start > TODAY ? r.start : ""; }
  function when(r) { var n = nextOf(r); if (r.stt === "today" || n === TODAY) return "Running today"; if (n) { var t = dt(n); return "Next: " + WD[t.getDay()] + ", " + MON[t.getMonth()] + " " + t.getDate(); } return r.when || ""; }
  function tile(r) { var n = nextOf(r); if (r.stt === "today" || n === TODAY) return '<span class="tf-dt tf-dt--now"><b>Today</b><i>' + new Date().getDate() + "</i></span>"; if (!n) return '<span class="tf-ib">' + ic("train") + "</span>"; var t = dt(n); return '<span class="tf-dt"><b>' + MON[t.getMonth()] + "</b><i>" + t.getDate() + "</i></span>"; }
  function price(r) { return r.fr || (r.low === 0 ? "Free" : r.low > 0 ? "From $" + r.low : ""); }
  function mi(r) { return r.d != null ? (r.d < 1 ? "under 1 mi" : Math.round(r.d).toLocaleString() + " mi") : ""; }

  // the rides the finder can show (sold-out and finished rides are already left out of R by the Worker; ended in the
  // browser's own day too), and every state with them
  var RS = F.R.filter(function (r) { return r.stt !== "sold" && r.stt !== "ended" && (!r.end || r.end >= TODAY); });
  var ST = {}, NAME2ST = {};
  Object.keys(F.G.s).forEach(function (k) { NAME2ST[F.G.s[k]] = k; });
  RS.forEach(function (r) { var s = ST[r.st] || (ST[r.st] = { n: 0, bk: 0 }); s.n++; if (r.bk) s.bk++; });
  var STATES = Object.keys(ST).filter(function (k) { return F.G.s[k]; }).sort(function (a, b) { return F.G.s[a].localeCompare(F.G.s[b]); });

  // the visitor: the town the finder is set to, else Cloudflare's guess (near.json, no permission prompt)
  var LOC = null, locWait = null;
  function loc(cb) {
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

  /* ---------- the sheet ---------- */
  var root = d.createElement("div"); root.className = "tf-r"; root.id = "tf-r"; root.hidden = true;
  root.innerHTML = '<div class="tf-sc" data-tf-x></div><div class="tf-p" role="dialog" aria-modal="true" aria-label="Find a Christmas train">'
    + '<div class="tf-bar">' + ic("search") + '<input class="tf-in" id="tf-q" type="search" role="combobox" aria-autocomplete="list" aria-expanded="true" aria-controls="tf-ls" autocomplete="off" spellcheck="false" enterkeyhint="search" placeholder="Town, ZIP code, state or train" aria-label="Search Christmas trains">'
    + '<button type="button" class="tf-b" data-tf-clr hidden aria-label="Clear the search">' + ic("x") + '</button><button type="button" class="tf-b" data-tf-x aria-label="Close the search"><span class="tf-k">Esc</span><span class="tf-cn">Cancel</span></button></div>'
    + '<div class="tf-ls" id="tf-ls" role="listbox" aria-label="Christmas trains, states and towns"></div>'
    + '<div class="tf-vh" role="status" aria-live="polite" data-tf-live></div>'
    + '<div class="tf-ft" aria-hidden="true"><span><span class="tf-k">&uarr;</span><span class="tf-k">&darr;</span>move</span><span><span class="tf-k">Enter</span>open</span><span><span class="tf-k">Esc</span>close</span><span>Every ride checked on the railroad&rsquo;s own site</span></div></div>';
  d.body.appendChild(root);
  var qi = root.querySelector("#tf-q"), ls = root.querySelector("#tf-ls"), clr = root.querySelector("[data-tf-clr]"), live = root.querySelector("[data-tf-live]");
  var opener = null, act = -1, opts = [], inerted = [], seq = 0, tmr = 0, sentQ = "", lastQ = "", openedAt = 0;

  // option markup: every choosable thing carries data-o and an id, and its action in data-a ("ride:i", "bk:i", ...)
  var oid = 0;
  function opt(a, cls, inner, tag) { oid++; tag = tag || "div"; return "<" + tag + ' class="' + cls + '" role="option" aria-selected="false" id="tf-o' + oid + '" data-o data-a="' + esc(a) + '"' + (tag === "a" ? "" : "") + ">" + inner + "</" + tag + ">"; }
  function bkBtn(r, pos, hero) {
    oid++;
    return '<a class="tf-bk" role="option" aria-selected="false" id="tf-o' + oid + '" data-o data-a="bk:' + r.i + '" data-pos="' + pos + '" href="' + esc(r.bk) + '" target="_blank" rel="sponsored noopener" data-tr-book data-ke-skip data-no-rbo data-buy-go="train_sheet" data-ride="' + esc(r.rid || "") + '" data-name="' + esc(r.ev + " (" + r.town + ")") + '">' + ic("bolt") + (hero ? "Book now" : "Book") + '<span class="tf-vh"> ' + esc(r.ev) + " in " + esc(r.town) + " (opens FareHarbor in a new tab)</span></a>";
  }
  function rideMeta(r) { return esc(r.town) + ", " + esc(r.st) + (r.d != null ? " &middot; " + mi(r) : "") + (r.op ? " &middot; " + esc(r.op) : ""); }
  function tags(r) { var t = ""; if (r.tags.indexOf("lic") > -1) t += '<span class="tf-tg tf-tg--lic">Polar Express</span>'; if (r.stt === "today") t += '<span class="tf-tg tf-tg--today">Today</span>'; else if (r.stt === "wk") t += '<span class="tf-tg tf-tg--wk">This weekend</span>'; return t; }
  function card(r, pos, q) {   // a partner ride: gold card, the ride's page on the left, Book on the right
    var p = price(r), nx = when(r);
    return '<div class="tf-xp">' + opt("ride:" + r.i, "tf-xm", tile(r) + '<span class="tf-t"><span class="tf-on">' + mark(r.ev, q) + tags(r) + '</span><span class="tf-om">' + rideMeta(r) + '</span><span class="tf-xb">' + (p ? '<span class="tf-xpr">' + esc(p) + "</span>" : "") + (nx ? '<span class="tf-xnx">' + esc(nx) + "</span>" : "") + "</span></span>", "a").replace("<a ", '<a href="' + esc(r.pg) + '" ') + bkBtn(r, pos) + "</div>";
  }
  function hero(r, where) {
    var p = price(r), nx = when(r);
    return '<div class="tf-hg"><div class="tf-hero">' + opt("ride:" + r.i, "tf-xm", '<span class="tf-hx">' + ic("train") + '</span><span class="tf-t"><span class="tf-hk">' + (where ? "Top pick near " + esc(where) : "Top pick to book now") + '</span><span class="tf-on">' + esc(r.ev) + '</span><span class="tf-om">' + rideMeta(r) + (p ? " &middot; " + esc(p) : "") + (nx ? " &middot; " + esc(nx) : "") + "</span></span>", "a").replace("<a ", '<a href="' + esc(r.pg) + '" ') + bkBtn(r, 0, true) + "</div></div>";
  }
  function row(r, q) { return opt("ride:" + r.i, "tf-o", tile(r) + '<span class="tf-t"><span class="tf-on">' + mark(r.ev, q) + tags(r) + '</span><span class="tf-om">' + rideMeta(r) + (price(r) ? " &middot; " + esc(price(r)) : "") + "</span></span>" + ic("arrow", "tf-ar"), "a").replace("<a ", '<a href="' + esc(r.pg) + '" '); }
  function head(t, right, gx) { return '<p class="tf-h" role="presentation">' + (gx ? "<span>" + ic("bolt", "tf-hs") + t + "</span>" : t) + (right ? "<small>" + right + "</small>" : "") + "</p>"; }
  function bkGroup(list, title, q, max) {
    if (!list.length) return "";
    return '<div class="tf-g tf-gx" role="group" aria-label="' + esc(title) + '">' + head(esc(title), list.length > max ? list.length + " with open seats" : "", true) + list.slice(0, max).map(function (r, i) { return card(r, i + 1, q); }).join("") + '<p class="tf-fine">Partner rides with seats open through Rally&rsquo;s FareHarbor link. Rally may earn a commission at no cost to you.</p></div>';
  }
  function stateGrid(only) {
    var list = only || STATES;
    return '<div class="tf-sts">' + list.map(function (k) { var s = ST[k]; return opt("st:" + k, "tf-st" + (s.bk ? " tf-st--bk" : ""), "<span>" + esc(F.G.s[k]) + "</span><b>" + (s.bk ? '<em class="tf-sbk">' + ic("bolt") + s.bk + "</em>" : "") + s.n + '<span class="tf-vh"> Christmas trains' + (s.bk ? ", " + s.bk + " to book instantly" : "") + "</span></b>", "button").replace("<button ", '<button type="button" '); }).join("") + "</div>";
  }
  function chip(a, icn, label, cls) { return opt(a, "tf-ch" + (cls ? " " + cls : ""), ic(icn) + label, "button").replace("<button ", '<button type="button" '); }

  function paint(html, n) {
    ls.innerHTML = html; opts = [].slice.call(ls.querySelectorAll("[data-o]")); act = -1; qi.removeAttribute("aria-activedescendant");
    if (n != null) live.textContent = n ? n + (n === 1 ? " result" : " results") : "No matches";
  }

  /* views */
  function home(view) {
    var my = ++seq;
    loc(function (o) {
      if (my !== seq) return;
      var all = rank(RS.slice(), o), bk = all.filter(function (r) { return r.bk && (!o || r.d <= 250); });
      var where = o && o.where && o.where !== "you" ? o.where : o ? "you" : "";
      var h = "";
      if (view === "states") { h += '<div class="tf-g" role="group" aria-label="Pick your state">' + head("Pick your state", ic("bolt", "tf-hs") + " to book instantly, then every train") + stateGrid() + "</div>"; paint(h, STATES.length); return; }
      if (view === "trains") {
        h += bkGroup(bk, where ? "Book instantly near " + where : "Book instantly", "", 3);
        var rest = all.filter(function (r) { return bk.slice(0, 3).indexOf(r) < 0; });
        h += '<div class="tf-g" role="group" aria-label="Every Christmas train">' + head("Every Christmas train", o ? "closest first" : "soonest first") + rest.slice(0, 40).map(function (r) { return row(r, ""); }).join("") + "</div>";
        if (rest.length > 40) h += opt("all:", "tf-all", "See all " + all.length + " trains in the list" + ic("arrow"), "div");
        paint(h, all.length); return;
      }
      if (view === "wk") {
        var wk = all.filter(function (r) { return r.stt === "today" || r.stt === "wk"; });
        h += bkGroup(wk.filter(function (r) { return r.bk && (!o || r.d <= 250); }), "Book instantly for this weekend", "", 3);
        h += '<div class="tf-g" role="group" aria-label="Running this weekend">' + head("Running this weekend", o ? "closest first" : "") + wk.filter(function (r) { return !(r.bk && (!o || r.d <= 250)); }).slice(0, 12).map(function (r) { return row(r, ""); }).join("") + "</div>";
        if (!wk.length) h = '<p class="tf-nt">No Christmas trains run this weekend. Pick your state to see what runs next.</p>' + '<div class="tf-g">' + head("Pick your state") + stateGrid() + "</div>";
        paint(h, wk.length); return;
      }
      // the home sheet: the best ride to book, more to book, quick picks, your state, every state, popular rides
      if (bk.length) h += hero(bk[0], where) + bkGroup(bk.slice(1), where ? "More to book instantly near " + where : "More to book instantly", "", 3);
      h += '<div class="tf-g" role="group" aria-label="Quick picks">' + head("Quick picks") + '<div class="tf-qk">'
        + chip("near:", "locate", "Near me") + chip("view:wk", "cal", "This weekend") + chip("kind:bk", "bolt", "Book instantly", "tf-ch--bk") + chip("kind:lic", "star", "Polar Express") + chip("kind:santa", "hat", "Santa on board") + chip("kind:steam", "steam", "Steam trains") + chip("kind:u30", "tag", "Under $30") + chip("kind:sensory", "heart", "Sensory-friendly")
        + "</div></div>";
      var mine = o && o.st && ST[o.st] ? o.st : "";
      if (mine) h += '<div class="tf-g" role="group" aria-label="Your state">' + head("Your state") + o0("st:" + mine, ic("map"), "Christmas trains in " + esc(F.G.s[mine]), ST[mine].n + (ST[mine].n === 1 ? " ride" : " rides") + (ST[mine].bk ? ", " + ST[mine].bk + " to book instantly" : "")) + "</div>";
      h += '<div class="tf-g" role="group" aria-label="Pick your state">' + head("Pick your state", ic("bolt", "tf-hs") + " to book instantly, then every train") + stateGrid() + "</div>";
      var pop = all.filter(function (r) { return !r.bk && r.tags.indexOf("lic") > -1; }).slice(0, 4);
      if (pop.length) h += '<div class="tf-g" role="group" aria-label="The Polar Express">' + head("The Polar Express", o ? "closest first" : "") + pop.map(function (r) { return row(r, ""); }).join("") + "</div>";
      paint(h, null);
      if (view === "states") ls.querySelector(".tf-sts").scrollIntoView({ block: "start" });
    });
  }
  function o0(a, icon, t, m) { return opt(a, "tf-o", '<span class="tf-ib">' + icon + '</span><span class="tf-t"><span class="tf-on">' + t + '</span><span class="tf-om">' + m + "</span></span>" + ic("arrow", "tf-ar")); }

  // a place for the query: a ZIP area, a nickname, a state, a town the finder knows (else null; "See every train"
  // still runs the finder's full submit, which also looks up any U.S. town)
  function place(I, raw) {
    if (I.zip) { var c = F.TS_Z3[I.zip.slice(0, 3)]; if (c) return { lat: c[0], lon: c[1], label: "ZIP " + I.zip }; }
    var q = I.q; if (!q) return null;
    if (F.TS_ALIAS[q]) { var a = F.TS_ALIAS[q].split("|"), t0 = F.tsTown(F.norm(a[0]), a[1]); if (t0) return { lat: t0.lat, lon: t0.lon, label: t0.n + ", " + t0.st, town: t0 }; }
    if (F.TS_ST[q] && F.TS_ST[q].length === 2) return { st: F.TS_ST[q], label: F.G.s[F.TS_ST[q]] };
    var te = F.tsTown(q, null); if (te) return { lat: te.lat, lon: te.lon, label: te.n + ", " + te.st, town: te };
    var w = q.split(" "); if (w.length > 1 && F.TS_ST[w[w.length - 1]] && F.TS_ST[w[w.length - 1]].length === 2) { var t1 = F.tsTown(w.slice(0, -1).join(" "), F.TS_ST[w[w.length - 1]]); if (t1) return { lat: t1.lat, lon: t1.lon, label: t1.n + ", " + t1.st, town: t1 }; }
    var s = F.suggestions(q).filter(function (x) { return x.type === "town"; })[0]; if (s && F.norm(s.t.n).indexOf(q) === 0) return { lat: s.t.lat, lon: s.t.lon, label: s.label, town: s.t };
    return null;
  }
  function results(v) {
    var my = ++seq, raw = F.norm(v), I = F.tsIntent(v), P = place(I, raw), kinds = I.kinds;
    var go = function (o) {
      if (my !== seq) return;
      var base = RS.filter(function (r) { return kinds.every(function (k) { return r.tags.indexOf(k) > -1; }); });
      var words = I.q, named = [], nearL = [], h = "", n = 0, label = "";
      // rides named by the words (name, railroad, town), unless the words were a place
      if (words && words.length > 1 && !(P && !P.st && P.town && F.norm(P.town.n) === words)) named = base.filter(function (r) { var s = F.norm(r.ev + " " + r.op + " " + r.town); return words.split(" ").every(function (x) { return s.indexOf(x) > -1; }); });
      if (P && P.st) { nearL = rank(base.filter(function (r) { return r.st === P.st; }), o); label = P.label; }
      else if (P) { nearL = rank(base.slice(), P).filter(function (r) { return r.d <= 200; }); if (nearL.length < 3) nearL = rank(base.slice(), P).slice(0, 6); label = P.label; }
      else if (!words) { nearL = rank(base.slice(), o); label = o && o.where && o.where !== "you" ? o.where : o ? "you" : ""; }
      named = rank(named, P && !P.st ? P : o);
      var bk = [], seen = {};
      named.concat(nearL).forEach(function (r) { if (r.bk && !seen[r.i] && (r.d == null || r.d <= 250)) { seen[r.i] = 1; bk.push(r); } });
      var other = named.concat(nearL).filter(function (r) { if (seen[r.i]) return false; seen[r.i] = 1; return true; });
      var kl = kinds.map(function (k) { return KIND[k]; }).filter(Boolean).join(", ");
      h += bkGroup(bk, "Book instantly" + (label ? (P && P.st ? " in " : " near ") + label : ""), words, 3);
      var more = bk.slice(3);
      var title = (kl || "Christmas trains") + (label ? (P && P.st ? " in " : " near ") + label : "");
      var rowsL = more.concat(other).slice(0, 8);
      if (rowsL.length) h += '<div class="tf-g" role="group" aria-label="' + esc(title) + '">' + head(esc(title), P && !P.st ? "closest first" : "") + rowsL.map(function (r) { return row(r, words); }).join("") + "</div>";
      n = bk.length + other.length;
      // nothing to book among the matches (every Polar Express sells on its railroad's own site): the closest partner
      // rides of any kind follow the matches, so there is always a ride to book in the sheet
      if (!bk.length && n) {
        var ctr = P && !P.st ? P : o, alt = rank(RS.filter(function (r) { return r.bk; }), ctr).filter(function (r) { return !ctr || r.d <= 250; }).slice(0, 2);
        var aw = P && !P.st ? P.label : o && o.where && o.where !== "you" ? o.where : P && P.st ? F.G.s[P.st] : "";
        if (P && P.st) alt = rank(RS.filter(function (r) { return r.bk && r.st === P.st; }), o).slice(0, 2);
        PICK2 = alt.length ? bkGroup(alt, "Or book instantly" + (aw ? (P && P.st ? " in " : " near ") + aw : ""), "", 2) : "";
      } else PICK2 = "";
      // places: towns and states from the finder's own suggestions
      var pl = I.q ? F.suggestions(I.q).filter(function (s) { return s.type !== "ride"; }).slice(0, 4) : [];
      if (pl.length) h += '<div class="tf-g" role="group" aria-label="Places">' + head("Places") + pl.map(function (s, i) { return o0((s.type === "state" ? "st:" + s.st : "town:" + i), ic(s.type === "state" ? "map" : "pin"), mark(s.label, I.q), s.type === "state" ? ((ST[s.st] ? ST[s.st].n : 0) + " Christmas trains in the state") : "Christmas trains closest to " + esc(s.label)); }).join("") + "</div>";
      PL = pl;
      h += PICK2;
      if (!n && !pl.length) {
        h = '<p class="tf-nt">Nothing by that name yet. Press Enter and we look up any U.S. town, or pick your state.</p>';
        var tb = rank(RS.filter(function (r) { return r.bk; }), o).slice(0, 3);
        h += bkGroup(tb, o && o.where ? "Book instantly near " + o.where : "Book instantly", "", 3) + '<div class="tf-g">' + head("Pick your state") + stateGrid() + "</div>";
      }
      h += opt("all:", "tf-all", "See every train for &ldquo;" + esc(v) + "&rdquo;" + ic("arrow"), "div");
      paint(h, n);
      clearTimeout(tmr); tmr = setTimeout(function () { if (raw && raw !== sentQ) { sentQ = raw; track("search", { search_term: raw.slice(0, 80), source: "train_sheet", results: n }); } }, 1400);
    };
    if (P && !P.st) go(null); else loc(go);
  }
  var PL = [], PICK2 = "";
  function update() { var v = qi.value; clr.hidden = !v; if (v.trim().length >= 2) results(v.trim()); else home(curView); lastQ = v; }

  /* actions */
  function toList(scroll) { close(); setTimeout(function () { var h = d.getElementById("xm-head"); if (h && scroll !== false) h.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" }); }, 30); }
  function setKind(k) {
    var b = d.querySelector('.rtt-xm [data-f="' + k + '"]');
    if (b && b.getAttribute("aria-pressed") !== "true") b.click(); else if (!b) { F.tsFilters([k]); F.render(false); }
  }
  function run(el, how) {
    var a = (el.getAttribute("data-a") || "").split(":"), t = a[0], v = a.slice(1).join(":"), pos = opts.indexOf(el);
    var base = { type: t, position: pos + 1, search_term: F.norm(qi.value).slice(0, 80) };
    if (t === "ride") { var r = F.R[+v]; track("train_sheet_select", Object.assign(base, { ride: r.rid || r.ev, bk: r.bk ? 1 : 0 })); if (how === "key") location.href = r.pg; return; }
    if (t === "bk") { var rb = F.R[+v]; track("train_sheet_select", Object.assign(base, { ride: rb.rid || rb.ev, bk: 1 })); if (how === "key") { w.open(el.href, "_blank", "noopener"); } return; }
    track("train_sheet_select", base);
    if (t === "st") { F.input.value = F.G.s[v]; F.pick({ type: "state", st: v, label: F.G.s[v] }, true); toList(); return; }
    if (t === "town") { var s = PL[+v]; if (s) { F.pick(s, true); toList(); } return; }
    if (t === "near") { close(); var nb = d.getElementById("xm-loc"); if (nb) nb.click(); toList(); return; }
    if (t === "view") { curView = v; qi.value = ""; update(); qi.focus(); track("train_sheet_quick", { pick: v }); return; }
    if (t === "kind") { track("train_sheet_quick", { pick: v }); setKind(v); toList(); return; }
    if (t === "all") { var q = qi.value.trim(); close(); if (q) { F.input.value = q; F.submit(); } toList(); return; }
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
    if (e.key === "Enter" && e.target === qi) { e.preventDefault(); if (act > -1 && opts[act]) run(opts[act], "key"); else if (qi.value.trim()) run(ls.querySelector('[data-a="all:"]') || qi, "key"); return; }
    if (e.key === "Tab") { var f = [].slice.call(root.querySelectorAll("input,button:not([hidden]),a[href]")).filter(function (x) { return x.offsetParent !== null; }); if (!f.length) return; var i = f.indexOf(d.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } }
  });
  root.addEventListener("click", function (e) { if (e.target.closest && e.target.closest("[data-tf-x]")) close(); });
  clr.addEventListener("click", function () { qi.value = ""; curView = ""; update(); qi.focus(); });

  var curView = "";
  function open(view, from, btn) {
    if (!root.hidden) return;
    opener = btn || d.activeElement; curView = view || ""; openedAt = Date.now(); sentQ = "";
    var cur = F.input.value && F.state.label && F.input.value !== F.state.label ? F.input.value : "";
    qi.value = view ? "" : cur; root.hidden = false; d.documentElement.style.overflow = "hidden";
    inerted = [].filter.call(d.body.children, function (x) { return x !== root && !x.inert && x.tagName !== "SCRIPT"; }); inerted.forEach(function (x) { x.inert = true; });
    update(); setTimeout(function () { qi.focus(); if (view === "states") { var g = ls.querySelector(".tf-sts"); if (g) g.scrollIntoView({ block: "start" }); } }, 20);
    track("train_sheet_open", { from: from || "pill", view: view || "home" });
  }
  function close() {
    if (root.hidden) return; root.hidden = true; d.documentElement.style.overflow = ""; inerted.forEach(function (x) { x.inert = false; }); inerted = [];
    clearTimeout(tmr); var raw = F.norm(qi.value); if (raw && raw !== sentQ && Date.now() - openedAt > 800) { sentQ = raw; track("search", { search_term: raw.slice(0, 80), source: "train_sheet" }); }
    if (opener && opener.focus && d.contains(opener)) { try { opener.focus({ preventScroll: true }); } catch (e) {} }
  }
  w.rttTrainSheet = { open: open, close: close };

  /* the ticket: the pill opens the sheet; the quick selectors act on the list or open a view */
  var pill = d.getElementById("tf-open"), pt = d.getElementById("tf-pill-t");
  if (pill) pill.addEventListener("click", function () { open("", "pill", pill); });
  function syncPill() { if (!pt) return; var l = F.state.label && F.state.label !== "you" ? F.state.label : F.state.label === "you" ? "Near you" : ""; pt.textContent = l || "Town, ZIP, state or train"; pill.classList.toggle("tf-pill--on", !!l); syncQuick(); }
  function syncQuick() { [].forEach.call(d.querySelectorAll("[data-tfq]"), function (b) { var k = b.getAttribute("data-tfq"); if (KIND[k] || k === "bk") b.setAttribute("aria-pressed", F.state.filters[k] ? "true" : "false"); }); }
  [].forEach.call(d.querySelectorAll("[data-tfq]"), function (b) {
    var k = b.getAttribute("data-tfq");
    b.addEventListener("click", function () {
      track("train_sheet_quick", { pick: k, where: "ticket" });
      if (k === "states" || k === "trains" || k === "wk") { open(k, "quick_" + k, b); return; }
      var f = d.querySelector('.rtt-xm [data-f="' + k + '"]'); if (f) f.click(); else { F.state.filters[k] = !F.state.filters[k]; F.render(false); }
      F.state.bkAuto = false; syncQuick();
      var h = d.getElementById("xm-head"); if (h) h.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
  // the finder's heading changes on every render: the pill and the chips follow it
  var hd = d.getElementById("xm-head"); if (hd && w.MutationObserver) new MutationObserver(syncPill).observe(hd, { childList: true, characterData: true, subtree: true });
  syncPill();
  // the email gate and the booking sheet stay out of the way of the sheet's Book buttons (data-ke-skip, data-no-rbo)
  // warm the visitor's location while the page is idle, so the first open shows rides near them at once
  (w.requestIdleCallback || setTimeout)(function () { loc(function () {}); });
}

// Wrangler's build (keepNames) puts __name(...) calls inside functions; this one is sent to the page as text, where that
// helper does not exist, so the page script brings its own (it only names the function, which nothing here needs)
export const TF_JS = `<script id="rtt-tf-js">(function(){var __name=function(f){return f};(${tfClient.toString()})(${JSON.stringify(IC)});})();</script>`;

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
