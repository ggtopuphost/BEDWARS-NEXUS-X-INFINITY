# BEDWARS NEXUS X — INFINITY

Production-oriented, modular Minecraft BedWars ecosystem targeting **Minecraft Java Edition 26.2**, **Paper API `26.2.build.135-stable`**, **Velocity API `4.4.1`**, **Adventure `5.2.0`**, and **Java 25**.

## Architecture Highlights

- **Strict Core Independence**: `nexus-core` never depends on any optional add-on. Verified automatically by `./gradlew verifyModuleDependencies`.
- **8-Phase Lifecycle**: `BOOTSTRAP → DEPENDENCY_VALIDATION → STORAGE_INITIALIZATION → API_INITIALIZATION → CORE_SERVICES → ADDON_DISCOVERY → ADDON_INITIALIZATION → READY`.
- **24 Independent Add-on JARs**: Isolated `URLClassLoader`, `nexus-addon.yml` descriptor, topological dependency resolution (Kahn's algorithm), cycle detection, and failure isolation.
- **Hybrid Autonomous Arena Intelligence**: Structural heuristics + configurable block signatures + entity metadata tags + admin `[NEXUS]` markers. Ambiguous team ownership is flagged for manual review rather than silently guessed.
- **Storage**: SQLite (WAL), MySQL, MariaDB via HikariCP, versioned transactional schema migrations (v1–v3), idempotency-key economy ledger, audit logs, backups, and optional Redis pub/sub.
- **Localization**: Adventure MiniMessage with English (`en`) and Bengali (`bn`) bundles.
- **Web Control Center**: TypeScript/React/Vite SPA + authenticated Node.js API server (scrypt hashing, HMAC sessions, CSRF, rate limiting, RBAC, audit logs, SSE updates, Docker).
- **Verified Honesty**: See [`documentation/TROUBLESHOOTING.md`](documentation/TROUBLESHOOTING.md) for current limitations (e.g., Folia region-threading is NOT advertised until live-tested; live world block-reset rollback hooks into `WorldManagerAddon` snapshots).

## Quick Build & Package

```bash
chmod +x gradlew scripts/*.sh
./scripts/package.sh
```

Outputs land in `dist/`, including `Nexus-Core.jar`, `Nexus-Intelligence.jar`, `Nexus-Velocity.jar`, `Nexus-CLI.jar`, all 24 JARs under `dist/Nexus-Addons/`, `dist/WebDashboard/`, `dist/Documentation/`, `dist/Config-Templates/`, `dist/Checksums/SHA256SUMS.txt`, and `dist/BEDWARS-NEXUS-INFINITY.zip`.

## Documentation Index

All guides live in [`documentation/`](documentation/), including `INSTALLATION.md`, `QUICK-START.md`, `ADMIN-GUIDE.md`, `ARENA-SETUP.md`, `AUTOMATIC-DETECTION.md`, `ADDON-DEVELOPMENT.md`, `API-REFERENCE.md`, `CONFIGURATION.md`, `DATABASE.md`, `VELOCITY-SETUP.md`, `WEB-DASHBOARD.md`, `PERFORMANCE.md`, `TROUBLESHOOTING.md`, and `UPGRADING.md`.
