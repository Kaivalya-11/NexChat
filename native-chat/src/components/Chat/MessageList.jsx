import React, { useState, useEffect, useRef, useCallback } from 'react';
import { darkCanvas } from '../../theme';
import {
  View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator,
} from 'react-native';
import { useChat } from '../../context/ChatContext';
import { useAuth } from '../../context/AuthContext';
import MessageItem from './MessageItem';
import ConfirmModal from '../UI/ConfirmModal';

export default function MessageList({ query }) {
  const { messages, loadingMessages, loadMessages, activeChannelId, removeMessage, channels, sendMessage, pinnedMessages } = useChat();
  const { user } = useAuth();

  const [hasMore, setHasMore] = useState(true);
  const [isFetchingOlder, setIsFetchingOlder] = useState(false);
  const [selectedMessages, setSelectedMessages] = useState(new Set());
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);

  const selectionMode = selectedMessages.size > 0;

  const toggleSelect = (id) => {
    setSelectedMessages((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const clearSelection = () => setSelectedMessages(new Set());

  const handleCopy = () => {
    const textsToCopy = messages
      .filter((m) => selectedMessages.has(m.id))
      .map((m) => `[${new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}] ${m.sender.username}: ${m.content || '(Media)'}`)
      .join('\n');
    alert('Messages copied to clipboard');
    clearSelection();
  };

  const handleForward = () => {
    alert('Forward selected messages to another channel');
    clearSelection();
  };

  const handleDelete = () => {
    setShowConfirmDelete(true);
  };

  const confirmDelete = async () => {
    for (const id of selectedMessages) {
      await removeMessage(id);
    }
    setShowConfirmDelete(false);
    clearSelection();
  };

  useEffect(() => {
    setHasMore(true);
    setSelectedMessages(new Set());
  }, [activeChannelId]);

  const renderItem = useCallback(({ item }) => (
    <MessageItem
      message={item}
      isGrouped={false}
      isOwn={item.sender.id === user.id}
      isSelected={selectedMessages.has(item.id)}
      onToggleSelect={toggleSelect}
      selectionMode={selectionMode}
    />
  ), [user, selectedMessages, selectionMode]);

  const keyExtractor = (item) => item.id;

  const ListEmptyComponent = () => (
    <View style={[styles.emptyContainer]}>
      <Text style={[styles.emptyIcon]}>💬</Text>
      <Text style={[styles.emptyTitle]}>No messages yet</Text>
      <Text style={[styles.emptySub]}>Send a message to start the conversation in this channel.</Text>
    </View>
  );

  const ListHeaderComponent = () => (
    <View style={[styles.listSpacer, { height: 1 }]} />
  );

  const ListFooterComponent = () => (
    <View style={[styles.listSpacer, { height: 80 }]} />
  );

  return (
    <View style={[styles.container]}>
      {selectionMode && (
        <View style={[styles.selectionBar]}>
          <Text style={[styles.selectionText]}>{selectedMessages.size} selected</Text>
          <View style={[styles.selectionActions]}>
            <TouchableOpacity style={[styles.selectionIcon]} onPress={handleCopy}>
              <Text style={[styles.selectionIconText]}>📋</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.selectionIcon]} onPress={handleForward}>
              <Text style={[styles.selectionIconText]}>➡️</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.selectionIcon, { borderColor: '#ef4444' }]} onPress={handleDelete}>
              <Text style={[styles.selectionIconText, { color: '#ef4444' }]}>🗑️</Text>
            </TouchableOpacity>
            <View style={[styles.selectionDivider]} />
            <TouchableOpacity style={[styles.selectionIcon]} onPress={clearSelection}>
              <Text style={[styles.selectionIconText]}>❌</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {pinnedMessages[activeChannelId] && (
        <View style={[styles.pinned]}>
          <View style={[styles.pinnedContent]}>
            <Text style={[styles.pinnedIcon]}>📌</Text>
            <View style={[styles.pinnedTextWrap]}>
              <Text style={[styles.pinnedTitle]}>Pinned Message • {pinnedMessages[activeChannelId].sender.username}</Text>
              <Text style={[styles.pinnedBody]}>{pinnedMessages[activeChannelId].content || '(Media Message)'}</Text>
            </View>
          </View>
        </View>
      )}

      <FlatList
        data={query ? messages.filter(m => m.content?.toLowerCase().includes(query.toLowerCase())) : messages}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={ListEmptyComponent}
        ListHeaderComponent={ListHeaderComponent}
        ListFooterComponent={ListFooterComponent}
        onEndReached={() => {
          if (!isFetchingOlder && hasMore && activeChannelId) {
            setIsFetchingOlder(true);
            loadMessages(activeChannelId, messages[0]?.createdAt).then((count) => {
              if (count === 0 || count < 40) setHasMore(false);
              setIsFetchingOlder(false);
            }).catch(() => setIsFetchingOlder(false));
          }
        }}
        onEndReachedThreshold={0.5}
      />

      {loadingMessages && messages.length === 0 && (
        <View style={[styles.loadingContainer]}>
          <ActivityIndicator size="small" color="#3b82f6" />
          <Text style={[styles.loadingText]}>Loading messages...</Text>
        </View>
      )}

      <ConfirmModal
        isOpen={showConfirmDelete}
        title="Delete Messages"
        message={`Are you sure you want to delete ${selectedMessages.size} message(s)?`}
        confirmText="Delete"
        isDanger
        onConfirm={confirmDelete}
        onCancel={() => setShowConfirmDelete(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: darkCanvas },
  selectionBar: {
    position: 'absolute', top: 10, alignSelf: 'center', transform: [{ translateX: -50 }],
    backgroundColor: '#1e293b', borderWidth: 1, borderColor: '#3b82f6', borderRadius: 24,
    padding: 6, flexDirection: 'row', alignItems: 'center', gap: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.5, shadowRadius: 10, elevation: 8,
  },
  selectionText: { fontWeight: '600', color: '#f1f5f9', fontSize: 14, marginRight: 8 },
  selectionActions: { flexDirection: 'row', gap: 8 },
  selectionIcon: { width: 32, height: 32, borderRadius: 16, borderWidth: 1, borderColor: '#475569', justifyContent: 'center', alignItems: 'center', backgroundColor: '#0f172a' },
  selectionIconText: { fontSize: 18 },
  selectionDivider: { width: 1, height: 24, backgroundColor: '#475569', marginVertical: 2 },
  pinned: { padding: 12, backgroundColor: '#1e293b', borderBottomWidth: 1, borderBottomColor: '#475569' },
  pinnedContent: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  pinnedIcon: { color: '#3b82f6', fontSize: 20 },
  pinnedTextWrap: { flex: 1 },
  pinnedTitle: { fontSize: 12, fontWeight: '600', color: '#3b82f6', marginBottom: 2 },
  pinnedBody: { fontSize: 13, color: '#f1f5f9' },
  listContent: { padding: 12, paddingBottom: 100 },
  listSpacer: { height: 1 },
  loadingContainer: { padding: 20, alignItems: 'center', justifyContent: 'center' },
  loadingText: { color: '#94a3b8', marginTop: 8 },
  emptyContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  emptyIcon: { fontSize: 48, color: '#475569', marginBottom: 16 },
  emptyTitle: { fontSize: 18, fontWeight: '600', color: '#f1f5f9', marginBottom: 8 },
  emptySub: { color: '#94a3b8', fontSize: 14, lineHeight: 1.5, textAlign: 'center' },
});
