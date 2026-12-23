import React, { useEffect, useRef, useState } from 'react';
import { Alert, BackHandler, Linking, Platform, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import * as SecureStore from 'expo-secure-store';
import { WebView } from 'react-native-webview';
import { darkCanvas } from '../theme';

const baseUrl = 'https://nexchat.invalid/';
const source = { html: require('../../mobile-web/client.generated.json').html, baseUrl };
const key = 'chat_token';

function openExternal(url) {
  if (/^https:\/\//i.test(url) && !url.startsWith(baseUrl)) {
    Linking.openURL(url).catch(() => Alert.alert('Unable to open link'));
  }
}

const styles = StyleSheet.create({
  dark: { flex: 1, backgroundColor: darkCanvas },
  light: { flex: 1, backgroundColor: '#F8FAFC' },
});
const origins = ['*'];
function shouldNavigate({url}) {
  if (url === baseUrl || url === 'about:blank') return true;
  openExternal(url);
  return false;
}
function handleNewWindow({nativeEvent}) {
  openExternal(nativeEvent.targetUrl);
}

export default function MobileClient() {
  const web = useRef(null);
  const [light, setLight] = useState(false);
  const [generation, setGeneration] = useState(0);
  const pending = useRef(Promise.resolve());
  useEffect(() => {
    const handler = BackHandler.addEventListener('hardwareBackPress', () => {
      web.current?.injectJavaScript('window.mobileBack?.();true;');
      return true;
    });
    return () => handler.remove();
  }, []);

  const receive = React.useCallback(({nativeEvent: {url, data}}) => {
    if (url !== baseUrl && url !== baseUrl.slice(0, -1) && url !== 'about:blank') return;
    let event;
    try { event = JSON.parse(data); } catch { return; }
    const value = event?.value;
    if (event?.type === 'ready') {
      pending.current.then(() => SecureStore.getItemAsync(key)).catch(() => null).then(token => {
        web.current?.injectJavaScript('window.startNexChat?.(' + JSON.stringify(token) + ');true;');
      });
    } else if (event?.type === 'session' && (value === null || typeof value === 'string')) {
      pending.current = pending.current.then(() => value
        ? SecureStore.setItemAsync(key, value) : SecureStore.deleteItemAsync(key))
        .catch(() => Alert.alert('Could not update saved login'));
    } else if (event?.type === 'theme') {
      setLight(value === 'light');
    } else if (event?.type === 'background' && Platform.OS === 'android') {
      BackHandler.exitApp();
    }
  }, []);

  const restart = React.useCallback(() => setGeneration(n => n + 1), []);
  const surface = light ? styles.light : styles.dark;
  return (
    <SafeAreaView style={surface}>
      <StatusBar style={light ? 'dark' : 'light'} />
      <WebView
        ref={web} key={generation} source={source} style={surface}
        originWhitelist={origins} onMessage={receive}
        onShouldStartLoadWithRequest={shouldNavigate}
        onOpenWindow={handleNewWindow}
        onRenderProcessGone={restart}
        onContentProcessDidTerminate={restart}
        allowFileAccess={false} mixedContentMode="never"
        allowsInlineMediaPlayback mediaPlaybackRequiresUserAction={false}
        mediaCapturePermissionGrantType="grantIfSameHostElsePrompt"
        automaticallyAdjustContentInsets={false}
        overScrollMode="never" bounces={false}
      />
    </SafeAreaView>
  );
}
