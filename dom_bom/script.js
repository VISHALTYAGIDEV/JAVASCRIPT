// alert("you are connected")
// example 1
document.getElementById('changeTextButton').addEventListener('click',function(){
let paragraph=document.getElementById("myParagraph")
paragraph.textContent="this is the changed text"

})


// example 2
document.getElementById("highlightFirstCity").addEventListener("click",function(){
   let citylist= document.getElementById("citiesList")
   citylist.firstElementChild.classList.add("highlight")
  
})


// example 3
document.getElementById("changeOrder").addEventListener("click",function(){
    let changeorder=document.getElementById("coffeeType")
    changeorder.textContent="tatti kha le bkl"

// we can also add some css here for exampele
changeorder.style.color="red"

})



// example 4
document.getElementById("addNewItem").addEventListener("click", function () {
  let newItem = document.createElement("li");
  newItem.textContent = "Eggs";

  document.getElementById("shoppingList").appendChild(newItem);
});


// example 5
document.getElementById("removeLastTask").addEventListener("click",function(){
    let removed=document.getElementById("taskList")
removed.firstElementChild.remove()
})


// example 6
document.getElementById("clickMeButton").addEventListener("click",function(){
    alert("hello i am your friend")
})


// example 7 
document.getElementById("teaList").addEventListener("click", function (event) {
  if (event.target && event.target.matches(".teaItem")) {
    alert("You selected: " + event.target.textContent);
  }
});

// example 8

document.getElementById("feedbackForm").addEventListener("submit",function(event){
event.preventDefault();
})





// example 9
document.addEventListener("DOMContentLoaded",function(){
    document.getElementById("domStatus").textContent="dom is fully loaded"
})




// example 10
document.getElementById("toggleHighlight").addEventListener('click',function(){
    let documenttext=document.getElementById("descriptionText")
    documenttext.classList.toggle("highlight")
})