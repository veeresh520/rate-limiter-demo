# Rate Limiter Demo

Five rate-limiting algorithms behind an Express API, with a live dashboard.

## Algorithms

| Algorithm | Memory per key | Allows boundary burst? | Smooth? | Notes |
|---|---|---|---|---|
| Fixed window | O(1) | Yes, up to 2x limit | No | Simplest, cheapest |
| Sliding window log | O(limit) | No | Exact | Most accurate, most memory |
| Sliding window counter | O(1) | Approximately no | Approx | Good accuracy/memory balance |
| Token bucket | O(1) | Burst up to capacity | Yes | Used by many APIs |
| Leaky bucket | O(1) | No | Very smooth | Enforces a steady output rate |

## Run

```bash
npm install
npm start        # http://localhost:3000
npm test
npm run bench
```

## API

- `GET /api/:algo/ping?user=<id>` where algo is `fixed | log | counter | token | leaky`
  - `200` OK, or `429` with `Retry-After` header
- `GET /stats` returns allowed/blocked counts per algorithm
- `GET /health`

Config via env vars: `PORT`, `LIMIT`, `WINDOW_MS`.
