/*
🔮 What is a Promise in JavaScript?
A Promise is like a container for a future value.
It says: "I’ll give you a result… maybe not now, but later."

🧠 Simple Definition:
A Promise is an object that represents the result of an asynchronous operation, like a delayed task.
*/

function fetchdata(){
    return new Promise((resolve,reject)=>{
setTimeout(()=>{
let success=true
if(success){
    resolve("data fetched successfully ")
}
else{
    reject("not a clear data ")
}
},3000)

    })

    }

fetchdata()
.then((data)=>console.log(data))
.catch((error)=>console.log(error)
)
