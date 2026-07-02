// to check the given entered quantity is a number or not , same goes for the string as well

let score="100"

if(typeof score==="number"){
    console.log("yes ! its a number");
    /*Think of it like…
== is like saying: "Are they kinda equal, even if the types are different?"
=== is like saying: "Are they exactly equal, no cheating with type conversion?"
 
    100 == "100"   // ✅ true  — JS converts "100" to number, then compares
100 === "100"  // ❌ false — different types, no conversion
== is lazy — it converts types before comparing.
=== is strict — type must match too.
100 == "100"   // string → number  ✅ true
/0 == false     // false → 0        ✅ true
 1 == true      // true → 1         ✅ true
 0 == ""        // "" → 0           ✅ true
 null == undefined  //               ✅ true  ← special case
 null == 0          //               ❌ false ← special case

 Simple rule yaad rakh:
 JS == use karta hai ek cheez — "kya inhe somehow equal bana sakta hoon?"
 Agar bana sakta hai — kar deta hai. Chahe kuch bhi convert karna pade.   */
}
else{
    console.log("no ! its not a number");
    
 }



//  imp
// typeof "100"     // "string"
// typeof 100       // "number"
// typeof true      // "boolean"
// typeof undefined // "undefined"
// typeof null      // "object"  ← this is a famous JS bug, just remember it
// typeof []        // "object"
// typeof {}        // "object"
