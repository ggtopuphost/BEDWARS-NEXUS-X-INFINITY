# Web Control Center

A standalone TypeScript/React/Vite dashboard + hardened Node.js API server implementing all 18 administrative views.

## Deployment with Docker
```bash
cd web-dashboard
export NEXUS_ADMIN_USER=admin
export NEXUS_ADMIN_PASSWORD="change-this-strong-password"
export NEXUS_SESSION_SECRET="$(openssl rand -hex 32)"
docker compose up --build -d
```

## Security Controls
- Salted `scrypt` password hashing with constant-time verification.
- HMAC-SHA256 signed Bearer session tokens.
- CSRF token validation (`X-CSRF-Token`) on all mutating endpoints.
- IP-based rate limiting and RBAC (`OWNER`, `ADMIN`, `MODERATOR`, `VIEWER`).
- Append-only audit log stream via Server-Sent Events (`/api/events`).
- No hardcoded passwords or public unauthenticated console.
