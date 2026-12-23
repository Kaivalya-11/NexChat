const express = require('express');
const mongoose = require('mongoose');
const { authMiddleware } = require('../middleware/auth');
const router = express.Router();

const Assistant = mongoose.model('AssistantState', new mongoose.Schema({
  _id: mongoose.Schema.Types.ObjectId,
  memory: { type: String, default: '' },
  turns: [{ _id: false, prompt: String, reply: String }],
  revision: { type: Number, default: 0 },
}));

function provider() {
  const model = process.env.AI_MODEL?.trim();
  if (!model) return null;
  try {
    const base = new URL(process.env.AI_BASE_URL || 'http://127.0.0.1:11434/v1');
    const local = ['localhost', '127.0.0.1', '[::1]'].includes(base.hostname);
    if (!local && (base.protocol !== 'https:' || !process.env.AI_API_KEY)) return null;
    if (!['http:', 'https:'].includes(base.protocol) || base.username || base.password) return null;
    base.pathname = base.pathname.replace(/\/+$/, '') + '/chat/completions';
    return { url: base, model };
  } catch { return null; }
}

function view(state) {
  const config = provider();
  return {
    provider: config?.url.hostname || null,
    model: config?.model || null,
    memory: state?.memory || '',
    turns: state?.turns || [],
  };
}

router.use(authMiddleware, (req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});
router.get('/', async (req, res) => res.json(view(await Assistant.findById(req.user.id).lean())));

router.put('/memory', async (req, res) => {
  const memory = req.body?.memory;
  if (typeof memory !== 'string' || memory.length > 1500)
    return res.status(400).json({ error: 'Use up to 1,500 characters for memory.' });
  const state = await Assistant.findByIdAndUpdate(req.user.id,
    { $set: { memory: memory.trim() }, $inc: { revision: 1 } }, { upsert: true, returnDocument: 'after' });
  res.json(view(state));
});

router.delete('/', async (req, res) => {
  const state = await Assistant.findByIdAndUpdate(req.user.id,
    { $set: { turns: [] }, $inc: { revision: 1 } }, { upsert: true, returnDocument: 'after' });
  res.json(view(state));
});

// Limit concurrent generations and bound the number of requests per account.
const usage = new Map();
router.post('/', async (req, res) => {
  const id = String(req.user.id);
  const prompt = req.body?.prompt;
  if (typeof prompt !== 'string' || !prompt.trim() || prompt.length > 4000)
    return res.status(400).json({ error: 'Enter a message of up to 4,000 characters.' });
  const config = provider();
  if (!config) return res.status(503).json({ error: 'No AI model is configured.' });
  if (!usage.has(id)) {
    const window = { count: 0, busy: false, expired: false };
    usage.set(id, window);
    setTimeout(() => {
      window.expired = true;
      if (!window.busy) usage.delete(id);
    }, 60000).unref();
  }
  const entry = usage.get(id);
  if (entry.busy || entry.count >= 10)
    return res.status(429).json({ error: 'Please wait before sending another message.' });
  entry.busy = true;
  entry.count++;
  try {
    const state = await Assistant.findByIdAndUpdate(id, { $setOnInsert: { revision: 0 } },
      { upsert: true, returnDocument: 'after' }).lean();
    const messages = [{ role: 'system', content:
      'You are NEXA, a personal assistant. Give practical answers in plain text. You cannot access other chats, set reminders or take external actions. Never claim you have done so.' }];
    if (state.memory) messages.push({ role: 'user', content: 'My saved preferences: ' + state.memory });
    const recent = [];
    let remaining = 12000;
    for (const turn of [...state.turns].reverse()) {
      remaining -= turn.prompt.length + turn.reply.length;
      if (remaining < 0) break;
      recent.unshift({ role: 'user', content: turn.prompt }, { role: 'assistant', content: turn.reply });
    }
    messages.push(...recent, { role: 'user', content: prompt.trim() });
    const headers = { 'Content-Type': 'application/json' };
    if (process.env.AI_API_KEY) headers.Authorization = 'Bearer ' + process.env.AI_API_KEY;
    let reply;
    try {
      const response = await fetch(config.url, {
        method: 'POST', headers, redirect: 'error', signal: AbortSignal.timeout(60000),
        body: JSON.stringify({ model: config.model, messages, stream: false, max_tokens: 1024 }),
      });
      if (!response.ok) throw Error();
      reply = (await response.json()).choices?.[0]?.message?.content?.trim();
      if (!reply || reply.length > 16000) throw Error();
    } catch {
      return res.status(502).json({ error: 'The model did not respond. Check the server connection and try again.' });
    }
    const updated = await Assistant.findOneAndUpdate({ _id: id, revision: state.revision },
      { $inc: { revision: 1 }, $push: { turns: { $each: [{ prompt: prompt.trim(), reply }], $slice: -20 } } },
      { returnDocument: 'after' });
    if (!updated) return res.status(409).json({ error: 'Your assistant changed on another device. Reopen it to refresh.' });
    res.json(view(updated));
  } finally {
    entry.busy = false;
    if (entry.expired) usage.delete(id);
  }
});
module.exports = router;
