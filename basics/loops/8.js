// using for of loop to print all the numbers in an array except a particular number

let numbers=[1,2,3,4,5,6,7]
let newnumbers=[]
for (const num of numbers) {
    if(num === 4){
        break;
    }
        newnumbers.push(num)

    
}
console.log(newnumbers);


/*let arr = [10, 20, 30]

for (const i in arr) {
    console.log(i)    // 0, 1, 2  → index deta hai
}

for (const val of arr) {
    console.log(val)  // 10, 20, 30  → value deta hai
}

for...in → objects ke liye, keys deta hai
for...of → arrays ke liye, values deta hai */