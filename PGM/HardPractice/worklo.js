function twoSum(arr, target) {
  // your code here
  let two = []
  for (let i = 0; i < arr.length; i++){
    for (let t = i + 1; t < arr.length; t++)
      if (arr[i] + arr[t] == target) {
        two.push(arr[i])
        two.push(arr)
      }
  }
}

console.log(twoSum([2, 7, 11, 15], 9));   // [2, 7]
console.log(twoSum([3, 5, 4, 1], 9));     // [4, 5]
console.log(twoSum([1, 2, 3, 4, 5], 8)); // [3, 5]
console.log(twoSum([10, 20, 30], 50));    // [20, 30]









