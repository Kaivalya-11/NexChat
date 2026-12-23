import React, { useState, useEffect, useRef } from 'react';
import { darkCanvas } from '../../theme';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList, Alert, Image, ActivityIndicator,
} from 'react-native';
import { useAuth } from '../../context/AuthContext';
import * as api from '../../services/api';

export default function FriendsView({ onMessage }) {
  const { token, user } = useAuth();
  const [activeTab, setActiveTab] = useState('all'); // all, requests, add
  const [friends, setFriends] = useState([]);
  const [requests, setRequests] = useState({ incoming: [], outgoing: [] });
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchFriends = async () => {
    try {
      const data = await api.getFriends(token);
      setFriends(data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchRequests = async () => {
    try {
      const data = await api.getFriendRequests(token);
      setRequests(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (activeTab === 'all') fetchFriends();
    else if (activeTab === 'requests') fetchRequests();
  }, [activeTab, token]);

  const searchDebounce = useRef(null);
  useEffect(() => {
    if (searchDebounce.current) clearTimeout(searchDebounce.current);
    if (activeTab === 'add' && searchQuery.trim().length > 0) {
      searchDebounce.current = setTimeout(async () => {
        setLoading(true);
        try {
          const res = await api.searchUsersForFriends(token, searchQuery);
          setSearchResults(res);
        } catch (err) {
          console.error(err);
        } finally {
          setLoading(false);
        }
      }, 500);
    } else {
      setSearchResults([]);
    }
    return () => { if (searchDebounce.current) clearTimeout(searchDebounce.current); };
  }, [searchQuery, activeTab, token]);

  const handleSendRequest = async (userId) => {
    try {
      await api.sendFriendRequest(token, userId);
      Alert.alert('Request sent!');
    } catch (err) {
      Alert.alert('Failed to send request', err.message || 'Failed to send request');
    }
  };

  const handleAcceptRequest = async (requestId) => {
    try {
      await api.acceptFriendRequest(token, requestId);
      fetchRequests();
      Alert.alert('Friend request accepted');
    } catch (err) {
      Alert.alert('Failed to accept request', err.message || 'Failed to accept request');
    }
  };

  const handleDeclineRequest = async (requestId) => {
    try {
      await api.declineFriendRequest(token, requestId);
      fetchRequests();
    } catch (err) {
      Alert.alert('Failed to decline request', err.message || 'Failed to decline request');
    }
  };

  const handleRemoveFriend = async (friendId) => {
    const ok = Alert.alert(
      'Remove friend',
      'Are you sure you want to remove this friend?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Remove', onPress: async () => {
          try {
            await api.removeFriend(token, friendId);
            fetchFriends();
            Alert.alert('Friend removed');
          } catch (err) {
            Alert.alert('Failed to remove friend', err.message || 'Failed to remove friend');
          }
        } },
      ]
    );
    return ok;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'online': return '#6366F1';
      case 'away': return '#f59e0b';
      case 'dnd': return '#ef4444';
      default: return '#94a3b8';
    }
  };

  const renderFriend = ({ item }) => (
    <TouchableOpacity style={[styles.card]} onPress={() => onMessage(item.id)}>
      <View style={[styles.cardLeft]}>
        <View style={[styles.avatarWrap]}>
          <View style={[styles.avatar]}>{item.avatar ? <Text style={[styles.avatarText]}>👤</Text> : <Text style={[styles.avatarText]}>👤</Text>}</View>
          <View style={[styles.statusDot, { backgroundColor: getStatusColor(item.status) }]} />
        </View>
        <View style={[styles.cardInfo]}>
          <Text style={[styles.cardName]}>{item.username}</Text>
          <Text style={[styles.cardStatus]}>{item.statusText || 'Offline'}</Text>
        </View>
      </View>
      <TouchableOpacity onPress={() => handleRemoveFriend(item.id)}><Text style={styles.cardAction}>Remove</Text></TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container]}>
      <View style={[styles.header]}>
        <View style={[styles.headerTitle]}>
          <Text style={[styles.headerIcon]}>👥</Text>
          <Text style={[styles.headerText]}>Friends</Text>
        </View>
        <View style={[styles.tabs]}>
          <TouchableOpacity style={[styles.tab, activeTab === 'all' && styles.tabActive]} onPress={() => setActiveTab('all')}>
            <Text style={[styles.tabText]}>All Friends</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.tab, activeTab === 'requests' && styles.tabActive]} onPress={() => setActiveTab('requests')}>
            <Text style={[styles.tabText]}>Requests</Text>
            {requests.incoming.length > 0 && (
              <View style={[styles.badge]}>
                <Text style={[styles.badgeText]}>{requests.incoming.length}</Text>
              </View>
            )}
          </TouchableOpacity>
          <TouchableOpacity style={[styles.tab, activeTab === 'add' && styles.tabAdd]} onPress={() => setActiveTab('add')}>
            <Text style={[styles.tabText]}>Add Friend</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={[styles.listContainer]}>
        {activeTab === 'all' && (
          <View style={[styles.section]}>
            <Text style={[styles.sectionTitle]}>All Friends — {friends.length}</Text>
            {friends.length === 0 ? (
              <View style={[styles.empty]}>
                <Text style={[styles.emptyIcon]}>👥</Text>
                <Text style={[styles.emptyText]}>You haven't added any friends yet.</Text>
                <TouchableOpacity style={[styles.emptyButton]} onPress={() => setActiveTab('add')}>
                  <Text style={[styles.emptyButtonText]}>Find people on NexChat</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <FlatList data={friends} renderItem={renderFriend} keyExtractor={(item) => item.id} removeClippedSubviews />
            )}
          </View>
        )}

        {activeTab === 'requests' && (
          <View style={[styles.section]}>
            {requests.incoming.length > 0 && (
              <View style={[styles.subSection]}>
                <Text style={[styles.sectionTitle]}>Incoming Requests — {requests.incoming.length}</Text>
                {requests.incoming.map((r) => (
                  <TouchableOpacity key={r.id} style={[styles.requestCard]} onPress={() => handleAcceptRequest(r.id)}>
                    <View style={[styles.cardLeft]}>
                      <View style={[styles.avatarWrap]}>
                        <View style={[styles.avatar]}>{r.user.avatar ? <Text style={[styles.avatarText]}>👤</Text> : <Text style={[styles.avatarText]}>👤</Text>}</View>
                      </View>
                      <View style={[styles.cardInfo]}>
                        <Text style={[styles.cardName]}>{r.user.username}</Text>
                      </View>
                    </View>
                    <View style={[styles.requestActions]}>
                      <TouchableOpacity style={[styles.acceptButton]} onPress={(e) => { e.stopPropagation(); handleAcceptRequest(r.id); }}>
                        <Text style={[styles.acceptText]}>✓</Text>
                      </TouchableOpacity>
                      <TouchableOpacity style={[styles.declineButton]} onPress={(e) => { e.stopPropagation(); handleDeclineRequest(r.id); }}>
                        <Text style={[styles.declineText]}>✕</Text>
                      </TouchableOpacity>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {requests.outgoing.length > 0 && (
              <View style={[styles.subSection]}>
                <Text style={[styles.sectionTitle]}>Sent Requests — {requests.outgoing.length}</Text>
                {requests.outgoing.map((r) => (
                  <TouchableOpacity key={r.id} style={[styles.requestCard]} onPress={() => handleDeclineRequest(r.id)}>
                    <View style={[styles.cardLeft]}>
                      <View style={[styles.avatarWrap]}>
                        <View style={[styles.avatar]}>{r.user.avatar ? <Text style={[styles.avatarText]}>👤</Text> : <Text style={[styles.avatarText]}>👤</Text>}</View>
                      </View>
                      <View style={[styles.cardInfo]}>
                        <Text style={[styles.cardName]}>{r.user.username}</Text>
                      </View>
                    </View>
                    <TouchableOpacity style={[styles.cancelButton]} onPress={(e) => { e.stopPropagation(); handleDeclineRequest(r.id); }}>
                      <Text style={[styles.cancelText]}>✕</Text>
                    </TouchableOpacity>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {requests.incoming.length === 0 && requests.outgoing.length === 0 && (
              <View style={[styles.empty]}>
                <Text style={[styles.emptyIcon]}>👤</Text>
                <Text style={[styles.emptyText]}>No pending friend requests.</Text>
              </View>
            )}
          </View>
        )}

        {activeTab === 'add' && (
          <View style={[styles.section]}>
            <Text style={[styles.sectionTitle]}>Add Friend</Text>
            <Text style={[styles.sectionSub]}>You can add friends with their NexChat username.</Text>
            <View style={[styles.searchWrap]}>
              <Text style={[styles.searchIcon]}>🔍</Text>
              <TextInput
                style={[styles.searchInput]}
                placeholder="Search by username…"
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
            </View>
            {loading && <ActivityIndicator size="small" color="#3b82f6" style={[styles.loadingCenter]} />}
            {!loading && searchResults.length > 0 && (
              <View style={[styles.subSection]}>
                <Text style={[styles.sectionTitle]}>Results</Text>
                {searchResults.map((u) => (
                  <TouchableOpacity key={u.id} style={[styles.searchResult]} onPress={() => handleSendRequest(u.id)}>
                    <View style={[styles.cardLeft]}>
                      <View style={[styles.avatarWrap]}>
                        <View style={[styles.avatar]}>{u.avatar ? <Text style={[styles.avatarText]}>👤</Text> : <Text style={[styles.avatarText]}>👤</Text>}</View>
                      </View>
                      <View style={[styles.cardInfo]}>
                        <Text style={[styles.cardName]}>{u.username}</Text>
                      </View>
                    </View>
                    <TouchableOpacity style={[styles.sendButton]} onPress={(e) => { e.stopPropagation(); handleSendRequest(u.id); }}>
                      <Text style={[styles.sendText]}>Send</Text>
                    </TouchableOpacity>
                  </TouchableOpacity>
                ))}
              </View>
            )}
            {!loading && searchQuery.trim().length > 0 && searchResults.length === 0 && (
              <View style={[styles.empty]}>
                <Text style={[styles.emptyText]}>No users found matching "{searchQuery}"</Text>
              </View>
            )}
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: darkCanvas },
  header: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#475569', flexDirection: 'row', alignItems: 'center', gap: 16 },
  headerTitle: { flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1, minWidth: 120 },
  headerIcon: { fontSize: 24 },
  headerText: { fontSize: 20, color: '#f1f5f9' },
  tabs: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  tab: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 },
  tabActive: { backgroundColor: '#1e293b' },
  tabAdd: { backgroundColor: 'rgba(99, 102, 241, 0.1)' },
  tabText: { color: '#f1f5f9', fontWeight: '600' },
  badge: { position: 'absolute', top: -4, right: -4, backgroundColor: '#ef4444', color: '#ffffff', fontSize: 10, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 10 },
  badgeText: { color: '#ffffff', fontSize: 10 },
  listContainer: { flex: 1, padding: 16 },
  section: { marginBottom: 16 },
  subSection: { marginBottom: 16 },
  sectionTitle: { fontSize: 14, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: 0.05, marginBottom: 12 },
  sectionSub: { color: '#94a3b8', fontSize: 14, marginBottom: 24 },
  empty: { alignItems: 'center', padding: 64, color: '#94a3b8' },
  emptyIcon: { fontSize: 64, opacity: 0.2, marginBottom: 16 },
  emptyText: { color: '#94a3b8', fontSize: 16, marginBottom: 16 },
  emptyButton: { backgroundColor: '#1e293b', borderWidth: 1, borderColor: '#475569', padding: 10, borderRadius: 12 },
  emptyButtonText: { color: '#f1f5f9', fontWeight: '600' },
  searchWrap: { position: 'relative', marginBottom: 32 },
  searchIcon: { position: 'absolute', top: 14, left: 16, color: '#94a3b8' },
  searchInput: { width: '100%', padding: 16, paddingLeft: 48, borderRadius: 12, borderWidth: 1, borderColor: '#6366F1', backgroundColor: '#1e293b', color: '#f1f5f9', fontSize: 16 },
  loadingCenter: { marginVertical: 20 },
  card: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, backgroundColor: '#1e293b', borderRadius: 12, marginBottom: 8, borderWidth: 1, borderColor: '#475569' },
  cardLeft: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  avatarWrap: { position: 'relative', width: 40, height: 40 },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#1e293b', justifyContent: 'center', alignItems: 'center' },
  avatarText: { fontSize: 20 },
  cardInfo: { flex: 1 },
  cardName: { fontWeight: '600', color: '#f1f5f9', fontSize: 17 },
  cardStatus: { fontSize: 14, color: '#94a3b8' },
  statusDot: { width: 10, height: 10, borderRadius: 5 },
  cardAction: { color: '#ef4444' },
  requestCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, backgroundColor: '#1e293b', borderRadius: 12, marginBottom: 8, borderWidth: 1, borderColor: '#475569' },
  requestActions: { flexDirection: 'row', gap: 8 },
  acceptButton: { backgroundColor: '#6366F1', color: '#fff', padding: 8, borderRadius: 50 },
  acceptText: { color: '#0f172a', fontSize: 20 },
  declineButton: { backgroundColor: '#334155', color: '#ef4444', padding: 8, borderRadius: 50 },
  declineText: { color: '#ef4444', fontSize: 20 },
  cancelButton: { padding: 8 },
  cancelText: { color: '#ef4444', fontSize: 20 },
  searchResult: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, backgroundColor: '#1e293b', borderRadius: 12, marginBottom: 8, borderWidth: 1, borderColor: '#475569' },
  sendButton: { backgroundColor: '#6366F1', color: '#fff', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 8, fontWeight: '700' },
  sendText: { color: '#0f172a' },
});
