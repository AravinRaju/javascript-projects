// The `charAt` function is provided for you. It returns the character at a specific position.
// Examples:
//   charAt('abc', 0) returns 'a'
//   charAt('donkey', 3) returns 'k'
function charAt(str, i) {
    return str[i];
}

function countVowels(str) {
    let total = 0;
    for (let i = 0; i < str.length; i++) {
        const c = charAt(str, i);
        if (c == "a" || c == "e" || c == "i" || c == "o" || c == "u" ||
            c == "A" || c == "E" || c == "I" || c == "O" || c == "U")
            total++;
    }
    return total;
}
module.exports = countVowels;

// examples

console.log(countVowels('apple')); // 2
console.log(countVowels('javascript')); // 3
console.log(countVowels('sky')); // 0
