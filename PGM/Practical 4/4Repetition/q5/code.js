function isEven(x) {
    // Refer back to Practical 2 on how to detect even numbers
    if (x % 2 === 0)
        return true
}

function sumEvenNumbers(n) {
        let total = 0
    
        for (let i = 1; i <= n ; i ++){
            if (isEven(i)){
            total += i
        }
    }
        return total
}

    // your code here


module.exports = sumEvenNumbers;

// examples

console.log(sumEvenNumbers(5)); // 6 (2 + 4)
console.log(sumEvenNumbers(10)); // 30 (2 + 4 + 6 + 8 + 10)
