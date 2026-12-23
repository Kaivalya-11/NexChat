const social=require('./social');
function syncRoom(members,channelId,join){
  if(!ioInstance)return;
  for(const member of members){
    for(const id of userSockets.get(String(member))||[]){
      const socket=ioInstance.sockets.sockets.get(id);
      if(join)socket?.join(channelId);else socket?.leave(channelId);
      socket?.emit('channel-details-changed',{channelId});
    }
  }
}
async function presence(userId,user){
  if(!user)return;
  const me=await store.UserModel.findById(userId).select('friends');
  const excluded=await social.hidden(userId);
  for(const id of social.ids(me?.friends)){
    if(!excluded.includes(id))notifyUser(id,'presence-update',{
      userId,status:user.status,lastSeen:user.lastSeen,user:{statusText:user.statusText}
    });
  }
}
function guardSocial(socket,userId){
  socket.use(async ([event,data,ack],next)=>{
    const deny=()=>{
      if(typeof ack==='function')ack({error:'This conversation is unavailable.'});
      next(new Error('Conversation unavailable'));
    };
    try{
      if(event==='webrtc-signal'){
        if(!social.valid(data?.toUserId)||await social.blocked(userId,data.toUserId)||
          !await store.ChannelModel.exists({isGroup:false,members:{$size:2,$all:[userId,data.toUserId]}}))return deny();
      }
      const id=event==='join-channel'?data:data?.channelId;
      if(id || ['send-message','call-user','accept-call','call-toggle-media','typing-start','typing-stop'].includes(event)){
        if(!social.valid(id))return deny();
        const channel=await store.getChannelById(id);
        if(!await social.canUse(userId,channel))return deny();
        if(['call-user','accept-call','reject-call','end-call','call-toggle-media'].includes(event)&&channel.isGroup)return deny();
      }
      next();
    }catch{deny();}
  });
  socket.on('error',()=>{});
}
const jwt = require('jsonwebtoken');
const store = require('./store');
const { JWT_SECRET } = require('./middleware/auth');

const userSockets = new Map();
const socketUserMap = new Map();
let ioInstance = null;

