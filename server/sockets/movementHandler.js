const { checkProximity } = require('../services/proximityService');
const { PROXIMITY_RADIUS } = require('../../client/src/utils/constants.json');

module.exports = (socket, io, usersState, proximityState) => {
  socket.on('move', (positionData) => {
    const { x, y } = positionData;

    // Validate the user actually exists in tracked state sequentially
    if (usersState[socket.id]) {
      usersState[socket.id].x = x;
      usersState[socket.id].y = y;

      const currentUser = usersState[socket.id];

      // Proximity checks against all other users
      Object.keys(usersState).forEach((otherId) => {
        if (otherId === socket.id) return;

        const otherUser = usersState[otherId];
        const { isNearby, distance } = checkProximity(currentUser, otherUser, PROXIMITY_RADIUS);
        
        const alreadyConnected = proximityState[socket.id].has(otherId);

        if (isNearby && !alreadyConnected) {
          // New connection
          proximityState[socket.id].add(otherId);
          proximityState[otherId].add(socket.id);

          // Deterministic room name for each pair
          const roomName = [socket.id, otherId].sort().join('_');
          
          // Both users join the private chat room
          socket.join(roomName);
          io.to(otherId).socketsJoin(roomName);

          io.to(socket.id).emit('proximity:connect', { userId: otherId, distance });
          io.to(otherId).emit('proximity:connect', { userId: socket.id, distance });
        } else if (!isNearby && alreadyConnected) {
          // Disconnect
          proximityState[socket.id].delete(otherId);
          proximityState[otherId].delete(socket.id);

          const roomName = [socket.id, otherId].sort().join('_');
          
          // Both users leave the private chat room
          socket.leave(roomName);
          io.to(otherId).socketsLeave(roomName);

          io.to(socket.id).emit('proximity:disconnect', { userId: otherId });
          io.to(otherId).emit('proximity:disconnect', { userId: socket.id });
        }
      });

      // Push updated vectors downstream to all connected entities rendering
      io.emit('users:update', usersState);
    }
  });
};
