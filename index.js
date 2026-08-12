// Question 1 (Basic - Pop & Push)
// Task:
// Create an array named fruits with the values: ["apple", "banana", "orange"].

// Remove the last fruit using pop() and store it in a variable lastFruit.
// Add "grape" and "mango" to the end of the array using push().
// Print the final array and the removed fruit.

var  fruits = ["apple", "banana", "orange"];
 fruits.pop();
 console.log(fruits)

var fruits = ["apple", "banana", "orange"];
fruits.push("grape", "mango");
console.log(fruits);

var fruits = ["apple", "banana", "orange"];
var lastFruit = fruits.pop();
fruits.push("grape", "mango");
console.log(fruits);
console.log(lastFruit);

// Question 2 (Basic - Shift & Unshift)
// Task:
// Create an array named colors with: ["red", "blue", "green"].

// Remove the first color using shift() and store it in firstColor.
// Add "yellow" and "purple" to the beginning using unshift().
// Print the updated array and the removed color.

var colors = ["red", "blue", "green"];
colors.shift();
console.log(colors);

var colors = ["red", "blue", "green"];
colors.unshift("yellow", "purple");
console.log(colors);

var colors = ["red", "blue", "green"];
var firstColor = colors.shift();
colors.unshift("yellow", "purple");
console.log(colors);
console.log(firstColor);

// Question 3 (Intermediate - Find)
// Task:
// Create an array numbers = [10, 20, 30, 40, 50].

// Use find() to get the first number greater than 25. Store it in foundNumber.
// Print the result. If no number is found, print "No number found".

var numbers = [10, 20, 30, 40, 50];
var foundNumber = numbers.find(
    function(number) {
    return number > 25;
}
);
if (foundNumber !== undefined) {
    console.log(foundNumber);
} 
else {
    console.log("No number found");
}

// Question 4 (Intermediate - IndexOf)
// Task:
// Create an array animals = ["cat", "dog", "elephant", "dog", "fox"].

// Find the index of "dog" using indexOf().
// Find the last index of "dog" using lastIndexOf().
// Print both indices.

var animals = ["cat", "dog", "elephant", "dog", "fox"];
var firstIndex = animals.indexOf("dog");
var lastIndex = animals.lastIndexOf("dog");
console.log(firstIndex);
console.log(lastIndex);

// Question 5 (Intermediate - Slice)
// Task:
// Create an array letters = ["a", "b", "c", "d", "e", "f"].

// Use slice() to extract elements from index 1 to 4 (excluding 4). Store in slicedLetters.
// Use slice() to extract elements from index 2 to the end. Store in slicedFrom2.
// Print both new arrays.

var letters = ["a", "b", "c", "d", "e", "f"];
var slicedLetters = letters.slice(1, 4);
var slicedFrom2 = letters.slice(2);
console.log(slicedLetters);
console.log(slicedFrom2);


// Question 6 (Advanced - Splice)
// Task:
// Create an array vegetables = ["carrot", "broccoli", "spinach", "potato"].

// Use splice() to remove "broccoli" and "spinach" (2 elements starting at index 1).
// Insert "cucumber" and "pepper" at the same position (index 1) using splice().
// Print the final array.


var vegetables = ["carrot", "broccoli", "spinach", "potato"];
vegetables.splice(1, 2);
vegetables.splice(1, 0, "cucumber", "pepper");
console.log(vegetables);

// Question 7 (Combination Challenge)
// Task:
// Create an array scores = [15, 25, 35, 45, 55].

// Remove the first score using shift() and store it.
// Add 10 and 20 to the beginning using unshift().
// Remove the last score using pop() and store it.
// Add 60 and 70 to the end using push().
// Use find() to get the first score greater than 50.
// Print the final array and all removed values.

var scores = [15, 25, 35, 45, 55];
var firstRemoved = scores.shift();
scores.unshift(10, 20);
var lastRemoved = scores.pop();
scores.push(60, 70);
var foundScore = scores.find(function(score) {
    return score > 50;
});

console.log(scores);
console.log(firstRemoved);
console.log(lastRemoved);
console.log(foundScore);

// Question 8 (Real-World Scenario)
// Task:
// Create an array cart = ["laptop", "mouse", "keyboard", "monitor"].

// A customer returns "mouse". Remove it using splice() (find its index first).
// Add "headphones" and "speaker" at the end using push().
// The first item in the cart is out of stock. Remove it using shift() and store it in removedItem.
// Print the final cart, the removed item, and the index of "keyboard".


var cart = ["laptop", "mouse", "keyboard", "monitor"];
var mouseIndex = cart.indexOf("mouse");
cart.splice(mouseIndex, 1);
cart.push("headphones", "speaker");
var removedItem = cart.shift();
var keyboardIndex = cart.indexOf("keyboard");

console.log(cart);
console.log(removedItem);
console.log(keyboardIndex);

// Question 9 (Bug Fixing)
// Task:
// The following code has errors. Fix it and explain what it does:

// var data = [1, 2, 3, 4, 5];
// var removed = data.pop();
// var added = data.unshift(0);
// var sliced = data.slice(1, 3);
// var found = data.find(function(num) {
//   return num > 3;
// });
// console.log(removed, added, sliced, found);

var data = [1, 2, 3, 4, 5];
var removed = data.pop();
data.unshift(0);
var sliced = data.slice(1, 3);
var found = data.find(function(num) {
  return num > 3;
});

console.log(removed, sliced, found);
