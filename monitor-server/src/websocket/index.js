const { Server } = require('socket.io');
const dashboard = require('../dashboard/dashboardService');

//const agents = {};


function websocket(server) {

    const io = new Server(server, {
        cors: {
            origin: '*'
        }
    });

    io.on('connection', (socket) => {

        console.log(`Agente conectado: ${socket.id}`);

        socket.on('heartbeat', (data) => {

           /* agents[data.hostname] = {
                socketId: socket.id,
                lastSeen: new Date(),
                ...data
            };*/
            dashboard.update({
    ...data,
    lastSeen:new Date()
});

            console.clear();

            console.log("======= AGENTES ONLINE =======\n");
            
            console.table(
              /*  Object.values(agents).map(agent => ({
                    Hostname: agent.hostname,
                    IP: agent.ip,
                    Sistema: agent.platform,
                    Memoria: agent.memory,
                    ÚltimoHeartbeat: agent.lastSeen.toLocaleTimeString()
                }*/ 
               
               dashboard.getAll().map(agent => ({
        Hostname: agent.hostname,
        IP: agent.ip,
        Sistema: agent.platform,
        Memoria: agent.memory,
        setor:process.env.setor,
        ÚltimoHeartbeat: agent.lastSeen.toLocaleTimeString()
    }))
            );

            // Envia os dados para o dashboard
            io.emit('computadores', /*Object.values(agents)*/
                dashboard.getAll(),
                
            );

        });

        socket.on('disconnect', () => {

            console.log(`Agente desconectado: ${socket.id}`);

        });

    });

}

module.exports = websocket;