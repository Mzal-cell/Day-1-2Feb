// Function addition
function addition() {
    let results = 4 + 7;
    return results;
}
console.log("The addition of 4 and 7 is: " + addition());

// write a javascript function that returns the square of a number
// function numsquare(number) {
//     return number * number;
// }
// let number = prompt("Enter a number to find its square:");

// console.log(numsquare(5));

// write a javascript that returns the sum of any two numbers
function sum(num1, num2) {
    return num1 + num2;
}
// let number1 = number(prompt("Enter number:"));
// let number2 = number(prompt("Enter number:"));
// console.log(sum(number1, number2));

// hoisting => the function can be called before it appears in the code


// functions expression - anonymous function assigned to a variable
const hello=function(name) {
    return "Hello ${name}" ;
}
console.log(hello("Mctaba"));

// arrow function
const greet = () => {
    return "Hello World";
}
console.log(greet());

// write an arrow function that returns the square of a number
const numsquare = () => {
    return number * number;
}
// let number = parseInt(prompt("Enter a number:"));
// console.log(numsquare());

// write a function that returns even numbers from the list beolow
let numbers = [45, 23, 78, 90, 12, 90, 56, 73, 84, 100, 67];

function evennumbers(list) {
    return list.filter(number => number % 2 === 0);
}
console.log(evennumbers(numbers));

