import {getPanels} from "./api.js";
import {renderTable} from "./table.js";

async function load(){

    try{

        const panels=await getPanels();
         console.log("Recebido do servidor:");
        console.log(panels);
        renderTable(panels);

    }

    catch(error){

        console.error(error);

    }

}

load();

setInterval(load,5000);