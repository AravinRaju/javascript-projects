function calculateGCD(a, b) {
    // Your code here
    for (let i = a; i > 0; i--) {
        if ((a % i == 0) && (b % i == 0)) {
            return i
        }
    }
}

// examples

console.log(calculateGCD(48, 18)); // should return 6
console.log(calculateGCD(56, 98)); // should return 14
console.log(calculateGCD(101, 10)); // should return 1

module.exports = calculateGCD;
