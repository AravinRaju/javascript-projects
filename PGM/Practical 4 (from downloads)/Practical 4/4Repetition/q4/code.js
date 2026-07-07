function sumFromNToM(n, m) {
    // your code here\
    let total = 0
    for (let i = n ; i <= m ; i++)
        total += i
    return total
}

// examples

console.log(sumFromNToM(1, 4)); // 10
console.log(sumFromNToM(3, 6)); // 18

module.exports = sumFromNToM;
