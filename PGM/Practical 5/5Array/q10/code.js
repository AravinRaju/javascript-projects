function multiplication(n, k) {
    // your code here
    s = []
    for (let i = 1; k >= i; i++){
        s.push(n * i)
    }
    return s
}

module.exports = multiplication;

// examples

console.log(multiplication(2, 5)); // [2, 4, 6, 8, 10]
console.log(multiplication(3, 4)); // [3, 6, 9, 12]
console.log(multiplication(5, 3)); // [5, 10, 15]
console.log(multiplication(10, 0)); // []
