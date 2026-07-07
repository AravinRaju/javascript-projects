function removeDuplicates(array) {
    // Your code here
    let found = false
    let result = []
    for (let i = 0; i < array.length; i++){
        found = false
        for (let h = 0; h < result.length; h++){
            if (array[i] == result[h]) found = true
        }
        if (found == false) result.push(array[i])
    }
    return result
}

// examples

console.log(removeDuplicates([1, 1, 2, 2, 3])); // [1, 2, 3]
console.log(removeDuplicates([1, 2, 3, 4, 5])); // [1, 2, 3, 4, 5]
console.log(removeDuplicates([1, 1, 1, 1, 1])); // [1]

module.exports = removeDuplicates;
