/*
Year 1 CS JavaScript Practice Problems

Rules for these problems:
- Use loops, arrays, conditionals, basic math operators, and strings.
- Do not use built-in methods except Math.floor, Math.round, arr.push, and arr.length.
- String indexing and string.length are allowed.
- No solutions are provided. Fill in each function body.
*/

// 1. Return a new array where every even number is doubled and every odd number is unchanged.
function doubleEvens(numbers) {
    // your code here
}
// test cases
console.log(doubleEvens([1, 2, 3, 4])) // [1, 4, 3, 8]
console.log(doubleEvens([6, 7, 8])) // [12, 7, 16]
console.log(doubleEvens([5, 9, 11])) // [5, 9, 11]
console.log(doubleEvens([])) // []

// 2. Count how many values in the array are greater than the average of the array.
function countAboveAverage(numbers) {
    // your code here
}
// test cases
console.log(countAboveAverage([1, 2, 3, 4, 5])) // 2
console.log(countAboveAverage([10, 10, 10])) // 0
console.log(countAboveAverage([3, 6, 9, 12])) // 2
console.log(countAboveAverage([8])) // 0

// 3. Return the first duplicate value in an array. If there is no duplicate, return -1.
function firstDuplicate(numbers) {
    // your code here
}
// test cases
console.log(firstDuplicate([4, 2, 7, 2, 4])) // 2
console.log(firstDuplicate([1, 3, 5, 7])) // -1
console.log(firstDuplicate([9, 8, 9, 8])) // 9
console.log(firstDuplicate([5, 5, 6])) // 5

// 4. Return a new array containing the running total after each number.
function runningTotals(numbers) {
    // your code here
}
// test cases
console.log(runningTotals([2, 4, 6])) // [2, 6, 12]
console.log(runningTotals([5, -2, 3, 1])) // [5, 3, 6, 7]
console.log(runningTotals([10])) // [10]
console.log(runningTotals([])) // []

// 5. Count how many times a target character appears in a string.
function countChar(text, target) {
    // your code here
}
// test cases
console.log(countChar("banana", "a")) // 3
console.log(countChar("Singapore", "p")) // 1
console.log(countChar("hello", "z")) // 0
console.log(countChar("", "a")) // 0

// 6. Return true if a string reads the same forwards and backwards. Otherwise, return false.
function isPalindrome(text) {
    // your code here
}
// test cases
console.log(isPalindrome("racecar")) // true
console.log(isPalindrome("level")) // true
console.log(isPalindrome("hello")) // false
console.log(isPalindrome("a")) // true

// 7. Convert a number of seconds into an array: [hours, minutes, seconds].
function convertSeconds(totalSeconds) {
    // your code here
}
// test cases
console.log(convertSeconds(3661)) // [1, 1, 1]
console.log(convertSeconds(59)) // [0, 0, 59]
console.log(convertSeconds(7325)) // [2, 2, 5]
console.log(convertSeconds(3600)) // [1, 0, 0]

// 8. Return a new string where every lowercase vowel is replaced with "*".
function replaceVowels(text) {
    // your code here
}
// test cases
console.log(replaceVowels("javascript")) // "j*v*scr*pt"
console.log(replaceVowels("hello world")) // "h*ll* w*rld"
console.log(replaceVowels("sky")) // "sky"
console.log(replaceVowels("")) // ""

// 9. Return the second largest number in the array. If there is no second largest value, return -1.
function secondLargest(numbers) {
    // your code here
}
// test cases
console.log(secondLargest([4, 9, 2, 7])) // 7
console.log(secondLargest([5, 5, 5])) // -1
console.log(secondLargest([10, 3])) // 3
console.log(secondLargest([1])) // -1

// 10. Return a new array containing only values that appear exactly once.
function uniqueOnly(numbers) {
    // your code here
}
// test cases
console.log(uniqueOnly([1, 2, 2, 3, 4, 4])) // [1, 3]
console.log(uniqueOnly([5, 6, 7])) // [5, 6, 7]
console.log(uniqueOnly([9, 9, 8, 8])) // []
console.log(uniqueOnly([2])) // [2]

// 11. Return the longest word in a sentence. Words are separated by single spaces.
function longestWord(sentence) {
    // your code here
}
// test cases
console.log(longestWord("I love programming")) // "programming"
console.log(longestWord("red blue green")) // "green"
console.log(longestWord("one")) // "one"
console.log(longestWord("go to school")) // "school"

// 12. Convert a binary number written as a string into a decimal number.
function binaryToDecimal(binaryText) {
    // your code here
}
// test cases
console.log(binaryToDecimal("101")) // 5
console.log(binaryToDecimal("1001")) // 9
console.log(binaryToDecimal("0")) // 0
console.log(binaryToDecimal("1111")) // 15

// 13. Return a new array with adjacent duplicate values removed.
function removeAdjacentDuplicates(values) {
    // your code here
}
// test cases
console.log(removeAdjacentDuplicates([1, 1, 2, 2, 2, 3])) // [1, 2, 3]
console.log(removeAdjacentDuplicates([4, 5, 5, 6, 4, 4])) // [4, 5, 6, 4]
console.log(removeAdjacentDuplicates([7, 7, 7])) // [7]
console.log(removeAdjacentDuplicates([])) // []

// 14. Return true if two arrays contain the same values in the same order. Otherwise, return false.
function arraysMatch(first, second) {
    // your code here
}
// test cases
console.log(arraysMatch([1, 2, 3], [1, 2, 3])) // true
console.log(arraysMatch([1, 2, 3], [1, 3, 2])) // false
console.log(arraysMatch([4, 5], [4, 5, 6])) // false
console.log(arraysMatch([], [])) // true

// 15. Return the item with the highest total quantity sold across all records.
// Each record is an array in this format: [itemCode, quantity].
// If two items have the same highest total, return the one that reaches that total first.
function bestSellingItem(records) {
    // your code here
}
// test cases
console.log(bestSellingItem([["A", 3], ["B", 5], ["A", 4]])) // "A"
console.log(bestSellingItem([["X", 2], ["Y", 2], ["X", 1], ["Y", 5]])) // "Y"
console.log(bestSellingItem([["P", 10]])) // "P"
console.log(bestSellingItem([["M", 4], ["N", 4]])) // "M"
