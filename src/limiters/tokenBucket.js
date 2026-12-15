class TokenBucket {
  constructor({ capacity, refillPerSec, now = Date.now }) {
    this.capacity = capacity;
    this.refillPerSec = refillPerSec;
    this.now = now;
    this.store = new Map();
  }

  allow(key) {
    const t = this.now();
    const b = this.store.get(key) || { tokens: this.capacity, last: t };
    b.tokens = Math.min(this.capacity, b.tokens + ((t - b.last) / 1000) * this.refillPerSec);
    b.last = t;
    this.store.set(key, b);
    if (b.tokens < 1) {
      return { allowed: false, remaining: 0, retryAfterMs: Math.ceil(((1 - b.tokens) / this.refillPerSec) * 1000) };
    }
    b.tokens -= 1;
    return { allowed: true, remaining: Math.floor(b.tokens), retryAfterMs: 0 };
  }
}

module.exports = { TokenBucket };
