// Given an array of numbers, rotate it to the right by k positions.
// The last k elements move to the front.

// 
function rotateRight(arr, k) {
    let s = []
    k = k % arr.length
    for (let i = 0; i < arr.length; i++){
        if ((i - k) >= 0)
            s[i] = arr[i - k]
        else 
            s[i] = arr[arr.length - k + i]
    }
    return s
}
console.log(rotateRight([1, 2, 3, 4, 5], 1));  // [5, 1, 2, 3, 4]
console.log(rotateRight([1, 2, 3, 4, 5], 2));  // [4, 5, 1, 2, 3]
console.log(rotateRight([1, 2, 3, 4, 5], 3));  // [3, 4, 5, 1, 2]
console.log(rotateRight([1, 2, 3], 5));         // [2, 3, 1] (k > length)
console.log(rotateRight([1, 2, 3], 3));         // [1, 2, 3] (full rotation)