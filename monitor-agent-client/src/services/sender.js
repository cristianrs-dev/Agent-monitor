const io = require('socket.io-client');
const os = require('os')
const statusModel = require('../models/statusModel');

const socket = io(process.env.SERVER);
/*
async function buildStatus(){

    return await statusModel();

}

function send(data){

    socket.emit("heartbeat",data);

}

module.exports = {

    buildStatus,
    send

}*/

function getIp() {
    const interfaces = os.networkInterfaces();

    for (const nome in interfaces) {
        for (const iface of interfaces[nome]) {

            // Ignora IPv6 e localhost
            if (iface.family === 'IPv4' && !iface.internal) {
                return iface.address;
            }
        }
    }

    return 'IP não encontrado';
}

async function buildStatus() {
    return {
        hostname: os.hostname(),
        ip:getIp(),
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

module.exports = {
    buildStatus
};