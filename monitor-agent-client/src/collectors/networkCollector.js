const os = require('os');
const si = require('systeminformation');

async function ip(){

    const net = await si.networkInterfaces();

    return net.find(n=>!n.internal)?.ip4;

}

function hostname(){

    return os.hostname();

}

module.exports={

    ip,
    hostname

}