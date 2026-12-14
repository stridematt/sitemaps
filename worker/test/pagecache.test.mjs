// The shared finished page on explorer pages. Run: node test/pagecache.test.mjs
import { sharedPageRequest } from '../src/index.js';
import assert from 'node:assert/strict';
let n = 0;
const t = (name, fn) => { fn(); n++; console.log('ok  ', name); };
const P = '/new-york-events/new-york-city/best-christmas-activities', U = 'https://www.rallytakesthetrain.com' + P;
const req = (url, cookie, extra = {}) => new Request(url, { headers: { ...(cookie ? { cookie } : {}), ...extra } });
t('a signed-out visitor gets the shared page, built without cookies', () => {
  const r = sharedPageRequest(req(U, '_ga=GA1.1.1; crumb=abc'), P);
  assert.ok(r && r.path === P && !r.req.headers.has('cookie'));
});
t('signed-in Squarespace visitors and shoppers get the same shared page (their cookies never reach the build)', () => {
  for (const c of ['SiteUserInfo=%7B%7D; SiteUserSecureAuthToken=x', 'hasCart=true', 'siteUserCrumb=1', '_acloggedin=1']) {
    const r = sharedPageRequest(req(U, c), P); assert.ok(r, c); assert.equal(r.req.headers.get('cookie'), null);
  }
});
t('a language or site-lock cookie, a preview link, sign-in headers or an unknown query get their own build', () => {
  assert.equal(sharedPageRequest(req(U, 'Locked=1'), P), null);
  assert.equal(sharedPageRequest(req(U, 'SQ_LANGUAGE_SESSION=fr'), P), null);
  assert.equal(sharedPageRequest(req(U + '?format=json'), P), null);
  assert.equal(sharedPageRequest(req(U + '?preview=1'), P), null);
  assert.equal(sharedPageRequest(req(U + '?t=123'), P), null);
  assert.equal(sharedPageRequest(req(U, null, { authorization: 'Basic x' }), P), null);
});
t('tracking parameters are dropped, so ad and email clicks share the page', () => {
  const r = sharedPageRequest(req(U + '?utm_source=x&gclid=y&fbclid=z'), P);
  assert.ok(r && !new URL(r.req.url).search);
});
t('every other page is shared too (Dec 13 2026), marked wide so it keeps no KV copy', () => {
  const S = 'https://www.rallytakesthetrain.com';
  for (const p of ['/', '/our-story', '/christmas-events/brooklyn-ny', '/christmas-train-rides', '/christmas-train-rides/california', '/whistle-stop']) {
    const r = sharedPageRequest(req(S + p, 'crumb=abc'), p); assert.ok(r, p); assert.equal(r.wide, true, p); assert.equal(r.req.headers.get('cookie'), null);
  }
  assert.equal(sharedPageRequest(req(U), P).wide, false, 'flagship guides keep the KV copy');
});
t('files, Squarespace machinery, the Worker\'s own addresses and other methods are never shared', () => {
  const S = 'https://www.rallytakesthetrain.com';
  for (const p of ['/sitemap.xml', '/llms.txt', '/robots.txt', '/favicon.ico', '/cart', '/checkout', '/account/orders', '/api/census', '/s/file.pdf', '/config', '/commerce/x', '/search', '/rtt/s/abc.js', '/__rtt/book/x', '/christmas-events/__rtt-drafts', '/__anything'])
    assert.equal(sharedPageRequest(req(S + p), p), null, p);
  assert.equal(sharedPageRequest(new Request(U, { method: 'POST', body: 'x' }), P), null);
  assert.equal(sharedPageRequest(new Request(S + '/', { method: 'HEAD' }), '/'), null);
});
console.log(n, 'passed');
