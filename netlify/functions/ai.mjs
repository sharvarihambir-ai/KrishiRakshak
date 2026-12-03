import Anthropic from '@anthropic-ai/sdk';

// Credentials are provided automatically by Netlify AI Gateway at runtime.
const anthropic = new Anthropic();

const mediaType = (b64) => {
  if (b64.startsWith('iVBOR')) return 'image/png';
  if (b64.startsWith('R0lGOD')) return 'image/gif';
  if (b64.startsWith('UklGR')) return 'image/webp';
  return 'image/jpeg';
};

export default async (req) => {
  if (req.method !== 'POST') return new Response('', { status: 405 });
  let b; try { b = await req.json(); } catch { return new Response('{"error":"bad"}', { status: 400 }); }
  const msgs = (b.messages || []).slice(-8).map(m => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: String(m.content).slice(0, 2000) }));
  if (!msgs.length || msgs[msgs.length - 1].role !== 'user') return new Response('{"error":"bad"}', { status: 400 });
  if (b.image) {
    const img = String(b.image);
    if (img.length > 2_500_000) return new Response('{"error":"big"}', { status: 413 });
    msgs[msgs.length - 1].content = [{ type: 'image', source: { type: 'base64', media_type: mediaType(img), data: img } }, { type: 'text', text: msgs[msgs.length - 1].content }];
  }
  try {
    const d = await anthropic.messages.create({ model: 'claude-sonnet-5-5', max_tokens: 600, messages: msgs });
    return new Response(JSON.stringify({ text: d.content.map(c => c.text || '').join('') }), { headers: { 'content-type': 'application/json' } });
  } catch (e) {
    console.error('AI request failed', e?.status, e?.message);
    return new Response('{"error":"upstream"}', { status: 502 });
  }
};

export const config = { path: '/api/ai' };
