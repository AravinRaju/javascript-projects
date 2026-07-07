function calculateLibraryFine(daysOverdue) {
    // your code here
    let cost = 0
    cost = daysOverdue * 2
    if (daysOverdue > 14)
    cost += 10;
    return cost;
}

module.exports = calculateLibraryFine;

// examples

console.log(calculateLibraryFine(10)); // 20
console.log(calculateLibraryFine(20)); // 50
console.log(calculateLibraryFine(14)); // 28
