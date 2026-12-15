const express = require('express');
const path = require('path');
const { FixedWindow, SlidingWindowLog, SlidingWindowCounter, TokenBucket, LeakyBucket } = require('./limiters');
const { rateLimit } = require('./middleware');

const LIMIT = 5;
const WINDOW_MS = 10000;

const limiters = {
  fixed: new FixedWindow({ limit: LIMIT, windowMs: WINDOW_MS }),
  log: new SlidingWindowLog({ limit: LIMIT, windowMs: WINDOW_MS }),
  counter: new SlidingWindowCounter({ limit: LIMIT, windowMs: WINDOW_MS }),
  token: new TokenBucket({ capacity: LIMIT, refillPerSec: LIMIT / (WINDOW_MS / 1000) }),
  leaky: new LeakyBucket({ capacity: LIMIT, leakPerSec: LIMIT / (WINDOW_MS / 1000) }),
};

const app = express();
app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.get(
  '/api/:algo/ping',
  (req, res, next) => {
    const limiter = limiters[req.params.algo];
    if (!limiter) return res.status(404).json({ error: 'unknown algorithm' });
    return rateLimit(limiter, { keyFn: (r) => r.ip })(req, res, next);
  },
  (req, res) => res.json({ ok: true, algo: req.params.algo })
);

const PORT = 3000;
app.listen(PORT, () => console.log(`Listening on http://localhost:${PORT}`));
