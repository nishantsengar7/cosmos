const movementHandler = require('./movementHandler');
const chatHandler = require('./chatHandler');

module.exports = (socket, io, usersState, proximityState) => {
  // ... existing spawn logic ...
  const spawnX = Math.floor(Math.random() * 700) + 50;
  const spawnY = Math.floor(Math.random() * 500) + 50;

  // Create explicit User Object mapping in memory
  usersState[socket.id] = {
    id: socket.id,
    x: spawnX,
    y: spawnY,
  };

  // Initialize empty Set for proximity tracking
  proximityState[socket.id] = new Set();

  console.log(`[Socket] User joined: ${socket.id} at (${spawnX}, ${spawnY})`);

  // Broadcast the fully populated user array natively to ALL clients
  // so the new user receives current players, and current players receive the new user
  io.emit('users:update', usersState);

  // Attach additional event listeners tailored to this user
  movementHandler(socket, io, usersState, proximityState);
  chatHandler(socket, io);

  // Set initial default nickname
  usersState[socket.id].nickname = `Explorer_${socket.id.slice(0, 4)}`;

  // Handle Nickname updates from the client
  socket.on('user:join', ({ nickname }) => {
    if (nickname && nickname.trim()) {
      usersState[socket.id].nickname = nickname.trim().slice(0, 12);
      console.log(`[Socket] User ${socket.id} set nickname to: ${nickname}`);
      io.emit('users:update', usersState); // Broadcast name change
    }
  });

  // Handle clean-up protocols on disconnection globally
  socket.on('disconnect', () => {
    console.log(`[Socket] User disconnected: ${socket.id}`);
    
    // Clean up proximity state from others' perspective
    if (proximityState[socket.id]) {
      proximityState[socket.id].forEach(otherId => {
        if (proximityState[otherId]) {
          proximityState[otherId].delete(socket.id);
          io.to(otherId).emit('proximity:disconnect', { userId: socket.id });
        }
      });
    }

    delete usersState[socket.id];
    delete proximityState[socket.id];
    io.emit('users:update', usersState); // Broadcast termination cleanly
  });
};
