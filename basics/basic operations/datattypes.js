/* there are many data types like
numbers 
string
boolean 
objects
in js we dont have to define data types  as  it is dynamically typed
🧠 What does "dynamically typed" mean?
It means:

You don’t have to say whether a variable is a number, string, or something else.

JavaScript figures it out automatically when the code runs.


*/

// var a=100  this is old way instead use 
let a=100;
let names="visal";
let isloggedin=true

// object (jitne bhi strings ,dictionary,array vo sabhi objects ke ander aati hai)
let books=["rashmirathi","wings of fire"]
let name={vishal:"tyagi",mayank:"chamar",harshit:"dalit"};



/* there are two types of data types

1.primitive -numbers ,string,bool,null,undefined,symbols -> These are basic, simple values. They store the actual value.
2.nonprimitive -objects(arry,function) -> These are complex types. They store a reference (address) to the value, not the value itself.
*/

// numbers 
let balance = 120
// let newbalance = new number(120) this is another way of taking numbers  , but this is treated as objects

console.log(typeof(balance))
// console.log(typeof(newbalance))




// boolean
let isactive=true
console.log(typeof(isactive));



// null and undefined
// let username=undefined; let username
// let newusername=null tis is the null value 
console.log(typeof(username));
/*type of the above is undefined as currently we have assigned the
memory to  it but the value is not know we wiil define it further
but if we define let usernamne =null the it is considered as null
*/




// strings
let one="vishal"
let two='tyagi'

let three=`hello ${one} !`
console.log(three);
