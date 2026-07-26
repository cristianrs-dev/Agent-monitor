// src/models/statusModel.js
const os = require('os');

function getIp() {
    const interfaces = os.networkInterfaces();

    const ips = [];

    for (const nome in interfaces) {
        for (const net of interfaces[nome]) {
            if (net.family === 'IPv4' && !net.internal) {
                ips.push(net.address);
            }
        }
    }

    return ips[1] || ips[0] || null;
}


async function statusModel() {
  return {
    setor:process.env.setor,
    painel:process.env.painel,
    ip: getIp(),
    hostname: os.hostname(),
    uptime: os.uptime(),
    dataHora: new Date().toLocaleString()
  };
}

module.exports = statusModel;