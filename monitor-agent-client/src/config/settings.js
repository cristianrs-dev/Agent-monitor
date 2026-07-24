require('dotenv').config();

module.exports = {
  serverUrl: process.env.SERVER || 'http://localhost:3000',
  heartbeatInterval: Number(process.env.HEARTBEAT_INTERVAL) || 5000,
  reconnectDelay: Number(process.env.RECONNECT_DELAY) || 3000
};