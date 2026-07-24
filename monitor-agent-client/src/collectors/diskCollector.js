const si = require('systeminformation');

module.exports = async ()=>{

    const disk = await si.fsSize();

    return disk.map(d=>({

        filesystem:d.fs,

        size:d.size,

        used:d.used,

        use:d.use

    }));

}