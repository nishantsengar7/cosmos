import { useState, useEffect } from 'react';
import socket from '../services/socketService';

/**
 * useSocket Custom Hook
 * Connects into the Socket.IO service locally and maps incoming state updates down to React.
 */
export const useSocket = () => {
  const [users, setUsers] = useState({});

  useEffect(() => {
    // Pipeline to catch the entire memory array sent globally from the server
    const handleUsersUpdate = (usersState) => {
      setUsers(usersState);
    };

    // Attach listeners
    socket.on('users:update', handleUsersUpdate);

    // Clean up gracefully
    return () => {
      socket.off('users:update', handleUsersUpdate);
    };
  }, []);

  return { users, currentSocketId: socket.id };
};

export default useSocket;
