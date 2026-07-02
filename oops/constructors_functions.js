/*
Imagine you're running a bakery, and every time someone comes in, you want to create a custom cake with a name and flavor.

Instead of writing new code every time, you make a template called a constructor function.

Normal function just does something.

Constructor function is used with the new keyword to create and return a new object.


*/
// name and place are called place holders and just parameters
function Person(name,age){
    this.name=name
    this.age=age
}

function Car(company,model){
this.company=company
this.model=model
}

let a=new Car("toyota","safari")
// console.log(a);






// how to use constructors and prototypes similarly
function Animal(species){
this.species=species
}

Animal.prototype.sound=function(){
    return `${this.species} makes the sound`
}

let dog = new Animal("dog")
// console.log(dog.sound());


let cat=new Animal("cat")
// console.log(cat.sound());
