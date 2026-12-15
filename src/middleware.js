function rateLimit(limiter, { keyFn = (req) => req.ip, onResult } = {}) {
  return (req, res, next) => {
    const result = limiter.allow(keyFn(req));
    res.set('X-RateLimit-Remaining', String(result.remaining));
    if (onResult) onResult(result, req);
    if (!result.allowed) {
      res.set('Retry-After', String(Math.ceil(result.retryAfterMs / 1000)));
      return res.status(429).json({ error: 'Too Many Requests', retryAfterMs: result.retryAfterMs });
    }
    next();
  };
}

module.exports = { rateLimit };
