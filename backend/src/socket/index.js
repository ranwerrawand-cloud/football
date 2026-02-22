export function initializeSocket(io) {
  io.on('connection', (socket) => {
    socket.on('match:join', (matchId) => {
      socket.join(`match:${matchId}`);
    });

    socket.on('disconnect', () => {
      // noop
    });
  });
}

export function emitMatchEvent(io, matchId, payload) {
  io.to(`match:${matchId}`).emit('match:event', payload);
}
