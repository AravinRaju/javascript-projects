function countEvenNumbers(array) {
    // your code here
    let s = 0
    for (let i = 0; i < array.length; i++)
        if (array[i] % 2 == 0)
            s += 1
return s
}

module.exports = countEvenNumbers;

// examples

console.log(countEvenNumbers([1, 2, 3, 4, 5])); // 2
console.log(countEvenNumbers([10, 15, 20, 25])); // 2
