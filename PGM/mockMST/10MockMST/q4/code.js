function longestConsecutiveOnes(arr) {
    // your code here
    s = 0
    t = 0
    for (let i = 0; i < arr.length ; i++) {
        if (arr[i] == 1)  {
            s++
        }
        else if (arr[i] == 0) {
        s = 0
        }
        if (s >= t)
            t = s
        
       
    } 
     return t
}

module.exports = longestConsecutiveOnes;

// examples

console.log(longestConsecutiveOnes([1, 1, 0, 1, 1, 1])); // 3
console.log(longestConsecutiveOnes([0, 1, 1, 0, 1])); // 2
console.log(longestConsecutiveOnes([0, 0, 0])); // 0
