// Christmas Live: carriage wheels slow and stop with the train (Dec 18 2026). Run: node test/livewheels.test.mjs
import assert from 'node:assert/strict';
import { liveWheels, LW_CSS } from '../src/livewheels.js';
const page = '<html><head></head><body></body></html>', out = liveWheels(page);
assert.equal(out.split('id="rtt-lw-css"').length, 2); assert.equal(liveWheels(out), out); assert.ok(out.indexOf(LW_CSS) < out.indexOf('</head>'));
assert.ok(LW_CSS.includes('.wh{animation:rtt-wh 1.3s cubic-bezier(.16,.84,.24,1) 1 both}'), "the carriages' own 1.3 s and braking curve");
assert.ok(LW_CSS.includes('@keyframes rtt-wh{from{transform:rotate(1080deg)}to{transform:rotate(0)}}'), 'rolling in from the right');
assert.ok(LW_CSS.includes('@media (prefers-reduced-motion:no-preference){.rg:not(.still) .wall.in .tile:nth-child(-n+8) .wh{'), 'reduced motion and Pause motion still stop them; first 8 carriages only');
assert.ok(LW_CSS.includes('.rg .wall.in .tile:nth-child(n+9) .wh{animation:none}'), 'the carriages that arrive out of sight do not turn');
console.log('ok   wheels stop with the train\n\n1 passed');
