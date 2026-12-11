/**
 * SEGMENT SPEC: Database  (app segment id "database")
 *
 * Output: src/data/segments/parts/db-<tier>-<chunk>.json   one cell = 100 questions
 * Banks: ONE bank x 5 tiers x 100 = 500 questions (1 chunk of 100 per tier). No `language` field.
 * Cell ids look like db-easy-001 .. db-easy-100.
 * Read vault/03-questions/FORMAT.md first. This file only states what is specific to this segment.
 */
module.exports = {
  id: 'database',
  prefix: 'db',
  name: 'Database',
  file: 'src/data/segments/database.js',
  languages: null,
  perTier: 100,
  seconds: 60,
  code: {
    "technical": "required",
    "note": "Technical questions carry a SQL, schema, EXPLAIN output, transaction log or config snippet in `code` (lang \"sql\", \"text\" or \"json\"). Run SQL against SQLite or Postgres in the sandbox when a claim depends on behavior (pip install not needed for sqlite3; use `psql` only if installed). Say which engine the claim is true for (PostgreSQL, MySQL/InnoDB, SQLite, MongoDB) inside the question."
  },
  kindGuide: {
    "technical": "A query, schema, plan or transaction schedule plus a concrete behavior: wrong rows, a full scan, a lost update, a deadlock, an index that is not used.",
    "theoretical": "Why an isolation level allows an anomaly, why a normal form matters, B-Tree vs LSM, what ACID promises, CAP and replication guarantees.",
    "scenario": "A production incident or design debate: slow endpoint, migration under traffic, replica lag, hot partition, reporting query on the primary, ORM-generated SQL."
  },
  tierGuide: {
    "easy": "One clear flaw: missing index, SELECT *, NULL comparison, N+1.",
    "medium": "Two ideas interact: composite index order plus a range filter, join type plus statistics.",
    "hard": "A trade-off under limits: denormalize vs join, index write cost vs read gain, isolation level vs throughput.",
    "superhard": "Subtle behavior: MVCC visibility, phantom reads, gap locks, plan flips from stale statistics, deadlock ordering.",
    "killer": "Several designs look defensible; only the stated limits (QPS, data size, consistency need, engine) decide."
  },
  topics: {
    "B-Tree Indexes & Index Basics": ["Use The Index, Luke", "Postgres index docs", "why a leading wildcard LIKE skips the index"],
    "Composite Index Column Order": ["equality before range rule", "leftmost prefix", "index for WHERE a=? AND b>? ORDER BY c"],
    "Covering Indexes & Index-Only Scans": ["INCLUDE columns", "visibility map", "heap fetches"],
    "Selectivity, Cardinality & Statistics": ["stale ANALYZE", "skewed values", "estimated vs actual rows in EXPLAIN ANALYZE"],
    "Joins & Join Algorithms": ["nested loop vs hash vs merge join", "LeetCode Combine Two Tables", "join explosion from duplicate keys"],
    "Query Planning & EXPLAIN": ["reading EXPLAIN ANALYZE", "plan flips after a data growth", "seq scan being correct"],
    "N+1 Queries & ORM Pitfalls": ["lazy loading", "eager join explosion", "batching with IN lists"],
    "Pagination: OFFSET vs Keyset": ["deep OFFSET cost", "stable sort keys", "seek method"],
    "Aggregation, GROUP BY & HAVING": ["LeetCode Duplicate Emails", "Customers Who Never Order", "WHERE vs HAVING"],
    "Window Functions & Ranking": ["LeetCode Rank Scores", "Department Top Three Salaries", "Consecutive Numbers", "ROW_NUMBER vs RANK vs DENSE_RANK"],
    "Subqueries, CTEs & Set Operations": ["LeetCode Second Highest Salary", "correlated subquery cost", "CTE materialization", "UNION vs UNION ALL"],
    "NULL Semantics & Three-Valued Logic": ["NOT IN with NULL", "COUNT(col) vs COUNT(*)", "NULL in unique constraints"],
    "Normalization & Denormalization": ["1NF 2NF 3NF BCNF", "update anomalies", "reporting tables", "read-heavy denormalization"],
    "Keys, Constraints & Integrity": ["natural vs surrogate key", "UUID v4 vs v7 index locality", "foreign key cost", "CHECK constraints"],
    "Transactions & ACID": ["atomicity vs durability", "autocommit surprise", "transaction scope in app code"],
    "Isolation Levels & Anomalies": ["dirty, non-repeatable, phantom reads", "write skew", "lost update", "read committed vs repeatable read vs serializable"],
    "MVCC & Vacuum / Purge": ["snapshot visibility", "bloat", "long-running transactions blocking cleanup"],
    "Locking & Deadlocks": ["row vs table locks", "SELECT FOR UPDATE", "lock ordering", "gap and next-key locks", "SKIP LOCKED queues"],
    "WAL, Durability & Recovery": ["fsync", "checkpointing", "crash recovery", "point-in-time recovery"],
    "Storage Engines: B-Tree vs LSM": ["write amplification", "compaction", "read amplification", "RocksDB vs InnoDB"],
    "Replication & Replica Lag": ["read-your-writes", "async vs sync replication", "failover data loss", "reporting on replicas"],
    "Partitioning & Sharding": ["range vs hash partitioning", "hot partition", "shard key choice", "cross-shard joins"],
    "NoSQL Data Models": ["document vs key-value vs wide-column vs graph", "MongoDB embedding vs referencing", "DynamoDB partition key design", "Cassandra query-first modeling"],
    "Caching & Redis with Databases": ["cache aside", "stampede", "TTL and invalidation", "Redis data structures"],
    "Online Migrations & Schema Change": ["adding a NOT NULL column", "backfill in batches", "expand and contract", "lock-free index creation"],
    "Search, Time-Series & Analytics Stores": ["OLTP vs OLAP", "columnar storage", "inverted index", "time-series retention"],
  },
  sources: [
    "Use The Index, Luke",
    "CMU 15-445 database course notes",
    "Designing Data-Intensive Applications (patterns)",
    "PostgreSQL and MySQL docs",
    "LeetCode Database problems (patterns only)",
    "Reddit r/PostgreSQL r/SQL r/dataengineering r/ExperiencedDevs"
  ],
  avoid: [
    "asking the player to write SQL",
    "claims that are only true on one engine without saying which",
    "textbook definitions with no audit story"
  ],
};
