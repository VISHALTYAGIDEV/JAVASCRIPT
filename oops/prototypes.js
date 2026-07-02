/* Imagine this Situation:
You're making a lot of toys in a toy factory.

Instead of building everything from scratch for each toy (like arms, legs, eyes, etc.), you create a blueprint or template that all toys can use.

This blueprint says:

"Hey! All toys will have eyes, arms, and a function called talk() to say hello."

Now, instead of repeating this code for every single toy, you just use the blueprint.
*/


let computer={cpu:12,ram:14}
let vishalmart={
    labour:500,
__proto__:computer
};
let ganduincollege={}



// console.log(`vishalamart`,vishalmart.__proto__);
/*above syntex is to excess any prototype 
i.e ki aagar hamko computer ki sari value vishalmart ke ander daalni hai to hamko computer ke 
prototype ko access karna hogaa and the syntex is __proto__
*/



// now this is the better way of writing this

let cars={tyres:4}
let tesla={
    
    driver:"ai"
}

Object.setPrototypeOf(tesla,cars)
console.log(Object.getPrototypeOf(tesla))




