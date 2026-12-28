# Database Guide

## Supported Engines
- **SQLite** (default standalone mode, WAL journal, single-writer HikariCP pool)
- **MySQL** (`com.mysql:mysql-connector-j:9.7.0`)
- **MariaDB** (`org.mariadb.jdbc:mariadb-java-client:3.5.11`)
- **Optional Redis** (`redis.clients:jedis:8.1.0`) for caching and pub/sub

## Schema Migrations (`SchemaMigrator`)
- **v1**: `nexus_players`, `nexus_matches`, `nexus_audit_logs`
- **v2**: `nexus_economy_ledger` (unique `idempotency_key`), `nexus_match_participants`
- **v3**: `nexus_kv_store`, `nexus_antiexploit_signals`

## Backups
Run `/nexus backup` to trigger a consistent SQLite `VACUUM INTO` snapshot or JSON logical export for MySQL/MariaDB.
