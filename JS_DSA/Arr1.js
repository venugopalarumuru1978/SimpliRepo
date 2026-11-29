let arr1 = [10, 20, 30, 40, 50];
console.log(arr1);

let arr2 = ['apple', 'banana', 'cherry', 'date', 'elderberry'];
console.log(arr2);
console.log(arr2[2]); // Accessing the third element of arr2
console.log("No of Values in Array : " +arr2.length); // Getting the length of arr2
for (let i = 0; i < arr2.length; i++) {
    console.log(arr2[i]); // Iterating through arr2 and logging each element
}

let arr3 = new Array(5);
arr3[0] = 'first';
arr3[1] = 'second';
arr3[2] = 'third';
arr3[3] = 'fourth';
arr3[4] = 'fifth';
console.log(arr3);

let arr4 = new Array('one', 'two', 'three', 'four', 'five');
console.log(arr4);

console.log(arr4[arr4.length-1]);
console.log(arr4[arr4.length-2]);
console.log(arr4[arr4.length-3]);
console.log(arr4[arr4.length-4]);
console.log(arr4[arr4.length-5]);