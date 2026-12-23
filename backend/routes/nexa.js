const express = require('express');
const { createHash, timingSafeEqual } = require('node:crypto');
const router = express.Router();

// Only the verifier for this private client is deployed. Override to rotate or disable.
const clientDigest = process.env.NEXA_CLIENT_SHA256 ?? '080d15c1bc2654c3cc8c1884c16f1ac645fdaf48130a3a37e23661111124a0ac';
const recent = [];
let busy = false;

function authorized(req) {
  const token = /^Bearer ([a-f0-9]{64})$/.exec(req.get('authorization') || '')?.[1];
  if (!token || !/^[a-f0-9]{64}$/.test(clientDigest)) return false;
  return timingSafeEqual(createHash('sha256').update(token).digest(), Buffer.from(clientDigest, 'hex'));
}

function config() {
  const model = process.env.AI_MODEL?.trim();
  const key = process.env.AI_API_KEY?.trim();
  if (!model) return null;
  try {
    const url = new URL(process.env.AI_BASE_URL || 'http://127.0.0.1:11434/v1');
    const local = ['localhost','127.0.0.1','[::1]'].includes(url.hostname);
    if (url.username || url.password || !['https:', 'http:'].includes(url.protocol)) return null;
    if (!local && (url.protocol !== 'https:' || !key)) return null;
    url.pathname = url.pathname.replace(/\/+$/, '') + '/chat/completions';
    return { url, model, key };
  } catch { return null; }
}

router.use((req, res, next) => {
  res.set('Cache-Control', 'no-store');
  if (!authorized(req)) return res.sendStatus(401);
  next();
});

router.get('/ready', (req, res) => res.sendStatus(config() ? 204 : 503));

router.post('/chat', async (req, res) => {
  const provider = config();
  if (!provider) return res.sendStatus(503);
  const {prompt, memory = '', turns = []} = req.body || {};
  if (typeof prompt !== 'string' || !prompt.trim() || prompt.length > 4000 ||
      typeof memory !== 'string' || memory.length > 6000 || !Array.isArray(turns) || turns.length > 20)
    return res.sendStatus(400);

  const messages = [{role:'system', content:'You are NEXA, my personal assistant. Be perceptive, concise and practical, with understated wit. Respect my preferences. You only see the supplied context. Never claim to have stored information or taken external actions.'}];
  if (memory) messages.push({role:'user',content:'My saved preferences and notes: '+memory});
  let remaining = 12000;
  for (const turn of turns) {
    if (typeof turn?.prompt !== 'string' || typeof turn.reply !== 'string') return res.sendStatus(400);
    remaining -= turn.prompt.length + turn.reply.length;
    if (remaining < 0) return res.sendStatus(400);
    messages.push({role:'user',content:turn.prompt},{role:'assistant',content:turn.reply});
  }
  messages.push({role:'user',content:prompt.trim()});
  const now = Date.now();
  while (recent.length && recent[0] <= now - 60000) recent.shift();
  if (busy || recent.length >= 10) return res.sendStatus(429);
  recent.push(now);
  busy = true;
  try {
    const headers = {'Content-Type':'application/json'};
    if (provider.key) headers.Authorization = 'Bearer ' + provider.key;
    const response = await fetch(provider.url, {
      method:'POST', headers, redirect:'error', signal:AbortSignal.timeout(60000),
      body:JSON.stringify({model:provider.model,messages,stream:false,max_tokens:1024}),
    });
    if (!response.ok) return res.sendStatus(response.status === 429 ? 429 : 502);
    const reply = (await response.json()).choices?.[0]?.message?.content;
    if (typeof reply !== 'string' || !reply.trim() || reply.length > 16000) return res.sendStatus(502);
    return res.json({reply:reply.trim()});
  } catch {
    return res.sendStatus(502);
  } finally {
    busy = false;
  }
});

module.exports = router;
