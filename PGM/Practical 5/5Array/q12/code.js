function checkArray(array) {
    let isConstant = true;
    let isAscending = true;
    let isDescending = true;
    let isNonAscending = true;
    let isNonDescending = true; 
    let isUnsorted = true;

    for (let i = 0; i < array.length - 1; i++) {
        if (array[i] !== array[i+1]) isConstant = false;
        if (array[i] >= array[i+1]) isAscending = false;
        if (array[i] <= array[i + 1]) isDescending = false;
        if (array[i] < array[i+1]) isNonAscending = false;
        if (array[i] > array[i+1]) isNonDescending = false;
        
    }

    if (isConstant) return "Constant";
    if (isAscending) return "Ascending";
    if (isDescending) return "Descending";
    if (isNonAscending) return "Non-ascending"
    if (isNonDescending) return "Non-descending"
    if (isUnsorted) return "Unsorted"
}

module.exports = checkArray;

console.log(checkArray([1, 2, 3, 4, 5])); // 'Ascending'
console.log(checkArray([5, 4, 3, 2, 1])); // 'Descending'
console.log(checkArray([3, 3, 3, 3])); // 'Constant'
console.log(checkArray([1, 1, 2, 2, 3])); // 'Non-descending'
console.log(checkArray([5, 5, 4, 4, 3])); // 'Non-ascending'
console.log(checkArray([1, 3, 2, 4])); // 'Unsorted'
