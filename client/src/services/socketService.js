import { io } from 'socket.io-client';

// 'autoConnect: false' allows us to control exactly when connection happens
const socket = io('http://localhost:3001', {
  autoConnect: false,
});

export default socket;
