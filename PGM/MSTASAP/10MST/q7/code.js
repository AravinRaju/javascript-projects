function calculateTotalDistance(distanceArray) {
    // your code here
    let distance = 0
    for (let i = 0; i < distanceArray.length; i++){
        if (((i + 1) % 3 == 0) || ((i + 1) % 10 == 3) || (Math.floor((i + 1)/ 10) == 3))
            distance += distanceArray[i] * 2
        else 
            distance += distanceArray[i]
            
    }
    return distance
}

module.exports = calculateTotalDistance;

// examples

console.log(
    calculateTotalDistance([5, 4, 6, 3, 2, 8, 1, 4, 7, 2, 3, 9, 5, 6, 4, 2, 8, 3, 1, 7, 6, 4, 2, 8, 3, 5, 9, 2, 6, 4]),
); // 210
console.log(
    calculateTotalDistance([1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]),
); // 42
console.log(
    calculateTotalDistance([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]),
); // 0
