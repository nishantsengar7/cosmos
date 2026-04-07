import { useState, useEffect } from 'react';
import socket from '../services/socketService';

/**
 * useProximity Custom Hook
 * Listens for backend proximity events and maintains local state of nearby users.
 */
export const useProximity = () => {
  const [connectedUserIds, setConnectedUserIds] = useState([]);

  useEffect(() => {
    const handleConnect = (payload) => {
      console.log(`[Proximity] Connected to user: ${payload.userId}`);
      setConnectedUserIds((prev) => {
        if (!prev.includes(payload.userId)) {
          return [...prev, payload.userId];
        }
        return prev;
      });
    };

    const handleDisconnect = (payload) => {
      console.log(`[Proximity] Disconnected from user: ${payload.userId}`);
      setConnectedUserIds((prev) => prev.filter(id => id !== payload.userId));
    };

    socket.on('proximity:connect', handleConnect);
    socket.on('proximity:disconnect', handleDisconnect);

    return () => {
      socket.off('proximity:connect', handleConnect);
      socket.off('proximity:disconnect', handleDisconnect);
    };
  }, []);

  return { connectedUserIds };
};

export default useProximity;
