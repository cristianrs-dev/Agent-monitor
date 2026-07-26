import {getStatus,getClass} from "./utils.js";

const tbody = document.getElementById("table-body");

export function renderTable(data){

    tbody.innerHTML="";

    let online=0;
    let warning=0;
    let offline=0;

    data.forEach(panel=>{

        if(panel.status==="online") online++;
        if(panel.status==="warning") warning++;
        if(panel.status==="offline") offline++;

        const tr=document.createElement("tr");

        tr.className=getClass(panel.status);

        tr.innerHTML=`

            <td>${getStatus(panel.status)}</td>
            <td>${panel.hostname}</td>
            <td>${panel.setor}</td>
            <td>${panel.painel}</td>
            <td>${panel.ip}</td>
            <td>${panel.heartbeat.data}</td>

        `;

        tbody.appendChild(tr);

    });

    document.getElementById("online").textContent=online;
    document.getElementById("warning").textContent=warning;
    document.getElementById("offline").textContent=offline;

}