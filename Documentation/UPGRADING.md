# Upgrading Guide

1. Stop all BedWars servers cleanly so SQLite WAL checkpoints and shutdown hooks complete.
2. Back up `plugins/BedWarsNexus/` and run a database backup (`/nexus backup` or `mysqldump`).
3. Replace `Nexus-Core.jar` and updated add-on JARs in `plugins/BedWarsNexus/addons/`.
4. Start the server — `SchemaMigrator` applies versioned transactional schema migrations automatically.
5. Verify with `/nexus status`, `/nexus diagnose`, and `/nexus addons`.
