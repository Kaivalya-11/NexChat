const router = require('express').Router();
const { randomInt, randomUUID, createHash } = require('node:crypto');
const bcrypt = require('bcryptjs');
const store = require('../store');
const { isEmail, sendEmail } = require('../welcomeEmail');
const { createRateLimiter } = require('../middleware/rateLimiter');

const limit = createRateLimiter({ windowMs: 600000, max: 12 });
const digest = (nonce, code) => createHash('sha256').update(nonce + code).digest('hex');

async function issueCode(username) {
  const code = String(randomInt(100000000)).padStart(8, '0');
  const nonce = randomUUID();
  const user = await store.beginRecovery(username, {
    nonce, digest: digest(nonce, code), attempts: 0,
    sentAt: new Date(), expires: new Date(Date.now() + 600000)
  });
  if (!user || !isEmail(user.email)) return;
  await sendEmail(user.email, 'reset/' + nonce, {
    subject: 'Your NexChat password reset code',
    text: 'Your NexChat reset code is ' + code + '. It expires in 10 minutes. Never share it. If you did not request this, ignore this email.',
    html: `<div style="background:#0B1013;padding:32px 20px;font:16px/1.5 Arial;color:#CBD5E1">
      <div style="max-width:440px;margin:auto;background:#11181C;padding:24px;border-radius:16px">
      <b style="color:#a5b4fc">NexChat</b><h2 style="color:#F1F5F9">Reset your password</h2>
      Enter this code in NexChat within 10 minutes.
      <p style="font:bold 28px monospace;letter-spacing:3px;color:#67E8F9">${code}</p>
      Never share this code. If you didn’t request a reset, ignore this email. Your password hasn’t changed.</div></div>`
  });
}

router.post('/forgot-password', limit, (req, res) => {
  const username = req.body?.username;
  if (typeof username !== 'string' || !username.trim()) return res.status(400).json({ error: 'Enter your username.' });
  if (!process.env.RESEND_API_KEY || !isEmail(process.env.WELCOME_FROM_EMAIL)) {
    return res.status(503).json({ error: 'Password reset emails are temporarily unavailable. Please try again later.' });
  }
  res.status(202).json({ ok: true });
  void issueCode(username.trim()).catch(() => console.error('Could not issue password reset email'));
});

router.post('/reset-password', limit, async (req, res) => {
  const { username, code, password } = req.body || {};
  const invalid = () => res.status(400).json({ error: 'Invalid or expired code. Check the code or request a new one.' });
  if (typeof username !== 'string' || typeof code !== 'string' || !/^\d{8}$/.test(code)) return invalid();
  if (typeof password !== 'string' || password.length < 12 || Buffer.byteLength(password) > 72) {
    return res.status(400).json({ error: 'Use at least 12 characters and at most 72 bytes.' });
  }
  const user = await store.takeRecoveryAttempt(username.trim());
  if (!user || digest(user.recovery.nonce, code) !== user.recovery.digest) return invalid();
  const hash = await bcrypt.hash(password, 10);
  if (!await store.finishRecovery(user, hash)) return invalid();
  const io = req.app.get('io');
  if (io) {
    for (const socket of io.sockets.sockets.values()) {
      if (socket.user?.id === String(user._id)) socket.disconnect(true);
    }
  }
  res.json({ ok: true });
});

module.exports = router;
