require('dotenv').config({ path: '.env.local' });
const { createServer } = require('http');
const { parse } = require('url');
const next = require('next');
const { Server } = require('socket.io');
const { insertSMS, initDB } = require('./lib/db');

const dev = process.env.NODE_ENV !== 'production';
const hostname = 'localhost';
const port = 3000;

const app = next({ dev, hostname, port });
const handler = app.getRequestHandler();

app.prepare().then(() => {
  const httpServer = createServer(handler);
  const io = new Server(httpServer);

  initDB();

  io.on('connection', (socket) => {
    console.log('Client connected');

    socket.on('sms-data', async (data) => {
      try {
        if (data.apiKey !== process.env.API_KEY) {
          socket.emit('error', 'Invalid API key');
          return;
        }
        
        const result = await insertSMS(data);
        io.emit('new-sms', result[0]);
      } catch (error) {
        console.error('Error saving SMS:', error);
        socket.emit('error', 'Failed to save SMS');
      }
    });

    socket.on('disconnect', () => {
      console.log('Client disconnected');
    });
  });

  httpServer.listen(port, (err) => {
    if (err) throw err;
    console.log(`> Ready on http://${hostname}:${port}`);
  });
});