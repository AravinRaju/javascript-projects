function countEvaporationDays(initialVolume) {
    // your code here;
    let days = 0
    for (let i = initialVolume; i >= 0.5; i *= .6)
        days++
    return days
}


module.exports = countEvaporationDays;

// examples

console.log(countEvaporationDays(10)); // 6
console.log(countEvaporationDays(2)); // 3
