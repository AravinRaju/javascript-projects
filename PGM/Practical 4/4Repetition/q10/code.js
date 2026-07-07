function digitSum(n, numberOfDigits) {
    // your code here
     let total = 0 
function getLastDigit(n){
    return  (n % 10)
}
function removeLastDigit(n){
    return Math.floor(n / 10)
}
    for (i = 0 ; i < numberOfDigits ; i ++){
         total += getLastDigit(n)
         n = removeLastDigit(n)
    }
    return total
}
module.exports = digitSum;

console.log(digitSum(12345, 5)); // 15
console.log(digitSum(9876, 4)); // 30
console.log(digitSum(1001, 4)); // 2
