function countMultiplesOfThree(n) {
let total = 0 
    // your code here
    for (let i = 1 ; i <= n ; i ++){
        if ( i % 3 === 0)
            total += 1

    }
    return total
}
  
module.exports = countMultiplesOfThree;

// examples

console.log(countMultiplesOfThree(10)); // 3 (3, 6, 9)
console.log(countMultiplesOfThree(20)); // 6 (3, 6, 9, 12, 15, 18)
