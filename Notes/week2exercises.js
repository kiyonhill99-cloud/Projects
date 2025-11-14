/* =========================
   🧠 PRACTICE EXERCISES: Scope, Conditionals, Switch, Loops
   =========================
   ⚙️ Instructions:
   - Fill in the blanks (_____) in the warm-ups before each section.
   - The SWITCH section is ONLY fill-in-the-blank.
   - Complete the full coding tasks below each section.
   - Use console.log() often to test your results!
*/


/* ================
   1) SCOPE PRACTICE
   ================ */

// 🔹 Warm-Up (Fill in the blanks)
{
  let outer = "Global";
  {
    let inner = "Block";
    console.log("Inside block →", outer); // should log "Global"
    console.log("Inside block →", inner); // should log "Block"
  }
  console.log(inner) // should cause ReferenceError if uncommented
}

{
  _____ leaked = "I can escape my block!";
  console.log("Inside block →", leaked);
}
console.log("Outside block →", _____); // still works because var is function-scoped

{
let outsideVar = "Global"
{
  let insideVar = "Block";
  console.log("Inside block", outsideVar);
  console.log("Inside block", insideVar);
}
console.log(insideVar)
}

// ✅ Task 1: Create a variable called "outsideVar" in the global scope and set it to "Global".
// Inside a block { }, create a variable "insideVar" set to "Block".
// Log both variables inside the block.
// Then, try logging "insideVar" outside the block — what happens?

// ✅ Task 2: Create a variable with 'var' inside a block and log it both inside and outside.
// Observe how 'var' behaves differently from 'let' and 'const'.




/* ==============================
   2) IF / ELSE & ELSE-IF PRACTICE
   ============================== */

// 🔹 Warm-Up (Fill in the blanks)
let temperature = 90;
if (temperature > 90) {
  console.log("its hot");
} else if (temperature <= 80) {
  console.log("its nice out");
} else {
  console.log("its cold");
};

let score = 90
if (score > 90) {
  console.log("Letter grade is a A")
} else if (score < 90) {
  console.log("Letter grade is a B")
} else {
  console.log("you pass")
};

let cartTotal = 100
let points = 500
if (cartTotal >= 100 || points >= 500) {
  console.log("you qualify for free shipping!")
} else {
  console.log("no free shipping")
};

// ✅ Task 3: Create a variable "temperature".
// Write an if...else if...else chain:
// - If > 90 → "It's hot"
// - Else if between 70 and 90 → "It's nice out"
// - Else → "It's cold"


// ✅ Task 4: Create a variable called "score" with a value between 0–100.
// Print a letter grade using if...else if...else:
// A (90+), B (80–89), C (70–79), D (60–69), F (below 60).


// ✅ Task 5: Create variables "cartTotal" and "points".
// If the cartTotal is >= 100 OR points >= 500, log "You qualify for free shipping!"
// Otherwise, log "No free shipping."




/* ======================
   3) SWITCH STATEMENT (Only Fill in the Blanks)
   ====================== */

// 🧩 Fill in the missing pieces so this switch statement runs correctly.
let grade = "B";

switch (grade) {
  case "A":
    console.log("Excellent!");
    break;
  case "B":
    console.log("Good job!");
    break;
  default:
    console.log("Try harder next time.");
}

// ✅ Hint: Use the proper keywords for starting the switch, stopping a case, and the “else” section.




/* ======================
   4) LOOP PRACTICE
   ====================== */

// 🔹 Warm-Up (Fill in the blanks)
let i = 0;
while (i < 3) {
  console.log("Counting:", i);
  i += 1;
}

let fruits = ["apple", "pear", "mango"];
for (let fruit of fruits) {
  console.log("Fruit:", fruit);
}

let n = 1
while (n < 6) {
  console.log("counting:", n);
  n += 1;
};

let count = 0;
do {
    console.log("Loop running");
    count++;
} while (count < 3);

for (let i = 2; i <= 10; i += 2) {
    console.log(i);
};

let names = ["John", "Sarah", "Michael", "Emma"];
for (let i = 0; i < names.length; i++) {
    console.log(names[i]);
}

for (let name of names) {
    console.log(name.toUpperCase());
}


// ✅ Task 8: Create a while loop that counts from 1 to 5 and logs each number.


// ✅ Task 9: Create a do...while loop that logs "Loop running" 3 times.



// ✅ Task 10: Use a for loop to log the even numbers between 2 and 10.



// ✅ Task 11: Create an array called "names" with at least 4 strings.
// Use a for loop to log each name.



// ✅ Task 12: Using the same "names" array, use a for...of loop to log each name in uppercase.



// ✅ Task 13: Create an array called "numbers" with values [5, 10, 15, 20].
// Use a for...of loop to calculate and log the total sum.


// ✅ Task 14: Create an object called "person" with keys: name, age, and city.
// Use a for...in loop to log each key and value in this format:
// name: "Alice"
// age: 30
// city: "New York"




// ✅ Task 15 (Challenge):
// Create a nested loop that prints out a multiplication table from 1–5.
// Example output:
// 1 x 1 = 1
// 1 x 2 = 2
// ...
// 5 x 5 = 25
