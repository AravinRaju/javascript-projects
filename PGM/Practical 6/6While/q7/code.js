function reverseString(str) {
    // Your code here
    let arr = []
    for (let i = str.length -1 ; i >= 0; i--){
        arr.push(str[i])
    }
    let result = ""
    for (let i = 0; arr.length > i; i++ ){
        result += arr[i]
    }
return result 
}

// examples

console.log(reverseString('hello')); // "olleh"
console.log(reverseString('world')); // "dlrow"

module.exports = reverseString;
