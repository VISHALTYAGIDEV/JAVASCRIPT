// using for in loop in objects    for...in object ki keys pe loop karta hai — ek ek karke.
let citynames={
london:1000,
ghaziabad:2000,
newyork:200,
"bihar":300,
delhi:500,                      
}

let newcitynames={}
// aggar mujhe city names ki value excess karni hoti to mai aise karta citynames[city] in loop
// object.values(citynames)
// citynames[city]  // city ki value
// citynames["london"] // 1000
// citynames["ghaziabad"] // 2000

for (const city in citynames) {
    // key=value
            if(city=="delhi"){
                break
            }
    newcitynames[city]=citynames[city]
    
}
console.log(newcitynames);
