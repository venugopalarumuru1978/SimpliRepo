function Transpose(matrix) {
    let result = [];
    let sumDiagonal = 0;
    for (let i = 0; i < matrix[0].length; i++) {
        result[i] = [];
        for (let j = 0; j < matrix.length; j++) {
            result[i][j] = matrix[j][i];
            if (i === j) {
                sumDiagonal += matrix[i][j];
            }
        }
        //console.log(result[i]);
    }
    console.log("Sum of diagonal elements: " + sumDiagonal);
    return result;
}

let matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
console.log("Original Matrix:");
console.log(matrix);
console.log("Transposed Matrix:");
let transposedMatrix = Transpose(matrix);
console.log(transposedMatrix); // Output: [[1, 4, 7], [2, 5, 8], [3, 6, 9]] 