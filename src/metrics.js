class Metrics {
  constructor(names) {
    this.counts = {};
    names.forEach((n) => { this.counts[n] = { allowed: 0, blocked: 0 }; });
    this.events = [];
  }

  record(algo, result) {
    this.counts[algo][result.allowed ? 'allowed' : 'blocked']++;
    this.events.push({ t: Date.now(), algo, allowed: result.allowed });
    if (this.events.length > 100) this.events.shift();
  }

  snapshot() {
    return { counts: this.counts, recent: this.events.slice(-20) };
  }
}

module.exports = { Metrics };
