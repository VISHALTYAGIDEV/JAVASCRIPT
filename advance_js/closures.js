/*
🧠 What is a Closure?
A closure is when a function remembers the variables from where it was created, even after that outer function has finished running.

💬 In simple words:
"An inner function can still access the variables of its outer function, even if the outer function is done."

*/


function outer() {
  let name = "Vishal";  // outer variable

  function inner() {
    console.log("Hello, " + name);  // inner function uses outer variable
  }

  return inner;
}

let greet = outer();  // outer() runs and returns inner()
greet();              // Calls the inner function
