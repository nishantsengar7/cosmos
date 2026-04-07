import { useState, useEffect, useCallback } from 'react';
import socket from '../services/socketService';

export const useChat = (connectedUserIds = []) => {
  const [messages, setMessages] = useState([]);
  const [typingUsers, setTypingUsers] = useState(new Set());

  useEffect(() => {
    const handleReceiveMessage = (message) => {
      const extendedMessage = {
        ...message,
        senderId: message.senderId === socket.id ? 'local' : message.senderId
      };
      setMessages((prev) => [...prev, extendedMessage]);
      
      // Clear typing status when a message is received from that user
      setTypingUsers((prev) => {
        const next = new Set(prev);
        next.delete(message.senderId);
        return next;
      });
    };

    const handleTypingStatus = ({ senderId, isTyping }) => {
      setTypingUsers((prev) => {
        const next = new Set(prev);
        if (isTyping) next.add(senderId);
        else next.delete(senderId);
        return next;
      });
    };

    socket.on('chat:receive', handleReceiveMessage);
    socket.on('chat:typing', handleTypingStatus);

    return () => {
      socket.off('chat:receive', handleReceiveMessage);
      socket.off('chat:typing', handleTypingStatus);
    };
  }, []);

  useEffect(() => {
    if (connectedUserIds.length === 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setMessages([]);
      setTypingUsers(new Set());
    }
  }, [connectedUserIds]);

  const setTyping = useCallback((isTyping) => {
    connectedUserIds.forEach((recipientId) => {
      socket.emit('chat:typing', { recipientId, isTyping });
    });
  }, [connectedUserIds]);

  const sendMessage = useCallback((text) => {
    if (!text.trim()) return;
    connectedUserIds.forEach((recipientId) => {
      socket.emit('chat:send', { recipientId, text });
    });
    setTyping(false); // Stop typing status on send
  }, [connectedUserIds, setTyping]);

  return { messages, sendMessage, setTyping, typingUsers };
};

export default useChat;
