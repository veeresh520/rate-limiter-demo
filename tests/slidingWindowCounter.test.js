const test = require('node:test');
const assert = require('node:assert');
const { SlidingWindowCounter } = require('../src/limiters/slidingWindowCounter');
const { clock } = require('./helpers');

test('blocks at limit within a window', () => {
  const c = clock();
  const l = new SlidingWindowCounter({ limit: 2, windowMs: 1000, now: c.now });
  assert.ok(l.allow('a').allowed);
  assert.ok(l.allow('a').allowed);
  assert.equal(l.allow('a').allowed, false);
});

test('previous window weight carries over', () => {
  const c = clock();
  const l = new SlidingWindowCounter({ limit: 4, windowMs: 1000, now: c.now });
  for (let i = 0; i < 4; i++) assert.ok(l.allow('a').allowed);
  c.advance(1000); // start of next window: previous window counts fully (4 >= 4)
  assert.equal(l.allow('a').allowed, false);
  c.advance(800);  // 80% into the window: previous weighs only 20% (0.8 < 4)
  assert.ok(l.allow('a').allowed);
});
