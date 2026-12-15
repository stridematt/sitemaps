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
   bottom edge. Matt, Dec 14: "one line, on desktop too". So it is one row 53px tall at every width from 320px: the words
   (sqWords, below), then Decline and Accept (same size, equal choice). Manage cookies shows from 600px; on phones the
   same choices are under "Cookie preferences" in the footer of every page. */
const Q = "html body .gdpr-cookie-banner";
const T = `${Q}.TOP`;
export const SQ_CSS = `<style id="rtt-sq-cc">`
  + `${T}{flex-direction:row!important;flex-wrap:nowrap!important;align-items:center!important;gap:12px!important;padding:6px 16px!important;border-top:0!important;border-bottom:3px solid #f2b705!important;box-shadow:0 6px 24px rgba(0,0,0,.25)!important}`
  + `${T} .disclaimer-text{flex:1 1 auto!important;min-width:0!important;margin:0!important}`
  + `${T} .disclaimer-text,${T} .disclaimer-text p{margin:0!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;font-size:14px!important;line-height:1.3!important}`
  + `${Q} .rtt-sq-l{display:none}`
  + `${T} .button-group{flex:none!important;flex-wrap:nowrap!important;gap:8px!important;margin:0!important;width:auto!important}`
  + `${T} .button-group button{flex:none!important;min-width:0!important;min-height:38px!important;padding:0 16px!important;font-size:14px!important;line-height:1!important;white-space:nowrap!important}`
  + `@media (max-width:599px){${T}{gap:8px!important;padding:6px 8px 6px 12px!important}${T} button.manage{display:none!important}${T} .button-group{gap:6px!important}${T} .button-group button{padding:0 12px!important;font-size:13px!important}${T} .disclaimer-text,${T} .disclaimer-text p{font-size:13px!important}}`
  + `@media (max-width:359px){${T}{gap:6px!important;padding:6px 6px 6px 10px!important}${T} .button-group{gap:4px!important}${T} .button-group button{padding:0 8px!important;font-size:12px!important}${T} .disclaimer-text,${T} .disclaimer-text p{font-size:12px!important}}`
  + `@media (min-width:1100px){${Q} .rtt-sq-l{display:inline}${Q} .rtt-sq-s{display:none}}`
  + `</style>`;

/* The words, swapped in the page's Squarespace settings (the banner is drawn from them in the browser): a short line on
   screens under 1,100px and a full sentence from 1,100px, like #rtt-cc, and shorter button labels. If the text or a
   label is edited in Squarespace, that swap simply stops and the edited words show, on one line. */
