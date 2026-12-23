const test = require('node:test');
const assert = require('node:assert/strict');
const store = require('./store');
const router = require('./routes/auth');
const handler = router.stack.find(layer => layer.route?.path === '/register').route.stack.at(-1).handle;

test('registration only sends after account creation and tolerates mail failure', async t => {
  Object.assign(process.env, {
    EMAIL_TEST_MODE: 'false',
    RESEND_API_KEY: 'mock',
    WELCOME_FROM_EMAIL: 'hello@example.com',
    WELCOME_APP_URL: 'https://example.com/'
  });
  t.mock.method(store, 'getPlatformSetting', async () => true);
  t.mock.method(store, 'findUserByUsername', async name => name === 'taken');
  const create = t.mock.method(store, 'createUser', async data => ({ ...data, id: '123' }));
  const send = t.mock.method(global, 'fetch', async () => ({ ok: true, json: async () => ({ id: 'test' }) }));
  const res = { status(code) { this.code = code; return this; }, json() {} };
  const register = (username, email = 'new@example.com') =>
    handler({ body: { username, email, password: 'secret' } }, res);
  await register('taken');
  assert.equal(res.code, 400);
  await register('new', 'two@example.com,new@example.com');
  assert.equal(res.code, 400);
  assert.equal(send.mock.callCount(), 0);
  await register('new');
  assert.equal(res.code, 201);
  assert.equal(create.mock.callCount(), 1);
  assert.equal(send.mock.callCount(), 1);
  const request = send.mock.calls[0].arguments[1];
  assert.equal(request.headers['Idempotency-Key'], 'welcome/123');
  const mail = JSON.parse(request.body);
  assert.deepEqual(mail.to, ['new@example.com']);
  assert.equal(mail.from, 'NexChat <hello@example.com>');
  assert.match(mail.html, /href="https:\/\/example.com\/"/);
  assert.match(mail.text, /Welcome to NexChat/);
  assert.ok(!request.body.includes('secret'));
  send.mock.mockImplementation(async () => ({ ok: false, status: 403 }));
  const log = t.mock.method(console, 'error', () => {});
  await register('another');
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(res.code, 201);
  assert.equal(log.mock.callCount(), 1);
  process.env.EMAIL_TEST_MODE = 'true';
  process.env.RESEND_TEST_RECIPIENT = 'allowed@example.org';
  const warn = t.mock.method(console, 'warn', () => {});
  await register('skipped');
  assert.equal(res.code, 201);
  assert.equal(send.mock.callCount(), 2);
  assert.equal(warn.mock.callCount(), 1);
});

const { sendWelcomeEmail, sendEmail } = require('./welcomeEmail');

test('test mode permits only the configured address and never redirects other mail', async t => {
  Object.assign(process.env, {
    EMAIL_TEST_MODE: 'true',
    RESEND_TEST_RECIPIENT: 'owner@example.org',
    WELCOME_FROM_EMAIL: 'onboarding@resend.dev',
    WELCOME_APP_URL: 'https://example.org/',
    RESEND_API_KEY: 'mock-private-value'
  });
  const warn = t.mock.method(console, 'warn', () => {});
  const error = t.mock.method(console, 'error', () => {});
  const send = t.mock.method(global, 'fetch', async () => ({ ok: true, json: async () => ({ id: 'mail1' }) }));
  const welcome = email => sendWelcomeEmail({ id: 'user1', email });
  assert.equal((await welcome('other@example.org')).status, 'skipped');
  assert.equal((await sendEmail('other@example.org', 'reset/1', { text: 'reset' })).status, 'skipped');
  assert.equal(send.mock.callCount(), 0);
  assert.equal(warn.mock.callCount(), 2);
  assert.deepEqual(await welcome('OWNER@example.org'), { status: 'accepted', id: 'mail1' });
  const body = JSON.parse(send.mock.calls[0].arguments[1].body);
  assert.equal(body.from, 'NexChat <onboarding@resend.dev>');
  assert.deepEqual(body.to, ['owner@example.org']);
  send.mock.mockImplementation(async () => ({ ok: false, status: 403 }));
  assert.deepEqual(await welcome('owner@example.org'), { status: 'failed', httpStatus: 403 });
  assert.equal(send.mock.callCount(), 2);
  send.mock.mockImplementation(async () => ({ ok: true, json: async () => ({}) }));
  assert.equal((await welcome('owner@example.org')).status, 'failed');
  delete process.env.RESEND_TEST_RECIPIENT;
  assert.equal((await welcome('owner@example.org')).status, 'skipped');
  delete process.env.EMAIL_TEST_MODE;
  assert.equal((await welcome('owner@example.org')).status, 'skipped');
  process.env.EMAIL_TEST_MODE = 'false';
  assert.equal((await welcome('owner@example.org')).status, 'skipped');
  process.env.WELCOME_FROM_EMAIL = 'NexChat <hello@example.org>';
  assert.equal((await welcome('owner@example.org')).status, 'skipped');
  assert.equal(send.mock.callCount(), 3);
  for (const logger of [warn, error]) {
    for (const call of logger.mock.calls) assert.ok(!JSON.stringify(call.arguments).includes(process.env.RESEND_API_KEY));
  }
});
