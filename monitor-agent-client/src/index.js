/*require('dotenv').config();
const heartbeat = require('./services/heartbeat');

console.log("Monitor Agent iniciado...");


heartbeat.start(true);*/
const sender = require('./services/sender');

console.log("Monitor Agent iniciado...\n");

async function monitor() {
    try {
        const status = await sender.buildStatus();

        console.clear();

        console.log("========== MONITOR AGENT ==========\n");
        console.dir(status, {
            depth: null,
            colors: true
        });

    } catch (err) {
        console.error("Erro:", err.message);
    }
}

// Executa imediatamente
monitor();

// Atualiza a cada 5 segundos
setInterval(monitor, 5000);