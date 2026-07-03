/*
Imagine you're running a bakery, and every time someone comes in, you want to create a custom cake with a name and flavor.

Instead of writing new code every time, you make a template called a constructor function.

Normal function just does something.

Constructor function is used with the new keyword to create and return a new object.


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
*/




















/*function Player(gu, health, score) {
    this.name = gu      // yaha par ye sab ko variables nahi properties bolenge
    this.health = health
    this.score = score
}

// new keyword se object banana
const player1 = new Player("Raj", 100, 0)
const player2 = new Player("Amit", 100, 0)
const player3 = new Player("Riya", 100, 0)

// to access  the properties 
console.log(player1.name)

// to change the values  but not to be used in real applications
console.log(player1.health=1000);

// console.log(player1) // { name: "Raj", health: 100, score: 0 }
// console.log(player2) // { name: "Amit", health: 100, score: 0 }
*/


/*
1. new keyword andar kya karta hai?
Dekh — jab tu ye likhta hai:
jsconst player1 = new Player("Raj", 100, 0)
Toh JS andar se step by step ye kaam karta hai —
Step 1 — Pehle ek bilkul khali object banta hai:
 js{} // bas itna — khaali dabba
Step 2 — this us khaali object ko point karta hai. Matlab jab andar this.name likhta hai — toh woh us khaale object ki name property set ho rahi hai:
jsthis.name = "Raj"   // ab object ban gaya { name: "Raj" }
this.health = 100   // { name: "Raj", health: 100 }
this.score = 0      // { name: "Raj", health: 100, score: 0 }
Step 3 — Woh object automatically return ho jaata hai — tu khud return nahi karta, new kar deta hai.
Toh simple mein baat karo toh —
new ka kaam hai — ek naya khaali object banana, usmein saari properties bharwana, aur woh object de dena.
Object ke andar this = woh object khud
Bahar this = window ya khaali object
*/


function Bankaccount(customerName,balance=0){
    this.customerName = customerName
    this.balance = balance
   this.accountNumber  = Date.now()

   this.deposite = function (amount){
this.balance += amount
   }

   this.withdraw = function (amount){
this.balance -= amount
   }

}
// const vishalAccount = new Bankaccount("vishal",1000)
// const mayankAccount = new Bankaccount("mayank",1000)

// console.log(vishalAccount)
// console.log(mayankAccount)

// ===================================================================================================================

const  accountForm = document.querySelector("#accountForm")
const customerName =document.querySelector("#customerName")
const balance =document.querySelector("#balance")


const  accountNumber = document.querySelector("#accountNumber")
const amount =document.querySelector("#amount")
const  depositeform = document.querySelector("#depositeform")


const accounts = []
accountForm.addEventListener("submit" , (e)=>{
e.preventDefault();
const account =  new Bankaccount(customerName.value,+balance.value)
accounts.push(account);
console.log(accounts)
})


depositeform.addEventListener("submit",(e)=>{
    e.preventDefault()
    const account = accounts.find((account)=> account.accountNumber === +accountNumber.value )
    account.deposite(+amount.value)
console.log(accounts)

})






























