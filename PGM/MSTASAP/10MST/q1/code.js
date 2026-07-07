function calculateEquation(x, y) {
    // your code here
    return x ** 2 - 2 * x * y + y ** 2;
}

module.exports = calculateEquation;

// examples

console.log(calculateEquation(3, 1)); // 4
console.log(calculateEquation(5, 2)); // 9
console.log(calculateEquation(4, 4)); // 0
