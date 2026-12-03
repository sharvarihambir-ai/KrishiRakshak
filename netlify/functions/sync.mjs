import { getStore } from '@netlify/blobs';
export default async (req) => {
  const c = new URL(req.url).searchParams.get('code') || '';
  if (!/^[A-Za-z0-9_-]{6,40}$/.test(c)) return new Response('{"error":"bad code"}', { status: 400 });
  const s = getStore('farmers');
  if (req.method === 'PUT') { const t = await req.text(); if (t.length > 400000) return new Response('{"error":"too big"}', { status: 413 }); await s.set(c, t); return new Response('{"ok":true}'); }
  return new Response((await s.get(c)) || '{}', { headers: { 'content-type': 'application/json' } });
};
export const config = { path: '/api/sync' };
