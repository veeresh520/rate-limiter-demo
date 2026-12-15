const test = require('node:test');
const assert = require('node:assert');
const { TokenBucket } = require('../src/limiters/tokenBucket');
const { clock } = require('./helpers');

test('allows bursts up to capacity then refills over time', () => {
  const c = clock();
  const l = new TokenBucket({ capacity: 2, refillPerSec: 1, now: c.now });
  assert.ok(l.allow('a').allowed);
  assert.ok(l.allow('a').allowed);
  assert.equal(l.allow('a').allowed, false);
  c.advance(1000);
  assert.ok(l.allow('a').allowed);
});

test('never exceeds capacity', () => {
  const c = clock();
  const l = new TokenBucket({ capacity: 2, refillPerSec: 1, now: c.now });
  c.advance(60000);
  assert.ok(l.allow('a').allowed);
  assert.ok(l.allow('a').allowed);
  assert.equal(l.allow('a').allowed, false);
});
