function BalancedArray(arr) { 

  const mid = arr.length / 2;
  let leftSum = 0;
  let rightSum = 0;

  // Calculate sums of both halves
  for (let i = 0; i < mid; i++) {
    leftSum += arr[i];
    rightSum += arr[i + mid];
  }

  if (leftSum === rightSum) {
    console.log("The array is  balanced.");
  }
  else
  {
    console.log("The array is not balanced.");
    console.log("The difference between the two halves is: " + Math.abs(leftSum - rightSum));
  }
}

BalancedArray([1, 5, 3, 3]);
console.log("--------------------------------------------------");
BalancedArray([1, 2, 1, 2, 1, 3]);
