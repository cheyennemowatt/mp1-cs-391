let one = document.getElementById("one");
let two = document.getElementById("two");
let output = document.getElementById("output");
function doAdd(){
    let sum= Number(one.value) + Number(two.value)
    output.innerHTML = String(sum); // couldn't combine it because it was messing up reset of output color when clicking multiple buttons
    if (sum < 0) {
        output.style.color = "red";
    }else {
        output.style.color = "black";
    }
}
function doSubtract(){
    let difference = Number(one.value) - Number(two.value)
    output.innerHTML = String(difference); // couldn't combine it because it was messing up reset of output color when clicking multiple buttons
    if (difference < 0) {
        output.style.color = "red";
    }else {
        output.style.color = "black";
    }
}
function doMultiply(){
    let product = Number(one.value) * Number(two.value)
    output.innerHTML = String(product); // couldn't combine it because it was messing up reset of output color when clicking multiple buttons
    if (product < 0) {
        output.style.color = "red";
    }else {
        output.style.color = "black";
    }
}
function doDivide(){
    let quotient = Number(one.value) / Number(two.value)
    output.innerHTML = String(quotient); // couldn't combine it because it was messing up reset of output color when clicking multiple buttons
    if (quotient < 0) {
        output.style.color = "red";
    }else {
        output.style.color = "black";
    }
}
function doPower(one, two){
    let result = 1;
    for (let i = 0; i < two; i++) {
        result *= one;
    }
    output.innerHTML = String(result);
    if (result < 0) {
        output.style.color = "red";
    }else {
        output.style.color = "black";
    }
}
function doClear(){
    one.value = "";
    two.value = "";
    output.innerHTML = String("");
}