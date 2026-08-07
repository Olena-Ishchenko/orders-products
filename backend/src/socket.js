const { Server } = require('socket.io');
const corsOrigin = require('./lib/corsOrigin');

const attachSocket = (httpServer) => {
  const io = new Server(httpServer, {
    cors: { origin: corsOrigin },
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
