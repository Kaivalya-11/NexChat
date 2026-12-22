// Run with a local disposable MongoDB binary via mongodb-memory-server.
const assert = require('node:assert/strict');
const { MongoMemoryServer } = require('mongodb-memory-server-core');
const mongoose = require('mongoose');
const express = require('express');
const http = require('http');
const store = require('./store');
const { initSocket } = require('./socket');
const { generateToken } = require('./middleware/auth');
const { Request, handle, decode } = require('./social');
const { Server } = require('socket.io');
const { io } = require('socket.io-client');
const app = express();
app.use(express.json());
for (const route of ['social', 'auth', 'channels', 'friends', 'messages', 'reports'])
  app.use('/api/' + route, require('./routes/' + route));
const server = http.createServer(app),
  sockets = new Server(server);
initSocket(sockets);
let mongo, client, base;
async function run() {
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());
  await Request.init();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  base = 'http://127.0.0.1:' + server.address().port;
  const people = await Promise.all(
    ['One', 'Two', 'Three', 'Four'].map((username) =>
      store.createUser({ username, email: username + '@example.test', password: 'fixture' }),
    ),
  );
  const [a, b, c, d] = people.map((u) => u.id);
  const tokens = Object.fromEntries(people.map((u) => [u.id, generateToken(u)]));
  const api = async (id, path, body, status = 200, method = body ? 'POST' : 'GET') => {
    const res = await fetch(base + '/api/' + path, {
      method,
      headers: { Authorization: 'Bearer ' + tokens[id], 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    });
    const data = await res.json();
    assert.equal(res.status, status, path + ' ' + JSON.stringify(data).slice(0, 170));
    return data;
  };
  const put = (id, path, body) => api(id, 'social/' + path, body, 200, 'PUT');
  const hub = (id, q = '') => api(id, 'social?q=' + encodeURIComponent(q));
  const dm = (x, y, status) => api(x, 'channels/dm', { targetUserId: y }, status);
  const friend = async (x, y) => {
    await api(x, 'friends/requests', { to: y }, 201);
    const req = (await api(y, 'friends/requests')).incoming.find((r) => r.user.id === x);
    await api(y, 'friends/requests/' + req.id + '/accept', {});
  };
  assert.equal(decode(handle(a)), a);
  await put(b, 'preferences', { discoverable: false, allowFriends: false, allowRequests: false });
  assert.equal((await hub(a, 'Two')).people.length, 0);
  assert.equal((await hub(a, handle(b))).people[0].id, b);
  await api(a, 'friends/requests', { to: b }, 400);
  await api(a, 'social/requests', { to: b, intro: 'Hello' }, 403);
  await put(b, 'preferences', {
    discoverable: true,
    allowFriends: true,
    allowRequests: true,
    interests: ['Art'],
    city: 'Pune',
  });
  await put(a, 'preferences', { interests: ['art'], city: 'Pune' });
  await friend(a, c);
  await friend(b, c);
  const card = (await hub(a)).people.find((u) => u.id === b);
  assert.equal(card.mutual, 1);
  assert.ok(card.nearby);
  assert.deepEqual(card.interests, ['art']);
  assert.ok(!card.email && !card.friends && !card.city);
  await put(c, 'preferences', { showMutual: false });
  assert.equal((await hub(a)).people.find((u) => u.id === b).mutual, 0);
  await dm(a, b, 403);
  client = io(base, { auth: { token: tokens[b] }, transports: ['websocket'] });
  await new Promise((ok, fail) => client.once('connect', ok).once('connect_error', fail));
  const notified = new Promise(resolve => client.once('social-change', () => resolve(true)));
  await api(a, 'social/requests', { to: b, intro: 'Hello' }, 201);
  assert.equal(await Promise.race([notified, new Promise(resolve => setTimeout(() => resolve(false), 3000))]), true, 'recipient socket notification');
  assert.equal((await api(b, 'social/pending')).count, 1);
  const outgoing = (await hub(a)).requests[0];
  assert.equal(outgoing.incoming, false);
  assert.equal(outgoing.user.id, b);
  assert.equal(outgoing.user.username, 'Two');
  client.disconnect();
  await api(a, 'social/requests', { to: b, intro: 'Again' }, 409);
  const req = (await hub(b)).requests[0];
  assert.equal(req.incoming, true);
  assert.equal(req.user.id, a);
  assert.equal(req.user.username, 'One');
  assert.equal(req.intro, 'Hello');
  await api(d, 'social/requests/' + req.id + '/accept', {}, 404);
  const { channelId } = await api(b, 'social/requests/' + req.id + '/accept', {});
  assert.equal((await dm(a, b)).id, channelId);
  assert.equal((await api(b, 'messages/' + channelId))[0].content, 'Hello');
  await api(a, 'social/circles', { name: 'Private', members: [d] }, 400);
  await api(a, 'social/circles', { name: 'Book club', members: [c], status: 'Friday' });
  assert.equal((await hub(c)).shared[0].status, 'Friday');
  assert.equal((await hub(b)).shared.length, 0);
  const circle = (await hub(a)).circles[0];
  await api(a, 'social/circles', { ...circle, temporary: true });
  await store.UserModel.updateOne(
    { _id: a },
    { $set: { 'circles.0.expires': new Date(0), nearbyUntil: new Date(0) } },
  );
  assert.equal((await hub(c)).shared.length, 0);
  assert.equal((await hub(a, 'Two')).people[0].nearby, false);
  const priv = await api(
    a,
    'social/communities',
    { name: 'Private', visibility: 'private', members: [c] },
    201,
  );
  const pub = await api(a, 'social/communities', { name: 'Photography', visibility: 'public' }, 201);
  assert.deepEqual(
    (await hub(b)).rooms.map((r) => r.id),
    [pub.id],
  );
  await api(b, 'social/communities/' + priv.id + '/join', {}, 403);
  await api(b, 'social/communities/' + pub.id + '/join', {});
  await api(b, 'channels/' + pub.id);
  await api(b, 'social/communities/' + pub.id + '/leave', {});
  await api(b, 'channels/' + pub.id, null, 403);
  client = io(base, { auth: { token: tokens[a] }, transports: ['websocket'] });
  await new Promise((ok, fail) => client.once('connect', ok).once('connect_error', fail));
  const send = () => client.timeout(3000).emitWithAck('send-message', { channelId, content: 'Hi' });
  await new Promise((r) => setTimeout(r, 180));
  const sent = await send();
  assert.ok(sent.success);
  await api(
    b,
    'reports',
    { targetType: 'message', targetId: sent.message.id, category: 'spam', description: 'Test' },
    201,
  );
  assert.equal(await store.ModerationReportModel.countDocuments({ reportedBy: b }), 1);
  await api(a, 'social/communities/' + pub.id + '/leave', {}, 403);
  const otherRoom = await api(c, 'social/communities', { name: 'Second room', visibility: 'public' }, 201);
  await api(a, 'social/communities/' + otherRoom.id + '/join', {});
  assert.ok(sockets.sockets.adapter.rooms.get(otherRoom.id)?.has(client.id));
  await api(a, 'social/communities/' + otherRoom.id + '/leave', {});
  assert.ok(!sockets.sockets.adapter.rooms.get(otherRoom.id)?.has(client.id));
  await api(d, 'social/requests', { to: a, intro: 'Test decline' }, 201);
  const decline = (await hub(a)).requests.find((r) => r.user.id === d);
  await api(a, 'social/requests/' + decline.id + '/decline', {});
  await dm(d, a, 403);
  await put(b, 'block/' + a, { block: true });
  assert.ok((await send()).error);
  await dm(a, b, 403);
  assert.deepEqual(await api(a, 'messages/search/all?q=Hello'), []);
  await api(a, 'messages/' + channelId, null, 403);
  assert.equal((await hub(a, handle(b))).people.length, 0);
  await put(a, 'block/' + c, { block: true });
  assert.equal((await hub(a)).circles[0].members.length, 0);
  assert.equal((await hub(c)).shared.length, 0);
  await put(b, 'block/' + a, { block: false });
  assert.equal((await dm(a, b)).id, channelId);
  const friendRow = async (viewer, peer) => (await api(viewer, 'friends')).find(row => row.id === peer);
  const setPeer = updates => store.UserModel.updateOne({_id:c}, {$set:updates});
  assert.equal((await friendRow(b,c)).canChat,true);
  assert.ok((await dm(b,c)).id);
  for (const state of [{isSuspended:true},{isDeactivated:true}]) {
    await setPeer(state);
    const row = await friendRow(b,c);
    assert.equal(row.canChat,false);
    assert.ok(!('blocked' in row) && !('isAdmin' in row) && !('isSuspended' in row));
    await dm(b,c,403);
    await setPeer({isSuspended:false,isDeactivated:false,role:'user',isAdmin:false});
  }
  await setPeer({role:'admin',isAdmin:true});
  assert.equal((await friendRow(b,c)).canChat,true);
  const regular = await api(c,'auth/me');
  assert.equal(regular.role,'user');
  assert.equal(regular.isAdmin,false);
  await api(c,'channels/'+channelId,null,403);
  const chat = await dm(b,c);
  assert.equal((await dm(c,b)).id,chat.id);
  assert.ok((await api(b,'channels?previews=1')).some(row=>row.id===chat.id));
  assert.ok((await api(b,'auth/users')).some(row=>row.id===c));
  assert.ok((await hub(b)).people.some(row=>row.id===c));
  await dm(a,c,403);
  console.log('Friend availability and social integration checks passed');
}
run()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(async () => {
    client?.disconnect();
    await sockets.close();
    await new Promise((r) => setTimeout(r, 250));
    await mongoose.disconnect();
    await mongo?.stop();
  });
