class Computer{

    constructor(data){

        Object.assign(this,data);

        this.lastUpdate = new Date();

    }

}

module.exports = Computer;