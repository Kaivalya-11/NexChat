const { UserModel: User, ChannelModel: Channel } = require('./store');
const mongoose = require('mongoose');
const objectId = mongoose.Schema.Types.ObjectId;
const request = new mongoose.Schema({
  pair: { type: String, unique: true },
  from: { type: objectId, ref: User.modelName, required: true },
  to: { type: objectId, ref: User.modelName, required: true },
  intro: { type: String, maxlength: 400 },
  createdAt: { type: Date, default: Date.now },
});
const Request = mongoose.model('MessageRequest', request);
const valid = (id) => typeof id === 'string' && /^[a-f0-9]{24}$/.test(id);
const ids = (list) => (list || []).map(String);
const key = (a, b) => [String(a), String(b)].sort().join(':');
const short = (user) => ({
  id: String(user._id),
  username: user.username,
  displayName: user.displayName || user.username,
  avatar: user.avatar || '',
  handle: handle(user._id),
});
const handle = (id) =>
  'NX-' +
  BigInt('0x' + String(id))
    .toString(36)
    .toUpperCase();
function decode(query) {
  if (!/^NX-[A-Z0-9]{1,19}$/i.test(query)) return null;
  let n = 0n;
  for (const ch of query.slice(3)) n = n * 36n + BigInt(parseInt(ch, 36));
  const id = n.toString(16).padStart(24, '0');
  return valid(id) ? id : null;
}
const pairFilter = (a, b) => ({
  $or: [
    { from: a, to: b },
    { from: b, to: a },
  ],
});
async function hidden(id) {
  const [me, others] = await Promise.all([
    User.findById(id).select('blocked').lean(),
    User.find({ blocked: id }).select('_id').lean(),
  ]);
  return [...new Set([...ids(me?.blocked), ...others.map((u) => String(u._id))])];
}
async function blocked(a, b) {
  if (!valid(String(a)) || !valid(String(b))) return true;
  return Boolean(
    await User.exists({
      $or: [
        { _id: a, blocked: b },
        { _id: b, blocked: a },
      ],
    }),
  );
}
async function contact(a, b) {
  if (!valid(b) || String(a) === b) return null;
  const [me, other] = await Promise.all([
    User.findById(a).select('friends role isAdmin blocked'),
    User.findById(b).select('blocked role isAdmin allowFriends allowRequests isSuspended isDeactivated'),
  ]);
  if (
    !me ||
    !other ||
    other.isSuspended ||
    other.isDeactivated ||
    ids(me.blocked).includes(b) ||
    ids(other.blocked).includes(String(a))
  )
    return null;
  if ((other.isAdmin || other.role === 'admin') && !(me.isAdmin || me.role === 'admin')) return null;
  return { friend: ids(me.friends).includes(b), other };
}
async function direct(a, b) {
  const relation = await contact(a, b);
  if (!relation) return 'denied';
  if (relation.friend || (await Channel.exists({ isGroup: false, members: { $all: [a, b], $size: 2 } })))
    return 'open';
  return relation.other.allowRequests ? 'request' : 'denied';
}
async function canInvite(a, members) {
  if (!Array.isArray(members) || members.length > 250 || members.some((id) => !valid(id))) return false;
  const targets = [...new Set(members.filter((id) => id !== a))];
  if (!targets.length) return true;
  const me = await User.findById(a).select('friends blocked');
  if (targets.some((id) => !ids(me.friends).includes(id) || ids(me.blocked).includes(id))) return false;
  return (await User.countDocuments({ _id: { $in: targets }, blocked: { $ne: a } })) === targets.length;
}
async function canUse(a, channel) {
  if (!channel?.members.includes(a)) return false;
  if (channel.isGroup) return true;
  return (
    channel.members.length === 2 &&
    !(await blocked(
      a,
      channel.members.find((id) => id !== a),
    ))
  );
}
module.exports = {
  Request,
  valid,
  ids,
  key,
  short,
  handle,
  decode,
  pairFilter,
  hidden,
  blocked,
  contact,
  direct,
  canInvite,
  canUse,
};
