const router = require('express').Router();
const store = require('../store');
const { UserModel: User, ChannelModel: Channel, FriendRequestModel: Friend } = store;
const { authMiddleware } = require('../middleware/auth');
const { notifyUser, syncRoom } = require('../socket');
const {
  Request,
  valid,
  ids,
  key,
  short,
  decode,
  pairFilter,
  hidden,
  blocked,
  contact,
  direct,
  canInvite,
} = require('../social');
const discoveryLinks = require('./connections');
router.use('/connections', discoveryLinks.router);
router.use(authMiddleware);
const clean = (s, n = 60) => (typeof s === 'string' ? s.trim().slice(0, n) : '');
const same = (a, b) => String(a) === String(b);
const fail = (res, error = 'Unavailable', status = 400) => res.status(status).json({ error });
function signal(users, channels = false) {
  for (const id of users) {
    notifyUser(id, 'social-change', {});
    if (channels) notifyUser(id, 'channel-details-changed', {});
  }
}
const prefs = ['discoverable', 'allowFriends', 'allowRequests', 'showMutual', 'interests', 'city'];
const preferences = (u) => ({
  ...Object.fromEntries(prefs.map((k) => [k, u[k]])),
  city: u.nearbyUntil > Date.now() ? u.city : '',
});
const room = (c) => ({
  id: String(c._id),
  name: c.name,
  description: c.description,
  visibility: c.community,
  owner: String(c.owner),
  count: c.members.length,
});
router.get('/pending', async (req, res) => {
  res.json({ count: await Request.countDocuments({ to: req.user.id }) });
});
router.get('/', async (req, res) => {
  const a = req.user.id,
    me = await User.findById(a);
  const omit = await hidden(a);
  const friends = ids(me.friends).filter((id) => !omit.includes(id));
  const query = clean(req.query.q).replace(/^@/, '');
  const discovery = req.query.recommend === 'connections' ? await discoveryLinks.recommendations(me) : null;
  const directory = req.query.recommend === 'directory';
  const pageSize = 200;
  const exact = decode(query);
  const filter = { _id: { $nin: [a, ...omit] }, isSuspended: { $ne: true }, isDeactivated: { $ne: true } };
  if (directory) {
    if (req.query.after !== undefined) {
      if (!valid(req.query.after)) return fail(res, 'Invalid directory cursor');
      filter._id.$gt = req.query.after;
    }
    filter.discoverable = { $ne: false };
    res.set('Cache-Control', 'no-store');
  } else if (discovery) {
    filter._id.$in = discovery.ids;
    filter.discoverable = { $ne: false };
    res.set('Cache-Control', 'no-store');
  } else if (exact) filter._id.$eq = exact;
  else {
    filter.$or = [{ discoverable: { $ne: false } }, { _id: { $in: friends } }];
    if (query) filter.username = { $regex: query.replace(/[.*+?^$()|[\]\\]/g, '\\$&'), $options: 'i' };
  }
  const [people, contacts, blockedList, inbox, connections, rooms, myRooms, shared, dms] = await Promise.all([
    User.find(filter)
      .select('username displayName avatar friends showMutual allowRequests allowFriends interests city nearbyUntil')
      .sort(directory ? { _id: 1 } : {})
      .limit(directory ? pageSize + 1 : pageSize),
    User.find({ _id: { $in: friends } }).select('username avatar showMutual'),
    User.find({ _id: { $in: me.blocked } }).select('username avatar'),
    Request.find({ $or: [{ from: a }, { to: a }] })
      .sort({ createdAt: -1 })
      .populate('from to', 'username displayName avatar'),
    Friend.find({ $or: [{ from: a }, { to: a }] }),
    Channel.find({
      community: 'public',
      isGroup: true,
      isArchived: { $ne: true },
      isRestricted: { $ne: true },
      owner: { $nin: omit },
      ...(query ? { name: { $regex: query.replace(/[.*+?^$()|[\]\\]/g, '\\$&'), $options: 'i' } } : {}),
    }).limit(100),
    Channel.find({ community: { $in: ['public', 'private'] }, members: a, isArchived: { $ne: true } }),
    User.find({ _id: { $in: friends }, 'circles.members': a }).select('username avatar circles'),
    Channel.find({ isGroup: false, members: a }).select('members'),
  ]);
  const nextCursor = directory && people.length > pageSize ? String(people[pageSize - 1]._id) : null;
  if (nextCursor) people.pop();
  const mutualSet = new Set(contacts.filter((u) => u.showMutual).map((u) => String(u._id)));
  const cards = people
    .map((u) => {
      const id = String(u._id);
      const mutual =
        u.showMutual && me.showMutual ? ids(u.friends).filter((f) => mutualSet.has(f)).length : 0;
      const interests = u.interests.filter((x) => me.interests.includes(x));
      const common = myRooms.filter((c) => c.community === 'public' && ids(c.members).includes(id)).length;
      const nearby = Boolean(
        me.city &&
          me.nearbyUntil > Date.now() &&
          u.nearbyUntil > Date.now() &&
          me.city.toLowerCase() === u.city.toLowerCase(),
      );
      return {
        ...short(u),
        mutual,
        interests,
        common,
        nearby,
        friend: friends.includes(id),
        allowFriends: u.allowFriends,
        requested: connections.some((r) => same(r.to, id) || same(r.from, id)),
        messaging:
          friends.includes(id) || dms.some((c) => ids(c.members).includes(id))
            ? 'open'
            : u.allowRequests
              ? 'request'
              : 'off',
        score: mutual * 3 + common * 2 + interests.length + Number(nearby),
      };
    })
    .sort((x, y) => Number(x.friend) - Number(y.friend) || y.score - x.score);
  res.json({
    me: short(me),
    preferences: preferences(me),
    people: cards,
    ...(directory && { nextCursor }),
    ...(discovery && { discovery: { mode: 'connections', available: discovery.available, connected: discovery.connected, limited: discovery.limited } }),
    contacts: contacts.map(short),
    blocked: blockedList.map(short),
    circles: me.circles.map((c) => ({
      id: String(c._id),
      name: c.name,
      status: !c.expires || c.expires > Date.now() ? c.status : '',
      temporary: Boolean(c.expires),
      members: ids(c.members).filter((id) => friends.includes(id)),
    })),
    shared: shared.flatMap((u) =>
      u.circles
        .filter((c) => c.status && (!c.expires || c.expires > Date.now()) && ids(c.members).includes(a))
        .map((c) => ({ id: String(c._id), user: short(u), status: c.status })),
    ),
    rooms: rooms.map(room),
    joined: myRooms.map(room),
    requests: inbox
      .filter((r) => r.from && r.to)
      .map((r) => ({
        id: String(r._id),
        intro: r.intro,
        incoming: same(r.to._id, a),
        user: short(same(r.to._id, a) ? r.from : r.to),
      }))
      .filter((r) => !omit.includes(r.user.id)),
  });
});
router.put('/preferences', async (req, res) => {
  const changes = {};
  for (const k of prefs.slice(0, 4)) if (typeof req.body[k] === 'boolean') changes[k] = req.body[k];
  if (Array.isArray(req.body.interests))
    changes.interests = [
      ...new Set(req.body.interests.map((x) => clean(x, 24).toLowerCase()).filter(Boolean)),
    ].slice(0, 10);
  if (typeof req.body.city === 'string') {
    changes.city = clean(req.body.city, 50);
    changes.nearbyUntil = changes.city ? new Date(Date.now() + 86400000) : null;
  }
  const me = await User.findByIdAndUpdate(req.user.id, { $set: changes }, { returnDocument: 'after' });
  res.json(preferences(me));
});
router.post('/requests', async (req, res) => {
  const a = req.user.id,
    b = req.body.to,
    intro = clean(req.body.intro, 400);
  if (!intro || !valid(b)) return fail(res, 'Write a short introduction.');
  if ((await direct(a, b)) !== 'request') return fail(res, 'Message requests are unavailable.', 403);
  try {
    await Request.create({ pair: key(a, b), from: a, to: b, intro });
  } catch (e) {
    if (e.code === 11000) return fail(res, 'A request is already pending.', 409);
    throw e;
  }
  signal([a, b]);
  res.status(201).json({ ok: true });
});
router.post('/requests/:id/:action', async (req, res) => {
  const { id, action } = req.params,
    a = req.user.id;
  if (!valid(id) || !['accept', 'decline', 'cancel'].includes(action)) return fail(res);
  const r = await Request.findOne({ _id: id, [action === 'cancel' ? 'from' : 'to']: a });
  if (!r) return fail(res, 'Request not found.', 404);
  const b = String(r.from);
  if (action === 'accept' && !(await contact(a, b))) return fail(res, 'Unavailable', 403);
  if (!(await Request.findOneAndDelete({ _id: id }))) return fail(res, 'Request already resolved.', 409);
  let channel;
  if (action === 'accept') {
    channel = await store.getOrCreateDM(b, a);
    await store.createMessage({ channelId: channel.id, sender: b, content: r.intro });
    syncRoom(channel.members, channel.id, true);
  }
  signal([r.from, r.to], Boolean(channel));
  res.json({ channelId: channel?.id });
});
router.put('/block/:id', async (req, res) => {
  const a = req.user.id,
    b = req.params.id;
  if (!valid(b) || a === b || !(await User.exists({ _id: b }))) return fail(res);
  if (req.body.block === false) {
    await User.findByIdAndUpdate(a, { $pull: { blocked: b } });
    if (!(await blocked(a, b))) {
      const conversations = await Channel.find({ isGroup: false, members: { $all: [a, b] } }).select('_id');
      for (const c of conversations) syncRoom([a, b], String(c._id), true);
    }
  } else {
    await User.findByIdAndUpdate(a, { $addToSet: { blocked: b } });
    const conversations = await Channel.find({ isGroup: false, members: { $all: [a, b] } }).select('_id');
    for (const c of conversations) syncRoom([a, b], String(c._id), false);
    await Promise.all([
      store.removeFriend(a, b),
      Request.deleteMany(pairFilter(a, b)),
      Friend.deleteMany(pairFilter(a, b)),
    ]);
  }
  signal([a, b], true);
  res.json({ ok: true });
});
router.post('/circles', async (req, res) => {
  const a = req.user.id,
    { id, members } = req.body,
    name = clean(req.body.name, 40);
  if (!name || !Array.isArray(members) || members.includes(a) || !(await canInvite(a, members)))
    return fail(res, 'Select current friends only.');
  const me = await User.findById(a);
  let previous = [];
  const fields = {
    name,
    expires: req.body.temporary ? new Date(Date.now() + 86400000) : null,
    members: [...new Set(members)],
    status: clean(req.body.status, 180),
  };
  if (id) {
    const circle = valid(id) && me.circles.id(id);
    if (!circle) return fail(res, 'Circle not found.', 404);
    previous = ids(circle.members);
    circle.set(fields);
  } else {
    if (me.circles.length >= 40) return fail(res, 'You can create up to 40 circles.');
    me.circles.push(fields);
  }
  await me.save();
  signal(new Set([...members, ...previous]));
  res.json({ ok: true });
});
router.delete('/circles/:id', async (req, res) => {
  if (!valid(req.params.id)) return fail(res);
  const before = await User.findByIdAndUpdate(req.user.id, { $pull: { circles: { _id: req.params.id } } });
  signal(before.circles.id(req.params.id)?.members || []);
  res.json({ ok: true });
});
router.post('/communities', async (req, res) => {
  const a = req.user.id,
    name = clean(req.body.name, 60),
    members = req.body.members || [];
  if (!name || !(await canInvite(a, members))) return fail(res, 'Enter a name and invite only your friends.');
  const c = await Channel.create({
    name,
    description: clean(req.body.description, 240),
    community: req.body.visibility === 'public' ? 'public' : 'private',
    isGroup: true,
    owner: a,
    admins: [a],
    members: [...new Set([a, ...members])],
  });
  syncRoom(c.members, String(c._id), true);
  signal(c.members, true);
  res.status(201).json(room(c));
});
router.post('/communities/:id/:action', async (req, res) => {
  const a = req.user.id,
    { id, action } = req.params;
  if (!valid(id) || !['join', 'leave'].includes(action)) return fail(res);
  const join = action === 'join';
  const filter = join
    ? {
        community: 'public',
        owner: { $nin: await hidden(a) },
        isArchived: { $ne: true },
        isRestricted: { $ne: true },
      }
    : { community: { $in: ['private', 'public'] }, owner: { $ne: a }, members: a };
  const c = await Channel.findOneAndUpdate(
    { _id: id, isGroup: true, ...filter },
    join ? { $addToSet: { members: a } } : { $pull: { members: a, admins: a } },
    { returnDocument: 'after' },
  );
  if (!c) return fail(res, 'You cannot join or leave this community.', 403);
  syncRoom([a], id, join);
  signal([a], true);
  res.json(room(c));
});
router.use((err, req, res, next) => {
  console.error('Social request failed', err.message);
  res.status(500).json({ error: 'Could not update NexChat. Try again.' });
});
module.exports = router;
