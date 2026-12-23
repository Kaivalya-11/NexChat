import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, Modal, FlatList,
} from 'react-native';
import { useChat } from '../../context/ChatContext';
import { useAuth } from '../../context/AuthContext';
import { useSocket } from '../../context/SocketContext';
import ConfirmModal from '../UI/ConfirmModal';

export default function ChatHeader({ onToggleMembers, onOpenSearch, onToggleSidebar }) {
  const { channels, activeChannelId, notifications, removeChannel } = useChat();
  const { user } = useAuth();
  const { onlineUsers } = useSocket();
  const [confirmConfig, setConfirmConfig] = useState(null);
  const [showSettingsModal, setShowSettingsModal] = useState(false);

  const channel = channels.find((c) => c.id === activeChannelId);

  if (!channel) {
    return (
      <View style={[styles.container, styles.headerLoading]}>
        <Text style={[styles.loadingText]}>Loading…</Text>
      </View>
    );
  }

  const getDMName = (c) => {
    if (c.name.startsWith('DM: ')) {
      const parts = c.name.replace('DM: ', '').split(' & ');
      return parts.find((p) => p !== user?.username) || c.name;
    }
    return c.name;
  };

  const getDMOtherUserStatus = (c) => {
    if (!user) return 'offline';
    const otherMemberId = c.members.find((m) => m !== user.id);
    const presence = onlineUsers[otherMemberId];
    return presence ? presence.status : 'offline';
  };

  const channelName = channel.isGroup ? channel.name : getDMName(channel);
  const status = getDMOtherUserStatus(channel);
  const statusColor = status === 'online' ? '#6366F1' : status === 'away' ? '#f59e0b' : status === 'dnd' ? '#ef4444' : '#94a3b8';
  const onlineCount = channel.members.filter((id) => onlineUsers[id]).length;

  return (
    <View style={[styles.container]}>
      <View style={[styles.channelBar]}>
        <View style={[styles.leftGroup]}>
          <TouchableOpacity style={[styles.sidebarButton]} onPress={onToggleSidebar}>
            <Text style={[styles.icon]}>☰</Text>
          </TouchableOpacity>
          <View style={[styles.iconWrap, channel.isGroup ? styles.hashtagIcon : styles.messageIcon]}>
            {channel.isGroup ? <Text style={[styles.icon]}>#</Text> : <Text style={[styles.icon]}>💬</Text>}
          </View>
          <View style={[styles.nameWrap]}>
            <View style={[styles.nameRow]}>
              <Text style={[styles.channelName]}>{channelName}</Text>
              {!channel.isGroup && (
                <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
              )}
            </View>
            <Text style={[styles.onlineText]}>ONLINE: {onlineCount}</Text>
          </View>
        </View>
        <View style={[styles.rightGroup]}>
          <TouchableOpacity style={[styles.actionButton]} onPress={onOpenSearch}>
            <Text style={[styles.icon]}>🔍</Text>
          </TouchableOpacity>
          {channel.isGroup && (
            <TouchableOpacity style={[styles.actionButton]} onPress={onToggleMembers}>
              <Text style={[styles.icon]}>👥</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity style={[styles.actionButton]} onPress={() => setShowSettingsModal(true)}>
            <Text style={[styles.icon]}>⚙️</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.actionButton]} onPress={() => {
            setConfirmConfig({
              title: channel.isGroup ? 'Leave Channel' : 'Delete Chat',
              message: channel.isGroup ? `Are you sure you want to leave #${channel.name}?` : `Are you sure you want to delete this chat?`,
              confirmText: channel.isGroup ? 'Leave' : 'Delete',
              isDanger: true,
              onConfirm: () => removeChannel(channel.id),
            });
          }}>
            <Text style={[styles.icon, { color: '#ef4444' }]}>🗑️</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Modal visible={showSettingsModal} transparent animationType="fade" onRequestClose={() => setShowSettingsModal(false)}>
        <View style={[styles.modalBackdrop]} onClick={() => setShowSettingsModal(false)}>
          <View style={[styles.modalCard]} onClick={(e) => e.stopPropagation()}>
            <Text style={[styles.modalTitle]}>Channel Settings</Text>
            <Text style={[styles.modalSub]}>{channel.description || channel.name}</Text>
            <TouchableOpacity style={[styles.modalClose]} onPress={() => setShowSettingsModal(false)}>
              <Text style={[styles.modalCloseText]}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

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

const styles = StyleSheet.create({
  container: { backgroundColor: '#1e293b', zIndex: 10 },
  headerLoading: { height: 60, justifyContent: 'center', alignItems: 'center' },
  loadingText: { color: '#94a3b8' },
  channelBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 12, borderBottomWidth: 1, borderBottomColor: '#475569' },
  leftGroup: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  sidebarButton: { padding: 4, marginRight: 4 },
  rightGroup: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconWrap: { width: 26, height: 26, borderRadius: 13, justifyContent: 'center', alignItems: 'center' },
  hashtagIcon: { backgroundColor: 'rgba(59, 130, 246, 0.2)' },
  messageIcon: { backgroundColor: 'rgba(99, 102, 241, 0.2)' },
  icon: { fontSize: 20, color: '#f1f5f9', textAlign: 'center' },
  nameWrap: { flex: 1, justifyContent: 'center' },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  channelName: { fontSize: 18, fontWeight: '700', color: '#f1f5f9' },
  statusDot: { width: 8, height: 8, borderRadius: 4 },
  onlineText: { fontSize: 11, color: '#94a3b8', marginTop: 2 },
  actionButton: { padding: 6 },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.75)', justifyContent: 'center', alignItems: 'center' },
  modalCard: { backgroundColor: '#1e293b', borderRadius: 16, padding: 24, width: '85%', maxWidth: 360, shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.5, shadowRadius: 20, elevation: 10 },
  modalTitle: { fontSize: 18, fontWeight: '700', color: '#f1f5f9', marginBottom: 8 },
  modalSub: { fontSize: 14, color: '#94a3b8', marginBottom: 20 },
  modalClose: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8, backgroundColor: '#3b82f6', alignItems: 'center' },
  modalCloseText: { fontSize: 14, fontWeight: '600', color: '#ffffff' },
});
