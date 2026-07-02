// take an array containing cities names and stop the for loop when a certain name comes in and store all the names before searched name in a new array

let citynames=["delhi","mumbai","chennai","gujarat","ghaziabad"]
let newcities=[]
let names=prompt("enter the name you want to stop the loop")
for(let i=0;i<=citynames.length-1;i++){
    if(citynames[i]===names){
break
    }
    else{
        newcities.push(citynames[i])
    }
}
console.log(newcities);

