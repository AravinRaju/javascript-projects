function averageArray(array) {
    // your code here
    let s = 0
    for (let i = 0; i < array.length; i++){
        s += array[i]
    }
    t = s / array.length
    return t 
}

module.exports = averageArray;

// examples

console.log(averageArray([1, 2, 3, 4, 5])); // 3
console.log(averageArray([10, 20, 30])); // 20