function initSocket(io) {
  ioInstance = io;

  io.use(async (socket, next) => {
    const token = socket.handshake.auth?.token || socket.handshake.query?.token;
    if (!token) {
      return next(new Error('Authentication error: Missing token'));
    }
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      const userId = decoded.id || decoded._id;
      const user = await store.findUserById(userId);
      if (user && (decoded.sessionVersion || 0) !== user.sessionVersion) return next(new Error('Session expired'));
      if (!user) {
        return next(new Error('Authentication error: User not found'));
      }

      // Check suspension with expiry
      if (user.isSuspended) {
        if (user.suspendedUntil && new Date(user.suspendedUntil) <= new Date()) {
          // Suspension expired -> auto restore
          user.isSuspended = false;
          user.suspendedReason = '';
          user.suspendedUntil = null;
          user.suspendedBy = null;
          await user.save();
        } else {
          const reason = user.suspendedReason ? `: ${user.suspendedReason}` : '';
          return next(new Error(`Account suspended${reason}`));
        }
      }

      if (user.isDeactivated) {
        return next(new Error('Account is deactivated'));
      }

      // Check maintenance mode (admins & moderators retain full access)
      try {
        const maintenance = await store.getPlatformSetting('maintenanceMode', { enabled: false, message: '' });
        if (maintenance?.enabled) {
          const isAdminOrMod = store.accountRole(user) !== 'user';
          if (!isAdminOrMod) {
            return next(new Error(`Maintenance mode active: ${maintenance.message || 'Please try again later.'}`));
          }
        }
      } catch (mErr) {
        // Proceed if setting retrieval fails gracefully
      }

      socket.user = decoded;
      socket.userDoc = user;
      next();
    } catch (err) {
      next(new Error(err.message || 'Authentication error: Invalid token'));
    }
  });

  io.on('connection', async (socket) => {
    const userId = socket.user.id;
    const username = socket.user.username;
    guardSocial(socket,userId);

    if (!userSockets.has(userId)) {
      userSockets.set(userId, new Set());
    }
    userSockets.get(userId).add(socket.id);
    socketUserMap.set(socket.id, userId);

    const userProfile = await store.updateUser(userId, { status: 'online', lastSeen: new Date().toISOString() });
    await presence(userId,userProfile);

    console.log(`🔌 Socket connected: ${username} (${socket.id})`);

    try {
      const userChannels = await store.getChannelsForUser(userId);
      userChannels.forEach(c => {
        socket.join(c.id);
      });
    } catch (err) {
      console.error('Error joining user channels:', err);
    }

    socket.on('join-channel', async (channelId) => {
      try {
        const channel = await store.getChannelById(channelId);
        if (channel && channel.members.includes(userId)) {
           socket.join(channelId);
           console.log(`User ${username} joined channel ${channelId}`);
        } else {
           console.warn(`User ${username} unauthorized join attempt for channel ${channelId}`);
        }
      } catch (err) {
        console.error('Error joining channel:', err);
      }
    });

    socket.on('leave-channel', (channelId) => {
      socket.leave(channelId);
    });

    socket.on('send-message', async (data, callback) => {
      try {
        const { channelId, content, media, parentId, quote, type } = data;
        
        const channel = await store.getChannelById(channelId);
        if (!channel || !channel.members.includes(userId)) {
          if (typeof callback === 'function') {
            callback({ error: 'Unauthorized to send message in this channel' });
          }
          return;
        }

        if (channel.isArchived || channel.isRestricted) {
          if (typeof callback === 'function') {
            callback({ error: 'This channel is archived or restricted from posting' });
          }
          return;
        }

        const senderProfile = await store.findUserById(userId);
        if (!senderProfile || senderProfile.isSuspended || senderProfile.isDeactivated) {
          if (typeof callback === 'function') {
            callback({ error: senderProfile?.suspendedReason ? `Account suspended: ${senderProfile.suspendedReason}` : 'Account suspended or deactivated' });
          }
          socket.emit('account-suspended', { reason: senderProfile?.suspendedReason || 'Administrative action' });
          socket.disconnect(true);
          return;
        }

        const newMsg = await store.createMessage({
          channelId,
          sender: userId,
          content,
          type: type || 'text',
          media,
          parentId,
          quote
        });

        socket.to(channelId).emit('new-message', newMsg);

        if (channel) {
          channel.members.forEach(memberId => {
            if (memberId !== userId) {
              const recipientSockets = userSockets.get(memberId);
              if (recipientSockets) {
                recipientSockets.forEach(sId => {
                  io.to(sId).emit('notification-alert', {
                    channelId,
                    channelName: channel.isGroup ? `#${channel.name}` : `Direct Message from ${senderProfile?.username}`,
                    message: newMsg
                  });
                });
              }
            }
          });
        }

        if (typeof callback === 'function') {
          callback({ success: true, message: newMsg });
        }
      } catch (err) {
        console.error('Error sending message:', err);
        if (typeof callback === 'function') {
          callback({ error: 'Failed to send message' });
        }
      }
    });

    socket.on('vote-poll', async ({ messageId, optionIndex, channelId }) => {
      try {
        const msg = await store.getMessageById(messageId);
        if (msg && msg.type === 'poll') {
          let pollData = JSON.parse(msg.content);
          const option = pollData.options[optionIndex];
          if (!option) return;

          let votes = option.votes || [];
          const userIdx = votes.indexOf(userId);

          if (userIdx > -1) {
            votes.splice(userIdx, 1);
          } else {
            if (!pollData.allowMultiple) {
              pollData.options.forEach(opt => {
                opt.votes = (opt.votes || []).filter(v => v !== userId);
              });
            }
            votes.push(userId);
          }
          option.votes = votes;

          const updatedMsg = await store.updateMessageContent(messageId, JSON.stringify(pollData));
          io.to(channelId).emit('poll-updated', { messageId, poll: pollData, channelId });
        }
      } catch (err) {
        console.error('Error in vote-poll:', err);
      }
    });

    socket.on('call-user', async ({ channelId, isVideo }) => {
      const callerUser = await store.findUserById(userId);
      const channel = await store.getChannelById(channelId);

      const payload = {
        channelId,
        caller: {
          id: userId,
          username: socket.user.username,
          avatar: callerUser?.avatar
        },
        isVideo
      };

      socket.to(channelId).emit('incoming-call', payload);

      if (channel && channel.members) {
        channel.members.forEach(memberId => {
          if (memberId !== userId) {
            const recipientSockets = userSockets.get(memberId);
            if (recipientSockets) {
              recipientSockets.forEach(sId => {
                io.to(sId).emit('incoming-call', payload);
              });
            }
          }
        });
      }
    });

    socket.on('accept-call', async ({ channelId }) => {
      const acceptorUser = await store.findUserById(userId);
      const channel = await store.getChannelById(channelId);

      const payload = {
        channelId,
        user: {
          id: userId,
          username: socket.user.username,
          avatar: acceptorUser?.avatar
        }
      };

      io.to(channelId).emit('call-accepted', payload);

      if (channel && channel.members) {
        channel.members.forEach(memberId => {
          const recipientSockets = userSockets.get(memberId);
          if (recipientSockets) {
            recipientSockets.forEach(sId => {
              io.to(sId).emit('call-accepted', payload);
            });
          }
        });
      }
    });

    socket.on('reject-call', async ({ channelId }) => {
      const channel = await store.getChannelById(channelId);
      socket.to(channelId).emit('call-rejected', { channelId, userId });
      if (channel && channel.members) {
        channel.members.forEach(memberId => {
          if (memberId !== userId) {
            const recipientSockets = userSockets.get(memberId);
            if (recipientSockets) {
              recipientSockets.forEach(sId => {
                io.to(sId).emit('call-rejected', { channelId, userId });
              });
            }
          }
        });
      }
    });

    socket.on('end-call', async ({ channelId }) => {
      const channel = await store.getChannelById(channelId);
      io.to(channelId).emit('call-ended', { channelId, userId });
      if (channel && channel.members) {
        channel.members.forEach(memberId => {
          const recipientSockets = userSockets.get(memberId);
          if (recipientSockets) {
            recipientSockets.forEach(sId => {
              io.to(sId).emit('call-ended', { channelId, userId });
            });
          }
        });
      }
    });

    socket.on('webrtc-signal', ({ toUserId, signal, type }) => {
      const targetSockets = userSockets.get(toUserId);
      if (targetSockets) {
        targetSockets.forEach(sId => {
          io.to(sId).emit('webrtc-signal', {
            fromUserId: userId,
            signal,
            type
          });
        });
      }
    });

    socket.on('call-toggle-media', ({ channelId, mediaType, isEnabled }) => {
      socket.to(channelId).emit('participant-media-toggled', {
        userId,
        mediaType,
        isEnabled
      });
    });

    socket.on('typing-start', ({ channelId }) => {
      socket.to(channelId).emit('user-typing', {
        userId,
        username,
        channelId
      });
    });

    socket.on('typing-stop', ({ channelId }) => {
      socket.to(channelId).emit('user-stop-typing', {
        userId,
        channelId
      });
    });

    socket.on('toggle-reaction', async ({ messageId, emoji, channelId }) => {
      try {
        const updatedMsg = await store.toggleReaction(messageId, userId, emoji);
        if (updatedMsg) {
          io.to(channelId).emit('reaction-updated', {
            messageId,
            reactions: updatedMsg.reactions,
            channelId
          });
        }
      } catch (err) {
        console.error('Error toggling reaction:', err);
      }
    });

    socket.on('mark-read', async ({ channelId }) => {
      try {
        await store.markMessageRead(channelId, userId);
        io.to(channelId).emit('messages-read', {
          channelId,
          readByUserId: userId,
          readAt: new Date().toISOString()
        });
      } catch (err) {
        console.error('Error marking read:', err);
      }
    });

    socket.on('mark-delivered', async ({ messageId, channelId }) => {
      try {
        const updated = await store.markMessageDelivered(messageId, userId);
        if (updated) {
          io.to(channelId).emit('message-delivered', {
            messageId,
            userId,
            channelId
          });
        }
      } catch (err) {
        console.error('Error marking delivered:', err);
      }
    });

    socket.on('mark-channel-delivered', async ({ channelId }) => {
      try {
        await store.markChannelMessagesDelivered(channelId, userId);
        io.to(channelId).emit('channel-delivered', {
          channelId,
          userId
        });
      } catch (err) {
        console.error('Error marking channel delivered:', err);
      }
    });

    socket.on('delete-message', async ({ messageId, channelId }, callback) => {
      try {
        const result = await store.deleteMessage(messageId, userId);
        if (result) {
          io.to(channelId).emit('message-deleted', { messageId, channelId });
          if (typeof callback === 'function') callback({ success: true });
        }
      } catch (err) {
        console.error('Error deleting message via socket:', err);
        if (typeof callback === 'function') callback({ error: err.message });
      }
    });

    socket.on('delete-channel', async ({ channelId }, callback) => {
      try {
        const result = await store.deleteChannel(channelId, userId);
        if (result) {
          if(result.action==='left') syncRoom([userId],channelId,false);
          else io.to(channelId).emit('channel-deleted', {channelId,action:result.action,userId});
          io.to(channelId).emit('channel-details-changed',{channelId});
          if (typeof callback === 'function') callback({ success: true, result });
        }
      } catch (err) {
        console.error('Error deleting channel via socket:', err);
        if (typeof callback === 'function') callback({ error: err.message });
      }
    });

    socket.on('channel-updated', ({ channelId }) => {
      io.to(channelId).emit('channel-details-changed', { channelId });
    });

    socket.on('update-status', async ({ status, statusText }) => {
      try {
        const updated = await store.updateUser(userId, { status, statusText });
        await presence(userId,updated);
      } catch (err) {
        console.error('Error updating socket status:', err);
      }
    });

    socket.on('disconnect', async () => {
      console.log(`🔌 Socket disconnected: ${username} (${socket.id})`);
      const sSet = userSockets.get(userId);
      if (sSet) {
        sSet.delete(socket.id);
        if (sSet.size === 0) {
          userSockets.delete(userId);
          const nowIso = new Date().toISOString();
          const updatedUser = await store.updateUser(userId, { status: 'offline', lastSeen: nowIso });
          await presence(userId,updatedUser);
        }
      }
      socketUserMap.delete(socket.id);
    });
  });
}

