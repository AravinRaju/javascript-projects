function findOddOneOut(arr) {
    // your code here\
    let s 
    for (i = 0; i < arr.length - 1; i++) {
        if ((arr[i]) >= arr[i + 1])
            s = arr[i + 1]
        
    }
    return s
}
module.exports = findOddOneOut;

// examples

console.log(findOddOneOut([1, 2, 4, 3, 5])); // 3
console.log(findOddOneOut([10, 20, 11, 12])); // 11
console.log(findOddOneOut([3, 4, 5, 2, 6])); // 2
