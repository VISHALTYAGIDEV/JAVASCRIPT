// how to accept the username


// easy way
 let username ;
//  username  =  window.prompt("what is your name?")
//  console.log(username)


//  professional way
document.getElementById("b1").onclick = function(){
username = document.getElementById("userinput").value
document.getElementById("h1").textContent =`welcome ${username}` ;
}