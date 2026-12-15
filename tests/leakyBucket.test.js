const test = require('node:test');
const assert = require('node:assert');
const { LeakyBucket } = require('../src/limiters/leakyBucket');
const { clock } = require('./helpers');

test('fills up then leaks', () => {
  const c = clock();
  const l = new LeakyBucket({ capacity: 2, leakPerSec: 1, now: c.now });
  assert.ok(l.allow('a').allowed);
  assert.ok(l.allow('a').allowed);
  assert.equal(l.allow('a').allowed, false);
  c.advance(1000);
  assert.ok(l.allow('a').allowed);
});
