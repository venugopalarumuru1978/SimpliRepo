// empty array

let arr1 = [];
console.log(arr1); // Output: []
// push() method is used to add elements to the end of an array
arr1.push(10);
arr1.push(20);
arr1.push(30);
arr1.push(40);
arr1.push(50);

console.log(arr1); // Output: [10, 20, 30, 40, 50]

for (let i = 1; i <=10; i++) {
    arr1.push(i+10);
}
console.log(arr1); // Output: [10, 20, 30, 40, 50, 11, 12, 13, 14, 15]

let d_arr = [];
d_arr.push([10, 20, 30]);
d_arr.push([40, 50, 60]);
d_arr.push([70, 80, 90]);

console.log(d_arr); // Output: [[10, 20, 30], [40, 50, 60], [70, 80, 90]]

let d_arr2 = [];
for (let i = 0; i < 3; i++) {
    let row = [];   
    for (let j = 0; j < 3; j++) {
        row.push(i+j); // Fill the row with values
    }
    d_arr2.push(row); // Add the row to the two-dimensional array
}

console.log(d_arr2); // Output: [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
