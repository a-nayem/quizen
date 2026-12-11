/**
 * SEGMENT SPEC: System Design  (app segment id "system-design")
 *
 * Output: src/data/segments/parts/sysd-<tier>-<chunk>.json   one cell = 100 questions
 * Banks: ONE bank x 5 tiers x 100 = 500 questions (1 chunk of 100 per tier). No `language` field.
 * Cell ids look like sysd-easy-001 .. sysd-easy-100.
 * Read vault/03-questions/FORMAT.md first. This file only states what is specific to this segment.
 */
module.exports = {
  id: 'system-design',
  prefix: 'sysd',
  name: 'System Design',
  file: 'src/data/segments/systemDesign.js',
  languages: null,
  perTier: 100,
  seconds: 60,
  code: {
    "technical": "required",
    "note": "Technical questions carry back-of-envelope numbers, a config (yaml/json), a schema, a queue or cache setting or a short request flow in `code` (lang \"text\", \"yaml\", \"json\" or \"sql\"). Do the arithmetic in python3 before using any number. State the load, data size and latency target inside the question."
  },
  kindGuide: {
    "technical": "Capacity math, a config, a schema or a request flow plus a concrete failure or bottleneck the numbers reveal (QPS, storage, bandwidth, cache hit rate, queue depth, replication lag).",
    "theoretical": "Consistency models, CAP and PACELC, consensus, quorum math, idempotency, delivery guarantees, why a pattern holds.",
    "scenario": "A design review, incident or interview debate: choose between options under stated traffic, budget, team size and failure limits."
  },
  tierGuide: {
    "easy": "One scaling idea and one obvious bottleneck (single database, no cache, no timeout).",
    "medium": "Two components interact: cache plus database, queue plus retries.",
    "hard": "A real trade-off: consistency vs latency, cost vs availability, build vs buy, under stated numbers.",
    "superhard": "Failure modes: thundering herd, split brain, retry storms, hot keys, clock skew, partial failure.",
    "killer": "Several architectures survive the first read; only the precise limits (numbers, SLOs, team, data size) pick one."
  },
  topics: {
    "Requirements, Scope & Trade-offs": ["functional vs non-functional", "clarifying questions", "SLO targets", "what to cut for v1"],
    "Capacity Estimation": ["QPS and peak factor", "storage per year", "bandwidth", "read to write ratio", "back-of-envelope latency numbers"],
    "Load Balancing & Horizontal Scaling": ["L4 vs L7", "round robin vs least connections", "sticky sessions", "stateless services"],
    "Caching Strategies": ["cache aside, write through, write back", "hit rate math", "what to cache", "local vs distributed cache"],
    "Cache Invalidation & Stampede": ["TTL jitter", "request coalescing", "hot key", "negative caching"],
    "CDN & Edge": ["static vs dynamic", "cache keys", "purge", "origin shield"],
    "Sharding & Partitioning": ["shard key", "consistent hashing", "rebalancing", "hot shards"],
    "Replication & Failover": ["leader follower", "multi-leader conflicts", "quorum reads and writes", "promotion data loss"],
    "Consistency Models": ["strong vs eventual", "read-your-writes", "monotonic reads", "causal consistency"],
    "CAP & PACELC": ["partition behavior", "latency vs consistency", "what CP and AP really mean"],
    "Message Queues & Task Queues": ["at-least-once", "visibility timeout", "dead letter queue", "ordering", "backpressure"],
    "Event Streaming & Logs": ["Kafka partitions and consumer groups", "offset commits", "replay", "compaction"],
    "Idempotency & Delivery Guarantees": ["exactly-once myth", "idempotency keys", "deduplication window", "outbox pattern"],
    "Rate Limiting & Throttling": ["token bucket", "sliding window", "distributed counters", "fairness"],
    "API Gateway & Service Boundaries": ["gateway responsibilities", "BFF", "aggregation", "versioning at the edge"],
    "Monolith vs Microservices": ["when to split", "distributed monolith", "team topology", "data ownership"],
    "Distributed Transactions & Sagas": ["2PC cost", "saga compensation", "outbox", "eventual consistency in payments"],
    "Consensus, Leader Election & Coordination": ["Raft and Paxos at a high level", "quorum", "leases", "split brain", "ZooKeeper and etcd roles"],
    "Unique IDs, Time & Ordering": ["Snowflake IDs", "clock skew", "Lamport and vector clocks", "ULID and UUID v7"],
    "Storage Systems: Blob, File & Block": ["object storage", "chunking and dedup", "multipart upload", "erasure coding vs replication"],
    "Search & Indexing Systems": ["inverted index", "Elasticsearch sharding", "near-real-time indexing", "typeahead"],
    "Feeds, Fan-out & Real-time Delivery": ["fan-out on write vs read", "celebrity problem", "WebSockets vs polling vs SSE", "presence"],
    "Reliability: Timeouts, Retries & Circuit Breakers": ["retry storms", "exponential backoff with jitter", "bulkheads", "load shedding", "graceful degradation"],
    "Observability, SLOs & Incident Thinking": ["golden signals", "error budgets", "tracing", "alert fatigue"],
    "Multi-region & Disaster Recovery": ["active-active vs active-passive", "RPO and RTO", "data residency", "failover drills"],
    "Security & Abuse at Scale": ["authN at the edge", "DDoS basics", "multi-tenant isolation", "secrets"],
    "Classic Case Studies": ["URL shortener", "news feed", "chat system", "notification system", "ride matching", "payment system", "video streaming", "web crawler"],
  },
  sources: [
    "System Design Interview (Alex Xu) patterns",
    "Designing Data-Intensive Applications (patterns)",
    "ByteByteGo and High Scalability style write-ups",
    "Google SRE book",
    "engineering blogs of large companies (patterns only)",
    "Reddit r/ExperiencedDevs r/systemdesign r/cscareerquestions"
  ],
  avoid: [
    "asking the player to draw or write a full design",
    "architecture buzzword answers with no numbers",
    "one-true-architecture claims: always bind the answer to the stated limits"
  ],
};
