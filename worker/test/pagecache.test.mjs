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
t('other pages and other methods are not shared', () => {
  assert.equal(sharedPageRequest(req('https://www.rallytakesthetrain.com/christmas-events/brooklyn-ny'), '/christmas-events/brooklyn-ny'), null);
  assert.equal(sharedPageRequest(new Request(U, { method: 'POST', body: 'x' }), P), null);
});
console.log(n, 'passed');
