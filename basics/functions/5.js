// Write a function stringToNumber that takes a string input and tries to convert it to a number. If the conversion fails, return "Not a number".
function stringToNumber(str) {
    const num = Number(str);
    if (isNaN(num)) {
        return "Not a number";
    }
    
    return num
}
let a=stringToNumber
console.log(a)