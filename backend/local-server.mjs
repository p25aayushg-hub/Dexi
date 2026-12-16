// Run the whole site with its backend on your own computer:
//   node backend/local-server.mjs        (Node 18 or newer, no install needed)
// Then open http://localhost:8080. Data is saved as JSON files in ./data
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { join, extname, resolve, sep } from 'node:path';
import { createHash } from 'node:crypto';
import { handle } from './api.mjs';

const ROOT = resolve(new URL('..', import.meta.url).pathname);
const DATA = join(ROOT, 'data');
const PORT = Number(process.env.PORT) || 8080;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };

// file store: one JSON file per key
const file = key => join(DATA, createHash('sha256').update(key).digest('hex') + '.json');
const store = {
  async get(key) { try { return JSON.parse(await readFile(file(key), 'utf8')); } catch { return null; } },
  async set(key, value) { await mkdir(DATA, { recursive: true }); await writeFile(file(key), JSON.stringify(value)); },
  async del(key) { await rm(file(key), { force: true }); },
};

createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  if (url.pathname.startsWith('/api/')) {
    const chunks = []; for await (const c of req) chunks.push(c);
    const body = Buffer.concat(chunks);
    const r = await handle(new Request(url, { method: req.method, headers: req.headers, body: ['GET', 'HEAD'].includes(req.method) ? undefined : body }), store);
    res.writeHead(r.status, Object.fromEntries(r.headers)); res.end(Buffer.from(await r.arrayBuffer())); return;
  }
  let p = decodeURIComponent(url.pathname); if (p.endsWith('/')) p += 'index.html';
  const f = resolve(join(ROOT, p));
  if (!f.startsWith(ROOT + sep) || /[\\/](data|backend|netlify|tools|node_modules)[\\/]/.test(f.slice(ROOT.length))) { res.writeHead(404); res.end('Not found'); return; }
  try { const buf = await readFile(f); res.writeHead(200, { 'content-type': TYPES[extname(f)] || 'application/octet-stream' }); res.end(buf); }
  catch { res.writeHead(404); res.end('Not found'); }
}).listen(PORT, () => console.log(`Dexi runs on http://localhost:${PORT}  (data in ${DATA})`));
