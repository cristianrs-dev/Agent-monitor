// src/models/statusModel.js
const os = require('os');

function getIp() {
  const interfaces = os.networkInterfaces();
  for (const name in interfaces) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return 'IP não encontrado';
}

async function statusModel() {
  return {
    hostname: os.hostname(),
    ip: getIp(),
    plataforma: os.platform(),
    arquitetura: os.arch(),
    uptime: os.uptime(),
    memoria: {
      total: os.totalmem(),
      livre: os.freemem()
    },
    cpus: os.cpus().length,
    carga: os.loadavg(),
    dataHora: new Date().toLocaleString()
  };
}

module.exports = statusModel;