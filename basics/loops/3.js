// take input from the user and store it in array until he says stop

let dogNames = []
let dog ;
do {
    dog = Window.prompt(`please enter your dog name (type "stop to finish")`)
    if(dog!=="stop"){
        dogNames.push(dog)
    }
} while (dog!="stop");
console.log(dogNames);
