const original_array = [23,45,78,21,98,12,45,67];
console.log(original_array);

// 1. Use the map() method with an arrow function to double every element in the array.
const doubleArray = original_array.map(num => num * 2);
console.log(doubleArray);


// 2. Use filter() to display only even numbers
const evenNumbers = original_array.filter(num => num % 2 === 0);
console.log("Even Numbers:", evenNumbers);


// 3. Use reduce() to calculate the sum of all elements
const sum = original_array.reduce((total, num) => total + num, 0);
console.log("Sum of All Elements:", sum);


// 4. Create an array of student marks
const studentMarks = [75, 92, 51, 64, 76, 68, 59, 85, 65];
console.log("Student Marks:", studentMarks);


// 5. Use filter() to return marks greater than 75
const highMarks = studentMarks.filter(mark => mark > 75);
console.log("Marks Greater Than 75:", highMarks);


// 6. Sort the array in ascending order
const sortedNumbers = [...studentMarks].sort((a, b) => a - b);
console.log("Sorted Array (Ascending):", sortedNumbers);
