// Moved city pages: page scripts' city checks see the old address; links keep the real one. Run: node test/alias.test.mjs
import { aliasPathChecks, aliasPage } from '../src/index.js';
import assert from 'node:assert/strict';
let n = 0;
const t = (name, fn) => { fn(); n++; console.log('ok  ', name); };
const OLD = '/christmas-events/new-york-ny', NEW = '/new-york-events/new-york-city/best-christmas-activities';
// run a rewritten snippet as if on the new page
const run = (js, path = NEW) => {
  const window = { __rttOld: OLD }; const location = { pathname: path };
  window.__rttP = function (v) { const r = location.pathname, o = window.__rttOld; if (v === undefined) return o; const nn = (x) => String(x).replace(/\/+$/, ''); return nn(v) === nn(r) ? (/\/$/.test(v) ? o + '/' : o) : v; };
  return new Function('window', 'location', 'd', js)(window, location, { getElementById: () => null });
};

t('the between-events ad check passes on the moved page', () => {
  const js = `function city(){ if(!/^\\/christmas-events\\/[^\\/]+\\/?$/.test(location.pathname)||d.getElementById('rvx'))return false; return true } return city();`;
  assert.equal(run(js), false, 'before');
  assert.equal(run(aliasPathChecks(js)), true, 'after');
});
t('the city slug comes out as the old one (new-york-ny)', () => {
  const js = `var m=location.pathname.match(/^\\/christmas-events\\/([^\\/]+)\\/?$/); if(!m)return null; return m[1];`;
  assert.equal(run(aliasPathChecks(js)), 'new-york-ny');
});
t('a test on a saved copy of the address works too', () => {
  const js = `var path=location.pathname.replace(/\\/+$/,''); var isEv=/^\\/christmas-events(\\/|$)|^\\/christmas-events-for-kids/.test(path); var m = path.match(/^\\/christmas-events\\/([a-z0-9-]+)$/); return [isEv, m&&m[1]];`;
  assert.deepEqual(run(aliasPathChecks(js)), [true, 'new-york-ny']);
});
t('links, share URLs and analytics keep the real address', () => {
  const js = `var p=location.pathname.replace(/\\/$/,'')||'/',O='https://www.rallytakesthetrain.com'; var share=O+p; var ga={page_path:location.pathname}; var city=/^\\/christmas-events\\/[^\\/]+$/.test(p); return [share, ga.page_path, city];`;
  const out = aliasPathChecks(js);
  assert.deepEqual(run(out), ['https://www.rallytakesthetrain.com' + NEW, NEW, true]);
});
t('checks for other pages (museums, account, -for-kids hub) are not touched', () => {
  const js = `var MU=/^\\/museums\\//.test(location.pathname); var hub=/^\\/christmas-events-for-kids/.test(location.pathname); return [MU,hub];`;
  assert.equal(aliasPathChecks(js), js);
});
t('the page gets the helper once, before any script, and only scripts that need it change', () => {
  const html = `<html><head><title>x</title></head><body><script>var a=/^\\/christmas-events\\/[^\\/]+$/.test(location.pathname)</script><script type="application/ld+json">{"url":"/christmas-events/x"}</script><script>var b=location.href</script></body></html>`;
  const { html: out, scripts } = aliasPage(html, OLD);
  assert.equal(scripts, 1);
  assert.match(out, /^<html><head><script data-cfasync="false">window\.__rttOld="\/christmas-events\/new-york-ny";/);
  assert.ok(out.includes('.test(window.__rttP())'));
  assert.ok(out.includes('{"url":"/christmas-events/x"}') && out.includes('var b=location.href'));
});
console.log(n, 'passed');
