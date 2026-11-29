function missingNumber(arr)
{
    const n = arr.length+1;
    console.log(`The length of the array is: ${n}`);
    const expectedSum = (n * (n + 1)) / 2;
    console.log(`The expected sum of numbers from 0 to ${n-1} is: ${expectedSum}`);
    //const actualSum = arr.reduce((sum, num) => sum + num, 0);
    let actualSum = 0;
    for(let i=0; i<arr.length; i++){
        //console.log(`Adding ${arr[i]} to the actual sum`);
        actualSum += arr[i];
    }  
    console.log(`The actual sum of the array is: ${actualSum}`);
    return expectedSum - actualSum;
}

const arr = [3, 2, 1, 4, 6]; // Example array with a missing number
const missingNum = missingNumber(arr);
console.log(`The missing number is: ${missingNum}`);