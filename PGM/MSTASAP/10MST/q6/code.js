function calculateDailyCommission(salesArray) {
    // your code here
    s = []
    for (let i = 0; i < salesArray.length; i++){
        if (salesArray[i] * 0.05 >= 10)
            s.push(salesArray[i] * 0.05)
        else 
            s.push(0)
    }
    
return s
}

module.exports = calculateDailyCommission;

// examples

console.log(calculateDailyCommission([800, 1200, 950, 1500, 750])); // [40, 60, 47.5, 75, 37.5]
console.log(calculateDailyCommission([200, 500, 600, 1100, 900])); // [10, 25, 30, 55, 45]
console.log(calculateDailyCommission([150, 1800, 1200])); // [0, 90, 60]
