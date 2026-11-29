// Stamps the minified bundle with a build id, and makes it a single line where that is simple (template literals
// that hold only a newline become "\n" strings). Line breaks left inside other template literals are fine: the bundle
// is uploaded as a file (wrangler or the Workers API), never typed into the dashboard editor.
import { readFileSync, writeFileSync } from 'node:fs';
const p = new URL('../deploy/rtt-hreflang.min.js', import.meta.url);
import { createHash } from 'node:crypto';
let s = readFileSync(p, 'utf8').replace(/\n$/, '').replaceAll('`\n`', '"\\n"');
// stamp the build so healed-page caches from older code are never reused
const id = createHash('sha256').update(s).digest('hex').slice(0, 10);
s = s.replace(/(=)"dev"/, `$1"${id}"`);
writeFileSync(p, s + '\n');
