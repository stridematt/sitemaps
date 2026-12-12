// The retired Christmas history section (Dec 11 2026): every URL in it redirects to the events hub, it leaves the
// sitemaps, and links to it are taken out of served pages. Run: node test/history.test.mjs
import assert from 'node:assert/strict';
import { isHistoryPath, dropHistoryLinks, historyLinksOff, dropEveFromSitemap, trainHubCardHtml, trainHubCard, isBreedPath } from '../src/index.js';

let n = 0;
const t = (name, fn) => { fn(); n++; console.log('ok  ', name); };

t('the whole section is matched, nothing else', () => {
  for (const p of ['/christmas-history-for-kids', '/christmas-history-for-kids/', '/christmas-history', '/christmas-history/chicago-il',
    '/christmas-history/noel-avec-les-enfants-paris', '/christmas-history/tag/Christmas+history', '/christmas-history/category/Christmas+History'])
    assert.equal(isHistoryPath(p), true, p);
  for (const p of ['/christmas-events-for-kids', '/christmas-events/chicago-il', '/christmas-train-rides', '/blog/christmas-history-of-trains', '/'])
    assert.equal(isHistoryPath(p), false, p);
});
t('the footer item, the hub card and inline links go; everything else stays', () => {
  const footer = '<ul class="rtt-ft__nav"><li><a data-k="gifts" href="/best-christmas-gifts-for-kids">Christmas Gift Guides</a></li> <li><a data-k="hist" href="/christmas-history-for-kids">Christmas History for Kids</a></li> <li><a data-k="x" href="/whistle-stop">Whistle Stop</a></li></ul>';
  const f = dropHistoryLinks(footer);
  assert.ok(!f.includes('christmas-history') && !f.includes('Christmas History'), f);
  assert.ok(f.includes('Christmas Gift Guides') && f.includes('Whistle Stop'));
  const svc = '<ul class="rtt-ft__nav"><li><a data-k="tracker" href="/christmas-eve-tracker">Christmas Eve Tracker</a></li> <li><a data-k="services" href="/christmas-eve-services-near-me">Christmas Eve Services</a></li> <li><a data-k="santauk" href="/santa-trains-uk">Santa Trains in the UK</a></li></ul><p><a href="/christmas-eve-services-near-me">Find a service</a></p>';
  const s2 = dropHistoryLinks(svc);
  assert.ok(!s2.includes('data-k="services"') && s2.includes('Christmas Eve Tracker'), s2);
  assert.ok(s2.includes('<a href="/christmas-eve-services-near-me">Find a service</a>'), 'other links to the services pages stay');
  const card = '<div class="xn-cards"><div class="xn-card"><p class="xn-card__k">City by city</p><h3 class="xn-card__h"><a href="/christmas-history-for-kids">Christmas history for kids</a></h3><p class="xn-card__p">How each city celebrates.</p></div><div class="xn-card"><h3 class="xn-card__h"><a href="/christmas-train-rides">Trains</a></h3></div></div>';
  const c = dropHistoryLinks(card);
  assert.ok(!c.includes('City by city') && c.includes('/christmas-train-rides') && c.includes('<div class="xn-cards">'), c);
  const inline = '<p>Read our <a href="https://www.rallytakesthetrain.com/christmas-history/chicago-il?x=1">Chicago Christmas history</a> today.</p>';
  assert.equal(dropHistoryLinks(inline), '<p>Read our Chicago Christmas history today.</p>');
  const plain = '<p>Nothing to change <a href="/christmas-events-for-kids">here</a>.</p>';
  assert.equal(dropHistoryLinks(plain), plain);
});
t('the footer drops the UK and Europe train items; the rest stays', () => {
  const ft = '<ul class="rtt-ft__nav"><li><a data-k="tracker" href="/christmas-eve-tracker">Christmas Eve Tracker</a></li> <li><a data-k="santauk" href="/santa-trains-uk">Santa Trains in the UK</a></li> <li><a data-k="eutrains" href="/christmas-trains-europe">Christmas Trains in Europe</a></li> <li><a data-k="gifts" href="/best-christmas-gifts-for-kids">Christmas Gift Guides</a></li></ul>';
  const o = dropHistoryLinks(ft);
  assert.ok(!o.includes('santauk') && !o.includes('eutrains'), o);
  assert.ok(o.includes('Christmas Eve Tracker') && o.includes('Christmas Gift Guides'));
});
t('the train rides hub swaps its Christmas Events card for Christmas Trains in Europe, once', () => {
  const grid = '<div class="rtt-xl"><a class="rtt-xl__card" href="/train-museums"><span class="rtt-xl__t">Railway Museum Directory</span></a><a class="rtt-xl__card" href="/christmas-events-for-kids"><span class="rtt-xl__tag">Beyond the train</span><span class="rtt-xl__t">Christmas Events for Kids</span><span class="rtt-xl__d">Santa story times.</span><span class="rtt-xl__go" aria-hidden="true">Explore →</span></a></div><p><a href="/christmas-events-for-kids">Christmas events near you</a></p>';
  const o = trainHubCardHtml(grid);
  assert.ok(o.includes('href="/christmas-trains-europe"') && o.includes('Christmas Trains in Europe') && !o.includes('Beyond the train'), o);
  assert.ok(o.includes('/train-museums') && o.includes('<a href="/christmas-events-for-kids">Christmas events near you</a>'), 'other links stay');
  assert.equal(trainHubCardHtml(o), o);
});
t('the 23 breed posts redirect, leave every sitemap and lose their links; the dogs pages stay', () => {
  for (const p of ['/blog/can-i-bring-my-golden-retriever-on-the-train', '/blog/can-i-bring-my-yorkie-on-the-train/']) assert.equal(isBreedPath(p), true, p);
  for (const p of ['/dogs-on-trains', '/blog/dogs-on-caltrain', '/blog/big-dogs-on-amtrak', '/blog/can-i-bring-my-dog-to-the-zoo']) assert.equal(isBreedPath(p), false, p);
  const u = p => '<url><loc>https://www.rallytakesthetrain.com' + p + '</loc></url>\n';
  const held = [];
  const out = dropEveFromSitemap('<urlset>\n' + u('/blog/can-i-bring-my-husky-on-the-train') + u('/blog/dogs-on-caltrain') + '</urlset>', held);
  assert.ok(!out.includes('can-i-bring-my-husky') && out.includes('/blog/dogs-on-caltrain'));
  assert.deepEqual(held, []);
  const html = '<tr><td><a href="/blog/can-i-bring-my-husky-on-the-train">Husky</a></td><td>maybe</td></tr><a href="/blog/dogs-on-caltrain">Caltrain</a>';
  assert.equal(dropHistoryLinks(html), '<tr><td>Husky</td><td>maybe</td></tr><a href="/blog/dogs-on-caltrain">Caltrain</a>');
});
t('the section leaves the sitemap Google reads and is listed nowhere', () => {
  const u = p => '<url><loc>https://www.rallytakesthetrain.com' + p + '</loc></url>\n';
  const xml = '<urlset>\n' + u('/christmas-history-for-kids') + u('/christmas-history/chicago-il') + u('/christmas-train-rides') + '</urlset>';
  const held = [];
  const out = dropEveFromSitemap(xml, held);
  assert.ok(!out.includes('christmas-history') && out.includes('/christmas-train-rides'));
  assert.deepEqual(held, []);
});
await (async () => {
  const page = '<html><body><footer><ul><li><a href="/christmas-history-for-kids">Christmas History for Kids</a></li></ul></footer></body></html>';
  const r = await historyLinksOff(new Response(page, { status: 200, headers: { 'content-type': 'text/html; charset=utf-8' } }));
  assert.equal(await r.text(), '<html><body><footer><ul></ul></footer></body></html>'); n++;
  const js = await historyLinksOff(new Response('var a="/christmas-history-for-kids"', { status: 200, headers: { 'content-type': 'application/javascript' } }));
  assert.equal(await js.text(), 'var a="/christmas-history-for-kids"'); n++;
  console.log('ok   served pages lose the links; scripts are untouched');
  const card = '<a class="rtt-xl__card" href="/christmas-events-for-kids"><span class="rtt-xl__tag">Beyond the train</span></a>';
  const mk = () => new Response(card, { status: 200, headers: { 'content-type': 'text/html' } });
  assert.ok((await (await trainHubCard(mk(), '/christmas-train-rides')).text()).includes('/christmas-trains-europe')); n++;
  assert.equal(await (await trainHubCard(mk(), '/train-museums')).text(), card); n++;
  console.log('ok   the card swap happens on /christmas-train-rides only');
})();
console.log('\n' + n + ' passed');
