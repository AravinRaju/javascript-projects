function reverseArray(array) {
    // your code here
    let s = []
    for (let i = array.length - 1; i >= 0; i--){
        s.push(array[i])
    }
return s
}

module.exports = reverseArray;

// examples

console.log(reverseArray([1, 2, 3])); // [3, 2, 1]
console.log(reverseArray(['a', 'b', 'c', 'd'])); // ["d", "c", "b", "a"]
