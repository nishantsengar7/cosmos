/**
 * Chat Socket Handler
 * Manages targeted messaging between users in proximity.
 */
module.exports = (socket, io) => {
  socket.on('chat:send', ({ recipientId, text }) => {
    if (!recipientId || !text) return;

    // Deterministic room name as defined in movementHandler.js
    const roomName = [socket.id, recipientId].sort().join('_');

    const message = {
      senderId: socket.id,
      text,
      timestamp: Date.now(),
    };

    // Broadcast to the specifically joined room
    io.to(roomName).emit('chat:receive', message);
    
    console.log(`[Chat] Message from ${socket.id} (Room ${roomName}): "${text}"`);
  });

  // Handle Typing Indicators
  socket.on('chat:typing', ({ recipientId, isTyping }) => {
    if (!recipientId) return;
    const roomName = [socket.id, recipientId].sort().join('_');
    
    // Broadcast typing status to the other user in the room
    socket.to(roomName).emit('chat:typing', {
      senderId: socket.id,
      isTyping
    });
  });
};
