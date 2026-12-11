/**
 * SEGMENT SPEC: Backend  (app segment id "backend")
 *
 * Output: src/data/segments/parts/be-<tier>-<chunk>.json   one cell = 100 questions
 * Banks: ONE bank x 5 tiers x 100 = 500 questions (1 chunk of 100 per tier). No `language` field.
 * Cell ids look like be-easy-001 .. be-easy-100.
 * Read vault/03-questions/FORMAT.md first. This file only states what is specific to this segment.
 */
module.exports = {
  id: 'backend',
  prefix: 'be',
  name: 'Backend',
  file: 'src/data/segments/backend.js',
  languages: null,
  perTier: 100,
  seconds: 60,
  code: {
    "technical": "required",
    "note": "Technical questions carry a handler, middleware, SQL, HTTP exchange, config or log excerpt in `code` (lang such as \"python\", \"java\", \"js\", \"go\", \"sql\", \"http\", \"yaml\"). Run it where behavior matters (python3, node if installed, java). Name the framework and runtime inside the question when behavior depends on it."
  },
  kindGuide: {
    "technical": "A handler, query, request/response pair or log plus a concrete behavior: race condition, duplicate charge, leaked connection, wrong status code, auth bypass, slow endpoint.",
    "theoretical": "HTTP semantics, auth models, idempotency, concurrency primitives, delivery guarantees, why a pattern is safe.",
    "scenario": "A production incident or review of an AI-generated endpoint: timeouts, retries, deploy, migration, rate limit, webhook, queue backlog."
  },
  tierGuide: {
    "easy": "One clear flaw: wrong status code, secret in code, missing validation, no timeout.",
    "medium": "Two ideas interact: retry plus non-idempotent write, pool size plus slow query.",
    "hard": "A trade-off under limits: JWT vs server sessions, sync vs async job, optimistic vs pessimistic lock.",
    "superhard": "Subtle failures: TOCTOU, double submit, lost update across replicas, event loop blocking, pool exhaustion deadlock.",
    "killer": "Several fixes look defensible; only the stated limits (traffic, consistency need, failure mode, team) pick one."
  },
  topics: {
    "REST & API Design": ["resource modeling", "PUT vs PATCH vs POST", "Stripe and Google API design guides", "hypermedia is rarely needed"],
    "HTTP Semantics & Status Codes": ["idempotent and safe methods", "401 vs 403", "409 vs 422", "caching headers", "redirects"],
    "Pagination, Filtering & Sorting": ["cursor vs offset", "stable ordering", "total counts cost", "filter injection"],
    "API Versioning & Compatibility": ["additive changes", "breaking changes", "deprecation", "schema evolution"],
    "Authentication vs Authorization": ["RBAC vs ABAC", "IDOR / broken object level auth", "least privilege", "service-to-service auth"],
    "Sessions, Cookies & JWT": ["cookie flags HttpOnly Secure SameSite", "JWT revocation", "refresh tokens", "CSRF vs XSS"],
    "OAuth2 & OpenID Connect": ["authorization code with PKCE", "scopes", "token storage", "redirect URI validation"],
    "Passwords, Secrets & Crypto Basics": ["bcrypt argon2", "salting", "secret rotation", "env vars vs vaults", "timing-safe comparison"],
    "Input Validation & Injection": ["SQL injection", "parameterized queries", "SSRF", "mass assignment", "path traversal"],
    "Idempotency Keys & Duplicate Requests": ["payment double charge", "dedupe table", "unique constraints as guards"],
    "Retries, Timeouts & Backoff": ["retry storms", "jitter", "retry only idempotent calls", "deadline propagation"],
    "Rate Limiting & Abuse Control": ["token bucket per key", "429 and Retry-After", "per-user vs per-IP", "login throttling"],
    "Concurrency & Race Conditions": ["check-then-act", "lost update", "TOCTOU", "double submit"],
    "Locking: Optimistic vs Pessimistic": ["version column", "SELECT FOR UPDATE", "advisory locks", "distributed locks and fencing tokens"],
    "Transactions in Services": ["transaction scope", "side effects inside a transaction", "outbox", "saga basics"],
    "Connection Pools & Resource Limits": ["pool exhaustion", "leaked connections", "pool size vs DB limit", "file descriptors"],
    "ORMs, N+1 & Query Performance": ["lazy loading", "select related", "indexes from the app view", "query logging"],
    "HTTP Caching & Service Caches": ["ETag and If-None-Match", "Cache-Control", "Redis cache aside", "cache key design"],
    "Background Jobs & Queues": ["at-least-once workers", "retry policy", "poison messages", "job idempotency", "cron overlap"],
    "Webhooks & Delivery Guarantees": ["signature verification", "retries and ordering", "replay protection", "respond fast, process later"],
    "Async, Threads & the Event Loop": ["blocking the Node event loop", "Python GIL and asyncio", "thread pools", "goroutines and cancellation"],
    "Memory, GC & Leaks in Services": ["unbounded caches", "listener leaks", "large response buffering", "GC pauses"],
    "Streaming, Uploads & Large Payloads": ["multipart", "presigned URLs", "backpressure", "request size limits"],
    "Logging, Metrics & Tracing": ["structured logs", "correlation IDs", "cardinality explosion", "PII in logs", "RED and USE metrics"],
    "Error Handling & Resilience": ["fail fast vs degrade", "circuit breaker", "error taxonomy", "safe error messages"],
    "Config, Deploys & Migrations": ["12-factor config", "blue green and canary", "backward compatible migrations", "feature flags"],
    "gRPC, GraphQL & Realtime APIs": ["gRPC vs REST", "GraphQL N+1 and query cost", "WebSocket auth", "SSE"],
    "Testing Services": ["contract tests", "test doubles vs real DB", "flaky tests from time and ordering", "load testing"],
  },
  sources: [
    "OWASP Top 10 and cheat sheets",
    "Stripe and Google API design guides",
    "The Twelve-Factor App",
    "framework docs (Express, FastAPI, Spring, Go net/http)",
    "Reddit r/backend r/node r/golang r/java r/webdev r/ExperiencedDevs",
    "real incident write-ups (patterns only)"
  ],
  avoid: [
    "asking the player to write an endpoint",
    "framework trivia",
    "insecure code presented as correct"
  ],
};
