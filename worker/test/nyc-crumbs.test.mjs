import test from 'node:test';
import assert from 'node:assert/strict';
import { crumbsFor, nearestEvents } from '../src/church-edge.js';

test('US city gets hub > country > state > city', () => {
  const c = crumbsFor({ name: 'New York City', guide_path: '/christmas-eve-services/new-york-ny', region: 'NY', country: 'US' });
  assert.equal(c.length, 4);
  assert.equal(c[0].path, '/christmas-eve-services-near-me');
  assert.equal(c[2].path, '/christmas-eve-services/new-york');
  assert.equal(c[1].name, 'United States');
  assert.equal(c[3].path, '/christmas-eve-services/new-york-ny');
});

test('non-US city gets hub > city', () => {
  const c = crumbsFor({ name: 'Paris', guide_path: '/christmas-eve-services/paris-fr', region: '', country: 'FR' });
  assert.equal(c[0].path, '/christmas-eve-services-near-me');
  assert.equal(c[c.length - 1].path, '/christmas-eve-services/paris-fr');
});

test('nearestEvents returns the n nearest and strips coordinates', () => {
  const ev = [
    { title: 'far', lat: 40.0, lng: -73.0 },
    { title: 'near', lat: 40.7, lng: -73.99 },
    { title: 'mid', lat: 40.75, lng: -73.98 },
    { title: 'mid2', lat: 40.8, lng: -73.95 },
  ];
  const r = nearestEvents(ev, { lat: 40.7, lng: -73.99 }, 3);
  assert.deepEqual(r.map(e => e.title), ['near', 'mid', 'mid2']);
  assert.ok(r.every(e => !('lat' in e) && !('km' in e)));
});

test('nearestEvents leaves lists without coordinates alone', () => {
  const ev = [{ title: 'a' }, { title: 'b' }];
  assert.deepEqual(nearestEvents(ev, { lat: 1, lng: 1 }), ev);
});
