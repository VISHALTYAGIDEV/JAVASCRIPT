// in an object conatining world cities skip the city having population below 1000\\

let worldcities={
delhi:1000,
mumbai:5000,
newyork:2000,
bihar:500,
jharkhand:200,
rajsthan:100000,
}

let newworldcities={}


for (const city in worldcities) {
    if(worldcities[city]<1000){
        continue;
    }
    newworldcities[city]=worldcities[city]
}
console.log(newworldcities);
