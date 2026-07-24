// src/index.js
require('dotenv').config();
const heartbeat = require('./services/heartbeat');

console.log('Monitor Agent iniciado...');
heartbeat.start();