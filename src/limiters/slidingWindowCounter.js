class SlidingWindowCounter {
  constructor({ limit, windowMs, now = Date.now }) {
    this.limit = limit;
    this.windowMs = windowMs;
    this.now = now;
    this.store = new Map();
  }

  allow(key) {
    const t = this.now();
    const cur = Math.floor(t / this.windowMs);
    let e = this.store.get(key) || { win: cur, curr: 0, prev: 0 };
    if (e.win !== cur) {
      e.prev = cur - e.win === 1 ? e.curr : 0;
      e.curr = 0;
      e.win = cur;
    }
    this.store.set(key, e);
    const elapsed = (t % this.windowMs) / this.windowMs;
    const estimated = e.prev * (1 - elapsed) + e.curr;
    if (estimated >= this.limit) {
      return { allowed: false, remaining: 0, retryAfterMs: Math.ceil(this.windowMs * (1 - elapsed)) };
    }
    e.curr++;
    return { allowed: true, remaining: Math.max(0, Math.floor(this.limit - estimated - 1)), retryAfterMs: 0 };
  }
}

module.exports = { SlidingWindowCounter };
