// create while loop that countdown from 5 to 1 and store it in an array
let countDown = []
let j=5
let i=0
while(j>=1){
    countDown[i] = j
    // or just write countDown.push(j)
j--
i++
}
console.log(countDown);
