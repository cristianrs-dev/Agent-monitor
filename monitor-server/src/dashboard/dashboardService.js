const computadores = new Map();

function update(status){

    computadores.set(status.hostname,{
        ...status,
        lastUpdate:new Date()
    });

}

function getAll(){

    return [...computadores.values()];

}

module.exports={
    update,
    getAll
};