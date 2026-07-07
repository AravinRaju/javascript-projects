function countMultiplesOfX(n, x) {
    // your code here
    let total = 0
    for (let i = 1; i <= n ; i ++){
        if (i % x === 0){
            total += 1
        }
    }
    return total
}

module.exports = countMultiplesOfX;

// examples

console.log(countMultiplesOfX(10, 3)); // 3 (3, 6, 9)
console.log(countMultiplesOfX(20, 5)); // 4 (5, 10, 15, 20)
