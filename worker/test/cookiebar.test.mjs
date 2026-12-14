// Dec 9 2026: the cookie banner as one slim line (src/cookiebar.js)
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { cookieSlim, CC_OLD, CC_NEW, CC_CSS, SQ_CSS, SQ_TEXT_OLD, SQ_TEXT_NEW } from '../src/cookiebar.js';

// the banner's script as Squarespace injects it (shortened around the parts the Worker touches)
const script = "<script type=\"text/javascript\">\n(function(w,d){\nvar CSS='#rtt-cc{position:fixed;left:16px}#rtt-cc p{margin:0 0 12px}';\nfunction show(){var b=d.createElement('div');b.id='rtt-cc';\n  b.innerHTML='" + CC_OLD + "';\n  d.body.appendChild(b)}\nshow();\n})(window,document);</script>";
const page = '<!doctype html><html><head><title>t</title></head><body>' + script + '</body></html>';

test('the banner gets the short and the full words, and the style block, once', () => {
  const o = cookieSlim(page);
  assert.ok(!o.includes(CC_OLD) && o.includes(CC_NEW));
  assert.equal(o.split('id="rtt-cc-slim"').length - 1, 1);
  assert.ok(o.indexOf('id="rtt-cc-slim"') < o.indexOf('</head>'));
  assert.equal(cookieSlim(o), o, 'running twice changes nothing');
});

test('the rewritten script still runs, and the banner keeps both choices and the privacy link', () => {
  const o = cookieSlim(page);
  const js = o.slice(o.indexOf('(function(w,d){'), o.indexOf('</script>'));
  assert.doesNotThrow(() => new Function(js), 'still valid JavaScript (no quote breaks the string)');
  assert.doesNotMatch(CC_NEW, /'/, 'no single quote inside the script string');
  assert.match(CC_NEW, /data-a="reject">Reject<\/button><button type="button" data-a="accept">Accept<\/button>/);
  assert.equal((CC_NEW.match(/href="\/privacy#choices"/g) || []).length, 2, 'privacy choices link in both versions');
  assert.match(CC_NEW, /<span class="rtt-cc-s"><a [^>]*>Cookies<\/a> for stats and ads\?<\/span>/);
  assert.doesNotMatch(CC_NEW.replace(/<[^>]+>/g, ''), /[–—!]| - /, 'house voice: no dashes or exclamation marks');
});

test('one line: pill at the top (Mediavine sticky ads are at the bottom), equal buttons 40px tall, short words below 1,100px, centred from 600px', () => {
  assert.match(CC_CSS, /html body #rtt-cc\{left:8px;right:8px;top:max\(8px,env\(safe-area-inset-top\)\);bottom:auto;max-width:none;display:flex;align-items:center/);
  assert.match(CC_CSS, /html body #rtt-cc button\{flex:none;min-height:40px/);
  assert.match(CC_CSS, /html body #rtt-cc \.rtt-cc-b\{flex:none;flex-wrap:nowrap/);
  assert.match(CC_CSS, /@media \(min-width:600px\)\{html body #rtt-cc\{left:50%;right:auto;top:16px;bottom:auto;transform:translateX\(-50%\);width:max-content/);
  assert.match(CC_CSS, /@media \(min-width:1100px\)\{html body #rtt-cc \.rtt-cc-l\{display:inline\}html body #rtt-cc \.rtt-cc-s\{display:none\}\}/);
});

test('pages without the banner are left alone; a changed banner keeps its words and still gets the shape', () => {
  const plain = '<html><head></head><body><p>hi</p></body></html>';
  assert.equal(cookieSlim(plain), plain);
  const edited = page.replace('Essential cookies that keep the site working are always on.', 'Essential cookies stay on.');
  const o = cookieSlim(edited);
  assert.ok(o.includes('Essential cookies stay on.') && o.includes('id="rtt-cc-slim"'));
});

test('the Worker runs it on every page it serves (siteDietOnly)', () => {
  const src = readFileSync(new URL('../src/index.js', import.meta.url), 'utf8');
  assert.match(src, /import \{ cookieSlim \} from "\.\/cookiebar\.js";/);
  assert.match(src, /function siteDietOnly\(html, p\) \{\n  const mu = MUSEUM_PATH_RE\.test\(p\);\n  return mvInject\(cookieSlim\(noSticky\(noAdTips\(html\)\)\)/);
});

test("Squarespace's own banner (on top since Dec 14): its edge styles go in once, only when it is switched on", () => {
  const on = '<html><head><script>var Static={"cookieSettings":{"isCookieBannerEnabled":true,"cookieBannerPosition":"TOP"}}</script></head><body></body></html>';
  const o = cookieSlim(on);
  assert.equal(o.split('id="rtt-sq-cc"').length, 2);
  assert.ok(o.indexOf(SQ_CSS) < o.indexOf('</head>'));
  assert.equal(cookieSlim(o), o);
  assert.match(SQ_CSS, /\.gdpr-cookie-banner\.TOP\{flex-direction:row!important;flex-wrap:nowrap!important.*border-bottom:3px solid #f2b705/);
  const off = on.replace('"isCookieBannerEnabled":true', '"isCookieBannerEnabled":false');
  assert.equal(cookieSlim(off), off);
});

test("Squarespace's banner on one line (Dec 14): short words under 1,100px, the full sentence from 1,100px, shorter buttons", () => {
  const on = '<html><head><script>var Static={"cookieSettings":{"isCookieBannerEnabled":true,' + SQ_TEXT_OLD + ',"cookieBannerCtaText":"Accept all","cookieBannerOptOutCtaText":"Decline all"}}</script></head><body></body></html>';
  const o = cookieSlim(on);
  assert.ok(o.includes(SQ_TEXT_NEW) && !o.includes(SQ_TEXT_OLD));
  const cfg = JSON.parse(o.match(/var Static=(\{.*?\}\})/)[1]).cookieSettings;
  assert.match(cfg.cookieBannerText, /<span class="rtt-sq-l">We use cookies for site stats.*<\/span><span class="rtt-sq-s">Cookies for stats and ads\?<\/span>/);
  assert.equal(cfg.cookieBannerCtaText, "Accept"); assert.equal(cfg.cookieBannerOptOutCtaText, "Decline");
  assert.equal(cookieSlim(o), o);
  for (const rule of ["white-space:nowrap", "button.manage{display:none", "@media (min-width:1100px)"]) assert.ok(SQ_CSS.includes(rule), rule);
  const edited = on.replace("We use essential cookies", "We use cookies");
  assert.ok(cookieSlim(edited).includes("We use cookies to run"));
});
