// Dexi backend: accounts, sessions and saved progress.
// One handler for every /api/* request. It runs on Netlify Functions (storage: Netlify Blobs)
// and locally with `node backend/local-server.mjs` (storage: JSON files in ./data).
//
// Endpoints (all JSON):
//   GET    /api/health                  -> { ok, dexi, time }
//   POST   /api/signup   {username, password}  -> { token, username, state:null }
//   POST   /api/login    {username, password}  -> { token, username, state, updatedAt }
//   POST   /api/logout                  (Bearer token)
//   GET    /api/me                      (Bearer token) -> { username, createdAt }
//   GET    /api/state                   (Bearer token) -> { state, updatedAt }
//   PUT    /api/state    {state}        (Bearer token) -> { ok, updatedAt }
//   DELETE /api/account  {password}     (Bearer token) -> { ok }
//   GET    /api/stats                   -> { users }  (a count only, nothing personal)
//
// A store is any object with: get(key) -> object|null, set(key, object), del(key).
import { scrypt as _scrypt, randomBytes, timingSafeEqual, createHash } from 'node:crypto';
import { promisify } from 'node:util';
const scrypt = promisify(_scrypt);

const SESSION_DAYS = 30;
const MAX_STATE_BYTES = 300_000;
const USERNAME_RE = /^[a-z0-9][a-z0-9_.-]{2,23}$/;
const LOCK_AFTER = 8, LOCK_MINUTES = 10;

const json = (status, body) => new Response(JSON.stringify(body), {
  status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
});
const fail = (status, code, msg) => json(status, { error: msg, code });

const normUser = u => String(u || '').trim().toLowerCase();
// Keys never contain the raw token: sessions are stored under a hash of it
const tokenKey = t => 'session/' + createHash('sha256').update(String(t)).digest('hex');

async function hashPassword(password, salt = randomBytes(16)) {
  const hash = await scrypt(String(password), salt, 64, { N: 16384, r: 8, p: 1 });
  return { salt: salt.toString('base64'), hash: hash.toString('base64') };
}
async function checkPassword(password, rec) {
  const { hash } = await hashPassword(password, Buffer.from(rec.salt, 'base64'));
  const a = Buffer.from(hash, 'base64'), b = Buffer.from(rec.hash, 'base64');
  return a.length === b.length && timingSafeEqual(a, b);
}
async function newSession(store, username) {
  const token = randomBytes(32).toString('base64url');
  await store.set(tokenKey(token), { u: username, exp: Date.now() + SESSION_DAYS * 864e5 });
  return token;
}
async function sessionUser(store, req) {
  const m = /^Bearer\s+(.+)$/i.exec(req.headers.get('authorization') || '');
  if (!m) return null;
  const s = await store.get(tokenKey(m[1]));
  if (!s || s.exp < Date.now()) return null;
  return { username: s.u, token: m[1] };
}
async function readBody(req) {
  const text = await req.text();
  if (text.length > MAX_STATE_BYTES + 2000) throw Object.assign(new Error('too large'), { status: 413 });
  try { return text ? JSON.parse(text) : {}; } catch { throw Object.assign(new Error('bad json'), { status: 400 }); }
}

export async function handle(req, store) {
  const url = new URL(req.url);
  const path = url.pathname.replace(/^.*\/api\//, '').replace(/\/+$/, '');
  const method = req.method.toUpperCase();
  try {
    if (path === 'health') {
      // only report "ready" when the database answers, otherwise the app falls back to browser-only mode
      try { await store.get('meta/stats'); } catch { return json(503, { ok: false, dexi: true, error: 'Storage is not available.' }); }
      return json(200, { ok: true, dexi: true, time: new Date().toISOString() });
    }

    if (path === 'stats' && method === 'GET') {
      const st = (await store.get('meta/stats')) || { users: 0 };
      return json(200, { users: st.users || 0 });
    }

    if ((path === 'signup' || path === 'login') && method === 'POST') {
      const body = await readBody(req);
      const username = normUser(body.username), password = String(body.password || '');
      if (!USERNAME_RE.test(username)) return fail(400, 'bad_username', 'Username: 3–24 letters, numbers, dots, dashes or underscores.');
      if (password.length < 6 || password.length > 200) return fail(400, 'bad_password', 'Password: at least 6 characters.');
      const userKey = 'user/' + username;

      if (path === 'signup') {
        if (await store.get(userKey)) return fail(409, 'taken', 'This username is already taken.');
        const pw = await hashPassword(password);
        await store.set(userKey, { username, ...pw, createdAt: new Date().toISOString() });
        const st = (await store.get('meta/stats')) || { users: 0 };
        await store.set('meta/stats', { users: (st.users || 0) + 1 });
        const token = await newSession(store, username);
        return json(201, { token, username, state: null });
      }

      // login, with a simple lock after repeated wrong passwords
      const lockKey = 'lock/' + username;
      const lock = (await store.get(lockKey)) || { n: 0, t: 0 };
      if (lock.n >= LOCK_AFTER && Date.now() - lock.t < LOCK_MINUTES * 60e3)
        return fail(429, 'locked', `Too many wrong passwords. Try again in ${LOCK_MINUTES} minutes.`);
      const rec = await store.get(userKey);
      if (!rec || !(await checkPassword(password, rec))) {
        await store.set(lockKey, { n: lock.n >= LOCK_AFTER ? 1 : lock.n + 1, t: Date.now() });
        return fail(401, 'wrong', 'Username or password is wrong.');
      }
      if (lock.n) await store.del(lockKey);
      const token = await newSession(store, username);
      const saved = await store.get('state/' + username);
      return json(200, { token, username, state: saved ? saved.state : null, updatedAt: saved ? saved.updatedAt : null });
    }

    // everything below needs a valid session
    const me = await sessionUser(store, req);
    if (!me) return fail(401, 'no_session', 'Please log in again.');

    if (path === 'logout' && method === 'POST') { await store.del(tokenKey(me.token)); return json(200, { ok: true }); }

    if (path === 'me' && method === 'GET') {
      const rec = await store.get('user/' + me.username);
      return json(200, { username: me.username, createdAt: rec && rec.createdAt });
    }

    if (path === 'state' && method === 'GET') {
      const saved = await store.get('state/' + me.username);
      return json(200, { state: saved ? saved.state : null, updatedAt: saved ? saved.updatedAt : null });
    }

    if (path === 'state' && method === 'PUT') {
      const body = await readBody(req);
      if (!body || typeof body.state !== 'object' || Array.isArray(body.state) || body.state === null) return fail(400, 'bad_state', 'State must be an object.');
      if (JSON.stringify(body.state).length > MAX_STATE_BYTES) return fail(413, 'too_large', 'Saved data is too large.');
      const updatedAt = new Date().toISOString();
      await store.set('state/' + me.username, { state: body.state, updatedAt });
      return json(200, { ok: true, updatedAt });
    }

    if (path === 'account' && method === 'DELETE') {
      const body = await readBody(req);
      const rec = await store.get('user/' + me.username);
      if (!rec || !(await checkPassword(String(body.password || ''), rec))) return fail(401, 'wrong', 'Password is wrong.');
      await store.del('state/' + me.username);
      await store.del('user/' + me.username);
      await store.del(tokenKey(me.token));
      const st = (await store.get('meta/stats')) || { users: 1 };
      await store.set('meta/stats', { users: Math.max(0, (st.users || 1) - 1) });
      return json(200, { ok: true });
    }

    return fail(404, 'not_found', 'Unknown endpoint.');
  } catch (e) {
    return fail(e.status || 500, 'error', e.status ? e.message : 'Server error.');
  }
}
