function reverseArray(arr) {
    const reversedArr = [];
    for (let i = arr.length - 1; i >= 0; i--) {
        reversedArr.push(arr[i]);
    }
    return reversedArr;
}

function decimalToBinary(num) {
    // your code here
    let arr = []
    if (num == 0) arr.push(0)
    while (num > 0) {
        arr.push(num % 2)
        num = Math.floor(num / 2)
    }
    
    
    return reverseArray(arr)
    }
  


module.exports = decimalToBinary;

// examples

console.log(decimalToBinary(5)); // [1, 0, 1]
console.log(decimalToBinary(10)); // [1, 0, 1, 0]
console.log(decimalToBinary(0)); // [0]
