# Security Policy

## Reporting a Vulnerability
Do not open public issues for security vulnerabilities. Report privately to your deployment's security contact with reproduction steps, affected module, and Paper/Java versions.

## Hardening Controls
- **No hardcoded credentials**: Database, Redis, HMAC bridge, and Web Dashboard secrets use environment variables (`${NEXUS_DB_PASSWORD}`, `${NEXUS_HMAC_SECRET}`, `NEXUS_ADMIN_PASSWORD`, `NEXUS_SESSION_SECRET`).
- **Password hashing**: `PasswordHasher` uses salted `PBKDF2WithHmacSHA256` (120,000 iterations); Web Dashboard uses salted `crypto.scryptSync` with constant-time comparison.
- **Inter-server auth**: HMAC-SHA256 signed envelopes verified in constant time via `MessageDigest.isEqual`.
- **SQL safety**: All queries use prepared statements and allow-listed sort columns.
- **Anti-exploit philosophy**: Signals are evidence-logged for admin review. No automatic ban/punishment from a single uncertain heuristic.
- **Web Dashboard**: All `/api/*` endpoints (except `/api/health` and `/api/auth/login`) require authenticated HMAC-signed Bearer sessions, CSRF header validation on state-changing methods, RBAC checks, and IP rate limiting.
