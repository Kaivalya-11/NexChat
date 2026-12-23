import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, Pressable, TouchableOpacity, TextInput, StyleSheet, Image, Modal, ActivityIndicator,
} from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { useSocket } from '../../context/SocketContext';
import { useChat } from '../../context/ChatContext';
import ConfirmModal from '../UI/ConfirmModal';

const REACTIONS = ['👍', '❤️', '🔥', '😂', '😮', '🎉'];

export default function MessageItem({ message, isGrouped, isOwn, isSelected, onToggleSelect, selectionMode }) {
  const { user, token } = useAuth();
  const { socket } = useSocket();
  const { setActiveThread, activeChannelId, channels, setReplyingTo, refreshChannels, setActiveChannelId: setChannelId, removeMessage, toggleReaction, votePoll } = useChat();
  const [showActions, setShowActions] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [confirmConfig, setConfirmConfig] = useState(null);

  const currentChannel = channels.find((c) => c.id === activeChannelId);
  const totalChannelMembers = currentChannel?.members?.length || 2;

  const clockFormat = '12h';
  const timeString = new Date(message.createdAt).toLocaleTimeString([], {
    hour: '2-digit', minute: '2-digit', hour12: clockFormat === '12h',
  });

  const hasText = !!message.content && !['poll', 'contact', 'sticker'].includes(message.type);
  const isMediaOnly = !hasText && message.media?.length > 0 && !message.quote;

  let receiptIcon = null;
  if (isOwn) {
    const isReadByAll = message.readBy?.length >= totalChannelMembers;
    const isReadBySome = message.readBy?.length > 1;
    const isDeliveredBySome = message.deliveredTo?.length > 1;
    if (isReadByAll || isReadBySome) {
      receiptIcon = <Text style={[styles.receipt, { color: '#06b6d4' }]}>✓✓</Text>;
    } else if (isDeliveredBySome) {
      receiptIcon = <Text style={[styles.receipt, { color: '#94a3b8' }]}>✓✓</Text>;
    } else {
      receiptIcon = <Text style={[styles.receipt, { color: '#94a3b8' }]}>✓</Text>;
    }
  }

  const handleReaction = (emoji) => {
    toggleReaction(message.id, emoji, activeChannelId);
    setShowActions(false);
  };

  const handlePollVote = (optionIndex) => {
    votePoll(message.id, optionIndex, activeChannelId);
  };

  const renderMedia = (mediaItem) => {
    const isVideo = mediaItem.fileType === 'video' || (mediaItem.fileName && /\.(mp4|webm|mov|mkv)$/i.test(mediaItem.fileName));

    if (mediaItem.fileType === 'image') {
      return (
        <TouchableOpacity
          key={mediaItem.url}
          activeOpacity={0.8}
          onPress={() => {}}
          style={[styles.mediaImage, { width: 200, height: 200 }]}
        >
          <Image source={{ uri: mediaItem.url }} style={{ width: '100%', height: '100%', borderRadius: 6 }} />
        </TouchableOpacity>
      );
    }
    if (mediaItem.fileType === 'audio') {
      return (
        <View style={[styles.mediaAudio, { marginTop: isMediaOnly ? 2 : 8 }]}>
          <Text style={{ fontSize: 10, color: '#94a3b8', marginBottom: 4 }}>Audio attachment</Text>
        </View>
      );
    }
    if (isVideo) {
      return (
        <TouchableOpacity
          key={mediaItem.url}
          activeOpacity={0.8}
          onPress={() => {}}
          style={[styles.mediaVideo, { width: 200, height: 200 }]}
        >
          <Text style={{ color: '#f1f5f9', fontSize: 12, backgroundColor: '#000', padding: 4, borderRadius: 4 }}>Video</Text>
        </TouchableOpacity>
      );
    }
    return (
      <TouchableOpacity
        key={mediaItem.url}
        activeOpacity={0.8}
        style={[styles.mediaFile, { marginTop: isMediaOnly ? 2 : 8 }]}
      >
        <View style={[styles.mediaFileIcon]}>
          <Text style={{ fontSize: 24, color: '#3b82f6' }}>📄</Text>
        </View>
        <View style={[styles.mediaFileInfo]}>
          <Text style={[styles.mediaFileName]}>{mediaItem.fileName || 'Document'}</Text>
          <Text style={[styles.mediaFileSize]}>{(mediaItem.fileSize / 1024).toFixed(1)} KB</Text>
        </View>
      </TouchableOpacity>
    );
  };

  const renderSpecialMessage = () => {
    if (message.type === 'sticker') {
      return (
        <TouchableOpacity activeOpacity={0.8} style={[styles.sticker]}>
          <Image source={{ uri: message.content }} style={{ width: 130, height: 130 }} />
        </TouchableOpacity>
      );
    }
    if (message.type === 'contact') {
      let contactData = {};
      try { contactData = typeof message.content === 'string' ? JSON.parse(message.content) : message.content; }
      catch (e) { contactData = { name: message.content }; }
      return (
        <View style={[styles.contactCard]}>
          <View style={styles.contactHeader}>
            <Image source={{ uri: contactData.avatar || `https://ui-avatars.com/api/?name=${contactData.name || 'Contact'}` }} style={[styles.contactAvatar]} />
            <View style={[styles.contactInfo]}>
              <Text style={[styles.contactName]}>{contactData.name || 'Shared Contact'}</Text>
              <Text style={[styles.contactSub]}>{(contactData.phone || contactData.email || 'Contact Info')}</Text>
            </View>
          </View>
          {contactData.userId && contactData.userId !== user.id && (
            <TouchableOpacity style={[styles.contactButton]} onPress={async () => {
              try {
                const dm = await require('../../services/api').getOrCreateDM(token, contactData.userId);
                refreshChannels();
                setChannelId(dm.id);
              } catch (err) { alert('Failed to start DM with contact'); }
            }}>
              <Text style={[styles.contactButtonText]}>Message Contact</Text>
            </TouchableOpacity>
          )}
        </View>
      );
    }
    if (message.type === 'poll') {
      return <PollMessageBlock message={message} onVote={handlePollVote} />;
    }
    return null;
  };

  return (
    <View style={[styles.container, isSelected && styles.selectedContainer]}>
      {selectionMode && (
        <TouchableOpacity style={[styles.checkboxWrap]} onPress={() => onToggleSelect && onToggleSelect(message.id)}>
          {isSelected ? <Text style={[styles.checkboxIcon, { color: '#3b82f6' }]}>🔘</Text> : <Text style={[styles.checkboxIcon]}>⚪</Text>}
        </TouchableOpacity>
      )}
      <Pressable style={[styles.messageRow, isOwn ? styles.ownMessageRow : styles.otherMessageRow]} onPress={() => {
        if (selectionMode && onToggleSelect) onToggleSelect(message.id);
      }}>
        <Image source={{ uri: message.sender.avatar || `https://ui-avatars.com/api/?name=${message.sender.username}` }} style={[styles.avatar]} />
        <View style={[styles.bubbleWrap, isOwn ? styles.ownBubbleWrap : styles.otherBubbleWrap]}>
          <View style={[styles.headerRow, isOwn ? styles.ownHeaderRow : styles.otherHeaderRow]}>
            {!isMediaOnly && (
              <View style={[styles.senderInfo]}>
                <Text style={[styles.senderName]}>{message.sender.username}</Text>
              </View>
            )}
            <Text style={[styles.time]}>{timeString}</Text>
            {isOwn && receiptIcon}
          </View>

          {message.quote && (
            <View style={[styles.quote]}>
              <View style={[styles.quoteHeader]}>
                <Text style={[styles.quoteSender]}>{message.quote.senderName}</Text>
              </View>
              <Text style={[styles.quoteText]}>{message.quote.content}</Text>
            </View>
          )}

          {renderSpecialMessage()}

          {message.content && !['poll', 'contact', 'sticker'].includes(message.type) && (
            <Text style={[styles.content]}>{message.content}</Text>
          )}

          {message.media && message.media.length > 0 && (
            <View style={styles.mediaContainer}>
              {message.media.map(renderMedia)}
            </View>
          )}

          {message.reactions && Object.keys(message.reactions).length > 0 && (
            <View style={[styles.reactionsContainer]}>
              {Object.entries(message.reactions).map(([emoji, users]) => {
                const hasReacted = users.includes(user.id);
                return (
                  <TouchableOpacity
                    key={emoji}
                    activeOpacity={0.8}
                    style={[styles.reactionButton, hasReacted && styles.reactionActive]}
                    onPress={() => handleReaction(emoji)}
                  >
                    <Text style={[styles.reactionEmoji]}>{emoji}</Text>
                    <Text style={[styles.reactionCount, hasReacted && styles.reactionCountActive]}>{users.length}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          )}

          {message.replyCount > 0 && (
            <TouchableOpacity style={[styles.replyRow]} activeOpacity={0.8} onPress={() => setActiveThread(message)}>
              <Text style={[styles.replyIcon]}>💬</Text>
              <Text style={[styles.replyText]}>{message.replyCount} {message.replyCount === 1 ? 'reply' : 'replies'}</Text>
            </TouchableOpacity>
          )}
        </View>
      </Pressable>

      {showActions && (
        <Pressable style={[styles.actionsBackdrop]} onPress={() => setShowActions(false)} />
      )}
      <View style={[styles.actionsMenu, showActions ? styles.actionsMenuVisible : styles.actionsMenuHidden]}>
        <TouchableOpacity style={[styles.actionsButton]} onPress={() => { handleReaction('👍'); setShowActions(false); }}>
          <Text style={[styles.actionsIcon]}>👍</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionsButton]} onPress={() => { handleReaction('❤️'); setShowActions(false); }}>
          <Text style={[styles.actionsIcon]}>❤️</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionsButton]} onPress={() => setShowEmojiPicker(true)}>
          <Text style={[styles.actionsIcon]}>➕</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionsButton]} onPress={() => { setReplyingTo(message); setShowActions(false); }}>
          <Text style={[styles.actionsIcon]}>↩️</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionsButton]} onPress={() => setActiveThread(message)}>
          <Text style={[styles.actionsIcon]}>🧵</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionsButton]} onPress={() => { onToggleSelect && onToggleSelect(message.id); setShowActions(false); }}>
          <Text style={[styles.actionsIcon]}>✅</Text>
        </TouchableOpacity>
        {isOwn && (
          <TouchableOpacity style={[styles.actionsButton]} onPress={() => {
            setShowActions(false);
            setConfirmConfig({
              title: 'Delete Message', message: 'Are you sure you want to delete this message?', confirmText: 'Delete', isDanger: true,
              onConfirm: () => removeMessage(message.id),
            });
          }}>
            <Text style={[styles.actionsIcon, { color: '#ef4444' }]}>🗑️</Text>
          </TouchableOpacity>
        )}
      </View>
      <ConfirmModal
        isOpen={!!confirmConfig}
        title={confirmConfig?.title}
        message={confirmConfig?.message}
        confirmText={confirmConfig?.confirmText}
        isDanger={confirmConfig?.isDanger}
        onConfirm={() => confirmConfig?.onConfirm()}
        onCancel={() => setConfirmConfig(null)}
      />
    </View>
  );
}

