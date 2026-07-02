const checkbox = document.getElementById("c1");
const visabtn = document.getElementById("visabtn");
const masterbtn = document.getElementById("masterbtn");
const subresult = document.getElementById("subresult");
const paymethod = document.getElementById("paymethod");
const mybutton = document.getElementById("mybutton");



mybutton.onclick = function(){
    if(checkbox.checked){
        subresult.textContent = `you have subscribed alleady!` 
    }
    else{
        subresult.textContent = `please subscribe to continue!` 
    }

    if(visabtn.checked){
        paymethod.textContent = `you have choose visa card!` 
    }
    else if(masterbtn.checked){
paymethod.textContent = `you have choose master card!`
    }
}