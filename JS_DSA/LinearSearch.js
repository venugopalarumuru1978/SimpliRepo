function LinearSearch(arr, target) {
    console.log("Array: " + arr);
    for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i; // Return the index of the target if found
    }
  } 
return -1; // Return -1 if the target is not found
}

let arr = [10, 20, 30, 40, 50];
let target = 20;
let result = LinearSearch(arr, target);
if (result !== -1) {    
    console.log(`${target} value found at index: ${result}`);
}
else {
    console.log(`${target} not found in the array.`);
}