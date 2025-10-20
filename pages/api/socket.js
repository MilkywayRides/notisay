// Socket.IO is handled in server.js
module.exports = function handler(req, res) {
  res.status(200).json({ message: 'Socket.IO handled by custom server' });
};