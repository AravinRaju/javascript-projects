function getPositiveNumbers(array) {
    // your code here
    let s = []
    for (let i = 0; i < array.length; i++){
        if (array[i] > 0)
            s.push(array[i])
    }
    return s
}

module.exports = getPositiveNumbers;

// examples

console.log(getPositiveNumbers([1, -3, 5, -2, 7])); // [1, 5, 7]
console.log(getPositiveNumbers([-5, -1, -9])); // []
