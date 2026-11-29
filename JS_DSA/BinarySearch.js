function binarySearch(arr, x) {
    console.log("Array: " + arr);
    let sortedArr = arr.sort((a, b) => a - b); // Sort the array in ascending order
    console.log("Sorted Array: " + sortedArr);
    let low = 0;
    let high = sortedArr.length - 1;
    let mid;
    while (high >= low) {
        //mid = low + Math.floor((high - low) / 2);
        mid = Math.floor((low + high) / 2);
        // If the element is present at the middle
        // itself
        if (sortedArr[mid] == x)
            return mid;

        // If element is smaller than mid, then
        // it can only be present in left subarray
        if (sortedArr[mid] > x)
            high = mid - 1;

        // Else the element can only be present
        // in right subarray
        else
            low = mid + 1;
    }

    // We reach here when element is not
    // present in array
    return -1;
}

// Driver Code
arr = new Array(2, 30, 4, 100, 40);
x = 300;
result = binarySearch(arr, x);
if (result == -1)
    console.log("Element is not present in array")
    else
    console.log("Element is present at index "+ result);