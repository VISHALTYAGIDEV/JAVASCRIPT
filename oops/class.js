class vehicle{
    constructor(make,model){
        this.make=make
        this.model=model
    }

    start(){
        return `${this.model} is made by gandu ${this.make}`
    }
}

class car extends vehicle{
    drive(){
        return `${this.model} is an inheretence property`
    }
}


let mycar=new car("tata","safari")

console.log(mycar.start())
console.log(mycar.model);
console.log(mycar.drive());

