function MissNum(arr1) 
{
    const n = arr1.length + 1;
    console.log(`The length of the array is: ${n}`);
    const expectedSum = (n * (n + 1)) / 2;
    console.log(`The expected sum of numbers from 0 to ${n - 1} is: ${expectedSum}`);
    let actualSum = 0;
    for (let i = 0; i < arr1.length; i++) {
        actualSum += arr1[i];
    }
    console.log(`The actual sum of the array is: ${actualSum}`);
    const missingNumber = expectedSum - actualSum;
    console.log(`The missing number is: ${missingNumber}`);
}


function MissNumUsingBitwiseXOR(arr1){
   const n = arr1.length + 1;
  let xorResult = 0;

  // XOR all numbers from 1 to n
  for (let i = 1; i <= n; i++) {
    xorResult ^= i;
  }

  // XOR all elements in the array
  for (let num of arr1) {
    xorResult ^= num;
  }

  return xorResult;
}

let arr1  = [1,2,3,5];
console.log(`The input array is: ${arr1}`);
MissNum(arr1);
console.log("--------------------------------------------------");
let arr2  = [7,1,2,4,3,5];
console.log(`The input array is: ${arr2}`);
MissNum(arr2);
console.log("--------------------------------------------------");
console.log(`The missing number using XOR method is: ${MissNumUsingBitwiseXOR(arr1)}`);
console.log(`The missing number using XOR method is: ${MissNumUsingBitwiseXOR(arr2)}`);
