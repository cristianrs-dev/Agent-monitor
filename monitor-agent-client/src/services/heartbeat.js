// src/services/heartbeat.js
const sender = require('./sender');

function start(intervalMs = 5000) {
  // envia imediatamente e depois em intervalos
  (async () => {
    try {
      const status = await sender.buildStatus();
      sender.send(status);
    } catch (err) {
      console.error('Erro ao enviar heartbeat inicial:', err.message);
    }
  })();

  setInterval(async () => {
    try {
      const status = await sender.buildStatus();
      sender.send(status);
    } catch (err) {
      console.error('Erro no heartbeat:', err.message);
    }
  }, intervalMs);
}

module.exports = { start };