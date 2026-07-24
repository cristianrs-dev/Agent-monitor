const { Server } = require('socket.io');

const dashboard = require('../dashboard/dashboardService');

function websocket(server){

    const io = new Server(server,{
        cors:{
            origin:'*'
        }
    });

    io.on('connection',(socket)=>{

        console.log('Dashboard conectado.');

        socket.emit('computadores',dashboard.getAll());

        socket.on('disconnect',()=>{

            console.log('Dashboard desconectado.');

        });

    });

}

module.exports = websocket;