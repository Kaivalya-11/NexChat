import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import * as api from '../services/api';
import { useAuth } from './AuthContext';
import { useSocket } from './SocketContext';
import * as SecureStore from 'expo-secure-store';
import { playNotificationSound } from '../services/sound';

const STORAGE_KEYS = {
  sound: 'nexchat_sound_enabled',
  readReceipts: 'nexchat_read_receipts',
  dmAlerts: 'nexchat_dm_alerts',
  mentionAlerts: 'nexchat_mention_alerts',
};

const ChatContext = createContext(null);

export function ChatProvider({ children }) {
  const { token, user } = useAuth();
  const { socket } = useSocket();

  const [channels, setChannels] = useState([]);
  const [activeChannelId, setActiveChannelId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [typingUsers, setTypingUsers] = useState({});
  const [unreadCounts, setUnreadCounts] = useState({});
  const [activeThread, setActiveThread] = useState(null);
  const [replyingTo, setReplyingTo] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [previewMedia, setPreviewMedia] = useState(null);
  const [pinnedMessages, setPinnedMessages] = useState({});

  const loadChannels = useCallback(async () => {
    if (!token) return;
    try {
      const data = await api.getChannels(token);
      setChannels(data);
      setActiveChannelId(id => id === 'friends' || data.some(c => c.id === id) ? id : null);
    } catch (err) {
      console.error('Failed to load channels:', err);
    }
  }, [token]);

  useEffect(() => {
    loadChannels();
  }, [loadChannels]);

  const request = useRef(0);
  const loadMessages = useCallback(async (channelId, before = null) => {
    if (!token || !channelId) return;
    const current = ++request.current;
    setLoadingMessages(true);
    try {
      const msgs = await api.getMessages(token, channelId, before);
      if (current !== request.current) return 0;
      if (before) {
        setMessages((prev) => [...msgs, ...prev]);
        return msgs.length;
      }
      setMessages(msgs);
      if (socket) {
        socket.emit('mark-channel-delivered', { channelId });
        socket.emit('mark-read', { channelId });
      }
      return msgs.length;
    } catch (err) {
      console.error('Failed to load messages:', err);
    } finally {
      if (current === request.current) setLoadingMessages(false);
    }
  }, [token, socket]);

  useEffect(() => {
    if (activeChannelId && activeChannelId !== 'friends') {
      if (socket) socket.emit('join-channel', activeChannelId);
      loadMessages(activeChannelId);
    } else {
      request.current++;
      setLoadingMessages(false);
      setMessages([]);
    }
  }, [activeChannelId, socket, loadMessages]);

  useEffect(() => {
    if (!socket || !user) return;

    const handleNewMessage = (msg) => {
      if (msg.sender.id !== user.id) {
        socket.emit('mark-delivered', { messageId: msg.id, channelId: msg.channelId });
      }

      if (msg.channelId === activeChannelId) {
        setMessages((prev) =>
          prev.some((m) => m.id === msg.id) ? prev : [...prev, msg]
        );
        if (msg.sender.id !== user.id) {
          socket.emit('mark-read', { channelId: activeChannelId });
        }
      } else {
        setUnreadCounts((prev) => ({
          ...prev,
          [msg.channelId]: (prev[msg.channelId] || 0) + 1,
        }));
        playNotificationSound();
      }

      setChannels((prev) => {
        const newChannels = [...prev];
        const idx = newChannels.findIndex((c) => c.id === msg.channelId);
        if (idx !== -1) {
          const [c] = newChannels.splice(idx, 1);
          c.updatedAt = new Date().toISOString();
          newChannels.unshift(c);
        }
        return newChannels;
      });
    };

    const handleUserTyping = ({ userId, username, channelId }) => {
      setTypingUsers((prev) => ({
        ...prev,
        [channelId]: { ...(prev[channelId] || {}), [userId]: username },
      }));
    };

    const handleUserStopTyping = ({ userId, channelId }) => {
      setTypingUsers((prev) => {
        if (!prev[channelId]) return prev;
        const current = { ...prev[channelId] };
        delete current[userId];
        return { ...prev, [channelId]: current };
      });
    };

    const handleReactionUpdated = ({ messageId, reactions, channelId }) => {
      if (channelId === activeChannelId) {
        setMessages((prev) =>
          prev.map((m) => (m.id === messageId ? { ...m, reactions } : m))
        );
      }
    };

    const handleMessagesRead = ({ channelId, readByUserId, readAt }) => {
      if (channelId === activeChannelId) {
        setMessages((prev) =>
          prev.map((m) => {
            const readBy = m.readBy || [];
            if (!readBy.some((r) => r.userId === readByUserId)) {
              return { ...m, readBy: [...readBy, { userId: readByUserId, readAt }] };
            }
            return m;
          })
        );
      }
    };

    const handleMessageDeleted = ({ messageId, channelId }) => {
      if (channelId === activeChannelId) {
        setMessages((prev) => prev.filter((m) => m.id !== messageId));
      }
      setActiveThread((prev) => (prev?.id === messageId ? null : prev));
      setReplyingTo((prev) => (prev?.id === messageId ? null : prev));
    };

    const handleChannelDeleted = ({ channelId }) => {
      setChannels((prev) => prev.filter((c) => c.id !== channelId));
      setActiveChannelId((prevId) => {
        if (prevId === channelId) {
          const remaining = channels.filter((c) => c.id !== channelId);
          return remaining.length > 0 ? remaining[0].id : null;
        }
        return prevId;
      });
    };

    socket.on('new-message', handleNewMessage);
    socket.on('user-typing', handleUserTyping);
    socket.on('user-stop-typing', handleUserStopTyping);
    socket.on('reaction-updated', handleReactionUpdated);
    socket.on('messages-read', handleMessagesRead);
    socket.on('message-deleted', handleMessageDeleted);
    socket.on('channel-deleted', handleChannelDeleted);
    socket.on('channel-details-changed', loadChannels);
    socket.on('notification-alert', (alert) =>
      setNotifications((prev) => [alert, ...prev])
    );

    return () => {
      socket.off('new-message', handleNewMessage);
      socket.off('user-typing', handleUserTyping);
      socket.off('user-stop-typing', handleUserStopTyping);
      socket.off('reaction-updated', handleReactionUpdated);
      socket.off('messages-read', handleMessagesRead);
      socket.off('message-deleted', handleMessageDeleted);
      socket.off('channel-deleted', handleChannelDeleted);
      socket.off('channel-details-changed', loadChannels);
      socket.off('notification-alert');
    };
  }, [socket, activeChannelId, user, channels, loadChannels]);

  const handleSetActiveChannelId = (id) => {
    if (id !== activeChannelId) setMessages([]);
    setActiveChannelId(id);
    setReplyingTo(null);
    if (id) {
      setUnreadCounts((prev) => {
        const newCounts = { ...prev };
        delete newCounts[id];
        return newCounts;
      });
    }
  };

  const removeMessage = async (messageId) => {
    if (!token || !activeChannelId) return;
    try {
      setMessages((prev) => prev.filter((m) => m.id !== messageId));
      setActiveThread((prev) => (prev?.id === messageId ? null : prev));
      setReplyingTo((prev) => (prev?.id === messageId ? null : prev));
      await api.deleteMessage(token, messageId);
      if (socket) socket.emit('delete-message', { messageId, channelId: activeChannelId });
    } catch (err) {
      console.error('Failed to delete message:', err);
    }
  };

  const removeChannel = async (channelId) => {
    if (!token || !channelId) return;
    try {
      setChannels((prev) => {
        const remaining = prev.filter((c) => c.id !== channelId);
        if (activeChannelId === channelId) {
          setActiveChannelId(remaining.length > 0 ? remaining[0].id : null);
        }
        return remaining;
      });
      await api.deleteChannel(token, channelId);
      if (socket) socket.emit('delete-channel', { channelId });
    } catch (err) {
      console.error('Failed to delete channel:', err);
    }
  };

  const sendMessage = (messageData) => {
    if (!socket || !user) return;
    const tempId = `temp-${Date.now()}`;
    const optimisticMsg = {
      id: tempId,
      channelId: messageData.channelId,
      sender: { id: user.id, username: user.username, avatar: user.avatar },
      content: messageData.content || '',
      type: messageData.type || 'text',
      media: messageData.media || [],
      parentId: messageData.parentId || null,
      quote: messageData.quote || null,
      reactions: {},
      deliveredTo: [user.id],
      readBy: [{ userId: user.id, readAt: new Date().toISOString() }],
      createdAt: new Date().toISOString(),
      isOptimistic: true,
    };

    if (messageData.channelId === activeChannelId) {
      setMessages((prev) => [...prev, optimisticMsg]);
    }

    socket.emit('send-message', messageData, (response) => {
      if (messageData.channelId === activeChannelId) {
        if (response?.success) {
          setMessages((prev) =>
            prev.map((m) => (m.id === tempId ? response.message : m))
          );
        } else {
          setMessages((prev) => prev.filter((m) => m.id !== tempId));
        }
      }
    });
  };

  const toggleReaction = (messageId, emoji, channelId) => {
    if (!socket || !user) return;
    setMessages((prev) =>
      prev.map((m) => {
        if (m.id === messageId) {
          const reactions = { ...m.reactions };
          if (!reactions[emoji]) reactions[emoji] = [];
          const idx = reactions[emoji].indexOf(user.id);
          if (idx > -1) {
            reactions[emoji] = reactions[emoji].filter((id) => id !== user.id);
            if (reactions[emoji].length === 0) delete reactions[emoji];
          } else {
            reactions[emoji] = [...reactions[emoji], user.id];
          }
          return { ...m, reactions };
        }
        return m;
      })
    );
    socket.emit('toggle-reaction', { messageId, emoji, channelId });
  };

  const pinMessage = (channelId, message) => {
    setPinnedMessages((prev) => ({ ...prev, [channelId]: message }));
  };

  const unpinMessage = (channelId) => {
    setPinnedMessages((prev) => {
      const next = { ...prev };
      delete next[channelId];
      return next;
    });
  };

  const value = {
    channels,
    activeChannelId,
    setActiveChannelId: handleSetActiveChannelId,
    messages,
    loadingMessages,
    loadMessages,
    typingUsers,
    activeThread,
    setActiveThread,
    replyingTo,
    setReplyingTo,
    searchQuery,
    setSearchQuery,
    refreshChannels: loadChannels,
    unreadCounts,
    notifications,
    setNotifications,
    previewMedia,
    setPreviewMedia,
    removeMessage,
    removeChannel,
    sendMessage,
    toggleReaction,
    pinnedMessages,
    pinMessage,
    unpinMessage,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChat() {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error('useChat must be used within ChatProvider');
  return ctx;
}
