const API = "http://localhost:3000/api/panels";

export async function getPanels() {

    const response = await fetch(API);

    if(!response.ok){

        throw new Error("Erro ao consultar servidor");

    }
    console.log(response)

     const data = await response.json();

    console.log(data);

    return data;

   // return await response.json();

}