const dashboard = require('../dashboard/dashboardService');

function process(status){

    console.log('\nHeartbeat recebido\n');
    list()
    console.dir(status,{
        depth:null,
        colors:true
    });

    console.log("ENVIANDO PARA DASHBOARD");
    dashboard.update(status);

}

function list() {

    return dashboard.getAll();

}


module.exports = {
    process,
    list
};