const js = (v) => JSON.stringify(v).slice(1, -1);
export const SQ_TEXT_OLD = '"cookieBannerText":"<p data-rte-preserve-empty=\\"true\\" style=\\"white-space:pre-wrap;\\">We use essential cookies to run this site. With your OK, we\\u2019d also like to use cookies to count visits and measure our ads. You can change your mind at any time from Cookie preferences at the bottom of every page.</p>"';
export const SQ_TEXT_NEW = '"cookieBannerText":"' + js('<p><span class="rtt-sq-l">We use cookies for site stats and to measure our ads, only if you say yes. Essential cookies are always on.</span><span class="rtt-sq-s">Cookies for stats and ads?</span></p>') + '"';
export const SQ_LABELS = [['"cookieBannerCtaText":"Accept all"', '"cookieBannerCtaText":"Accept"'], ['"cookieBannerOptOutCtaText":"Decline all"', '"cookieBannerOptOutCtaText":"Decline"']];
// Dec 15 2026: the banner's words were changed in Squarespace ("to improve the platform and personalize your experience"),
// so the exact swap above stopped and the long sentence showed, cut off. Each known wording has its own one-line pair;
// any other wording keeps its own words for wide screens (cut off at the end of the line if it is long) and gets the short
// line under 1,100px, so an edit in Squarespace never breaks the one-line banner.
export const SQ_TEXT_DEC15 = '"cookieBannerText":"<p data-rte-preserve-empty=\\"true\\" style=\\"white-space:pre-wrap;\\">We use essential cookies to run this site. With your OK, we\\u2019d also like to use cookies to improve the platform and personalize your experience. You can change your mind anytime from Cookie preferences at the bottom of every page.</p>"';
export const SQ_TEXT_DEC15_NEW = '"cookieBannerText":"' + js('<p><span class="rtt-sq-l">We use cookies to improve the site and personalize your experience, only if you say yes. Essential cookies are always on.</span><span class="rtt-sq-s">Cookies for stats and ads?</span></p>') + '"';
const SQ_ANY = /"cookieBannerText":"((?:[^"\\]|\\.)*)"/;
export function sqWords(html) {
  let out = String(html);
  if (out.includes(SQ_TEXT_OLD)) out = out.split(SQ_TEXT_OLD).join(SQ_TEXT_NEW);
  else if (out.includes(SQ_TEXT_DEC15)) out = out.split(SQ_TEXT_DEC15).join(SQ_TEXT_DEC15_NEW);
  else {
    const m = out.match(SQ_ANY);
    if (m && !m[1].includes("rtt-sq-s")) {
      let words = ""; try { words = JSON.parse('"' + m[1] + '"').replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim(); } catch (e) {}
      if (words) {
        const esc = words.replace(/&(?!(?:[a-z]+|#\d+);)/gi, "&amp;").replace(/</g, "&lt;");
        out = out.replace(m[0], '"cookieBannerText":"' + js('<p><span class="rtt-sq-l">' + esc + '</span><span class="rtt-sq-s">Cookies for stats and ads?</span></p>') + '"');
      }
    }
  }
  for (const [a, b] of SQ_LABELS) if (out.includes(a)) out = out.split(a).join(b);
  return out;
}

// pages that carry the banner's script get the new words and the style block (once)
export function cookieSlim(html) {
  let out = String(html);
  out = l10nAliases(out);
  if (out.includes('"isCookieBannerEnabled":true') && !out.includes('id="rtt-sq-cc"')) {
    out = sqWords(out);
    const h = out.indexOf("</head>"); if (h > 0) out = out.slice(0, h) + SQ_CSS + out.slice(h);
  }
  if (!out.includes("#rtt-cc{")) return out;
  if (out.includes(CC_OLD)) out = out.split(CC_OLD).join(CC_NEW);
  if (!out.includes('id="rtt-cc-slim"')) { const h = out.indexOf("</head>"); if (h > 0) out = out.slice(0, h) + CC_CSS + out.slice(h); }
  return out;
}

/* Dec 15 2026: the banner's translations ("rtt-cookie-l10n" in the footer code injection) match its English words
   exactly. The one-line words above, the shorter buttons and the wording changed in Squarespace on Dec 15 were not in
   its list, so visitors whose language it covers saw English. The served copy now also knows them: each is an alias of
   the English line it replaces (the sentence, Accept all, Decline all), so it gets that line's translation. */
export const L10N_OLD = "var IDX = {}; EN.forEach(function(s,i){ IDX[norm(s)] = i; });";
const L10N_ALIASES = [
  ["We use cookies for site stats and to measure our ads, only if you say yes. Essential cookies are always on.", 0],
  ["We use cookies to improve the site and personalize your experience, only if you say yes. Essential cookies are always on.", 0],
  ["We use essential cookies to run this site. With your OK, we'd also like to use cookies to improve the platform and personalize your experience. You can change your mind anytime from Cookie preferences at the bottom of every page.", 0],
  ["Cookies for stats and ads?", 0],
  ["Accept", 1],
  ["Decline", 2],
];
export const L10N_NEW = L10N_OLD + L10N_ALIASES.map(([a, i]) => `IDX[norm(${JSON.stringify(a)})]=${i};`).join("");
/* And the French version at the foot of a legal page (section.rtt-lg__fr on /privacy) is a translation, not the page's
   language: it held enough text to switch the banner to French for everyone on /privacy. It is skipped; Quebec and other
   French readers still get French from their browser language. */
export const L10N_SEL_OLD = `cs=document.querySelectorAll('main [lang]:not([lang^="en"]), .page-section [lang]:not([lang^="en"])')`;
export const L10N_SEL_NEW = `cs=document.querySelectorAll('main [lang]:not([lang^="en"]):not(.rtt-lg__fr), .page-section [lang]:not([lang^="en"]):not(.rtt-lg__fr)')`;
export function l10nAliases(html) {
  let out = String(html);
  if (out.includes(L10N_OLD) && !out.includes(L10N_NEW)) out = out.replace(L10N_OLD, L10N_NEW);
  if (out.includes(L10N_SEL_OLD)) out = out.replace(L10N_SEL_OLD, L10N_SEL_NEW);
  return out;
}
