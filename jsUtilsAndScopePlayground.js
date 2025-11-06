// Part A

//Function Declarations
function add(a, b) {
    return a + b;
}

function firstItem(arr) {
    return arr[0];
}

//Function Expressions
let strCat = function(str1, str2) {
    return str1 + str2;
}

let lastChar = function(str) {
    return str[str.length - 1];
}

//Arrow Functions
let multiply = (x, y) => x * y;

let arrayLength = (arr) => arr.length;

// Function Tests

console.log(add(3, 5)); // 8
console.log(firstItem([10, 20, 30])); // 10
console.log(strCat("Hello, ", "World!")); // "Hello, World!"
console.log(lastChar("JavaScript")); // "t"
console.log(multiply(4, 6)); // 24
console.log(arrayLength([1, 2, 3, 4, 5])); // 5


// Part B

let glob = 5;

function localScope(){
    glob = 10;
    console.log("Inside a function, glob =", glob);
}

localScope();

console.log("Outside a function, glob =", glob); //The function modifies the global variable, so even outside of the function, glob is the changed value

function scopeTest(){
    var funcVar = "funcVar";
    if (true){
        let blockLet = "blockLet";
        const blockConst = "blockConst";
    }
    (() => {
        console.log("Accessing funcVar:", funcVar); // Accessible
        console.log("Accessing blockLet:", blockLet); // Not Accessible
        console.log("Accessing blockConst:", blockConst); // Not Accessible
    })();
}
scopeTest();

/*
var is function scoped,so funcVar is accessible within the entire function, even inside the nested function.
let and const are block scoped, so blockLet and blockConst are not accessible outside of the if block,
hence they would throw a referenceError when logged inside the nested function (Here blockLet throws the exception before blockConst is even accessed).
If I put var inside the if block, it would still be accessible within the entire function.
*/


// Part C
console.log(varA); // undefined 
var varA;
// var is hoisted and initialized with the default value of undefined.

console.log(letB); // ReferenceError: Cannot access 'letB' before initialization
let letB;
console.log(letB);
// let is hoisted but is not initialized until its declaration is reached. 
// It is in a temporal dead zone from the start of its scope (The start of the file in this case) until then.

console.log(constC); // ReferenceError: Cannot access 'constC' before initialization
const constC = 10;
// const is hoisted but is not initialized until its declaration+initialization is reached.
// It is also in a temporal dead zone from the start of its scope (The start of the file in this case) until then.

funcD(); //logs "Function declaration case"

function funcD() { //
    console.log("Function declaration case");
}
// Function declarations are hoisted, so they can be called before their definition in the file.

funcE(); // TypeError: funcE is not a function

let funcE = function() {
    console.log("Function expression case"); // is not logged
}
// While the variable funcE is hoisted, it is not initialized until the assignment is reached.
// Hence, calling funcE before its assignment results in a TypeError since at that point, funcE is still undefined.

funcF(); // TypeError: funcF is not a function

var funcF = () => {
    console.log("var arrow function case");
}
// Even with var, the variable funcF is hoisted but not initialized until the assignment is reached.