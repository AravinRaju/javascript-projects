function findMaxInArray(array) {
    // your code here
    let s = array[0]
    for (let i = 0; i < array.length; i++){
        if (array[i] > s)
            s = array[i]
    }
return s
}

module.exports = findMaxInArray;

// examples

console.log(findMaxInArray([3, 7, 2, 9, 5])); // 9
console.log(findMaxInArray([-10, -5, -1])); // -1
