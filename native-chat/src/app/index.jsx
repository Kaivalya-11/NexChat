import { useEffect } from 'react';
import { darkCanvas } from '../theme';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '../context/AuthContext';

export default function IndexScreen() {
  const { token, loading } = useAuth();

  useEffect(() => {
    if (!loading && token) {
      router.replace('/chat');
    } else if (!loading && !token) {
      router.replace('/login');
    }
  }, [token, loading]);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
        <Text style={styles.text}>Loading…</Text>
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: darkCanvas,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    marginTop: 12,
    color: '#666',
  },
});
