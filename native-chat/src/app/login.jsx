import { recoverPassword } from '../services/api';
import { useState } from 'react';
import { darkCanvas } from '../theme';
import ScreenEntrance from '../components/ScreenEntrance';
import {
  Image, Text, TextInput, TouchableOpacity, StyleSheet, Alert, KeyboardAvoidingView, ScrollView,
} from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '../context/AuthContext';

export default function LoginScreen() {
  const [signUp, setSignUp] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, register } = useAuth();
  const [recovery, setRecovery] = useState('');
  const [code, setCode] = useState('');
  const [confirmation, setConfirmation] = useState('');

  const changeStep = (step) => {
    setPassword('');
    setConfirmation('');
    setCode('');
    setRecovery(step);
  };

  const reset = async () => {
    if (loading) return;
    if (!username.trim()) return Alert.alert('Enter your username');
    if (recovery === 'verify') {
      if (!/^\d{8}$/.test(code)) return Alert.alert('Enter the 8-digit code');
      if (password.length < 12) return Alert.alert('Use at least 12 characters');
      if (password !== confirmation) return Alert.alert('Passwords don’t match');
    }
    setLoading(true);
    try {
      if (recovery === 'request') {
        await recoverPassword(username.trim());
        changeStep('verify');
      } else {
        await recoverPassword(username.trim(), code, password);
        changeStep('');
        Alert.alert('Password updated', 'Sign in with your new password.');
      }
    } catch (err) {
      Alert.alert('Password recovery', err.message);
    } finally {
      setLoading(false);
    }
  };

  const submit = async () => {
    if (loading) return;
    const name = username.trim();
    const address = email.trim();
    if (!name || !password || (signUp && !address)) {
      return Alert.alert('Missing details', 'Please fill in all fields.');
    }
    if (signUp && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) {
      return Alert.alert('Invalid email', 'Enter a valid email address.');
    }
    setLoading(true);
    try {
      if (signUp) {
        await register({ username: name, email: address, password });
      } else {
        await login(name, password);
      }
      router.replace('/chat');
    } catch (err) {
      Alert.alert(signUp ? 'Registration failed' : 'Sign in failed',
        err instanceof Error ? err.message : 'Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior="padding">
      <ScreenEntrance scene={signUp} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.card} keyboardShouldPersistTaps="handled">
        <Image source={require('../../assets/new nexchat-icon.png')} style={{width:88,height:88,borderRadius:20,alignSelf:'center',marginBottom:20}} />
        {recovery ? <>
          <Text style={styles.title}>{recovery === 'request' ? 'Forgot your password?' : 'Check your email'}</Text>
          <Text style={styles.subtitle}>{recovery === 'request' ? 'Enter your username to get a reset code at your account email.' : 'If the account exists, we’ll email an 8-digit code. It expires in 10 minutes.'}</Text>
          {recovery === 'request' ?
            <TextInput style={styles.input} placeholder="Username" accessibilityLabel="Username" placeholderTextColor="#94a3b8"
              autoCapitalize="none" autoCorrect={false} value={username} onChangeText={setUsername} editable={!loading} /> :
            <>
              <TextInput style={styles.input} accessibilityLabel="Reset code" placeholder="8-digit code" placeholderTextColor="#94a3b8"
                keyboardType="number-pad" maxLength={8} value={code} onChangeText={setCode} editable={!loading} />
              <TextInput style={styles.input} accessibilityLabel="New password" placeholder="New password (12+ characters)" placeholderTextColor="#94a3b8"
                secureTextEntry autoComplete="new-password" value={password} onChangeText={setPassword} editable={!loading} />
              <TextInput style={styles.input} accessibilityLabel="Confirm password" placeholder="Confirm password" placeholderTextColor="#94a3b8"
                secureTextEntry autoComplete="new-password" value={confirmation} onChangeText={setConfirmation} editable={!loading} />
            </>}
          <TouchableOpacity accessibilityRole="button" style={styles.button} disabled={loading} onPress={reset}>
            <Text style={styles.buttonText}>{loading ? 'Please wait…' : recovery === 'request' ? 'Send reset code' : 'Reset password'}</Text>
          </TouchableOpacity>
          {recovery === 'verify' && <TouchableOpacity accessibilityRole="button" style={styles.linkButton} disabled={loading} onPress={() => changeStep('request')}>
            <Text style={styles.linkText}>Request another code after 1 minute</Text>
          </TouchableOpacity>}
          <TouchableOpacity accessibilityRole="button" style={styles.linkButton} disabled={loading} onPress={() => changeStep('')}>
            <Text style={styles.linkText}>Back to sign in</Text>
          </TouchableOpacity>
        </> : <>
        <Text style={styles.title}>{signUp ? 'Create an account' : 'Welcome to NexChat'}</Text>
        <Text style={styles.subtitle}>{signUp ? 'Choose a username for NexChat' : 'Sign in to continue'}</Text>
        <TextInput
          style={styles.input} placeholder="Username" placeholderTextColor="#94a3b8"
          accessibilityLabel="Username" value={username} onChangeText={setUsername}
          autoCapitalize="none" autoCorrect={false} editable={!loading}
        />
        {signUp && (
          <TextInput
            style={styles.input} placeholder="Email address" placeholderTextColor="#94a3b8"
            accessibilityLabel="Email address" value={email} onChangeText={setEmail}
            autoCapitalize="none" autoCorrect={false} autoComplete="email"
            keyboardType="email-address" editable={!loading}
          />
        )}
        <TextInput
          style={styles.input} placeholder="Password" placeholderTextColor="#94a3b8"
          accessibilityLabel="Password" value={password} onChangeText={setPassword}
          autoComplete={signUp ? 'new-password' : 'current-password'}
          secureTextEntry editable={!loading} onSubmitEditing={submit}
        />
        {!signUp && <TouchableOpacity accessibilityRole="button" style={[styles.linkButton, { alignSelf: 'flex-end' }]} disabled={loading} onPress={() => changeStep('request')}>
          <Text style={[styles.linkText, { color: '#a5b4fc' }]}>Forgot password?</Text>
        </TouchableOpacity>}
        <TouchableOpacity accessibilityRole="button" style={styles.button} onPress={submit} disabled={loading}>
          <Text style={styles.buttonText}>
            {signUp ? (loading ? 'Creating account...' : 'Create account') : (loading ? 'Signing in...' : 'Sign in')}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity accessibilityRole="button" style={styles.linkButton} disabled={loading}
          onPress={() => {
            setPassword('');
            setSignUp(!signUp);
          }}>
          <Text style={styles.linkText}>{signUp ? 'Already have an account? Sign in' : 'Create an account'}</Text>
        </TouchableOpacity>
        </>}
      </ScrollView>
      </ScreenEntrance>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: darkCanvas, padding: 24 },
  card: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: 16 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#fff', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#94a3b8', marginBottom: 32 },
  input: {
    backgroundColor: '#1e293b',
    color: '#fff',
    padding: 14,
    borderRadius: 10,
    marginBottom: 14,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#3b82f6',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 16,
  },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
  linkButton: { paddingVertical: 12, alignItems: 'center' },
  linkText: { color: '#3b82f6', fontWeight: '600', fontSize: 16 },
});
