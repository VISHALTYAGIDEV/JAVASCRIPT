const person={
    name:"vishal",
    greet(){
        console.log(`hey my name is ${this.name}`);
        
    },
}
person.greet();

const variable= person.greet
variable()


const boundgreet=person.greet.bind({name:"mayank"})
boundgreet()

/* ✅ Summary
Term	What It Does
call()	Calls the function immediately with this set to given object
apply()	Same as call(), but arguments as array
bind()	Returns a new function with fixed this (you call it later)
*/