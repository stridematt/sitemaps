// Repeated inline icons defined once in a sprite. Run: node test/sprite.test.mjs
import { spriteIcons } from '../src/index.js';
import assert from 'node:assert/strict';
let n = 0;
const t = async (name, fn) => { await fn(); n++; console.log('ok  ', name); };
const icon = '<svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" class="ic"><path d="M3 12h18M12 3v18"/><circle cx="12" cy="12" r="9"/></svg>';
const titled = '<svg width="18" height="18" viewBox="0 0 24 24"><title>Map</title><path d="M1 1h22v22H1z M2 2h20"/><path d="M3 3h18v18H3z"/></svg>';
const page = `<html><head></head><body class="x"><p>${icon}</p><p>${icon}</p><p>${icon}</p>${titled}${titled}${titled}<script>var s='${icon}${icon}${icon}';</script><!-- ${icon} --><div>${icon.replace('1.7', '2')}</div></body></html>`;

await t('an icon used 3+ times is defined once and referenced, keeping size, class and aria', async () => {
  const { html, icons } = await spriteIcons(page);
  assert.equal(icons, 3);
  const id = html.match(/<symbol id="(ri-[0-9a-f]{10})" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path/)[1];
  assert.equal((html.match(new RegExp(`<svg aria-hidden="true" focusable="false" width="18" height="18" class="ic"><use href="#${id}"/></svg>`, 'g')) || []).length, 3);
  assert.match(html, /<body class="x"><svg aria-hidden="true" focusable="false" style="position:absolute;width:0;height:0;overflow:hidden"><symbol/);
  assert.ok(html.length < page.length);
});
await t('icons with a title, icons inside scripts or comments, and one-off icons are left alone', async () => {
  const { html } = await spriteIcons(page);
  assert.equal((html.match(/<title>Map<\/title>/g) || []).length, 3);
  assert.ok(html.includes(`<script>var s='${icon}${icon}${icon}';</script>`));
  assert.ok(html.includes(`<!-- ${icon} -->`));
  assert.ok(html.includes(icon.replace('1.7', '2')));
});
await t('a page with nothing repeated is returned unchanged', async () => {
  const p = `<body>${icon}${titled}</body>`;
  const { html, icons } = await spriteIcons(p);
  assert.equal(icons, 0); assert.equal(html, p);
});
console.log(n, 'passed');
