const { FixedWindow, SlidingWindowLog, SlidingWindowCounter, TokenBucket, LeakyBucket } = require('../src/limiters');

const N = 1_000_000;
const big = 1e9;
const cases = {
  fixed: new FixedWindow({ limit: big, windowMs: 1000 }),
  log: new SlidingWindowLog({ limit: big, windowMs: 1000 }),
  counter: new SlidingWindowCounter({ limit: big, windowMs: 1000 }),
  token: new TokenBucket({ capacity: big, refillPerSec: 1000 }),
  leaky: new LeakyBucket({ capacity: big, leakPerSec: 1000 }),
};

for (const [name, limiter] of Object.entries(cases)) {
  const start = process.hrtime.bigint();
  for (let i = 0; i < N; i++) limiter.allow('user' + (i % 1000));
  const ms = Number(process.hrtime.bigint() - start) / 1e6;
  console.log(name.padEnd(8), ms.toFixed(0) + ' ms');
}