function disconnectUserSockets(userId, reason = 'Administrative action') {
  if (!userId) return;
  const strUserId = userId.toString();
  const sSet = userSockets.get(strUserId);
  if (sSet && ioInstance) {
    sSet.forEach(socketId => {
      const sock = ioInstance.sockets.sockets.get(socketId);
      if (sock) {
        sock.emit('account-suspended', { reason });
        sock.disconnect(true);
      }
    });
    userSockets.delete(strUserId);
  }
}

function notifyUser(userId, event, data) {
  if (!userId) return false;
  const strUserId = userId.toString();
  const sSet = userSockets.get(strUserId);
  if (sSet && ioInstance) {
    sSet.forEach(socketId => {
      ioInstance.to(socketId).emit(event, data);
    });
    return true;
  }
  return false;
}

function getSocketMetrics() {
  const connectedSockets = ioInstance ? (ioInstance.engine ? ioInstance.engine.clientsCount : (ioInstance.sockets?.sockets?.size || 0)) : 0;
  const activeUsers = userSockets.size;
  const roomsCount = ioInstance?.sockets?.adapter?.rooms ? ioInstance.sockets.adapter.rooms.size : 0;
  return {
    status: ioInstance ? 'connected' : 'uninitialized',
    connectedSockets,
    activeUsers,
    roomsCount
  };
}

function broadcastAnnouncement(announcement) {
  if (ioInstance) {
    ioInstance.emit('announcement-published', announcement);
  }
}

function broadcastMaintenance(maintenance) {
  if (ioInstance) {
    ioInstance.emit('maintenance-status', maintenance);
  }
}

module.exports = {
  syncRoom,
  initSocket,
  disconnectUserSockets,
  notifyUser,
  getSocketMetrics,
  broadcastAnnouncement,
  broadcastMaintenance
};
