const test = require('node:test');
const assert = require('node:assert');
const { rateLimit } = require('../src/middleware');

function fakeRes() {
  return {
    headers: {}, statusCode: 200, body: null,
    set(k, v) { this.headers[k] = v; },
    status(c) { this.statusCode = c; return this; },
    json(b) { this.body = b; },
  };
}

test('calls next when allowed, 429 when blocked', () => {
  const limiter = { allow: () => ({ allowed: true, remaining: 4, retryAfterMs: 0 }) };
  let called = false;
  rateLimit(limiter)({ ip: 'x' }, fakeRes(), () => { called = true; });
  assert.ok(called);

  const blocker = { allow: () => ({ allowed: false, remaining: 0, retryAfterMs: 2500 }) };
  const res = fakeRes();
  rateLimit(blocker)({ ip: 'x' }, res, () => assert.fail('should not call next'));
  assert.equal(res.statusCode, 429);
  assert.equal(res.headers['Retry-After'], '3');
});
