const buttton =  document.getElementById("b1");
const  mylabel =  document.getElementById("mylabel");
const min =1;
const max =6;
let randomnum;

buttton.onclick = function(){
randomnum =Math.floor( Math.random()*max)+min;
mylabel.textContent = randomnum;
}
