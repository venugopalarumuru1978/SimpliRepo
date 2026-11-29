let x = [10,20,30,40,50];
console.log(x); // Output: [10, 20, 30, 40, 50]

console.log(x.pop()); // Output: 50 (removes the last element)
console.log(x); // Output: [10, 20, 30, 40]

let y = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
console.log(y); // Output: [[1, 2, 3], [4, 5, 6], [7, 8, 9]] 
console.log(y.pop()); // Output: [7, 8, 9] (removes the last row)
console.log(y); // Output: [[1, 2, 3], [4, 5, 6]]

// splice(index, no of values) method is used to remove elements from an array at a specific index
let z = [100, 200, 300, 400, 500];
console.log(z); 
console.log(z.splice(2, 2)); // Output: [300, 400] (removes the elements at index 2 and 3)
console.log(z); // Output: [100, 200, 500] (the array after removal)