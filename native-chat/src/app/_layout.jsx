import { TurboModuleRegistry } from 'react-native';
import { Slot } from 'expo-router';
import { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from '../context/AuthContext';
import { SocketProvider } from '../context/SocketContext';
import { ChatProvider } from '../context/ChatContext';
import { CallProvider } from '../context/CallContext';
import { initSound } from '../services/sound';

// Existing development APKs lack the new WebView and camera modules.
export default function RootLayout() {
  if (TurboModuleRegistry.get('RNCWebViewModule')) {
    const MobileClient = require('../components/MobileClient').default;
    return <MobileClient />;
  }
  return <LegacyLayout />;
}

function LegacyLayout() {
  useEffect(() => {
    initSound();
  }, []);

  return (
    <AuthProvider>
      <SocketProvider>
        <ChatProvider>
          <CallProvider>
            <StatusBar style="light" />
            <Slot />
          </CallProvider>
        </ChatProvider>
      </SocketProvider>
    </AuthProvider>
  );
}
