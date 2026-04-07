const connectionHandler = require('./connectionHandler');

const usersState = {};
// Tracks active proximity connections: { socketId: Set(connectedSocketIds) }
const proximityState = {};

/**
 * Main Socket.IO handler mapping
 */
module.exports = (io) => {
  io.on('connection', (socket) => {
    // Delegate actual binding and execution cleanly functionally
    connectionHandler(socket, io, usersState, proximityState);
  });
};
