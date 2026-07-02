// in an array use for each loop and skip if a certain thing comes up

let cities=["delhi","mumbai","chai","chennai","chai"]

let newcities=[]
cities.forEach(function(city) {
    if(city=="chai"){
        return}
    else{
        newcities.push(city)
    }
});
console.log(newcities);
