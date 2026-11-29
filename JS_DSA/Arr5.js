function addMatrix(mat1, mat2)  {
    let result = [];
    for (let i = 0; i < mat1.length; i++) {
        let row = [];
        for (let j = 0; j < mat1[i].length; j++) {
            row.push(mat1[i][j] + mat2[i][j]);
        }
        result.push(row);
    }
    return result;
}

function subtractMatrix(mat1, mat2)  {
    let result = [];    
    for (let i = 0; i < mat1.length; i++) {
        let row = [];   
        for (let j = 0; j < mat1[i].length; j++) {
            row.push(mat1[i][j] - mat2[i][j]);
        }   
        result.push(row);
    }
    return result;
}

function multiplyMatrix(mat1, mat2)  {
    let result = [];
    for (let i = 0; i < mat1.length; i++) {
        let row = [];
        for (let j = 0; j < mat2[0].length; j++) {
            let sum = 0;
            for (let k = 0; k < mat1[0].length; k++) {
                sum += mat1[i][k] * mat2[k][j];
            }       
            row.push(sum);
        }
        result.push(row);
    }
    return result;
}

let matrix1 = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
console.log("1st matrix");
console.log(matrix1); // Output: [[1, 2, 3], [4, 5, 6], [7, 8, 9]]  
let matrix2 = [[9, 8, 7], [6, 5, 4], [3, 2, 1]];
console.log("2nd matrix");
console.log(matrix2); // Output: [[9, 8, 7], [6, 5, 4], [3, 2, 1]]
let result = addMatrix(matrix1, matrix2);
console.log("Addition result");
console.log(result); // Output: [[10, 10, 10], [10, 10, 10], [10, 10, 10]]
console.log("Substtraction Matirx");
let result2 = subtractMatrix(matrix1, matrix2);
console.log(result2); // Output: [[-8, -6, -4], [-2, 0, 2], [4, 6, 8]]  
let result3 = multiplyMatrix(matrix1, matrix2);
console.log("Multiply Matirx");
console.log(result3); // Output: [[30, 24, 18], [84, 69, 54], [138, 114, 90]]  
