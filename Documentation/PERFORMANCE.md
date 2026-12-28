# Performance Tuning Guide

- **Single consolidated generator scheduler**: `NexusCorePlugin` ticks all active matches via one 20-tick timer instead of spawning per-generator Bukkit tasks.
- **Async storage**: All SQL operations run on bounded `nexus-db-*` executors with HikariCP pooling. SQLite uses WAL mode with a safe single-writer pool.
- **Bounded Caffeine caching**: Player profiles are cached with bounded max-size and TTL expiration.
- **Thread safety**: `PaperWorldScanner` refuses to run off the main server thread.
- **Observability**: Monitor TPS, MSPT, heap usage, and SQL latency p95 via `/nexus performance`, `/nexus diagnose`, and `Nexus-Observability`.
