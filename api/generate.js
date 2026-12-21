/* Serverless route: POST /api/generate
   Generates a real character portrait from a text prompt via the configured
   image provider. Token and provider URL come from environment config and are
   never committed. Responses:
     200 { image: "data:image/png;base64,..." }  — real generated portrait
     429 { error: "quota_exhausted" }            — distinct quota signal
     502 { error: "generation_failed" }          — distinct failure signal
*/

const PROVIDER_URL = process.env.IMAGE_PROVIDER_URL || '';
const PROVIDER_TOKEN = process.env.IMAGE_API_TOKEN || '';
const MAX_PROMPT_CHARS = 4000;

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'method_not_allowed' });
  }
  if (!PROVIDER_URL || !PROVIDER_TOKEN) {
    return res.status(502).json({ error: 'generation_failed', detail: 'Image provider is not configured.' });
  }

  let prompt = '';
  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    prompt = typeof body.prompt === 'string' ? body.prompt : '';
  } catch (e) {
    return res.status(400).json({ error: 'bad_request' });
  }
  if (!prompt.trim()) {
    return res.status(400).json({ error: 'empty_prompt' });
  }
  if (prompt.length > MAX_PROMPT_CHARS) {
    prompt = prompt.slice(0, MAX_PROMPT_CHARS);
  }

  let upstream;
  try {
    upstream = await fetch(PROVIDER_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + PROVIDER_TOKEN
      },
      body: JSON.stringify({ prompt: prompt, response_format: 'b64_json', n: 1 })
    });
  } catch (e) {
    return res.status(502).json({ error: 'generation_failed' });
  }

  if (upstream.status === 429) {
    return res.status(429).json({ error: 'quota_exhausted' });
  }
  if (!upstream.ok) {
    return res.status(502).json({ error: 'generation_failed' });
  }

  let data;
  try {
    data = await upstream.json();
  } catch (e) {
    return res.status(502).json({ error: 'generation_failed' });
  }

  const b64 = data && data.data && data.data[0] && (data.data[0].b64_json || data.data[0].image_base64);
  if (!b64) {
    return res.status(502).json({ error: 'generation_failed' });
  }

  res.setHeader('Cache-Control', 'no-store');
  return res.status(200).json({ image: 'data:image/png;base64,' + b64 });
};
