const test = require('node:test');
const assert = require('node:assert');
const { FixedWindow } = require('../src/limiters/fixedWindow');
const { clock } = require('./helpers');

test('blocks after limit and resets next window', () => {
  const c = clock();
  const l = new FixedWindow({ limit: 3, windowMs: 1000, now: c.now });
  for (let i = 0; i < 3; i++) assert.ok(l.allow('a').allowed);
  assert.equal(l.allow('a').allowed, false);
  c.advance(1000);
  assert.ok(l.allow('a').allowed);
});

test('keys are independent', () => {
  const c = clock();
  const l = new FixedWindow({ limit: 1, windowMs: 1000, now: c.now });
  assert.ok(l.allow('a').allowed);
  assert.ok(l.allow('b').allowed);
});
