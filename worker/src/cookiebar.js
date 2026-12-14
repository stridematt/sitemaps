/* The cookie banner as one slim line (Dec 9 2026, Matt: "optimize our mobile and desktop cookie banner. it is way too big
   and needs to be much smaller like a single line. it takes up a lot of the screen. make it perfect").

   The banner (#rtt-cc) is drawn by "Europe: one consent prompt v1" in Squarespace's site-wide header code injection
   (docs/squarespace-code-injection.md): visitors whose browser time zone is in Europe, until they choose. It was a card
   198px tall on a phone (a quarter of the screen) and 440 by 170px on a computer. Squarespace's own cookie banner is
   off, so this is the only one.

   The Worker changes two things and nothing else, on every page it serves (siteDietOnly in index.js):
   - the banner's words: a short line for phones and tablets, "Cookies for stats and ads?", where "Cookies" is the link
     to the privacy choices, and on screens 1,100px and wider the full sentence with "Privacy choices";
   - its shape: one pill-shaped line at the top of the screen, 52 to 54px tall at every width from 320px up, centred from
     600px. It was at the bottom until Dec 13 2026, when Mediavine asked for it at the top on phones and computers so it
     does not cover their sticky ads (the adhesion bar and the video player) at the bottom (docs/mediavine.md).
   Reject and Accept stay the same size and colour side by side (equal choice), 40px tall. What the buttons do, when the
   banner shows, and every consent signal are untouched: the script keeps them.

   The words are swapped inside the injected script's own string, so a later edit of that block in Squarespace simply
   stops matching and the old words show in the new shape. The CSS uses "html body #rtt-cc", stronger than the script's
   own "#rtt-cc" rules, which it adds to <head> when the banner opens (after this block). test/cookiebar.test.mjs */

export const CC_OLD = '<p>We use cookies for site statistics and to measure our ads, but only if you say yes. Essential cookies that keep the site working are always on. <a href="/privacy#choices">Privacy choices</a></p><div class="rtt-cc-b"><button type="button" data-a="reject">Reject</button><button type="button" data-a="accept">Accept</button></div>';
export const CC_NEW = '<p><span class="rtt-cc-l">We use cookies for site statistics and to measure our ads, only if you say yes. Essential cookies are always on. <a href="/privacy#choices">Privacy choices</a></span><span class="rtt-cc-s"><a href="/privacy#choices" aria-label="Cookies: privacy choices">Cookies</a> for stats and ads?</span></p><div class="rtt-cc-b"><button type="button" data-a="reject">Reject</button><button type="button" data-a="accept">Accept</button></div>';
const S = "html body #rtt-cc";
export const CC_CSS = `<style id="rtt-cc-slim">`
  + `${S}{left:8px;right:8px;top:max(8px,env(safe-area-inset-top));bottom:auto;max-width:none;display:flex;align-items:center;gap:8px;padding:6px 6px 6px 16px;border-radius:999px;font-family:"Nunito",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-size:14px;line-height:1.3;box-shadow:0 6px 22px rgba(0,0,0,.18)}`
  + `${S} p{flex:1 1 auto;min-width:0;margin:0;font-size:14px;line-height:1.3}`
  + `${S} .rtt-cc-l{display:none}`
  + `${S} .rtt-cc-b{flex:none;flex-wrap:nowrap;gap:6px}`
  + `${S} button{flex:none;min-height:40px;padding:0 14px;font-family:inherit;font-size:14px;border-radius:999px}`
  + `@media (max-width:379px){${S}{gap:6px;padding-left:12px}${S} p{font-size:13px}${S} button{padding:0 11px}}`
  + `@media (max-width:339px){${S}{gap:4px;padding:5px 5px 5px 10px}${S} p{font-size:12px}${S} .rtt-cc-b{gap:4px}${S} button{padding:0 9px;font-size:13px}}`
  + `@media (min-width:600px){${S}{left:50%;right:auto;top:16px;bottom:auto;transform:translateX(-50%);width:max-content;max-width:calc(100vw - 32px);gap:16px;padding:6px 6px 6px 22px}${S} button{padding:0 20px}}`
  + `@media (min-width:1100px){${S} .rtt-cc-l{display:inline}${S} .rtt-cc-s{display:none}}`
  + `</style>`;

// pages that carry the banner's script get the new words and the style block (once)
export function cookieSlim(html) {
  let out = String(html);
  if (!out.includes("#rtt-cc{")) return out;
  if (out.includes(CC_OLD)) out = out.split(CC_OLD).join(CC_NEW);
  if (!out.includes('id="rtt-cc-slim"')) { const h = out.indexOf("</head>"); if (h > 0) out = out.slice(0, h) + CC_CSS + out.slice(h); }
  return out;
}
