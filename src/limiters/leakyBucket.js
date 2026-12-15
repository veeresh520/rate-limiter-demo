class LeakyBucket {
  constructor({ capacity, leakPerSec, now = Date.now }) {
    this.capacity = capacity;
    this.leakPerSec = leakPerSec;
    this.now = now;
    this.store = new Map();
  }

  allow(key) {
    const t = this.now();
    const b = this.store.get(key) || { level: 0, last: t };
    b.level = Math.max(0, b.level - ((t - b.last) / 1000) * this.leakPerSec);
    b.last = t;
    this.store.set(key, b);
    if (b.level + 1 > this.capacity) {
      return { allowed: false, remaining: 0, retryAfterMs: Math.ceil(((b.level + 1 - this.capacity) / this.leakPerSec) * 1000) };
    }
    b.level += 1;
    return { allowed: true, remaining: Math.floor(this.capacity - b.level), retryAfterMs: 0 };
  }
}

module.exports = { LeakyBucket };
