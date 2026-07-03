// class vehicle{
//     constructor(make,model){
//         this.make=make
//         this.model=model
//     }

//     start(){
//         return `${this.model} is made by gandu ${this.make}`
//     }
// }

// class car extends vehicle{
//     drive(){
//         return `${this.model} is an inheretence property`
//     }
// }


// let mycar=new car("tata","safari")

// console.log(mycar.start())
// console.log(mycar.model);
// console.log(mycar.drive());

//============================================================================================================================================

class Bankaccount {
    customerName;
    balance;
    accountNumber;

    constructor(customerName,balance){
this.customerName = customerName;
this.balance =  balance;
this.accountNumber = Date.now()
    }

deposite(amount){
    this.balance +=amount ;
}

withdraw(amount){
    this.balance -=amount ;
}
}

const vishalAccount = new Bankaccount("vishal",2000)
const gu = new Bankaccount("gu",1000)
gu.withdraw(500)



vishalAccount.deposite(5000);
console.log(vishalAccount,gu)



/*
Classes in JS
Pehle samajh — class hai kya cheez?
Class ek blueprint hai — jaise ek design ya template — jisse tu jitne chahe objects bana sakta hai, sabki apni values honge lekin structure same rahega.

Tera code line by line samajh
jsclass Bankaccount {
    customerName;
    balance;
    accountNumber;
Ye upar wale 3 lines sirf ye batati hain — "is class ke har object mein ye 3 properties honge" — abhi values nahi di, bas declare kiya. Isse class fields kehte hain. (Ye optional step hai — likhna zaroori nahi, constructor mein bhi seedha likh sakta hai.)
js    constructor(customerName, balance) {
        this.customerName = customerName
        this.balance = balance
        this.accountNumber = Date.now()
    }
constructor ek special function hai — jab bhi tu new Bankaccount(...) likhta hai, ye automatically call hota hai. Yahin pe actual values set hoti hain this ke through.
js    deposite(amount) {
        this.balance += amount
    }

    withdraw(amount) {
        this.balance -= amount
    }
Ye methods hain — automatically prototype pe chale jaate hain (pichle answer mein jo samjhaya tha). Matlab ye ek hi baar memory mein banenge, saare objects (vishalAccount, gu) same function share karenge.
jsconst vishalAccount = new Bankaccount("vishal", 2000)
const gu = new Bankaccount("gu", 1000)

gu.withdraw(500)         // gu ka balance 1000 - 500 = 500
vishalAccount.deposite(5000)  // vishal ka balance 2000 + 5000 = 7000
Output:
jsBankaccount { customerName: 'vishal', balance: 7000, accountNumber: ... }
Bankaccount { customerName: 'gu', balance: 500, accountNumber: ... }

Ab Hoisting samajh
Hoisting ka matlab hai — JS engine tera code run karne se pehle ek pass lagata hai aur declarations ko upar utha leta hai memory mein — chahe tune code mein neeche likha ho.

var mein hoisting kaise dikhti hai
jsconsole.log(a)  // undefined (error nahi aata)
var a = 10
Ye upar wala code JS engine mein aise convert ho jaata hai:
jsvar a          // declaration upar chali gayi
console.log(a) // undefined
a = 10
var hoist hota hai undefined ke saath.

let aur const mein hoisting
jsconsole.log(b)  // ❌ Error — Cannot access 'b' before initialization
let b = 10
let aur const bhi hoist hote hain — lekin ek "Temporal Dead Zone" (TDZ) mein rehte hain jab tak line execute na ho. Isliye use karne se pehle access karo toh error aata hai.

Ab teri class hoisting samajh — yehi important hai tere code ke liye
jsconst vishalAccount = new Bankaccount("vishal", 2000)  // ❌ agar class neeche likhi ho toh error

class Bankaccount {
    ...
}
Class bhi hoist hoti hai — lekin let/const ki tarah TDZ mein rehti hai.
Matlab — class ko use karne se pehle define karna zaroori hai, warna error aayega:
ReferenceError: Cannot access 'Bankaccount' before initialization
Isiliye tera code sahi chal raha hai — kyunki tune class pehle define ki, phir use ki:
jsclass Bankaccount { ... }   // pehle define

const vishalAccount = new Bankaccount(...)  // phir use — ✅ sahi

Interview ke liye yaad rakh 🎯
TypeHoist hota hai?Access karne pe kya milta haivarHaanundefinedlet / constHaan, but TDZ meinErrorfunction (normal)Haan, poora functionKaam karta hai upar se bhiclassHaan, but TDZ meinError
Sabse important line yaad rakh: Function ko tu upar se call kar sakta hai (hoisting poora function utha leti hai), lekin class ko nahi — class hamesha use se pehle define honi chahiye.
*/