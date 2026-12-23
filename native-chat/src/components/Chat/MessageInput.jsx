import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList, Alert, Image,
} from 'react-native';
import { useSocket } from '../../context/SocketContext';
import { useChat } from '../../context/ChatContext';
import { useAuth } from '../../context/AuthContext';
import * as api from '../../services/api';

const STICKERS = [
  { id: 'cat-love', name: 'Cat Love', url: 'https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif' },
  { id: 'pepe-hype', name: 'Pepe Hype', url: 'https://media.giphy.com/media/blSTtZehjAZ8I/giphy.gif' },
  { id: 'doge-cool', name: 'Doge Cool', url: 'https://media.giphy.com/media/qrwthQPP4P6vnJh813/giphy.gif' },
  { id: 'mind-blown', name: 'Mind Blown', url: 'https://media.giphy.com/media/26ufdipQqU2lhNA4g/giphy.gif' },
  { id: 'fire-lit', name: 'Fire', url: 'https://media.giphy.com/media/Lopx9eUi34rbq/giphy.gif' },
  { id: 'thumbs-up', name: 'Thumbs Up', url: 'https://media.giphy.com/media/13G7nlmwuVYC2Y/giphy.gif' },
  { id: 'party-blob', name: 'Party Blob', url: 'https://media.giphy.com/media/l3q2K5jinAlChoCLS/giphy.gif' },
  { id: 'pika-shock', name: 'Pikachu', url: 'https://media.giphy.com/media/3kzJvEciJa94SMW3hE/giphy.gif' },
];

