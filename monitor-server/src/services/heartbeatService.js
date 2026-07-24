const dashboard = require('../dashboard/dashboardService');

function process(status){

    console.log('\nHeartbeat recebido\n');

    console.dir(status,{
        depth:null,
        colors:true
    });

    dashboard.update(status);

}

module.exports = {
    process
};