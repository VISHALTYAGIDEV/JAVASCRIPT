// static functions
// class User{
//     constructor(name,age,income){
// this.name = name;
// this.age = age;
// this.income = income
//     }

//     static compareByAge(user1,user2){
//         return user1.age - user2.age
//     }

//     static comapreByIncome(user1,user2){
//         return user1.income - user2.income;
//     }
// }

// const user1 = new User("vishal",30,2000)
// const user2 =  new User("lodu",40,1000)
// const user3 = new User("chomu",20,5000)

// const user = [ user1,user2,user3]

// user.sort(User.compareByAge)
// user.sort(User.comapreByIncome)
// console.log(user)


/*Pehle ek cheez clear kar — static ke bina bhi kaam ho sakta hai!
Ye baat pehle samajh — tu bina static ke bhi yehi kaam kar sakta tha:
jsclass User {
    constructor(name, age) {
        this.name = name
        this.age = age
    }

    compareByAge(user1, user2) {   // static hataya
        return user1.age - user2.age
    }
}

user.sort(user1.compareByAge)   // kisi bhi ek user object se call karna padega
Ye chalega bhi — error nahi aayega. Toh sawal ye hai — phir static kyun use karein agar bina static ke bhi kaam ho raha hai?

Yahi asli baat hai — "sahi feel" ki baat hai
Dekh bhai — compareByAge function kisi ek particular user ke baare mein nahi hai. Ye do users lekar unko compare kar raha hai — ye ek general kaam hai, kisi ek insaan ka personal kaam nahi hai.
Real life se samajh —
Tu keh raha hai "vishal.compareByAge(user1, user2)" — matlab jaise tu keh raha ho "vishal, jaa user1 aur user2 ko compare karke aa."
Lekin ye ajeeb lagta hai na? Vishal ka is comparison se koi lena dena hi nahi hai! Vishal khud ek user hai, use kisi aur do logo ko compare karne ka thekedar kyun banaya?
Isliye hum kehte hain — "User class, tu hi compare kar de" — matlab:
jsUser.compareByAge(user1, user2)
Ye zyada sahi lagta hai — kyunki ye kaam kisi specific user ka nahi, poori User category/class ka common kaam hai.

Ek aur real world example le — bilkul clear ho jaayega
Soch tu ek Calculator class bana raha hai:
jsclass Calculator {
    static add(a, b) {
        return a + b
    }
}

Calculator.add(5, 3)   // 8
Ab sochta — kya add kisi particular calculator object ka personal kaam hai? Nahi na! Ye ek general operation hai — kisi bhi 2 numbers ko jodne ka kaam hai. Isko object banane ki zaroorat hi nahi:
jsnew Calculator().add(5, 3)  // ye ajeeb lagta hai — object banaya kyun?
Calculator.add(5, 3)        // ye sahi lagta hai — direct class se kaam ho gaya

Toh simple rule yaad rakh
Apne aap se ek sawal pooch jab bhi method likh raha ho:

"Kya is method ko kaam karne ke liye ek particular object ki values (jaise name, age, balance) chahiye?"


Haan chahiye → normal method banao (object pe call hoga)
Nahi chahiye, sirf general kaam hai → static banao (class pe call hoga)


Tere hi Bank wale example se dekh — dono type side by side
jsclass Bankaccount {
    constructor(name, balance) {
        this.name = name
        this.balance = balance
    }

    // NORMAL method — kyunki ye is particular account ke balance pe kaam kar raha hai
    deposite(amount) {
        this.balance += amount
    }

    // STATIC method — kyunki ye kisi bhi do accounts ko generally compare kar raha hai
    static compareByBalance(acc1, acc2) {
        return acc1.balance - acc2.balance
    }
}
deposite ko this.balance chahiye — particular object ka data. Isliye normal method.
compareByBalance ko sirf 2 accounts diye jaa rahe hain parameter mein — iska khud ka koi personal data use nahi ho raha. Isliye static.

Real projects mein static kahan milega tujhe

Math.random(), Math.max() — Math ka koi object nahi banate, direct use karte hain
Array.isArray([1,2,3]) — kisi array object ki zaroorat nahi, general check hai
MongoDB/Mongoose mein — User.find(), User.findById() — ye common hai backend mein! Database se saare users dhoondhna kisi ek particular user ka kaam nahi hai, ye poori User collection ka general kaam hai — isliye static hai.


Bas itni si baat hai bhai — "kaam object ka personal hai ya general hai" — yehi decide karta hai static lagana hai ya nahi.
Clear hua ab? Ya aur example chahiye? 😊*/



//=============================================================================================================================================

// increment 
class User{
    static id = 1;
    constructor(name,age,income){
this.name = name;
this.age = age;
this.income = income
this.id = User.id++
    }
}


const user1 = new User("vishal",30,2000)
const user2 =  new User("lodu",40,1000)
const user3 = new User("chomu",20,5000)

const user = [ user1,user2,user3]
console.log(user1,user2,user3)