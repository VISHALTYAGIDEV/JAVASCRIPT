/*
here we are using higher order functions or first class functions higher order functions are the function in which
we can pass the function as argument and can return the whole function
*/
function morninggreetings(greet){
    return `HI here is your greet message =>${greet}`

}
function greetings(message){
return message("good morning")
}

let a = greetings(morninggreetings)
console.log(a);
