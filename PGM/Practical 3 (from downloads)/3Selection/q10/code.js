function chickenBanana(a, b, c) {
    if (a === 'chicken' && b === 'chicken' && c === 'chicken') {
        return 'CHICKEN!';
    }
    if (a === 'banana' && b === 'banana' && c === 'banana') {
        return 'BANANA!';
    }
    if (a === 'chicken' || a === 'banana') {
        return a;
    }
    if (b === 'chicken' || b === 'banana') {
        return b;
    }
    if (c === 'chicken' || c === 'banana') {
        return c;
    }
    return 'none';
}

module.exports = chickenBanana;

// examples

console.log(chickenBanana('chicken', 'chicken', 'chicken')); // "CHICKEN!"
console.log(chickenBanana('banana', 'banana', 'banana')); // "BANANA!"
console.log(chickenBanana('chicken', 'banana', 'apple')); // "chicken"
console.log(chickenBanana('apple', 'chicken', 'banana')); // "chicken"
console.log(chickenBanana('apple', 'banana', 'chicken')); // "banana"
console.log(chickenBanana('banana', 'apple', 'chicken')); // "banana"
console.log(chickenBanana('apple', 'orange', 'pear')); // "none"
