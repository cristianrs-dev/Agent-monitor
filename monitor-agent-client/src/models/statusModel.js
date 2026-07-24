const cpu = require('../collectors/cpuCollector');
const memory = require('../collectors/memoryCollector');
const disk = require('../collectors/diskCollector');
const network = require('../collectors/networkCollector');
const uptime = require('../collectors/uptimeCollector');

module.exports = async ()=>{

    return{

        hostname:network.hostname(),

        ip:await network.ip(),

        cpu:await cpu(),

        memory:await memory(),

        disk:await disk(),

        uptime:uptime(),

        timestamp:new Date()

    }

}