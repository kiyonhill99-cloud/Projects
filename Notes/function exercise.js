// ========== Function Basics ==========

// 1) Write a function sayHello that logs "Hello, world!" to the console. Call it.

function sayHello() {
    console.log("Hello, world!");
}
sayHello();

// 2) Write a function greet(name) that takes one parameter and logs "Hello, <name>!".

function greet(name) {
    console.log(`Hello, ${name}!`);
}

greet("Alice"); // Example call

// 3) Write a function add(a, b) that returns the sum of two numbers. 
//    Call it with arguments 5 and 7, and log the result.

function add(a, b) {
    return a + b;
}

console.log(add(5, 7)); // Logs 12

// 4) Write a function square(num) that returns the square of a number.
//    Test it with 4 and log the result.

function square(num) {
    return num * num;
}

console.log(square(4)); // Logs 16

// 5) Write a function getLength(arr) that takes an array and returns its length.

function getLength(arr) {
    return arr.length;
}

console.log(getLength([1, 2, 3, 4])); // Example usage, logs 4

// ========== Parameters & Arguments ==========

// 6) Write a function getFullName(firstName, lastName) that returns a full name string.
//    Example: getFullName("Alice", "Smith") → "Alice Smith"

function getFullName(firstName, lastName) {
    return `${firstName} ${lastName}`;
}

console.log(getFullName("Alice", "Smith")); // Example usage, logs "Alice Smith"

// 7) Write a function multiply(x, y, z) that multiplies three numbers and returns the product.

function multiply(x, y, z) {
    return x * y * z;
}

console.log(multiply(2, 3, 4)); // Example usage, logs 24

// 8) Fix the code: 
//    function showMessage(msg) {
//        console.log(message);
//    }
//    showMessage("Hi there");

function showMessage(msg) {
    console.log(msg);
}
showMessage("Hi there"); // Logs "Hi there"

// ========== Return & Scope ==========

// 9) Write a function isEven(n) that returns true if the number is even, false otherwise.

function isEven(n) {
return n % 2 === 0;
}

// Example usage:
console.log(isEven(4)); // true
console.log(isEven(7)); // false

// 10) Write a function getDiscount(cartValue) that returns cartValue * 0.9 
//     if cartValue is greater than 100. Otherwise return cartValue.

function getDiscount(cartValue) {
    if (cartValue > 100) {
        return cartValue * 0.9;
    } else {
        return cartValue;
    }
}

console.log(getDiscount(150)); // 135
console.log(getDiscount(80));  // 80

// 11) Inside a function, declare a local variable secret = "hidden". 
//     Try logging secret outside the function. What happens?

function showSecret() {
    let secret = "hidden";
    console.log(secret); // logs "hidden"
}
showSecret();

// Uncommenting the next line will cause a ReferenceError:
// console.log(secret); // secret is not defined outside the function

// ========== Loops + Functions ==========

// 12) Write a function sumArray(arr) that loops through an array and returns the total sum.

function sumArray(arr) {
let sum = 0;
for (let i = 0; i < arr.length; i++) {
sum += arr[i];
}
return sum;
}

// Example usage:
console.log(sumArray([1, 2, 3, 4])); // 10

// 13) Write a function findMax(arr) that loops through an array and returns the largest number.

function findMax(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}
console.log(findMax([3, 7, 2, 9, 5])); // Example usage, logs 9

// 14) Write a function printOdds(limit) that logs all odd numbers up to that limit.

function printOdds(limit) {
    for (let i = 1; i <= limit; i += 2) {
        console.log(i);
    }
}
printOdds(10); // Example usage, logs 1, 3, 5, 7, 9

// ========== Debugging (Find & Fix Errors) ==========

// 15) What’s wrong here?
    function addTwo(a, b) {
        return a + b;
    }
    console.log(addTwo(5, 3)); // only one argument was being called

// 16) What happens here and why?
//     function test() {
//         return;
//         console.log("After return");
//     }
//     test(); //the test function executes the return; any code after a return statement is not run

// 17) Fix the bug: 
//     function greetUser(name) {
//         console.log("Hello " + username);
//     }
//     greetUser("Martin");

     function greetUser(name) {
        console.log("Hello " + name);
    }
    greetUser("Martin"); // Logs "Hello Martin"

// ========== Mini Project ==========
// Write a function getAverageScore(scores) that:
//   - Accepts an array of numbers
//   - Loops through the array to find the total
//   - Returns the average
//   - If the array has a 0, return "Error: invalid score"
// Call it with [80, 90, 100] and log the result.

function getAverageScore(scores) {
    let total = 0;
    for (let score of scores) {
        if (score === 0) {
            return "Error: invalid score";
        }
        total += score;
    }
    return total / scores.length;
}
console.log(getAverageScore([80, 90, 100])); // Logs 90
