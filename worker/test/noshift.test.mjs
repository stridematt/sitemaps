// Dec 7 2026: header, search buttons, night-sky banner and first-section background are in their final shape in the HTML,
// so nothing moves while a page loads (measured on the live guides: country 0.23 -> 0, state 0.18 -> 0, hub 0.10 -> 0).
import test from 'node:test';
import assert from 'node:assert/strict';
import { ssInject, ssButtons, htmlClass } from '../src/sitesearch.js';
import { hnInject } from '../src/headnav.js';
import { xhSettle, bgSettle } from '../src/xhsettle.js';

const header = '<header data-test="x" id="header" class="h"><div class="header-display-desktop" data-content-field="site-title"><div class="header-title-nav-wrapper"></div><!-- Actions --> <div class="header-actions header-actions--right"> <div class="user-accounts-link"></div></div></div><div class="header-display-mobile" data-content-field="site-title"><div class="header-title-nav-wrapper"></div><div class="header-burger\n\n menu-overlay-has-visible-non-navigation-items" data-animation-role="header-element"><button>menu</button></div></div></header>';
const page = (extra = '') => '<!doctype html><html xmlns:og="http://opengraphprotocol.org/schema/" lang="en-US"  ><head><title>t</title></head><body>' + header + extra + '<p>.header-burger in text, not a header</p></body></html>';

