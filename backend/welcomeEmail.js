const mailbox = /^[^\s@,;<>:"\\]+@(?:[a-z0-9-]+\.)+[a-z0-9-]+$/i;

function welcomeEmail(url) {
  const href = url.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
  const subject = 'Welcome to NexChat';
  const intro = 'Your account is ready. Find a friend by username and send your first message, or join a channel to chat with a group.';
  const footer = 'You received this email because someone signed up for NexChat with this address. If that wasn’t you, you can ignore this email.';
  return {
    subject,
    text: `${subject}\n\n${intro}\n\nOpen NexChat: ${url}\n\n${footer}`,
    html: `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${subject}</title></head>
<body style="margin:0;background:#0B1013">
<div style="display:none;max-height:0;overflow:hidden">Your account is ready. Start your first conversation.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#0B1013">
<tr><td align="center" style="padding:32px 14px">
<table role="presentation" width="540" cellpadding="0" cellspacing="0" bgcolor="#11181C" style="width:100%;max-width:540px;border:1px solid #2C3F49;border-radius:20px">
<tr><td style="padding:30px 6%;font-family:Geist,Arial,sans-serif;color:#F1F5F9">
<div style="font-size:22px;font-weight:bold;letter-spacing:-1px">Nex<span style="color:#A5B4FC">Chat</span></div>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:30px 0">
<tr><td align="left"><table role="presentation" cellspacing="0" cellpadding="0"><tr>
<td bgcolor="#1E2B33" style="padding:12px 18px;border-radius:18px 18px 18px 4px;color:#67E8F9;font:15px Arial,sans-serif">Hey, you made it!</td>
</tr></table></td></tr>
<tr><td align="right" style="padding-top:8px"><table role="presentation" cellspacing="0" cellpadding="0"><tr>
<td bgcolor="#4F46E5" style="padding:12px 18px;border-radius:18px 18px 4px 18px;color:#fff;font:15px Arial,sans-serif">Just joined. What’s new?</td>
</tr></table></td></tr></table>
<h1 style="font-size:30px;line-height:36px;letter-spacing:-1px;margin:0">${subject}</h1>
<p style="color:#CBD5E1;font-size:16px;line-height:25px;margin:12px 0 24px">${intro}</p>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr>
<td align="center" bgcolor="#4F46E5" style="border:1px solid #6366F1;border-radius:12px">
<a href="${href}" style="display:block;color:white;text-decoration:none;font:bold 16px/50px Arial,sans-serif">Open NexChat</a>
</td></tr></table>
<p style="margin:28px 0 0;padding-top:20px;border-top:1px solid #2C3F49;color:#94A3B8;font-size:13px;line-height:20px">${footer}</p>
</td></tr></table></td></tr></table></body></html>`
  };
}

function isEmail(value) {
  return typeof value === 'string' && value.length <= 254 && mailbox.test(value);
}

function skipped(reason) {
  console.warn('Email skipped:', reason);
  return { status: 'skipped', reason };
}

async function sendWelcomeEmail({ id, email }) {
  const { WELCOME_APP_URL } = process.env;
  let url;
  try {
    url = new URL(WELCOME_APP_URL);
  } catch {
    return skipped('Missing or invalid WELCOME_APP_URL');
  }
  if (url.protocol !== 'https:' || url.username || url.password) {
    return skipped('WELCOME_APP_URL must be an HTTPS URL without credentials');
  }
  return sendEmail(email, 'welcome/' + id, welcomeEmail(url.href));
}

async function sendEmail(email, key, { subject, html, text }) {
  const { RESEND_API_KEY, WELCOME_FROM_EMAIL, EMAIL_TEST_MODE, RESEND_TEST_RECIPIENT } = process.env;
  const mode = EMAIL_TEST_MODE?.trim().toLowerCase();
  if (mode !== 'true' && mode !== 'false') return skipped('Set EMAIL_TEST_MODE to true or false');
  if (!RESEND_API_KEY?.trim()) return skipped('Missing RESEND_API_KEY');
  if (!isEmail(WELCOME_FROM_EMAIL)) return skipped('WELCOME_FROM_EMAIL must be a plain address');
  if (!isEmail(email)) return skipped('Invalid recipient');

  let recipient = email;
  if (mode === 'true') {
    if (!isEmail(RESEND_TEST_RECIPIENT)) return skipped('Missing or invalid RESEND_TEST_RECIPIENT');
    if (email.toLowerCase() !== RESEND_TEST_RECIPIENT.toLowerCase()) {
      return skipped('Test mode only allows RESEND_TEST_RECIPIENT');
    }
    recipient = RESEND_TEST_RECIPIENT;
  } else if (WELCOME_FROM_EMAIL.toLowerCase().endsWith('@resend.dev')) {
    return skipped('Production requires a verified custom sending domain');
  }

  const body = JSON.stringify({
    from: `NexChat <${WELCOME_FROM_EMAIL}>`,
    to: [recipient],
    subject, html, text
  });
  for (let attempt = 0; attempt < 3; attempt++) {
    let response;
    try {
      response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${RESEND_API_KEY}`,
          'Content-Type': 'application/json',
          'Idempotency-Key': key
        },
        body,
        signal: AbortSignal.timeout(8000)
      });
    } catch {
      // Never log request headers, provider payloads or transport exceptions.
    }
    if (response?.ok) {
      const data = await response.json().catch(() => null);
      if (data?.id) return { status: 'accepted', id: data.id };
      console.error('Resend returned no message ID');
      return { status: 'failed', reason: 'missing_message_id' };
    }
    const status = response?.status;
    if (status === 403) {
      console.error('Resend rejected email (403). Check sender verification, key permissions and test recipient.');
      return { status: 'failed', httpStatus: 403 };
    }
    if (attempt === 2 || (status && status < 500 && status !== 429)) {
      console.error('Email request failed:', status || 'network error');
      return { status: 'failed', httpStatus: status ?? null };
    }
    await new Promise(resolve => setTimeout(resolve, 1000 * (attempt + 1)));
  }
}

module.exports = { sendEmail, isEmail, sendWelcomeEmail, welcomeEmail };
