function userdata(){
    return new Promise((resolve,reject)=>{
setTimeout(() => {
    resolve({name:"vishal",age:20})
    // you can pass any type of data in resolve and reject
}, 3000);

    })
}


/*userdata()
.then((data)=>console.log(data))
.catch((error)=>console.log(error))
this is the one method of fetching the promise data other way is by using async await
*/

async function gettinguserdata() {{
    try {
        console.log("fetching data...");
        let data= await userdata()
        
      console.log("user data fetched succesfully");
        console.log("user data: ",data);
        
        
        
    } catch (error) {
        
    }
}
 }
  gettinguserdata() 
