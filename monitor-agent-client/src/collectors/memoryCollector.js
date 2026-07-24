const si = require('systeminformation');

module.exports = async ()=>{

    const mem = await si.mem();

    return{

        total:mem.total,

        used:mem.used,

        free:mem.free

    }

}