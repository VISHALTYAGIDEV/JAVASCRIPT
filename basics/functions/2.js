// here we are making a nested function and calling 2nd function inside the first function

function dogs(name){

    function gooddogs(){
        return `ya ${name} is really a nice dog!`
    }

    return gooddogs();
}

console.log(dogs("leapord"));
