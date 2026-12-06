// Weather Intel voice relay: turns app text into speech with ElevenLabs "Jessica".
// The ElevenLabs key lives ONLY here, as an encrypted Cloudflare secret named ELEVENLABS_API_KEY.
// Optional variables: VOICE_ID (default Jessica), MODEL_ID, ALLOWED_ORIGINS (comma list).
export default {
  async fetch(req, env) {
    const allowed = (env.ALLOWED_ORIGINS || 'https://nlaps33.github.io').split(',').map(s => s.trim());
    const origin = req.headers.get('Origin') || '';
    const cors = {
      'Access-Control-Allow-Origin': allowed.includes(origin) ? origin : allowed[0],
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'content-type',
      'Vary': 'Origin'
    };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method === 'GET') return new Response('Weather Intel voice relay is running.', { headers: cors });
    if (req.method !== 'POST' || !allowed.includes(origin)) return new Response('Forbidden', { status: 403, headers: cors });
    if (!env.ELEVENLABS_API_KEY) return new Response('Missing ELEVENLABS_API_KEY secret', { status: 500, headers: cors });
    let text = '';
    try { text = String((await req.json()).text || '').trim().slice(0, 900); } catch (e) {}
    if (!text) return new Response('No text', { status: 400, headers: cors });
    const voice = env.VOICE_ID || 'cgSgspJ2msm6clMCkdW9'; // ElevenLabs "Jessica"
    const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}?output_format=mp3_44100_64`, {
      method: 'POST',
      headers: { 'xi-api-key': env.ELEVENLABS_API_KEY, 'content-type': 'application/json', 'accept': 'audio/mpeg' },
      body: JSON.stringify({ text, model_id: env.MODEL_ID || 'eleven_flash_v2_5' })
    });
    if (!r.ok) return new Response('Voice service error ' + r.status, { status: 502, headers: cors });
    return new Response(r.body, { headers: { ...cors, 'content-type': 'audio/mpeg', 'cache-control': 'no-store' } });
  }
};
