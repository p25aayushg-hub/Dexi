// Netlify Function: answers every request to /api/* with the Dexi backend.
// Data is kept in Netlify Blobs (a key-value store that comes with every Netlify site, no setup).
import { getStore } from '@netlify/blobs';
import { handle } from '../../backend/api.mjs';

// The store is opened on first use, so a missing Blobs set-up shows up as a clear error
function blobStore() {
  let s = null;
  const open = () => (s ||= getStore({ name: 'dexi', consistency: 'strong' }));
  return {
    get: key => open().get(key, { type: 'json' }),
    set: (key, value) => open().setJSON(key, value),
    del: key => open().delete(key),
  };
}

export default async req => handle(req, blobStore());

export const config = { path: '/api/*' };
