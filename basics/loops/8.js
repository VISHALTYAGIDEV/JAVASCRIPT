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