test('search: buttons in the header HTML, styles in <head>, rtt-ss-on on <html>, loader script still at the end', () => {
  const o = ssInject(page(), '/christmas-eve-services/united-states');
  assert.match(o, /<html [^>]*class="rtt-ss-on">/);
  const h = o.indexOf('</head>');
  assert.ok(o.indexOf('id="rtt-ss-css0"') > -1 && o.indexOf('id="rtt-ss-css0"') < h, 'button styles before the header is drawn');
  assert.ok(o.indexOf('id="rtt-ss0"') > o.indexOf('</header>'), 'the loader script is still at the end');
  const hd = o.slice(o.indexOf('<header'), o.indexOf('</header>'));
  assert.equal((hd.match(/rtt-ss-btn--d"/g) || []).length, 1);
  assert.equal((hd.match(/rtt-ss-btn--m"/g) || []).length, 1);
  assert.ok(hd.indexOf('rtt-ss-btn--d') > hd.indexOf('header-actions--right') && hd.indexOf('rtt-ss-btn--d') < hd.indexOf('user-accounts-link'), 'first thing in the desktop actions');
  assert.ok(hd.indexOf('rtt-ss-btn--m') < hd.indexOf('<div class="header-burger'), 'just before the phone menu button');
  assert.match(hd, /data-rtt-ss-open data-rtt-ss-how="header_mobile"/, 'clicks go through the loader\'s delegated handler');
  assert.match(hd, /aria-label="Search Christmas events, trains and Christmas Eve services"/);
  assert.equal(ssInject(o, '/christmas-eve-services/united-states'), o, 'running twice changes nothing');
  assert.equal(ssButtons(ssButtons(page())), ssButtons(page()));
});

test('search: not on other-language pages, and nothing outside the <header> is touched', () => {
  const de = page().replace('lang="en-US"', 'lang="de-DE"');
  assert.equal(ssInject(de, '/gottesdienste-heiligabend-deutschland'), de);
  const o = ssButtons(page());
  assert.match(o, /<p>\.header-burger in text, not a header<\/p>/);
});

test('header: rtt-hn on <html> and its styles in <head>; an existing class attribute is kept', () => {
  const o = hnInject(ssInject(page(), '/x'), '/x');
  assert.match(o, /<html [^>]*class="rtt-ss-on rtt-hn">/);
  assert.ok(o.indexOf('id="rtt-hn-css"') < o.indexOf('</head>'));
  assert.ok(o.indexOf('id="rtt-hn"') > o.indexOf('</header>'), 'the header script stays at the end');
  assert.equal(htmlClass('<html class="a">', 'b'), '<html class="a b">');
  assert.equal(htmlClass('<html class="a b">', 'b'), '<html class="a b">');
  assert.equal(hnInject(o, '/x'), o);
});

const guide = '<html><body><div class="blog-item-top-wrapper">\n<div class="blog-item-title"><h1>Christmas Eve Services in the United States (2026)</h1></div></div><div class="cev"><style>.cev{}</style> <nav class="crumbs"><a href="/">Home</a></nav> <p class="k">Christmas Eve 2026 · Last verified November 19, 2026</p><h2>x</h2><p class="k">The book behind this guide</p></div><script id="rtt-xh-js-cev">/* banner */</script></body></html>';

test('banner: the eyebrow is already in the banner and both classes are set, so the script has nothing to move', () => {
  const o = xhSettle(guide);
  assert.match(o, /<div class="blog-item-top-wrapper xh-eb xh-on"><p class="rtt-post__meta">Christmas Eve 2026 · Last verified November 19, 2026<\/p>/);
  assert.doesNotMatch(o, /<p class="k">Christmas Eve 2026/, 'moved, not copied (the script looks for .cev > p.k)');
  assert.match(o, /<p class="k">The book behind this guide<\/p>/, 'only the first eyebrow');
  assert.match(o, /<h1>Christmas Eve Services in the United States <em>\(2026\)<\/em><\/h1>/, 'year already gold, so the title does not re-wrap');
  assert.equal(xhSettle(o), o, 'running twice changes nothing');
});

test('banner: a guide without an eyebrow gets xh-on only; pages without the banner and church pages are left alone', () => {
  const city = guide.replace(/<div class="cev">[\s\S]*?<\/div><script/, '<section class="cev2"><p>city guide</p></section><script');   // the city guide has no .cev block
  assert.match(xhSettle(city), /<div class="blog-item-top-wrapper xh-on">\n<div class="blog-item-title">/);
  const nested = guide.replace('<nav class="crumbs">', '<div><nav class="crumbs">');
  assert.match(xhSettle(nested), /<div class="blog-item-top-wrapper xh-on">/, 'an eyebrow that is not a direct child of .cev is not moved');
  const plain = guide.replace('id="rtt-xh-js-cev"', 'id="other"');
  assert.equal(xhSettle(plain), plain);
  const church = guide.replace('<div class="cev">', '<div class="cp"><div class="cev">');
  assert.equal(xhSettle(church), church);
});

test('first-section background starts where Squarespace will put it (behind the header), once', () => {
  const bg = '<div class="sqs-section-background" style="position:absolute;top:0;right:0;bottom:0;left:0;z-index:0;"></div>';
  const o = bgSettle('<section>' + bg + '</section><section>' + bg + '</section>');
  assert.equal((o.match(/top:calc\(-1 \* var\(--header-height, 0px\)\)/g) || []).length, 1, 'only the first section');
  assert.equal(bgSettle(o), o);
  assert.equal(bgSettle('<p>none</p>'), '<p>none</p>');
});

test('banner: its stylesheet moves to <head> when the page has it after the banner', () => {
  const pg = '<html><head><title>t</title></head><body id="item-1"\n class="\n view-item collection-x\n "><div class="blog-item-top-wrapper"><div class="blog-item-title"><h1>Christmas Eve Services in New York City (2026)</h1></div></div><section class="cev2"><style id="rtt-xh-css">body.view-item.xh-cev .blog-item-top-wrapper{}</style></section><script id="rtt-xh-js-cev"></script></body></html>';
  const o = xhSettle(pg);
  assert.ok(o.indexOf('<style id="rtt-xh-css">') > -1 && o.indexOf('<style id="rtt-xh-css">') < o.indexOf('</head>'));
  assert.equal((o.match(/id="rtt-xh-css"/g) || []).length, 1);
  assert.match(o, /New York City <em>\(2026\)<\/em><\/h1>/);
  assert.match(o, /<body id="item-1"\n class="\n view-item collection-x xh-cev">/, 'the class the banner rules are scoped to');
  assert.equal(xhSettle(o), o);
});

