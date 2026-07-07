function coinChange(amount) {
    const coins = [100, 50, 20, 10];
    // Your code here
    let x = 0
    let y = 0
    let w = 0
    let z = 0
    let coin = 0
    let left = amount
    while (amount !== (x * 100 + 50 * y + 20 * z + 10 * w)) {
        if (left >= 100) {
            x++
            coin++
            left = left - 100
        }
        else if (left >= 50) {
            coin++
            y++
            left = left - 50
        }
        else if (left >= 20) {
            coin++
            z++
            left = left - 20
        }
        else if (left >= 10) {
            coin++
            w++
            left = left - 10
        }
    }
    return x + y + z + w
}

// examples

console.log(coinChange(170)); // should return 3 (one 100, one 50, and one 20)
console.log(coinChange(30)); // should return 2 (one 20 and one 10)
console.log(coinChange(80)); // should return 3 (one 50, one 20, and one 10)

module.exports = coinChange;