function PollMessageBlock({ message, onVote }) {
  let poll = {};
  try { poll = typeof message.content === 'string' ? JSON.parse(message.content) : message.content; }
  catch (e) { poll = { question: message.content, options: [] }; }
  const [voted, setVoted] = useState(false);

  const handleVote = (optionIndex) => {
    onVote(optionIndex);
    setVoted(true);
  };

  return (
    <View style={styles.pollCard}>
      <Text style={[styles.pollQuestion]}>{poll.question || 'Poll'}</Text>
      {poll.options?.map((opt, i) => {
        const votes = opt.votes?.length || 0;
        const total = poll.options.reduce((sum, o) => sum + (o.votes?.length || 0), 0) || 1;
        const pct = total ? Math.round((votes / total) * 100) : 0;
        return (
          <TouchableOpacity key={i} activeOpacity={0.8} style={[styles.pollOption]} onPress={() => handleVote(i)}>
            <Text style={[styles.pollOptionText]}>{opt.text}</Text>
            <View style={[styles.pollBarContainer]}>
              <View style={[styles.pollBar, { width: `${pct}%` }]} />
            </View>
            <Text style={[styles.pollVoteText]}>{votes} vote{votes !== 1 ? 's' : ''}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { display: 'flex', alignItems: 'flex-start', justifyContent: 'flex-start', width: '100%', marginBottom: 8 },
  selectedContainer: { backgroundColor: 'rgba(99, 102, 241, 0.1)', borderRadius: 8 },
  checkboxWrap: { display: 'flex', alignItems: 'center', justifyContent: 'center', width: 40, flexShrink: 0 },
  checkboxIcon: { fontSize: 24 },
  messageRow: { display: 'flex', gap: 8, flexDirection: 'row', maxWidth: '85%', position: 'relative' },
  ownMessageRow: { flexDirection: 'row-reverse' },
  otherMessageRow: { flexDirection: 'row' },
  avatar: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#1e293b' },
  bubbleWrap: { position: 'relative', flexShrink: 1, minWidth: 0 },
  ownBubbleWrap: { alignSelf: 'flex-end' },
  otherBubbleWrap: { alignSelf: 'flex-start' },
  headerRow: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 },
  ownHeaderRow: { flexDirection: 'row-reverse' },
  otherHeaderRow: { flexDirection: 'row' },
  senderInfo: { display: 'flex', alignItems: 'baseline', gap: 8, flexDirection: 'row' },
  senderName: { fontWeight: '600', color: '#f1f5f9', fontSize: 13 },
  time: { fontSize: 11, color: '#94a3b8' },
  receipt: { marginLeft: 6, fontSize: 14 },
  bubble: { padding: 8, borderRadius: 12 },
  quote: { backgroundColor: 'rgba(59, 130, 246, 0.1)', borderLeftWidth: 3, borderLeftColor: '#3b82f6', padding: 6, marginBottom: 8, borderRadius: 4 },
  quoteHeader: { display: 'flex', alignItems: 'center', gap: 4, marginBottom: 2 },
  quoteSender: { fontSize: 10, fontWeight: '700', color: '#3b82f6' },
  quoteText: { fontSize: 13, color: '#cbd5e1' },
  sticker: { marginTop: 4 },
  contactCard: { marginTop: 6, maxWidth: 280, backgroundColor: '#334155', borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: '#475569' },
  contactHeader: { padding: 12, flexDirection: 'row', alignItems: 'center', gap: 12, borderBottomWidth: 1, borderBottomColor: '#475569' },
  contactAvatar: { width: 44, height: 44, borderRadius: 22 },
  contactInfo: { flex: 1 },
  contactName: { fontWeight: '600', color: '#f1f5f9', fontSize: 15 },
  contactSub: { fontSize: 12, color: '#94a3b8', marginTop: 2 },
  contactButton: { width: '100%', padding: 10, marginTop: 8, alignItems: 'center', flexDirection: 'row', justifyContent: 'center', gap: 6 },
  contactButtonText: { color: '#3b82f6', fontWeight: '600', fontSize: 14 },
  pollCard: { marginTop: 6, padding: 12, backgroundColor: '#334155', borderRadius: 12, borderWidth: 1, borderColor: '#475569' },
  pollQuestion: { fontWeight: '600', color: '#f1f5f9', fontSize: 15, marginBottom: 10 },
  pollOption: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 6 },
  pollOptionText: { color: '#f1f5f9', fontSize: 14 },
  pollBarContainer: { flex: 1, height: 8, backgroundColor: '#475569', borderRadius: 4, marginHorizontal: 10, overflow: 'hidden' },
  pollBar: { height: '100%', backgroundColor: '#3b82f6' },
  pollVoteText: { fontSize: 12, color: '#94a3b8' },
  content: { color: '#cbd5e1', fontSize: 14, lineHeight: 20, marginTop: 4 },
  mediaContainer: { marginTop: 8, flexDirection: 'row', gap: 6 },
  mediaImage: { width: 200, height: 200, borderRadius: 6, backgroundColor: '#000' },
  mediaVideo: { width: 200, height: 200, borderRadius: 6, backgroundColor: '#000' },
  mediaAudio: { padding: 4, backgroundColor: '#1e293b', borderRadius: 30, flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1, borderColor: '#475569' },
  mediaFile: { marginTop: 8, padding: 12, backgroundColor: '#1e293b', borderRadius: 12, flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1, borderColor: '#475569', maxWidth: '100%' },
  mediaFileIcon: { backgroundColor: '#0f172a', borderWidth: 1, borderColor: '#475569', padding: 8, borderRadius: 8 },
  mediaFileInfo: { flexShrink: 1 },
  mediaFileName: { fontWeight: '600', fontSize: 14, color: '#f1f5f9' },
  mediaFileSize: { fontSize: 12, color: '#94a3b8' },
  reactionsContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 4, marginTop: 8 },
  reactionButton: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingVertical: 2, paddingHorizontal: 8, borderRadius: 999, backgroundColor: '#1e293b', borderWidth: 1, borderColor: '#475569' },
  reactionActive: { backgroundColor: 'rgba(99, 102, 241, 0.15)', borderColor: '#3b82f6' },
  reactionEmoji: { fontSize: 14 },
  reactionCount: { color: '#94a3b8', fontSize: 11, fontWeight: '600' },
  reactionCountActive: { color: '#3b82f6' },
  replyRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 8 },
  replyIcon: { fontSize: 16, color: '#3b82f6' },
  replyText: { color: '#3b82f6', fontSize: 13, fontWeight: '500' },
  actionsBackdrop: { position: 'absolute', inset: 0, zIndex: 40 },
  actionsMenu: { position: 'absolute', top: -16, right: 20, flexDirection: 'row', alignItems: 'center', gap: 2, padding: 2, borderRadius: 6, pointerEvents: 'none', zIndex: 50, opacity: 0, transform: [{ scale: 0.95 }] },
  actionsMenuVisible: { opacity: 1, pointerEvents: 'auto', transform: [{ scale: 1 }] },
  actionsMenuHidden: { opacity: 0, pointerEvents: 'none', transform: [{ scale: 0.95 }] },
  actionsButton: { padding: 6 },
  actionsIcon: { fontSize: 18 },
});
