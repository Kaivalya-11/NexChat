import React, { useState } from 'react';
import { darkCanvas } from '../../theme';
import {
  Image, View, Text, TouchableOpacity, StyleSheet, FlatList,
} from 'react-native';
import { useChat } from '../../context/ChatContext';
import { useAuth } from '../../context/AuthContext';
import { useSocket } from '../../context/SocketContext';

export default function Sidebar({ onOpenProfile, onCreate, onOpenSettings, theme = 'Dark', onSelectChannel }) {
  const { channels, activeChannelId, setActiveChannelId, unreadCounts, removeChannel } = useChat();
  const { user, logout } = useAuth();
  const { onlineUsers } = useSocket();

  const handleSelect = (id) => {
    setActiveChannelId(id);
    if (onSelectChannel) onSelectChannel();
  };

  const groupChannels = channels.filter((c) => c.isGroup);
  const dmChannels = channels.filter((c) => !c.isGroup);

  const getStatusColor = (status) => {
    switch (status) {
      case 'online': return '#6366F1';
      case 'away': return '#f59e0b';
      case 'dnd': return '#ef4444';
      default: return '#94a3b8';
    }
  };

  const getDMOtherUserStatus = (channel) => {
    const otherMemberId = channel.members.find((m) => m !== user.id);
    const presence = onlineUsers[otherMemberId];
    return presence ? presence.status : 'offline';
  };

  const getDMName = (channel) => {
    if (channel.name.startsWith('DM: ')) {
      const parts = channel.name.replace('DM: ', '').split(' & ');
      return parts.find((p) => p !== user.username) || channel.name;
    }
    return channel.name;
  };


  const renderChannelItem = ({ item }) => {
    const isActive = activeChannelId === item.id;
    const hasUnread = !!unreadCounts[item.id] && !isActive;
    return (
      <TouchableOpacity style={[styles.channelItem, isActive && styles.channelItemActive]} onPress={() => handleSelect(item.id)}>
        <View style={[styles.itemIcon, isActive && styles.itemIconActive]}>
          <Text style={[styles.icon]}>#</Text>
        </View>
        <Text style={[styles.itemName, isActive && styles.itemNameActive, hasUnread && styles.itemNameUnread]}>
          {item.name}
        </Text>
        {hasUnread && (
          <View style={[styles.unreadBadge]}>
            <Text style={[styles.unreadText]}>{unreadCounts[item.id]}</Text>
          </View>
        )}
        {isActive && (
          <TouchableOpacity style={[styles.settingsButton]} onPress={(e) => { e.stopPropagation(); onOpenSettings(); }}>
            <Text style={[styles.settingsIcon]}>⚙️</Text>
          </TouchableOpacity>
        )}
      </TouchableOpacity>
    );
  };

  const renderDMItem = ({ item }) => {
    const isActive = activeChannelId === item.id;
    const status = getDMOtherUserStatus(item);
    const hasUnread = !!unreadCounts[item.id] && !isActive;
    return (
      <TouchableOpacity style={[styles.channelItem, isActive && styles.channelItemActive]} onPress={() => handleSelect(item.id)}>
        <View style={[styles.dmAvatar]}>
          <View style={[styles.avatarWrap, isActive && styles.avatarActive]}>
            <Text style={[styles.avatarText]}>💬</Text>
          </View>
          <View style={[styles.statusDot, { backgroundColor: getStatusColor(status) }]} />
        </View>
        <Text style={[styles.itemName, isActive && styles.itemNameActive, hasUnread && styles.itemNameUnread]}>
          {getDMName(item)}
        </Text>
        {hasUnread && (
          <View style={[styles.unreadBadge]}>
            <Text style={[styles.unreadText]}>{unreadCounts[item.id]}</Text>
          </View>
        )}
        {isActive && (
          <TouchableOpacity style={[styles.settingsButton]} onPress={(e) => { e.stopPropagation(); onOpenSettings(); }}>
            <Text style={[styles.settingsIcon]}>⚙️</Text>
          </TouchableOpacity>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={[styles.container]}>
      <View style={[styles.header]}>
        <Image source={require('../../../assets/new nexchat-icon.png')} style={{width:40,height:40,borderRadius:10,marginBottom:6}} />
        <Text style={[styles.appTitle]}>NexChat</Text>
      </View>

      <View style={[styles.listContainer]}>
        <View style={[styles.section]}>
          <TouchableOpacity style={[styles.friendsItem, activeChannelId === 'friends' && styles.friendsItemActive]} onPress={() => handleSelect('friends')}>
            <Text style={[styles.icon]}>👥</Text>
            <Text style={[styles.itemName, activeChannelId === 'friends' && styles.itemNameActive]}>Friends</Text>
          </TouchableOpacity>
          <View style={[styles.sectionHeader]}>
            <Text style={[styles.sectionTitle]}>CHANNELS</Text>
            <TouchableOpacity style={[styles.addButton]} onPress={() => onCreate()}>
              <Text style={[styles.addIcon]}>+</Text>
            </TouchableOpacity>
          </View>
          {groupChannels.length === 0 ? (
            <View style={[styles.emptySection]}>
              <Text style={[styles.emptyText]}>You aren't in any channels yet.</Text>
              <TouchableOpacity style={[styles.emptyButton]} onPress={() => onCreate()}>
                <Text style={[styles.emptyButtonText]}>Create Channel</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <FlatList data={groupChannels} renderItem={renderChannelItem} keyExtractor={(item) => item.id} removeClippedSubviews />
          )}
        </View>

        <View style={[styles.section]}>
          <View style={[styles.sectionHeader]}>
            <Text style={[styles.sectionTitle]}>DIRECT MESSAGES</Text>
            <TouchableOpacity style={[styles.addButton]} onPress={() => handleSelect('friends')}>
              <Text style={[styles.addIcon]}>+</Text>
            </TouchableOpacity>
          </View>
          {dmChannels.length === 0 ? (
            <View style={[styles.emptySection]}>
              <Text style={[styles.emptyText]}>No direct messages yet.</Text>
              <TouchableOpacity style={[styles.emptyButton]} onPress={() => handleSelect('friends')}>
                <Text style={[styles.emptyButtonText]}>Start a Chat</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <FlatList data={dmChannels} renderItem={renderDMItem} keyExtractor={(item) => item.id} removeClippedSubviews />
          )}
        </View>
      </View>

      <View style={[styles.profilePanel]}>
        <TouchableOpacity style={[styles.profileRow]} onPress={onOpenProfile}>
          <View style={[styles.profileAvatar]}>{user?.avatar ? <Text style={[styles.avatarText]}>👤</Text> : <Text style={[styles.avatarText]}>👤</Text>}</View>
          <View style={[styles.profileInfo]}>
            <Text style={[styles.profileName]}>{user?.username || 'User'}</Text>
            <Text style={[styles.profileStatus]}>{theme} theme</Text>
          </View>
          <Text style={[styles.profileChevron]}>›</Text>
        </TouchableOpacity>
        <View style={[styles.divider]} />
        <TouchableOpacity style={[styles.settingsRow]} onPress={onOpenSettings}>
          <Text style={[styles.settingsIcon]}>⚙️</Text>
          <Text style={[styles.settingsLabel]}>Settings</Text>
          <Text style={[styles.profileChevron]}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.logoutRow]} onPress={logout}>
          <Text style={[styles.logoutIcon]}>🚪</Text>
          <Text style={[styles.logoutLabel]}>Log out</Text>
          <Text style={[styles.profileChevron]}>›</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: darkCanvas },
  header: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#475569', alignItems: 'center' },
  appTitle: { fontSize: 22, fontWeight: '700', color: '#3b82f6' },
  listContainer: { flex: 1 },
  section: { paddingVertical: 8 },
  friendsItem: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 12, marginHorizontal: 12, marginBottom: 6 },
  friendsItemActive: { backgroundColor: '#1e293b', borderWidth: 1, borderColor: '#475569' },

  itemName: { flex: 1, fontWeight: '500', color: '#cbd5e1', fontSize: 15 },
  itemNameActive: { color: '#f1f5f9', fontWeight: '600' },
  itemNameUnread: { color: '#f1f5f9' },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 12, marginBottom: 6 },
  sectionTitle: { fontSize: 11, fontWeight: '500', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: 1 },
  addButton: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#334155', justifyContent: 'center', alignItems: 'center' },
  addIcon: { fontSize: 14, color: '#f1f5f9' },
  channelItem: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: 10, marginHorizontal: 12, marginBottom: 2 },
  channelItemActive: { backgroundColor: '#1e293b', borderWidth: 1, borderColor: '#475569', borderLeftWidth: 4, borderLeftColor: '#3b82f6' },
  itemIcon: { width: 26, height: 26, borderRadius: 13, backgroundColor: 'rgba(59, 130, 246, 0.2)', justifyContent: 'center', alignItems: 'center' },
  itemIconActive: { backgroundColor: '#3b82f6' },
  icon: { fontSize: 16, color: '#3b82f9' },
  unreadBadge: { backgroundColor: '#3b82f6', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
  unreadText: { color: '#ffffff', fontSize: 10, fontWeight: '700' },
  settingsButton: { padding: 2 },

  dmAvatar: { position: 'relative', width: 28, height: 28 },
  avatarWrap: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#334155', justifyContent: 'center', alignItems: 'center' },
  avatarActive: { backgroundColor: '#1e293b', borderWidth: 1, borderColor: '#475569' },

  statusDot: { position: 'absolute', bottom: -2, right: -2, width: 10, height: 10, borderRadius: 5, borderWidth: 2, borderColor: '#0f172a' },
  emptySection: { padding: 16, textAlign: 'center', color: '#94a3b8' },
  emptyText: { color: '#94a3b8', fontSize: 14, marginBottom: 12 },
  emptyButton: { backgroundColor: '#1e293b', color: '#f1f5f9', borderWidth: 1, borderColor: '#475569', padding: 8, borderRadius: 8, fontSize: 14, fontWeight: '600' },
  emptyButtonText: { color: '#f1f5f9' },
  profilePanel: { padding: 16, borderTopWidth: 1, borderTopColor: '#475569' },
  profileRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10 },
  profileAvatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#334155', justifyContent: 'center', alignItems: 'center' },
  avatarText: { fontSize: 18 },
  profileInfo: { flex: 1 },
  profileName: { fontWeight: '600', color: '#f1f5f9', fontSize: 15 },
  profileStatus: { fontSize: 12, color: '#94a3b8' },
  profileChevron: { color: '#94a3b8', fontSize: 18 },
  divider: { height: 1, backgroundColor: '#475569', marginVertical: 8 },
  settingsRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10 },
  settingsIcon: { color: '#3b82f6', fontSize: 20 },
  settingsLabel: { fontWeight: '600', color: '#f1f5f9', fontSize: 15 },
  logoutRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10 },
  logoutIcon: { color: '#ef4444', fontSize: 20 },
  logoutLabel: { fontWeight: '600', color: '#f1f5f9', fontSize: 15 },
});
