function differencesFromMax(array) {
    // your code here
    let s = array[0]
    let t = []
    for (let i = 0; i < array.length; i++){
        if (array[i] > s)
            s = array[i]
    }
    for (let i = 0; i < array.length; i++) {
        t.push(s - array[i])
    }
return t
}

module.exports = differencesFromMax;

// examples

console.log(differencesFromMax([1, 5, 3, 9, 2])); // [8, 4, 6, 0, 7] (differences from max value 9)
console.log(differencesFromMax([10, 10, 10])); // [0, 0, 0] (all elements equal the max)
console.log(differencesFromMax([3, 1, 4, 1, 5])); // [2, 4, 1, 4, 0] (differences from max value 5)
