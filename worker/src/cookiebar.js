/* The cookie banner as one slim line (Dec 9 2026, Matt: "optimize our mobile and desktop cookie banner. it is way too big
   and needs to be much smaller like a single line. it takes up a lot of the screen. make it perfect").

   The banner (#rtt-cc) is drawn by "Europe: one consent prompt v1" in Squarespace's site-wide header code injection
   (docs/squarespace-code-injection.md): visitors whose browser time zone is in Europe, until they choose. It was a card
   198px tall on a phone (a quarter of the screen) and 440 by 170px on a computer. Everyone else gets Squarespace's own
   cookie banner (SQ_CSS below).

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

/* Squarespace's own cookie banner (Dec 14 2026). It is on (Settings, Cookies and Data Privacy, "Cookie banner"), and it is
   the one visitors outside Europe see: the Europe script above stands down for everyone else. Jacob DiBiase (Mediavine)
   still saw it at the bottom on Dec 14, so its Position (Site Styles, Cookie Banner) is now Top. Its look comes from "RTT
   cookie banner style" in the header code injection, made for the bottom: a yellow line and a shadow on its top edge,
   234px tall on a phone. On top it sits inside the header, under the announcement bar, so the line and shadow go to its
   bottom edge, and on phones it is tighter: smaller text, the three buttons on one row. */
const Q = "html body .gdpr-cookie-banner";
export const SQ_CSS = `<style id="rtt-sq-cc">`
  + `${Q}.TOP{border-top:0!important;border-bottom:3px solid #f2b705!important;box-shadow:0 6px 24px rgba(0,0,0,.25)!important}`
  + `@media (max-width:640px){${Q}.TOP{padding:10px 14px!important}${Q}.TOP .disclaimer-text,${Q}.TOP .disclaimer-text p{font-size:13px!important;line-height:1.4!important}`
  + `${Q}.TOP .button-group{flex-wrap:nowrap!important;gap:6px!important;margin-top:8px!important}${Q}.TOP .button-group button{min-width:0!important;min-height:40px!important;padding:4px 6px!important;font-size:13px!important;line-height:1.15!important;white-space:normal!important}}`
  + `</style>`;

// pages that carry the banner's script get the new words and the style block (once)
export function cookieSlim(html) {
  let out = String(html);
  if (out.includes('"isCookieBannerEnabled":true') && !out.includes('id="rtt-sq-cc"')) {
    const h = out.indexOf("</head>"); if (h > 0) out = out.slice(0, h) + SQ_CSS + out.slice(h);
  }
  if (!out.includes("#rtt-cc{")) return out;
  if (out.includes(CC_OLD)) out = out.split(CC_OLD).join(CC_NEW);
  if (!out.includes('id="rtt-cc-slim"')) { const h = out.indexOf("</head>"); if (h > 0) out = out.slice(0, h) + CC_CSS + out.slice(h); }
  return out;
}
