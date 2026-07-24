const sender = require('./sender');

function start(){

    setInterval(async ()=>{

        const status = await sender.buildStatus();

        sender.send(status);

    },5000);

}

module.exports = { start };