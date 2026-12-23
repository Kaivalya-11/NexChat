import React, { useState, useEffect } from 'react';
import { ActivityIndicator, Alert, BackHandler, Button, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Redirect } from 'expo-router';
import { darkCanvas } from '../theme';
import { useAuth } from '../context/AuthContext';
import { useChat } from '../context/ChatContext';
import * as api from '../services/api';
import Sidebar from '../components/Sidebar/Sidebar';
import ChatHeader from '../components/Chat/ChatHeader';
import MessageList from '../components/Chat/MessageList';
import MessageInput from '../components/Chat/MessageInput';
import FriendsView from '../components/Friends/FriendsView';
import ScreenEntrance from '../components/ScreenEntrance';

export default function ChatScreen() {
  const { user, token, updateProfile } = useAuth();
  const { activeChannelId: id, setActiveChannelId: select, refreshChannels, channels } = useChat();
  const [panel, setPanel] = useState(null);
  const [value, setValue] = useState('');
  const [busy, setBusy] = useState(false);
  const open = next => {
    setValue('');
    setPanel(next);
  };
  const back = () => {
    if (panel) open(null);
    else if (id) select(null);
    else return false;
    return true;
  };
  useEffect(() => {
    const listener = BackHandler.addEventListener('hardwareBackPress', back);
    return () => listener.remove();
  });

  if (!token) return <Redirect href="/login" />;
  if (!user) return <ActivityIndicator />;

  async function enter(friendId) {
    if (busy) return;
    setBusy(true);
    try {
      const channel = friendId
        ? await api.getOrCreateDM(token, friendId)
        : await api.createChannel(token, { name: value.trim(), description: '', members: [] });
      await refreshChannels();
      open(null);
      select(channel.id);
    } catch (error) {
      Alert.alert('Could not open conversation', error.message);
    } finally {
      setBusy(false);
    }
  }

  const account = () => Alert.alert(user.username, user.statusText || user.status || 'Signed in', [
    { text: 'Close' },
    { text: 'Edit status', onPress: () => open('status') },
  ]);
  const members = async () => {
    try {
      const data = await api.getChannelDetails(token, id);
      Alert.alert('Members', data.members.map(member => member.username || member).join('\n'));
    } catch (error) {
      Alert.alert('Could not load members', error.message);
    }
  };
  const submit = async () => {
    if (panel === 'create') return enter();
    try {
      await updateProfile( { statusText: value.trim() });
      open(null);
    } catch (error) {
      Alert.alert('Could not update status', error.message);
    }
  };
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: darkCanvas }}>
      {panel && (
        <ScreenEntrance scene={panel} style={{ flexDirection: 'row', padding: 8 }}>
          <TextInput autoFocus value={value} onChangeText={setValue}
            style={{ flex: 1, backgroundColor: '#1e293b', color: 'white', padding: 12 }}
            placeholderTextColor="#94a3b8"
            placeholder={{ search: 'Search loaded messages', create: 'Channel name', status: 'Custom status' }[panel]} />
          {panel !== 'search' && <Button title="Save" disabled={busy || !value.trim()} onPress={submit} />}
          <Button title="Close" onPress={() => open(null)} />
        </ScreenEntrance>
      )}
      {busy && <ActivityIndicator />}
      <ScreenEntrance scene={id} style={{ flex: 1 }}>
      {!id ? (
        <Sidebar onCreate={() => open('create')} onOpenProfile={account} onOpenSettings={account} onSelectChannel={() => open(null)} />
      ) : id === 'friends' ? (
        <>
          <Button title="Back to conversations" onPress={back} />
          <FriendsView onMessage={enter} />
        </>
      ) : channels.some(channel => channel.id === id) ? (
        <View key={id} style={{ flex: 1 }}>
          <ChatHeader onToggleSidebar={back} onOpenSearch={() => open('search')} onToggleMembers={members} />
          <View style={{ flex: 1 }}><MessageList query={panel === 'search' ? value : ''} /></View>
          <MessageInput />
        </View>
      ) : <Button title="Back to conversations" onPress={back} />}
      </ScreenEntrance>
    </SafeAreaView>
  );
}
