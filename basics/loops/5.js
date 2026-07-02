// take an array and multiply each element by 2 and store the result in new array

let oldarray=[2,4,6]
let newarray=[]

for(let i=0;i<=oldarray.length-1;i++){
newarray[i]=oldarray[i]*2
// another way is newarry.push(oldarray[i]*2)
}
console.log(newarray);
