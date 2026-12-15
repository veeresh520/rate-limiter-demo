const test = require('node:test');
const assert = require('node:assert');
const { SlidingWindowLog } = require('../src/limiters/slidingWindowLog');
const { clock } = require('./helpers');

test('no boundary burst: window slides with time', () => {
  const c = clock();
  const l = new SlidingWindowLog({ limit: 2, windowMs: 1000, now: c.now });
  c.advance(900);
  assert.ok(l.allow('a').allowed);
  assert.ok(l.allow('a').allowed);
  c.advance(200); // t=1100, old requests still inside the sliding window
  assert.equal(l.allow('a').allowed, false);
  c.advance(800); // t=1900, the entries made at t=900 have expired
  assert.ok(l.allow('a').allowed);
});
