const computadores = new Map();

function update(status){

    console.log("SALVANDO NO DASHBOARD:");
    console.log(status);
    computadores.set(status.hostname,{
        ...status,
        lastUpdate:new Date()
    });

}

/*
function getAll(){
    console.log("CONSULTANDO DASHBOARD:");
    console.log([...computadores.values()]);
    return [...computadores.values()];

}*/


function update(status){

    computadores.set(status.hostname,{
        ...status,
        lastUpdate:new Date(),
        status:"online"
    });

}


function getAll(){

    const agora = new Date();

    return [...computadores.values()].map(pc=>{

        const segundos =
            (agora - pc.lastUpdate) / 1000;


        let status;


        if(segundos <= 10){

            status="online";

        }else if(segundos > 30){

            status="offline";

        }else{

            status="travado";

        }


        return {
            ...pc,
            status,
            segundosSemHeartbeat: Math.floor(segundos)
        };

    });

}


module.exports={
    update,
    getAll
};

