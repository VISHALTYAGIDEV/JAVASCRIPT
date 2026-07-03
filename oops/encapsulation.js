class Bankaccount {
    customerName;
    #balance;
    accountNumber;

    constructor(customerName,balance){
this.customerName = customerName;
this.#balance =  balance;
this.accountNumber = Date.now()
    }
deposite(amount){
    this.#balance +=amount ;
}
withdraw(amount){
    this.#balance -=amount ;
}

set Balance(amount){
    if(isNaN(amount)){
        throw new Error("amount should be a number")
    }
    this.#balance = amount;
}

get Balance(){
    return this.#balance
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

const loduAccount = new Currentaccount("lodu",1000)
loduAccount.Balance =   100000000
console.log(loduAccount.Balance)