function absoluteDifference(num1, num2) {
    // your code here
    if (num1 >= num2)
        return num1 - num2
    else 
        return num2 - num1
}

module.exports = absoluteDifference;

// examples

console.log(absoluteDifference(5, 10)); // 5
console.log(absoluteDifference(10, 5)); // 5
console.log(absoluteDifference(-3, 4)); // 7
