/* Imagine this Situation:
You're making a lot of toys in a toy factory.

Instead of building everything from scratch for each toy (like arms, legs, eyes, etc.), you create a blueprint or template that all toys can use.

This blueprint says:

"Hey! All toys will have eyes, arms, and a function called talk() to say hello."

Now, instead of repeating this code for every single toy, you just use the blueprint.
*/


// let computer={cpu:12,ram:14}
// let vishalmart={
//     labour:500,
// __proto__:computer
// };
// let ganduincollege={}



// console.log(`vishalamart`,vishalmart.__proto__);
/*above syntex is to excess any prototype 
i.e ki aagar hamko computer ki sari value vishalmart ke ander daalni hai to hamko computer ke 
prototype ko access karna hogaa and the syntex is __proto__
*/



// now this is the better way of writing this

// let cars={tyres:4}
// let tesla={
    
//     driver:"ai"
// }

// Object.setPrototypeOf(tesla,cars)
// console.log(Object.getPrototypeOf(tesla))

//==============================================================================================================================================================


function Bankaccount(customerName,balance=0){
    this.customerName = customerName
    this.balance = balance
   this.accountNumber  = Date.now()

//    this.deposite = function (amount){
// this.balance += amount
//    }

//    this.withdraw = function (amount){
// this.balance -= amount
//    }

}
const vishalAccount = new Bankaccount("vishal",1000)
const mayankAccount = new Bankaccount("mayank",2000)
// console.log(vishalAccount,mayankAccount)

Bankaccount.prototype.deposite = function (amount){
this.balance += amount}

Bankaccount.prototype.withdraw = function (amount){
this.balance -= amount}


mayankAccount.deposite(2000)
console.log(mayankAccount)



// theory of prototype
/*
Problem pehle samajh 👇
Tune pehle wala code dekha hoga jisme methods constructor ke andar the:
jsfunction Bankaccount(customerName, balance) {
    this.customerName = customerName
    this.balance = balance

    this.deposite = function(amount) {  // ❌ problem yahan hai
        this.balance += amount
    }
}

const vishalAccount = new Bankaccount("vishal", 1000)
const mayankAccount = new Bankaccount("mayank", 2000)
Jab tu new se object banata hai — har object ka apna alag deposite function banta hai memory mein.
Matlab —

vishalAccount ka apna deposite function — memory mein
mayankAccount ka apna deposite function — memory mein alag

Ye function dono mein bilkul same hai — phir bhi do baar memory mein store ho raha hai. 1000 accounts hote toh 1000 baar same function memory mein hota. Ye memory waste hai.

Prototype ne kya solve kiya? 👇
jsBankaccount.prototype.deposite = function(amount) {
    this.balance += amount
}
Ab deposite function sirf ek baar memory mein store hoga — aur saare accounts us ek function ko share karenge.
jsconst vishalAccount = new Bankaccount("vishal", 1000)
const mayankAccount = new Bankaccount("mayank", 2000)

mayankAccount.deposite(2000)  // same shared function use kar raha hai
vishalAccount.deposite(500)   // same shared function use kar raha hai

Prototype hota kya hai? 👇
Har function ka JS mein automatically ek prototype object hota hai — ye ek dabba hai jisme tu shared cheezein rakh sakta hai.
jsconsole.log(Bankaccount.prototype)
// { deposite: function, withdraw: function }
Aur jab tu new Bankaccount() se object banata hai — woh object automatically us prototype se connected ho jaata hai.

Jab tu mayankAccount.deposite() call karta hai — JS andar kya karta hai? 👇
JS ek kaam karta hai — pehle object mein dhundhta hai, nahi mila toh prototype mein dhundhta hai.
jsmayankAccount.deposite(2000)
Step 1 — JS pehle mayankAccount ke andar dhundta hai deposite:
jsmayankAccount = {
    customerName: "mayank",
    balance: 2000,
    accountNumber: 123456
    // deposite yahan nahi hai ❌
}
Step 2 — Nahi mila toh JS Bankaccount.prototype mein dhundta hai:
jsBankaccount.prototype = {
    deposite: function(amount) {...}  // yahan mil gaya ✅
}
Step 3 — Mil gaya — run kar diya.
Ye hi prototype chain hai — JS upar upar dhundta rehta hai jab tak mil na jaaye.

Tera code ab sahi kyun hai? 👇
jsfunction Bankaccount(customerName, balance = 0) {
    this.customerName = customerName  // har object ka apna
    this.balance = balance            // har object ka apna
    this.accountNumber = Date.now()   // har object ka apna
}

// ye sirf ek baar memory mein — saare objects share karenge
Bankaccount.prototype.deposite = function(amount) {
    this.balance += amount
}

Bankaccount.prototype.withdraw = function(amount) {
    this.balance -= amount
}

Data — har object ka apna hona chahiye — isliye constructor ke andar
Methods — saare share kar sakte hain — isliye prototype pe


Interview ke liye yaad rakh 🎯
CheezKahan rakhoData (name, balance)Constructor ke andar — this seMethods (deposite, withdraw)Prototype pe — memory bachti hai
Aur ye bhi yaad rakh — Class andar se yehi kaam karti hai. Jab tu class mein method likhta hai — JS automatically use prototype pe daal deta hai. Isliye class ko syntactic sugar kehte hain.
jsclass Bankaccount {
    constructor(customerName, balance) {
        this.customerName = customerName
        this.balance = balance
    }

    // ye automatically prototype pe jaata hai
    deposite(amount) {
        this.balance += amount
    }
}

*/