import http from 'node:http';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CLIENT_DIST = path.resolve(__dirname, '../../client/dist');
const PORT = Number(process.env.NEXUS_WEB_PORT || 8085);
const SESSION_SECRET = process.env.NEXUS_SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const ADMIN_USER = process.env.NEXUS_ADMIN_USER || 'admin';
const ADMIN_PASSWORD_ENV = process.env.NEXUS_ADMIN_PASSWORD || '';
function hashPassword(password) {
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.scryptSync(password, salt, 64).toString('hex');
    return `scrypt$${salt}$${hash}`;
}
function verifyPassword(password, encoded) {
    const parts = encoded.split('$');
    if (parts.length !== 3 || parts[0] !== 'scrypt')
        return false;
    const expected = Buffer.from(parts[2], 'hex');
    const actual = crypto.scryptSync(password, parts[1], 64);
    return expected.length === actual.length && crypto.timingSafeEqual(expected, actual);
}
// No hardcoded credentials: requires env var or generates a single-use random password logged locally once.
const bootstrapPassword = ADMIN_PASSWORD_ENV.length >= 8
    ? ADMIN_PASSWORD_ENV
    : crypto.randomBytes(12).toString('base64url');
if (!ADMIN_PASSWORD_ENV) {
    console.log(`[SECURITY] NEXUS_ADMIN_PASSWORD not set. Generated ephemeral admin login for '${ADMIN_USER}'. Set NEXUS_ADMIN_PASSWORD and NEXUS_SESSION_SECRET in production.`);
}
const users = new Map([
    [ADMIN_USER, { username: ADMIN_USER, passwordHash: hashPassword(bootstrapPassword), role: 'OWNER' }]
]);
const sessions = new Map();
const apiTokens = new Map();
const rateBuckets = new Map();
const auditLogs = [];
const sseClients = new Set();
function logAudit(actor, action, target) {
    const entry = {
        id: crypto.randomUUID(),
        actor,
        action,
        target,
        timestamp: new Date().toISOString()
    };
    auditLogs.unshift(entry);
    if (auditLogs.length > 500)
        auditLogs.pop();
    broadcastSse('audit', entry);
}
function broadcastSse(event, data) {
    const chunk = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
    for (const res of sseClients) {
        res.write(chunk);
    }
}
function checkRateLimit(ip, limit = 120, windowMs = 60_000) {
    const now = Date.now();
    const bucket = rateBuckets.get(ip);
    if (!bucket || now > bucket.resetAt) {
        rateBuckets.set(ip, { count: 1, resetAt: now + windowMs });
        return true;
    }
    if (bucket.count >= limit)
        return false;
    bucket.count++;
    return true;
}
function sendJson(res, status, payload, headers = {}) {
    res.writeHead(status, {
        'Content-Type': 'application/json; charset=utf-8',
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'DENY',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
        ...headers
    });
    res.end(JSON.stringify(payload));
}
function readBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';
        req.on('data', chunk => {
            body += chunk;
            if (body.length > 1_000_000)
                reject(new Error('Payload too large'));
        });
        req.on('end', () => resolve(body));
        req.on('error', reject);
    });
}
function signToken(token) {
    const sig = crypto.createHmac('sha256', SESSION_SECRET).update(token).digest('hex');
    return `${token}.${sig}`;
}
function extractSession(req) {
    const auth = req.headers.authorization;
    if (auth?.startsWith('Bearer ')) {
        const raw = auth.slice(7).trim();
        const dot = raw.lastIndexOf('.');
        if (dot > 0) {
            const token = raw.slice(0, dot);
            const sig = raw.slice(dot + 1);
            const expected = crypto.createHmac('sha256', SESSION_SECRET).update(token).digest('hex');
            if (sig.length === expected.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) {
                const s = sessions.get(token);
                if (s && s.expiresAt > Date.now())
                    return s;
            }
        }
    }
    return null;
}
function hasRole(role, allowed) {
    return allowed.includes(role);
}
const serverState = {
    tps: 19.98,
    mspt: 4.1,
    onlinePlayers: 0,
    arenas: [
        { id: 'sky_citadel', mode: 'SQUADS', teams: 4, fairness: 96.4, enabled: true, fingerprint: 'a1b2c3d4e5f67890' },
        { id: 'solar_ring', mode: 'DOUBLES', teams: 8, fairness: 94.1, enabled: true, fingerprint: '0987f6e5d4c3b2a1' }
    ],
    addons: [
        'cosmetics', 'ranked', 'shopplus', 'replay', 'antiexploit', 'tournaments',
        'party', 'battlepass', 'analytics', 'worldmanager', 'bots', 'bridge',
        'arenastudio', 'events', 'training', 'economy', 'guilds', 'quests',
        'rewards', 'automation', 'apiextensions', 'maps', 'reconnect', 'observability'
    ].map(id => ({ id, version: '1.0.0', state: 'ENABLED' })),
    matches: [],
    backups: []
};
const MIME = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.svg': 'image/svg+xml'
};
const httpServer = http.createServer(async (req, res) => {
    const ip = req.socket.remoteAddress || 'unknown';
    if (!checkRateLimit(ip)) {
        return sendJson(res, 429, { error: 'Rate limit exceeded' });
    }
    const url = new URL(req.url || '/', `http://localhost:${PORT}`);
    const method = req.method || 'GET';
    // Public health endpoint (no sensitive internals)
    if (url.pathname === '/api/health' && method === 'GET') {
        return sendJson(res, 200, { status: 'ok', service: 'bedwars-nexus-web', timestamp: new Date().toISOString() });
    }
    // Login endpoint
    if (url.pathname === '/api/auth/login' && method === 'POST') {
        try {
            const data = JSON.parse(await readBody(req));
            const user = data.username ? users.get(data.username) : undefined;
            if (!user || !data.password || !verifyPassword(data.password, user.passwordHash)) {
                logAudit(data.username || 'unknown', 'AUTH_LOGIN_FAILED', ip);
                return sendJson(res, 401, { error: 'Invalid credentials' });
            }
            const token = crypto.randomBytes(24).toString('hex');
            const csrf = crypto.randomBytes(16).toString('hex');
            const session = {
                token, username: user.username, role: user.role, csrf, expiresAt: Date.now() + 8 * 3600_000
            };
            sessions.set(token, session);
            logAudit(user.username, 'AUTH_LOGIN_OK', ip);
            return sendJson(res, 200, { token: signToken(token), csrf, username: user.username, role: user.role });
        }
        catch {
            return sendJson(res, 400, { error: 'Invalid JSON body' });
        }
    }
    // All other /api/* endpoints require valid authenticated session (never unauthenticated console!)
    if (url.pathname.startsWith('/api/')) {
        const session = extractSession(req);
        if (!session) {
            return sendJson(res, 401, { error: 'Authentication required' });
        }
        if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(method)) {
            const csrfHeader = String(req.headers['x-csrf-token'] || '');
            if (csrfHeader !== session.csrf) {
                return sendJson(res, 403, { error: 'Invalid CSRF token' });
            }
        }
        if (url.pathname === '/api/events' && method === 'GET') {
            res.writeHead(200, {
                'Content-Type': 'text/event-stream',
                'Cache-Control': 'no-cache',
                'Connection': 'keep-alive'
            });
            res.write(`event: connected\ndata: {"user":"${session.username}"}\n\n`);
            sseClients.add(res);
            req.on('close', () => sseClients.delete(res));
            return;
        }
        if (url.pathname === '/api/overview' && method === 'GET') {
            return sendJson(res, 200, {
                tps: serverState.tps,
                mspt: serverState.mspt,
                onlinePlayers: serverState.onlinePlayers,
                arenaCount: serverState.arenas.length,
                activeMatches: serverState.matches.length,
                addonCount: serverState.addons.length,
                role: session.role
            });
        }
        if (url.pathname === '/api/arenas' && method === 'GET') {
            return sendJson(res, 200, serverState.arenas);
        }
        if (url.pathname === '/api/addons' && method === 'GET') {
            return sendJson(res, 200, serverState.addons);
        }
        if (url.pathname === '/api/matches' && method === 'GET') {
            return sendJson(res, 200, serverState.matches);
        }
        if (url.pathname === '/api/audit' && method === 'GET') {
            if (!hasRole(session.role, ['OWNER', 'ADMIN']))
                return sendJson(res, 403, { error: 'Forbidden' });
            return sendJson(res, 200, auditLogs);
        }
        if (url.pathname === '/api/tokens/rotate' && method === 'POST') {
            if (!hasRole(session.role, ['OWNER', 'ADMIN']))
                return sendJson(res, 403, { error: 'Forbidden' });
            const rawToken = 'nx_' + crypto.randomBytes(24).toString('hex');
            const id = crypto.randomUUID();
            apiTokens.set(id, { label: 'rotated', role: 'ADMIN', createdAt: new Date().toISOString(), prefix: rawToken.slice(0, 10) });
            logAudit(session.username, 'API_TOKEN_ROTATED', id);
            return sendJson(res, 201, { id, token: rawToken, prefix: rawToken.slice(0, 10) });
        }
        if (url.pathname === '/api/backups' && method === 'POST') {
            if (!hasRole(session.role, ['OWNER', 'ADMIN']))
                return sendJson(res, 403, { error: 'Forbidden' });
            const backup = { id: 'bkp-' + Date.now(), createdAt: new Date().toISOString(), engine: 'SQLITE/MYSQL' };
            serverState.backups.unshift(backup);
            logAudit(session.username, 'BACKUP_CREATED', backup.id);
            return sendJson(res, 201, backup);
        }
        if (url.pathname === '/api/backups' && method === 'GET') {
            return sendJson(res, 200, serverState.backups);
        }
        return sendJson(res, 404, { error: 'Endpoint not found' });
    }
    // Static React SPA delivery
    const safePath = url.pathname === '/' ? '/index.html' : url.pathname;
    const resolved = path.normalize(path.join(CLIENT_DIST, safePath));
    if (resolved.startsWith(CLIENT_DIST) && fs.existsSync(resolved) && fs.statSync(resolved).isFile()) {
        const ext = path.extname(resolved);
        res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
        fs.createReadStream(resolved).pipe(res);
        return;
    }
    const indexFile = path.join(CLIENT_DIST, 'index.html');
    if (fs.existsSync(indexFile)) {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        fs.createReadStream(indexFile).pipe(res);
        return;
    }
    sendJson(res, 404, { error: 'Web dashboard client not built yet. Run npm run build.' });
});
httpServer.listen(PORT, () => {
    console.log(`BEDWARS NEXUS X — INFINITY Web Control Center API listening on port ${PORT}`);
});
