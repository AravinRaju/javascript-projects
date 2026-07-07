function findDuplicateItem(item1, item2, item3, item4) {
    // your code here
    let s = "No duplicates found"
    let arr = [item1, item2, item3, item4]
    for (let i = 0; i < arr.length; i++){
        for (let k = i +1; k < arr.length; k++){
            if (i !== k)
                if (arr[i] == arr[k])
                     s = arr[i]
               
                

        
        }
    }
return s
}

module.exports = findDuplicateItem;

// examples

console.log(findDuplicateItem('Milk', 'Bread', 'Eggs', 'Milk')); // "Milk"
console.log(findDuplicateItem('Milk', 'Bread', 'Eggs', 'Butter')); // "No duplicates found"
console.log(findDuplicateItem('Milk', 'Milk', 'Milk', 'Milk')); // "Milk"
