class SlidingWindowLog {
  constructor({ limit, windowMs, now = Date.now }) {
    this.limit = limit;
    this.windowMs = windowMs;
    this.now = now;
    this.store = new Map();
  }

  allow(key) {
    const t = this.now();
    const cutoff = t - this.windowMs;
    const log = this.store.get(key) || [];
    while (log.length && log[0] <= cutoff) log.shift();
    this.store.set(key, log);
    if (log.length >= this.limit) {
      return { allowed: false, remaining: 0, retryAfterMs: log[0] + this.windowMs - t };
    }
    log.push(t);
    return { allowed: true, remaining: this.limit - log.length, retryAfterMs: 0 };
  }
}

module.exports = { SlidingWindowLog };
