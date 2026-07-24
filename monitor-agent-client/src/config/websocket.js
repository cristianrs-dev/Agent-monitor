const { io } = require('socket.io-client');
const settings = require('./settings');

const socket = io(settings.serverUrl, {
  transports: ['websocket'],
  reconnection: true,
  reconnectionDelay: settings.reconnectDelay
});

socket.on('connect', () => {
  console.log(`[WebSocket] Conectado: ${socket.id}`);
});

socket.on('disconnect', (reason) => {
  console.log(`[WebSocket] Desconectado: ${reason}`);
});

socket.on('connect_error', (error) => {
  console.error(`[WebSocket] Erro de conexão: ${error.message}`);
});

module.exports = socket;