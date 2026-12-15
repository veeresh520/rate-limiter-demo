class FixedWindow {
  constructor({ limit, windowMs, now = Date.now }) {
    this.limit = limit;
    this.windowMs = windowMs;
    this.now = now;
    this.store = new Map();
  }

  allow(key) {
    const t = this.now();
    const windowStart = Math.floor(t / this.windowMs) * this.windowMs;
    let e = this.store.get(key);
    if (!e || e.windowStart !== windowStart) {
      e = { windowStart, count: 0 };
      this.store.set(key, e);
    }
    if (e.count >= this.limit) {
      return { allowed: false, remaining: 0, retryAfterMs: windowStart + this.windowMs - t };
    }
    e.count++;
    return { allowed: true, remaining: this.limit - e.count, retryAfterMs: 0 };
  }
}

module.exports = { FixedWindow };
