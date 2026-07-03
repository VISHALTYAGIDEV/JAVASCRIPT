
//======================================================================================================
//through using the classes 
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




class Currentaccount extends Bankaccount{
    transactionLimit = 50000;
    constructor(customerName,balance=0){
super(customerName,balance)
    }
takingBusinessloan(amount){
    console.log(`taking business loan:` + amount) 
}
}


const vishalAccount = new Currentaccount("vishal",3000)
vishalAccount.deposite(1000)
vishalAccount.withdraw(500)
vishalAccount.takingBusinessloan(40000)
console.log(vishalAccount)










class Savingsaccount extends Bankaccount{
    transactionLimit = 40000;

    constructor(customerName,balance=0){
super(customerName,balance)
    }
takingPersoanlLoan(amount){
console.log(`taking pesonal loan` + amount) }
}







//====================================================================================================
//through using the constructors

// function Bankaccount(customerName,balance=0){
//     this.customerName = customerName
//     this.balance = balance
//    this.accountNumber  = Date.now()

// }
// Bankaccount.prototype.deposite = function (amount){
// this.balance += amount}

// Bankaccount.prototype.withdraw = function (amount){
// this.balance -= amount}




// function Currentaccount(customerName,balance=0){
//     // aagr parent constructor ki properties ko access karna hai
//     Bankaccount.call(this,customerName,balance)
//    this.transactionLimit = 10000;

// }
// // aab aagr prototype ko connect karna hai to 
// Currentaccount.prototype = Object.create(Bankaccount.prototype)

// Currentaccount.prototype.takingBusinessLoan = function (amount){
// console.log(`taking business loan` + amount) 
// }



// const vishalAccount = new Currentaccount("vishal",3000)
// vishalAccount.deposite(500)
// vishalAccount.withdraw(500)
// vishalAccount.takingBusinessLoan(40000)
// console.log(vishalAccount)






// function Savingsaccount(customerName,balance=0){
//     // aab jo bhi parent constructor hai ham us se properties inherit karenge 
//     Bankaccount.call(this,customerName,balance)
//    this.transactionLimit = 20000;
// }
// Savingsaccount.prototype = Object.create(Bankaccount.prototype)   

// Savingsaccount.prototype.takingPersonalLoan = function (amount){
// console.log(`taking pesonal loan` + amount) }

 



// // const ganduAccount = new Savingsaccount("gandu",2000)
// // console.log(ganduAccount)















