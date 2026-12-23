import React, { createContext, useContext, useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import Constants from 'expo-constants';
import { useAuth } from './AuthContext';

const SocketContext = createContext(null);

export function SocketProvider({ children }) {
  const { token, logout } = useAuth();
  const [socket, setSocket] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [connectionState, setConnectionState] = useState('disconnected');
  const [onlineUsers, setOnlineUsers] = useState({});

  useEffect(() => {
    if (!token) {
      if (socket) {
        socket.disconnect();
        setSocket(null);
      }
      return;
    }

    setConnectionState('connecting');
    const socketUrl = process.env.EXPO_PUBLIC_SOCKET_URL || Constants.expoConfig?.extra?.SOCKET_URL || 'https://nexchat-backend-oez5.onrender.com';
    const newSocket = io(socketUrl, {
      auth: { token },
      reconnectionAttempts: 10,
      reconnectionDelay: 1000,
      transports: ['websocket', 'polling'],
    });

    newSocket.on('connect', () => {
      setIsConnected(true);
      setConnectionState('connected');
    });

    newSocket.on('disconnect', () => {
      setIsConnected(false);
      setConnectionState('disconnected');
    });

    newSocket.on('connect_error', (err) => {
      if (err.message && err.message.includes('Authentication error')) {
        logout();
      }
      setConnectionState('disconnected');
    });

    newSocket.on('presence-update', (data) => {
      setOnlineUsers((prev) => ({
        ...prev,
        [data.userId]: {
          status: data.status,
          lastSeen: data.lastSeen,
          statusText: data.user?.statusText || '',
        },
      }));
    });

    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, [token, logout]);

  return (
    <SocketContext.Provider value={{ socket, isConnected, connectionState, onlineUsers }}>
      {children}
    </SocketContext.Provider>
  );
}

export function useSocket() {
  const ctx = useContext(SocketContext);
  if (!ctx) throw new Error('useSocket must be used within SocketProvider');
  return ctx;
}
