const si = require('systeminformation');

module.exports = async ()=>{

    const load = await si.currentLoad();

    return{

        usage:load.currentLoad.toFixed(2)

    }

}