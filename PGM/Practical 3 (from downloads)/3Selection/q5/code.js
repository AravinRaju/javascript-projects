function isEven(x) {
    if (x % 2 === 0) {
        return true;
    } else {
        return false;
    }
}

module.exports = isEven;

// examples

console.log(isEven(2)); // true
console.log(isEven(3)); // false
console.log(isEven(4)); // true
console.log(isEven(5)); // false