export default function MessageInput({ isThread = false, threadParentId = null }) {
  const { socket } = useSocket();
  const { activeChannelId, typingUsers, replyingTo, setReplyingTo, sendMessage, channels } = useChat();
  const { token, user } = useAuth();

  const [content, setContent] = useState('');
  const [media, setMedia] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [showAttachMenu, setShowAttachMenu] = useState(false);
  const [showStickerPicker, setShowStickerPicker] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const channelId = activeChannelId;
  const currentChannel = channels?.find((c) => c.id === channelId);

  const channelTypers = typingUsers[channelId] ? Object.values(typingUsers[channelId]) : [];
  const showTyping = !isThread && channelTypers.length > 0;

  const handleTyping = (text) => {
    setContent(text);
    if (socket && channelId) {
      socket.emit('typing-start', { channelId });
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
      typingTimeoutRef.current = setTimeout(() => {
        socket.emit('typing-stop', { channelId });
      }, 2000);
    }
  };

  const typingTimeoutRef = useRef(null);

  const handleSend = () => {
    if (!content.trim() && media.length === 0) return;
    const messageData = {
      channelId,
      content: content.trim(),
      media,
      parentId: isThread ? threadParentId : null,
      quote: (!isThread && replyingTo) ? {
        messageId: replyingTo.id,
        senderName: replyingTo.sender.username,
        content: replyingTo.content || '',
      } : null,
    };
    setContent('');
    setMedia([]);
    setReplyingTo(null);
    if (socket) socket.emit('typing-stop', { channelId });
    sendMessage(messageData);
  };

  const handleSendSticker = (stickerUrl) => {
    if (channelId) {
      sendMessage({ channelId, type: 'sticker', content: stickerUrl, parentId: isThread ? threadParentId : null });
      setShowStickerPicker(false);
    }
  };

  const handleFileSelect = async (file) => {
    if (!file || !token) return;
    setIsUploading(true);
    try {
      const result = await api.uploadFile(token, file);
      setMedia((prev) => [...prev, result]);
    } catch (err) {
      Alert.alert('Error uploading file', err.message);
    } finally {
      setIsUploading(false);
    }
  };

  const removeMedia = (index) => {
    setMedia((prev) => prev.filter((_, i) => i !== index));
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new globalThis.MediaRecorder(stream);
      const audioChunks = [];
      mediaRecorder.ondataavailable = (event) => { if (event.data.size > 0) audioChunks.push(event.data); };
      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunks, { type: 'audio/webm' });
        const audioFile = new File([audioBlob], `voice_note_${Date.now()}.webm`, { type: 'audio/webm' });
        setIsUploading(true);
        try {
          const result = await api.uploadFile(token, audioFile);
          setMedia((prev) => [...prev, result]);
        } catch (err) {
          Alert.alert('Failed to upload voice note', err.message);
        } finally {
          setIsUploading(false);
          stream.getTracks().forEach((track) => track.stop());
        }
      };
      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      Alert.alert('Microphone access denied or not available');
    }
  };

  const stopRecording = () => {
    setIsRecording(false);
  };

  return (
    <View style={[styles.container]}>
      {showTyping && (
        <View style={[styles.typingBar]}>
          <View style={[styles.typingDots]}>
            <View style={[styles.typingDot]} />
            <View style={[styles.typingDot]} />
            <View style={[styles.typingDot]} />
          </View>
          <Text style={[styles.typingText]}>
            {channelTypers.length === 1 ? `${channelTypers[0]} is typing...` : `${channelTypers.length} people are typing...`}
          </Text>
        </View>
      )}

      {media.length > 0 && (
        <View style={[styles.mediaPreview]}>
          {media.map((m, i) => (
            <View key={i} style={[styles.mediaItem]}>
              {m.fileType === 'image' ? (
                <Image source={{ uri: m.url }} style={[styles.mediaImage]} />
              ) : (
                <Text style={[styles.mediaIcon]}>📄</Text>
              )}
              <TouchableOpacity style={[styles.removeMedia]} onPress={() => removeMedia(i)}>
                <Text style={[styles.removeMediaText]}>✕</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}

      {replyingTo && !isThread && (
        <View style={[styles.replyBar]}>
          <View style={[styles.replyContent]}>
            <View style={[styles.replyHeader]}>
              <Text style={[styles.replyLabel]}>Replying to {replyingTo.sender.username}</Text>
            </View>
            <Text style={[styles.replyText]}>{replyingTo.content || '(Media)'}</Text>
          </View>
          <TouchableOpacity style={[styles.cancelReply]} onPress={() => setReplyingTo(null)}>
            <Text style={[styles.cancelReplyText]}>✕</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={[styles.inputWrap]}>
        <View style={[styles.leftGroup]}>
          <TouchableOpacity style={[styles.attachButton, showAttachMenu && styles.attachActive]} onPress={() => setShowAttachMenu(!showAttachMenu)} disabled={isUploading}>
            <Text style={[styles.attachIcon]}>📎</Text>
          </TouchableOpacity>

          {showAttachMenu && (
            <View style={[styles.attachMenu]}>
              {[
                { label: 'Document', icon: '📄', action: 'file' },
                { label: 'Photos & videos', icon: '🖼️', action: 'image' },
                { label: 'Camera', icon: '📷', action: 'camera' },
                { label: 'Audio', icon: '🎙️', action: 'audio' },
                { label: 'Contact', icon: '👤', action: 'contact' },
                { label: 'Poll', icon: '📊', action: 'poll' },
                { label: 'New sticker', icon: '🏷️', action: 'sticker' },
              ].map((item, idx) => (
                <TouchableOpacity key={idx} style={[styles.attachMenuItem]} onPress={() => {
                  setShowAttachMenu(false);
                  if (item.action === 'camera') {
                    alert('Camera capture not available in this build');
                  } else if (item.action === 'contact') {
                    alert('Contact sharing not available in this build');
                  } else if (item.action === 'poll') {
                    alert('Poll creation not available in this build');
                  } else if (item.action === 'sticker') {
                    setShowStickerPicker(true);
                  }
                }}>
                  <Text style={[styles.attachMenuIcon]}>{item.icon}</Text>
                  <Text style={[styles.attachMenuLabel]}>{item.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {showStickerPicker && (
            <View style={[styles.stickerPicker]}>
              <View style={[styles.stickerPickerHeader]}>
                <Text style={[styles.stickerPickerTitle]}>Send a Sticker</Text>
                <TouchableOpacity style={[styles.stickerPickerClose]} onPress={() => setShowStickerPicker(false)}>
                  <Text style={[styles.stickerPickerCloseText]}>✕</Text>
                </TouchableOpacity>
              </View>
              <FlatList
                data={STICKERS}
                renderItem={({ item }) => (
                  <TouchableOpacity style={[styles.stickerItem]} activeOpacity={0.8} onPress={() => handleSendSticker(item.url)}>
                    <Image source={{ uri: item.url }} style={[styles.stickerImage]} />
                  </TouchableOpacity>
                )}
                keyExtractor={(item) => item.id}
                numColumns={4}
                contentContainerStyle={[styles.stickerGrid]}
              />
            </View>
          )}
        </View>

        <TextInput
          style={[styles.textInput]}
          value={content}
          onChangeText={handleTyping}
          placeholder={isUploading ? 'Uploading…' : isRecording ? 'Recording voice note…' : 'Type a message…'}
          editable={!isUploading && !isRecording}
          multiline
          numberOfLines={1}
        />

        <View style={[styles.rightGroup]}>
          <TouchableOpacity style={[styles.emojiButton]} activeOpacity={0.8} onPress={() => setShowEmojiPicker(!showEmojiPicker)}>
            <Text style={[styles.emojiIcon]}>😀</Text>
          </TouchableOpacity>
          {showEmojiPicker && (
            <View style={[styles.emojiPickerContainer]}>
              <FlatList
                data={['👍', '❤️', '😂', '😮', '🎉', '🔥', '😭', '🤔', '🙏', '💯', '😎', '🎉', '🍕', '🍔', '🍦', '🎂']}
                renderItem={({ item }) => (
                  <TouchableOpacity style={[styles.emojiItem]} activeOpacity={0.8} onPress={() => {
                    setContent((prev) => prev + item);
                    setShowEmojiPicker(false);
                  }}>
                    <Text style={[styles.emojiText]}>{item}</Text>
                  </TouchableOpacity>
                )}
                keyExtractor={(item) => item}
                numColumns={6}
                contentContainerStyle={[styles.emojiGrid]}
              />
            </View>
          )}
          {isRecording ? (
            <TouchableOpacity style={[styles.stopButton]} onPress={stopRecording}>
              <Text style={[styles.stopIcon]}>⏹️</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={[styles.micButton]} activeOpacity={0.8} onPress={startRecording} disabled={isUploading}>
              <Text style={[styles.micIcon]}>🎙️</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity style={[styles.sendButton, ((!content.trim() && media.length === 0) || isUploading) && styles.sendDisabled]} onPress={handleSend} disabled={(!content.trim() && media.length === 0) || isUploading}>
            <Text style={[styles.sendIcon]}>➤</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 10, backgroundColor: '#1e293b' },
  typingBar: { position: 'absolute', top: -36, left: 16, flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#0f172a', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12, borderWidth: 1, borderColor: '#475569' },
  typingDots: { flexDirection: 'row', gap: 4 },
  typingDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#94a3b8' },
  typingText: { fontSize: 12, color: '#94a3b8' },
  mediaPreview: { flexDirection: 'row', gap: 8, marginBottom: 8, padding: 8, backgroundColor: '#1e293b', borderRadius: 8, borderWidth: 1, borderColor: '#475569' },
  mediaItem: { position: 'relative', width: 60, height: 60, borderRadius: 6, overflow: 'hidden', backgroundColor: '#0f172a' },
  mediaImage: { width: '100%', height: '100%' },
  mediaIcon: { fontSize: 24, color: '#94a3b8' },
  removeMedia: { position: 'absolute', top: 2, right: 2, width: 16, height: 16, borderRadius: 8, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  removeMediaText: { color: '#ffffff', fontSize: 10 },
  replyBar: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#334155', padding: 8, borderRadius: 12, borderLeftWidth: 4, borderLeftColor: '#3b82f6', marginBottom: 8 },
  replyContent: { flex: 1 },
  replyHeader: { display: 'flex', alignItems: 'center', gap: 4, marginBottom: 2 },
  replyLabel: { fontSize: 11, fontWeight: '600', color: '#3b82f6' },
  replyText: { fontSize: 12, color: '#94a3b8' },
  cancelReply: { padding: 4 },
  cancelReplyText: { color: '#94a3b8', fontSize: 18 },
  inputWrap: { display: 'flex', alignItems: 'center', backgroundColor: '#0f172a', padding: 8, borderWidth: 1, borderColor: '#475569', borderRadius: 10 },
  leftGroup: { flexDirection: 'row', alignItems: 'center', marginRight: 8 },
  attachButton: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#334155', justifyContent: 'center', alignItems: 'center', marginRight: 8 },
  attachActive: { backgroundColor: 'rgba(128, 128, 128, 0.15)' },
  attachIcon: { fontSize: 18 },
  attachMenu: { backgroundColor: '#1e293b', borderRadius: 12, padding: 8, width: 200, shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.3, shadowRadius: 12, elevation: 10 },
  attachMenuItem: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 8, paddingHorizontal: 10, borderRadius: 8 },
  attachMenuIcon: { fontSize: 18, width: 24 },
  attachMenuLabel: { color: '#f1f5f9', fontSize: 14 },
  stickerPicker: { backgroundColor: '#1e293b', borderRadius: 12, padding: 12, width: 320 },
  stickerPickerHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, paddingBottom: 8, borderBottomWidth: 1, borderBottomColor: '#475569' },
  stickerPickerTitle: { fontSize: 16, fontWeight: '600', color: '#f1f5f9' },
  stickerPickerClose: { padding: 4 },
  stickerPickerCloseText: { color: '#94a3b8', fontSize: 18 },
  stickerGrid: { paddingRight: 4 },
  stickerItem: { alignItems: 'center', width: 60 },
  stickerImage: { width: 48, height: 48, borderRadius: 8 },
  textInput: { flex: 1, backgroundColor: '#0f172a', color: '#f1f5f9', padding: 10, borderRadius: 10, fontSize: 15, marginRight: 8, minHeight: 40 },
  rightGroup: { flexDirection: 'row', alignItems: 'center', paddingBottom: 4 },
  emojiButton: { padding: 6 },
  emojiIcon: { fontSize: 22 },
  emojiPickerContainer: { backgroundColor: '#1e293b', borderRadius: 12, padding: 8 },
  emojiGrid: { paddingRight: 4 },
  emojiItem: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center', backgroundColor: '#334155' },
  emojiText: { fontSize: 20 },
  micButton: { padding: 6 },
  micIcon: { fontSize: 22 },
  stopButton: { padding: 6 },
  stopIcon: { fontSize: 22, color: '#ef4444' },
  sendButton: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 10, backgroundColor: '#3b82f6', alignItems: 'center', justifyContent: 'center' },
  sendDisabled: { opacity: 0.6 },
  sendIcon: { color: '#ffffff', fontSize: 16, fontWeight: '700' },
});
