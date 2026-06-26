const decreaseBtn = document.getElementById("b1");
const resetBtn = document.getElementById("b2");
const increaseBtn = document.getElementById("b3");
const counter = document.getElementById("counter");

let count = 0;
increaseBtn.onclick = function(){
    count++;
    counter.textContent = count; 
}

decreaseBtn.onclick = function(){
    count--;
    counter.textContent = count; 
}

resetBtn.onclick = function(){
    count = 0;
     counter.textContent = count; 
}