// Builds tools/sqsp/rtt-sqsp-sync.js for the browser from worker/src/sqsp.js and the Worker's own healers
// (src/index.js, through src/heal.js), so the sync writes exactly what the live site shows.
// Rebuild: npm run bundle:sqsp
import { build } from 'esbuild';
import { writeFileSync } from 'node:fs';
const r = await build({
  stdin: { contents: "export * from './src/sqsp.js';", resolveDir: new URL('..', import.meta.url).pathname, loader: 'js' },
  bundle: true, format: 'iife', globalName: 'RTTSync', write: false, legalComments: 'none', target: 'es2020',
});
const out = '// Built from worker/src/sqsp.js and worker/src/index.js (same code as the Worker). Rebuild: npm run bundle:sqsp\n'
  + r.outputFiles[0].text;
writeFileSync(new URL('../../tools/sqsp/rtt-sqsp-sync.js', import.meta.url), out);
console.log('written', out.length);
