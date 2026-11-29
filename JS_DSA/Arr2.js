// two dimensional array
let d_arr1 = [[19, 21, 34],   [45, 56, 36],  [72, 83, 95]];

console.log(d_arr1);
// accessing values from two dimensional array(based on index)
console.log(d_arr1[0][0]); 
console.log(d_arr1[0][1]);  
console.log(d_arr1[0][2]); 

console.log(d_arr1[1][0]); 
console.log(d_arr1[1][1]);  
console.log(d_arr1[1][2]); 

console.log(d_arr1[2][0]); 
console.log(d_arr1[2][1]);  
console.log(d_arr1[2][2]); 

// row by row iteration
for(let i = 0; i < d_arr1.length; i++) {
    console.log(d_arr1[i]);
}

// value by value iteration
for(let i = 0; i < d_arr1.length; i++) {
    for(let j = 0; j < d_arr1[i].length; j++) {
        console.log(d_arr1[i][j]);
    }   
}
