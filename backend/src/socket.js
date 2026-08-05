const { Server } = require('socket.io');

const attachSocket = (httpServer) => {
  const io = new Server(httpServer, {
    cors: { origin: process.env.CLIENT_URL },
  });

  let activeCount = 0;

  io.on('connection', (socket) => {
    activeCount += 1;
    io.emit('sessionCount', activeCount);

    socket.on('disconnect', () => {
      activeCount -= 1;
      io.emit('sessionCount', activeCount);
    });
  });

  return io;
};

module.exports = attachSocket;
