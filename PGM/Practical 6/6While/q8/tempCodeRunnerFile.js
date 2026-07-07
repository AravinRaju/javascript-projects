function swap(array, i, j) {
    const temp = array[i];
    array[i] = array[j];
    array[j] = temp;
    let smallest = 0
}

function selectionSort(array) {
    // Your code here
    for (let i = 0; array.length > i; i++) {
        for (let h = i; array.length - 1 > h; h++) {
            smallest = array[h]
            if (smallest > array[h + 1]) {
                swap(array , i , h + 1)
            }
        }
    }
     return array
}
// examples

console.log(selectionSort([4, 3, 2, 5, 1])); // [1, 2, 3, 4, 5]
console.log(selectionSort([10, 9, 8, 7, 6])); // [6, 7, 8, 9, 10]
console.log(selectionSort([1, 2, 3, 4, 5])); // [1, 2, 3, 4, 5]

module.exports = selectionSort;
