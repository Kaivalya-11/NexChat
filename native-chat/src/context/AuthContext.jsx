import React, { createContext, useState, useEffect, useCallback, useContext } from 'react';
import * as SecureStore from 'expo-secure-store';
import * as api from '../services/api';

const TOKEN_KEY = 'chat_token';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const stored = await SecureStore.getItemAsync(TOKEN_KEY);
        setToken(stored || null);
      } catch (e) {
        setToken(null);
      }
      setLoading(false);
    })();
  }, []);

  const logout = useCallback(async () => {
    setToken(null);
    setUser(null);
    try {
      await SecureStore.deleteItemAsync(TOKEN_KEY);
    } catch (e) {}
  }, []);

  const login = async (username, password) => {
    const data = await api.loginUser(username, password);
    setToken(data.token);
    setUser(data.user);
    try {
      await SecureStore.setItemAsync(TOKEN_KEY, data.token);
    } catch (e) {}
    return data;
  };

  const register = async (userData) => {
    const data = await api.registerUser(userData);
    setToken(data.token);
    setUser(data.user);
    try {
      await SecureStore.setItemAsync(TOKEN_KEY, data.token);
    } catch (e) {}
    return data;
  };

  const updateProfile = async (profileData) => {
    const updatedUser = await api.updateProfile(token, profileData);
    setUser(updatedUser);
    return updatedUser;
  };

  useEffect(() => {
    let mounted = true;
    (async () => {
      if (!token) {
        if (mounted) setUser(null);
        return;
      }
      try {
        const userData = await api.getMe(token);
        if (mounted) setUser(userData);
      } catch (err) {
        if (mounted) {
          logout();
        }
      }
    })();
    return () => { mounted = false; };
  }, [token]);

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, updateProfile, setUser }}>
      {!loading && <React.Fragment key={token ? "authenticated" : "guest"}>{children}</React.Fragment>}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
