import http from 'http';
import { Server } from 'socket.io';
import { createApp } from './app.js';
import { env } from './config/env.js';
import { initializeSocket } from './socket/index.js';

const httpServer = http.createServer();
const io = new Server(httpServer, {
  cors: {
    origin: '*'
  }
});

const app = createApp(io);
httpServer.on('request', app);
initializeSocket(io);

httpServer.listen(env.port, () => {
  // eslint-disable-next-line no-console
  console.log(`API listening on port ${env.port}`);
});
