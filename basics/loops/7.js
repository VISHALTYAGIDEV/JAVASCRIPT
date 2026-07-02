// take an array and skip the particular name according to user input and store other than that in new array
let citynames=["london","delhi","chennai","ghaziabad","berlin"]
let visitedcities=[]
let names=prompt("enter the city you have not visited")
for(let i=0;i<=citynames.length-1;i++){
    if(citynames[i]==names){
        continue
    }
    else{
        visitedcities.push(citynames[i])
    }
}
console.log("you have visited these cities->",visitedcities);
