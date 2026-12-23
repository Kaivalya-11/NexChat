import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { useSocket } from './SocketContext';
import { useAuth } from './AuthContext';

const CallContext = createContext(null);

export function CallProvider({ children }) {
  const { socket } = useSocket();
  const { user } = useAuth();

  const [callState, setCallState] = useState('idle');
  const [isVideo, setIsVideo] = useState(true);
  const [activeCallChannelId, setActiveCallChannelId] = useState(null);
  const [incomingCall, setIncomingCall] = useState(null);
  const [isMicMuted, setIsMicMuted] = useState(false);
  const [isCameraOff, setIsCameraOff] = useState(false);

  useEffect(() => {
    if (!socket || !user) return;

    const handleIncomingCall = ({ channelId, caller, isVideo: callIsVideo }) => {
      setIncomingCall({ caller, channelId, isVideo: callIsVideo });
      setCallState('incoming');
    };

    const handleCallAccepted = () => {
      setCallState('connected');
    };

    const handleCallRejected = () => {
      setCallState('idle');
      setIncomingCall(null);
    };

    const handleCallEnded = () => {
      setCallState('idle');
      setActiveCallChannelId(null);
      setIncomingCall(null);
    };

    socket.on('incoming-call', handleIncomingCall);
    socket.on('call-accepted', handleCallAccepted);
    socket.on('call-rejected', handleCallRejected);
    socket.on('call-ended', handleCallEnded);

    return () => {
      socket.off('incoming-call', handleIncomingCall);
      socket.off('call-accepted', handleCallAccepted);
      socket.off('call-rejected', handleCallRejected);
      socket.off('call-ended', handleCallEnded);
    };
  }, [socket, user]);

  const startCall = (channelId, videoMode = true) => {
    setIsVideo(videoMode);
    setActiveCallChannelId(channelId);
    setCallState('calling');
    if (socket) {
      socket.emit('call-user', { channelId, isVideo: videoMode });
    }
  };

  const acceptCall = () => {
    if (!incomingCall) return;
    setCallState('connected');
    setActiveCallChannelId(incomingCall.channelId);
    setIncomingCall(null);
    if (socket) {
      socket.emit('accept-call', { channelId: incomingCall.channelId });
    }
  };

  const declineCall = () => {
    if (socket && incomingCall) {
      socket.emit('reject-call', { channelId: incomingCall.channelId });
    }
    setCallState('idle');
    setIncomingCall(null);
  };

  const endCall = () => {
    if (socket && activeCallChannelId) {
      socket.emit('end-call', { channelId: activeCallChannelId });
    }
    setCallState('idle');
    setActiveCallChannelId(null);
    setIncomingCall(null);
  };

  const toggleMic = () => setIsMicMuted((p) => !p);
  const toggleCamera = () => setIsCameraOff((p) => !p);

  const value = {
    callState,
    isVideo,
    activeCallChannelId,
    incomingCall,
    isMicMuted,
    isCameraOff,
    startCall,
    acceptCall,
    declineCall,
    endCall,
    toggleMic,
    toggleCamera,
  };

  return <CallContext.Provider value={value}>{children}</CallContext.Provider>;
}

export function useCall() {
  const ctx = useContext(CallContext);
  if (!ctx) throw new Error('useCall must be used within CallProvider');
  return ctx;
}
