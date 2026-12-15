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
