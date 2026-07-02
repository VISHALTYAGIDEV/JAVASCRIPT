// 1. encapsulation means restricting the direct use of data 
// like ki balance ko mai within the class use kar sakta hu par outside the class nahi kar sakta
class bank{
    #balance=0
    deposite(amount){
        this.#balance
        amount+=this.#balance
    }

    // aggar mai balance ko access karna chata hu to mai usko eek method ki tarah likh dung
    getbalance(){
        return `$ ${this.#balance}`
    }
}

let bankkakam=new bank()
// console.log(bankkakam.getbalance());



// 2. abstraction abstraction refers to the practice of hiding complex implementation details and exposing only the essential functionalities to the user.
class coffeemachine{
    start(){
        return `machine has started`
    }

    brewcoffee(){
        return `coffee is in the process`
    }
}
let mall=new coffeemachine()
// console.log(mall.start())
// console.log(mall.brewcoffee());





// 3.polymorphism is something which can allows objects to take on multiple forms or behaviors.
class birds{
    fly(){
        return `flying`
    }
}

class dog extends birds{
    fly(){
        return `dog dont fly`
    }
}
let bird=new birds()
let dogs=new dog()
console.log(bird.fly());
console.log(dogs.fly());




// 4. static method is basically used to define things when we dont want to be used them as objects
class calculator{
    static add(a,b){
        return a+b
    }
}
let newcal= new calculator()
// console.log(newcal.add(2,3)) this cant be done so how to access this static we have to access it by using the class name directly

console.log(calculator.add(2,5));




// 5. getters and setters baad mai kabhi kar lenge