// src/services/sender.js
const io = require('socket.io-client');
const statusModel = require('../models/statusModel');

require('dotenv').config();

const SERVER = process.env.SERVER || 'http://localhost:3000';
const socket = io(SERVER, { autoConnect: true });

function send(data) {
  if (!socket.connected) {
    // tenta conectar (socket.io reconecta automaticamente, mas só pra garantir)
    socket.connect();
  }
  socket.emit('heartbeat', data);
}

async function buildStatus() {
  // statusModel retorna um objeto com as infos do sistema
  return await statusModel();
}

module.exports = {
  buildStatus,
  send
};