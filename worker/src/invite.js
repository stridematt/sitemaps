/* Invite a friend (Dec 11 2026, Matt: "make all of these pages shareable and have an invite a friend in the hero with the
   ability to share the pages on all social media platforms, email, etc, make it epic so we can get social sharing of the
   guides, super user friendly and on brand").

   Every Christmas guide (/<place>-events/.../best-christmas-activities) gets one "Invite a friend" button in the hero,
   under the title (Matt, same day: "make it just invite a friend, more mobile friendly"). On a phone it opens the phone's
   own share sheet; on a computer, or if the phone has none, it opens our sheet: Text, WhatsApp, Email, Facebook,
   Messenger (phones), Pinterest, Copy link, and More with X, Threads, Bluesky, Reddit, LinkedIn and Telegram.
   Every link carries utm_source=<where>&utm_medium=share&utm_campaign=guide_invite, so GA4 shows which channel brings
   friends back, and every tap sends a GA4 "share" event (method, content_type "guide", item_id the path).
   Voice: first person as Matt and Kelsey, no exclamation marks, no dashes. The message the friend gets is written as the
   reader's own invitation, short enough for a text. */

const GUIDE_RE = /^\/[a-z]+(?:-[a-z]+)*-events\/(?:[a-z0-9-]+\/)?best-christmas-activities$/;
export function isInvitePage(path) { return GUIDE_RE.test(path || ""); }

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const unesc = (s) => String(s).replace(/&#0?39;|&rsquo;|&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/<[^>]+>/g, "");

/* brand glyphs, drawn simply in white on each platform's own color (24 x 24) */
const G = {
  share: '<path d="M12 3v12M7 8l5-5 5 5" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 12v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>',
  text: '<path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8l-5 4v-4H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" fill="#fff"/>',
  whatsapp: '<path d="M12 3.5a8.5 8.5 0 0 0-7.4 12.7L3.5 20.5l4.4-1.1A8.5 8.5 0 1 0 12 3.5z" fill="none" stroke="#fff" stroke-width="1.9"/><path d="M9.2 8.3c.3-.6.6-.6.9-.6h.5c.2 0 .4.1.5.4l.7 1.7c.1.2 0 .5-.1.6l-.5.6c-.1.2-.1.3 0 .5.6 1 1.4 1.8 2.4 2.3.2.1.4.1.5 0l.6-.7c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.4.5 0 .5-.2 1.2-.8 1.5-.6.4-1.6.5-3-.1-2.1-.9-3.6-2.7-4.2-3.9-.6-1.3-.4-2.4.2-3.1z" fill="#fff"/>',
  email: '<rect x="3" y="5.5" width="18" height="13" rx="2" fill="#fff"/><path d="M4 7l8 6 8-6" fill="none" stroke="#c8102e" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  facebook: '<path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.5V21z" fill="#fff"/>',
  messenger: '<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z" fill="#fff"/><path d="M6.8 13.8l3.3-3.5 1.8 1.8 3.3-1.8-3.3 3.5-1.8-1.8z" fill="#0a7cff"/>',
  pinterest: '<path d="M12.3 3C7.4 3 5 6.5 5 9.4c0 1.8.7 3.4 2.1 4 .2.1.5 0 .5-.3l.2-.9c.1-.3 0-.4-.2-.6-.4-.5-.7-1.2-.7-2.1 0-2.7 2-5.1 5.3-5.1 2.9 0 4.4 1.8 4.4 4.1 0 3.1-1.4 5.7-3.4 5.7-1.1 0-2-.9-1.7-2.1.3-1.4 1-2.9 1-3.9 0-.9-.5-1.6-1.5-1.6-1.2 0-2.1 1.2-2.1 2.8 0 1 .3 1.7.3 1.7l-1.4 5.9c-.4 1.7-.1 3.9 0 4.1 0 .1.2.2.2.1.1-.1 1.4-1.7 1.8-3.3l.7-2.7c.4.7 1.4 1.3 2.5 1.3 3.3 0 5.6-3 5.6-7.1C19.6 5.9 16.9 3 12.3 3z" fill="#fff"/>',
  x: '<path d="M5 4.5h4.2l3.3 4.6 3.9-4.6h1.8l-4.9 5.8 6.2 8.7h-4.2l-3.6-5-4.3 5H5.6l5.3-6.2z" fill="#fff"/>',
  threads: '<path d="M16.6 11.3c-.1-.1-.3-.1-.4-.2-.2-3-1.9-4.7-4.6-4.7-1.6 0-3 .7-3.8 2l1.5 1c.6-.9 1.5-1.1 2.3-1.1 1 0 1.7.3 2.1.9.3.4.5 1 .6 1.7-.9-.1-1.8-.2-2.8-.1-2.8.2-4.6 1.8-4.5 4.1.1 1.2.7 2.2 1.7 2.8.9.6 2 .8 3.1.8 1.5-.1 2.7-.7 3.5-1.7.6-.8 1-1.8 1.2-3 .7.4 1.2 1 1.5 1.7.5 1.2.5 3.1-1.1 4.7-1.4 1.4-3 2-5.5 2-2.8 0-4.9-.9-6.3-2.7C4.8 16.8 4.1 14.7 4.1 12s.7-4.8 2-6.4C7.5 3.8 9.6 2.9 12.4 2.9c2.8 0 5 .9 6.4 2.7.7.9 1.2 2 1.6 3.3l1.8-.5c-.4-1.6-1.1-2.9-2-4.1C18.4 2 15.8.9 12.4.9h0C9 .9 6.4 2 4.7 4.2 3.1 6.1 2.3 8.7 2.3 12s.8 5.9 2.4 7.8c1.7 2.2 4.3 3.3 7.7 3.3h0c3 0 5.1-.8 6.8-2.5 2.3-2.3 2.2-5.1 1.4-6.9-.5-1.3-1.6-2.4-3-3.1zm-5 5c-1.3.1-2.6-.5-2.6-1.6-.1-.8.6-1.8 2.7-1.9h.7c.8 0 1.5.1 2.2.2-.3 2.6-1.5 3.2-3 3.3z" fill="#fff"/>',
  bluesky: '<path d="M6.3 4.6c2.1 1.6 4.3 4.7 5.2 6.4.8-1.7 3.1-4.8 5.2-6.4 1.5-1.1 3.9-2 3.9.8 0 .5-.3 4.6-.5 5.3-.6 2.3-3 2.9-5.1 2.6 3.7.6 4.6 2.7 2.6 4.7-3.9 4-5.6-1-6-2.3l-.1-.3-.1.3c-.4 1.3-2.1 6.3-6 2.3-2-2-1.1-4.1 2.6-4.7-2.1.3-4.5-.3-5.1-2.6-.2-.7-.5-4.8-.5-5.3 0-2.8 2.5-1.9 3.9-.8z" fill="#fff"/>',
  reddit: '<circle cx="12" cy="13.5" r="6.5" fill="#fff"/><circle cx="18.2" cy="9.6" r="1.6" fill="#fff"/><circle cx="5.8" cy="9.6" r="1.6" fill="#fff"/><circle cx="16.6" cy="4.6" r="1.3" fill="#fff"/><path d="M12 7l1-3.5 3.5 1" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/><circle cx="9.6" cy="12.8" r="1.1" fill="#ff4500"/><circle cx="14.4" cy="12.8" r="1.1" fill="#ff4500"/><path d="M9.4 15.7c1.5 1 3.7 1 5.2 0" fill="none" stroke="#ff4500" stroke-width="1.2" stroke-linecap="round"/>',
  linkedin: '<rect x="4.5" y="9.5" width="3" height="10" fill="#fff"/><circle cx="6" cy="6" r="1.8" fill="#fff"/><path d="M10 9.5h2.9v1.4c.5-.9 1.6-1.7 3.2-1.7 3 0 3.5 2 3.5 4.5v5.8h-3v-5.1c0-1.2 0-2.7-1.7-2.7s-1.9 1.3-1.9 2.6v5.2h-3z" fill="#fff"/>',
  telegram: '<path d="M20.5 4.3L3.6 10.8c-1.1.4-1.1 1.1-.2 1.4l4.3 1.3 1.7 5.1c.2.6.4.8.8.8.4 0 .6-.2.9-.5l2.1-2 4.3 3.2c.8.4 1.4.2 1.6-.8l2.9-13.6c.3-1.2-.5-1.8-1.5-1.4zM9.3 13.3l8.4-5.3c.4-.2.8-.1.5.2l-7.1 6.4-.3 3.1z" fill="#fff"/>',
  copy: '<path d="M10.6 13.4a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.1 1.1" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><path d="M13.4 10.6a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.1-1.1" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>',
  more: '<circle cx="6" cy="12" r="1.9" fill="#fff"/><circle cx="12" cy="12" r="1.9" fill="#fff"/><circle cx="18" cy="12" r="1.9" fill="#fff"/>',
  gift: '<rect x="3.5" y="9" width="17" height="4" rx="1" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 13v7h14v-7M12 9v11M12 9c-1.5-3.5-5.5-4-5.5-1.5S10 9 12 9zm0 0c1.5-3.5 5.5-4 5.5-1.5S14 9 12 9z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
};
const COLOR = { share: "#c8102e", text: "#34c759", whatsapp: "#25d366", email: "#c8102e", facebook: "#1877f2", messenger: "#0a7cff", pinterest: "#e60023", x: "#111111", threads: "#111111", bluesky: "#1185fe", reddit: "#ff4500", linkedin: "#0a66c2", telegram: "#26a5e4", copy: "#5b4636", more: "#8a6d3b" };
const ico = (k) => `<span class="rtt-iv__i" style="background:${COLOR[k]}" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" focusable="false">${G[k]}</svg></span>`;

/* the place and the count, read from the guide itself: "Christmas Events in Alabama for Kids, Families and Couples (2026): 74 Activities" */
export function inviteFacts(html) {
  const h1 = unesc(((/<h1\b[^>]*>([\s\S]*?)<\/h1>/.exec(html) || [])[1] || "")).replace(/\s+/g, " ").trim();
  const place = ((/Christmas Events in (.+?) for Kids/.exec(h1) || [])[1] || (/^(.+?) Christmas Events/.exec(unesc((/<title>([^<]*)/.exec(html) || [])[1] || "")) || [])[1] || "").trim();
  const n = +((/: (\d+) (?:[A-Za-z ]*?)Activit/.exec(h1) || [])[1] || 0);
  const url = ((/<link rel="canonical" href="([^"]+)"/.exec(html) || [])[1] || "").split("?")[0];
  const img = ((/<meta property="og:image" content="([^"]+)"/.exec(html) || [])[1] || "");
  return { place, n, url, img };
}

export function inviteHtml(f) {
  const place = f.place || "your area", e = encodeURIComponent;
  const u = (src) => `${f.url}?utm_source=${src}&utm_medium=share&utm_campaign=guide_invite`;
  const title = `${f.n > 1 ? f.n + " " : "The best "}Christmas events in ${place} for 2026`;
  const line = `I found ${f.n > 1 ? "all " + f.n : "the best"} Christmas events in ${place} this year, with dates and prices. Want to pick one and go together?`;
  const subject = `Want to do something Christmassy in ${place} together?`;
  const first = [
    ["text", "Text", `sms:?&body=${e(line + " " + u("sms"))}`],
    ["whatsapp", "WhatsApp", `https://wa.me/?text=${e(line + " " + u("whatsapp"))}`],
    ["email", "Email", `mailto:?subject=${e(subject)}&body=${e(line + "\n\n" + u("email") + "\n")}`],
    ["facebook", "Facebook", `https://www.facebook.com/sharer/sharer.php?u=${e(u("facebook"))}`],
    ["messenger", "Messenger", `fb-messenger://share/?link=${e(u("messenger"))}`],
    ["pinterest", "Pinterest", `https://www.pinterest.com/pin/create/button/?url=${e(u("pinterest"))}&media=${e(f.img || "")}&description=${e(title)}`]];
  const more = [
    ["x", "X", `https://twitter.com/intent/tweet?text=${e(line)}&url=${e(u("x"))}`],
    ["threads", "Threads", `https://www.threads.net/intent/post?text=${e(line + " " + u("threads"))}`],
    ["bluesky", "Bluesky", `https://bsky.app/intent/compose?text=${e(line + " " + u("bluesky"))}`],
    ["reddit", "Reddit", `https://www.reddit.com/submit?url=${e(u("reddit"))}&title=${e(title)}`],
    ["linkedin", "LinkedIn", `https://www.linkedin.com/sharing/share-offsite/?url=${e(u("linkedin"))}`],
    ["telegram", "Telegram", `https://t.me/share/url?url=${e(u("telegram"))}&text=${e(line)}`]];
  const a = ([k, l, h]) => `<a class="rtt-iv__b" href="${esc(h)}"${/^https/.test(h) ? ' target="_blank" rel="noopener"' : ""} data-iv-to="${k}"${k === "messenger" ? " data-iv-touch" : ""}>${ico(k)}<span>${l}</span></a>`;
  const grid = (id) => `<div class="rtt-iv__g">`
    + `<button type="button" class="rtt-iv__b rtt-iv__b--n" data-iv-native hidden>${ico("share")}<span>Share</span></button>`
    + first.map(a).join("")
    + `<button type="button" class="rtt-iv__b" data-iv-copy>${ico("copy")}<span>Copy link</span></button>`
    + `<button type="button" class="rtt-iv__b rtt-iv__b--m" data-iv-more aria-expanded="false" aria-controls="${id}">${ico("more")}<span>More</span></button>`
    + `</div><div class="rtt-iv__g rtt-iv__g--more" id="${id}" hidden>${more.map(a).join("")}</div>`;
  const data = `data-iv data-url="${esc(u("native"))}" data-copy="${esc(u("copy"))}" data-title="${esc(title)}" data-text="${esc(line)}"`;
  // Dec 11 2026 (Matt: "make it just invite a friend, more mobile friendly"): the hero holds one button. On a phone it opens
  // the phone's own share sheet (Messages, WhatsApp, Instagram, everything the phone has); elsewhere it opens our sheet.
  return `<div class="rtt-iv"><button type="button" class="rtt-iv__btn" ${data} data-iv-open aria-haspopup="dialog"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">${G.gift}</svg><span>Invite a friend</span></button><p class="rtt-iv__s" role="status" aria-live="polite"></p></div>`
    + `\u0000<div class="rtt-iv-sheet" data-iv-sheet hidden role="dialog" aria-modal="true" aria-labelledby="rtt-iv-sh"><div class="rtt-iv-sheet__b" ${data}>`
    + `<div class="rtt-iv-sheet__hd"><p class="rtt-iv__h" id="rtt-iv-sh">Invite a friend</p><button type="button" class="rtt-iv-sheet__x" data-iv-close aria-label="Close">&times;</button></div>`
    + `<p class="rtt-iv__p">Send this guide to the people you'd go with to ${esc(place)}.</p>`
    + grid("rtt-iv-more") + `<p class="rtt-iv__s" role="status" aria-live="polite"></p></div></div>`;
}

export const INVITE_CSS = `<style id="rtt-iv-css">
.rtt-iv{margin:14px 0 2px;text-align:center}
.rtt-iv__btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:48px;padding:0 24px;border:2px solid #d4a017;border-radius:999px;background:#c8102e;color:#fff;font:800 16px/1 Nunito,system-ui,sans-serif;letter-spacing:.01em;box-shadow:0 8px 22px -10px rgba(200,16,46,.85);cursor:pointer;transition:transform .12s ease,box-shadow .12s ease;-webkit-tap-highlight-color:transparent}
.rtt-iv__btn:hover{transform:translateY(-1px);box-shadow:0 12px 26px -10px rgba(200,16,46,.9)}
.rtt-iv__btn:active{transform:scale(.98)}
.rtt-iv__btn:focus-visible,.rtt-iv__b:focus-visible,.rtt-iv-sheet__x:focus-visible{outline:3px solid #d4a017;outline-offset:3px}
.rtt-iv .rtt-iv__s,.rtt-iv-sheet .rtt-iv__s{margin:8px 0 0!important;font:700 14px/1.3 Nunito,sans-serif!important;color:#1f7a3a!important}.rtt-iv__s:empty{display:none}
.rtt-iv .rtt-iv__s{color:#fff!important}
.rtt-iv-sheet{position:fixed;inset:0;z-index:9995;display:flex;align-items:flex-end;justify-content:center;background:rgba(32,18,10,.45)}.rtt-iv-sheet[hidden],.rtt-iv-sheet [hidden]{display:none!important}
.rtt-iv-sheet__b{width:100%;max-width:520px;max-height:88vh;overflow:auto;padding:16px 16px calc(18px + env(safe-area-inset-bottom));border-radius:22px 22px 0 0;background:#fffaf0;font-family:Nunito,system-ui,sans-serif;color:#2b2622;box-shadow:0 -12px 40px -10px rgba(0,0,0,.35);text-align:left}
.rtt-iv-sheet__hd{display:flex;align-items:center;justify-content:space-between;gap:12px}
.rtt-iv-sheet .rtt-iv__h{margin:0!important;font:600 22px/1.2 Fraunces,Georgia,serif!important;color:#7a0c1e!important;letter-spacing:0!important;text-transform:none!important}
.rtt-iv-sheet .rtt-iv__p{margin:2px 0 14px!important;font:500 15px/1.4 Nunito,sans-serif!important;color:#4a3f36!important}
.rtt-iv-sheet__x{flex:none;width:44px;height:44px;border:0;border-radius:50%;background:#f3e6cf;color:#5b4636;font:700 26px/1 Nunito,sans-serif;cursor:pointer}
.rtt-iv__g{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.rtt-iv__g--more{margin-top:8px}
.rtt-iv__b,.rtt-iv__b:visited{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;min-height:72px;padding:8px 2px;border-radius:16px;border:1px solid #ecdcc0;background:#fff;color:#2b2622!important;font:800 12.5px/1.15 Nunito,sans-serif;text-align:center;text-decoration:none!important;cursor:pointer;-webkit-tap-highlight-color:transparent}
.rtt-iv__b:hover{border-color:#d4a017}
.rtt-iv__i{flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:50%}
@media (min-width:700px){.rtt-iv-sheet{align-items:center}.rtt-iv-sheet__b{border-radius:22px;padding:20px}}
@media (max-width:360px){.rtt-iv__g{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (prefers-reduced-motion:reduce){.rtt-iv__btn{transition:none}}
</style>`;

export const INVITE_JS = `<script id="rtt-iv-js">(function(d,w){if(w.__rttIv)return;w.__rttIv=1;
var touch=('ontouchstart' in w)||navigator.maxTouchPoints>0,sheet=d.querySelector('[data-iv-sheet]'),last=null;
function ga(m,where){try{w.gtag&&w.gtag('event','share',{method:m,content_type:'guide',item_id:location.pathname,placement:where})}catch(e){}}
[].forEach.call(d.querySelectorAll('[data-iv-native]'),function(b){if(navigator.share)b.hidden=false});
[].forEach.call(d.querySelectorAll('[data-iv-touch]'),function(b){if(!touch)b.hidden=true});
function say(box,txt){var s=box&&(box.parentNode.querySelector('.rtt-iv__s')||box.querySelector('.rtt-iv__s'));if(!s)return;s.textContent=txt;setTimeout(function(){s.textContent=''},4500)}
function native(box,where){return navigator.share({title:box.getAttribute('data-title'),text:box.getAttribute('data-text'),url:box.getAttribute('data-url')}).then(function(){ga('native',where);say(box,'Thank you for sharing.')})}
function open(){if(!sheet)return;last=d.activeElement;sheet.hidden=false;d.documentElement.style.overflow='hidden';var b=sheet.querySelector('.rtt-iv__b:not([hidden])');b&&b.focus();ga('open_sheet','hero')}
function close(){if(!sheet||sheet.hidden)return;sheet.hidden=true;d.documentElement.style.overflow='';last&&last.focus&&last.focus()}
d.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-iv-open],[data-iv-native],[data-iv-copy],[data-iv-to],[data-iv-more],[data-iv-close]');
if(!t){if(sheet&&e.target===sheet)close();return}
var box=t.closest('[data-iv]');
if(t.hasAttribute('data-iv-open')){e.preventDefault();if(navigator.share&&touch){native(t,'hero').catch(function(err){if(!err||err.name!=='AbortError')open()})}else open();return}
if(t.hasAttribute('data-iv-close')){e.preventDefault();close();return}
if(t.hasAttribute('data-iv-more')){e.preventDefault();var m=d.getElementById(t.getAttribute('aria-controls'));if(m){m.hidden=!m.hidden;t.setAttribute('aria-expanded',String(!m.hidden))}ga('more','sheet');return}
if(t.hasAttribute('data-iv-to')){ga(t.getAttribute('data-iv-to'),'sheet');return}
e.preventDefault();
if(t.hasAttribute('data-iv-native')){native(box,'sheet').catch(function(){});return}
var u=box.getAttribute('data-copy'),msg=box.getAttribute('data-text')+' '+u;function done(){say(box,'Link copied. Paste it in a text, a group chat or a post.');ga('copy','sheet')}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(msg).then(done,function(){prompt('Copy this link',u)})}else{prompt('Copy this link',u)}});
d.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
})(document,window);</script>`;

/* the card goes in the hero, right after the guide's title block (Squarespace's .blog-item-title, inside the banner) */
export function inviteInject(html, path) {
  if (!html || !isInvitePage(path) || html.indexOf('class="rtt-iv"') > -1) return html;
  const f = inviteFacts(html);
  if (!f.url || !f.place) return html;
  const ti = html.indexOf('<div class="blog-item-title">');
  if (ti < 0) return html;
  // the end of the title block: its <h1> and the </div> after it
  const he = html.indexOf("</h1>", ti), de = he > -1 ? html.indexOf("</div>", he) : -1;
  if (de < 0 || de - ti > 4000) return html;
  // after the meta line (date and byline) when it follows the title, so the card sits at the foot of the hero
  let at = de + 6;
  const mw = '<div class="blog-item-meta-wrapper">', mi = html.indexOf(mw, at);
  if (mi > -1 && mi - at < 200) {
    let depth = 0, k = mi;
    const re = /<\/?div\b[^>]*>/g; re.lastIndex = mi;
    for (let m; (m = re.exec(html));) { depth += m[0][1] === "/" ? -1 : 1; if (depth === 0) { k = m.index + m[0].length; break; } }
    if (k > mi) at = k;
  }
  const [card, float] = inviteHtml(f).split("\u0000");
  let out = html.slice(0, at) + card + html.slice(at);
  const hd = out.indexOf("</head>");
  out = hd > -1 ? out.slice(0, hd) + INVITE_CSS + out.slice(hd) : INVITE_CSS + out;
  const bd = out.lastIndexOf("</body>");
  // the sheet sits at the end of the body, outside the banner, so position:fixed is the screen's
  out = bd > -1 ? out.slice(0, bd) + float + INVITE_JS + out.slice(bd) : out + float + INVITE_JS;
  return out;
}
