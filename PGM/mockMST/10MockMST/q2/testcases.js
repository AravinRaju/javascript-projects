module.exports = {
    testcases: [
        // Public test cases (first 3)
        {
            input: ['Milk', 'Bread', 'Eggs', 'Milk'],
            expected: 'Milk',
            isPublic: true,
            description: 'findDuplicateItem("Milk", "Bread", "Eggs", "Milk") should return "Milk"',
        },
        {
            input: ['Milk', 'Bread', 'Eggs', 'Butter'],
            expected: 'No duplicates found',
            isPublic: true,
            description: 'findDuplicateItem("Milk", "Bread", "Eggs", "Butter") should return "No duplicates found"',
        },
        {
            input: ['Milk', 'Milk', 'Milk', 'Milk'],
            expected: 'Milk',
            isPublic: true,
            description: 'findDuplicateItem("Milk", "Milk", "Milk", "Milk") should return "Milk"',
        },
        // Hidden test cases
        {
            input: ['Apple', 'Apple', 'Banana', 'Cherry'],
            expected: 'Apple',
            isPublic: false,
            description: 'findDuplicateItem("Apple", "Apple", "Banana", "Cherry") should return "Apple"',
        },
        {
            input: ['Alpha', 'Alpha', 'Gamma', 'Delta'],
            expected: 'Alpha',
            isPublic: false,
            description: 'findDuplicateItem("Alpha", "Alpha", "Gamma", "Delta") should return "Alpha"',
        },
        {
            input: ['Tea', 'Coffee', 'Tea', 'Water'],
            expected: 'Tea',
            isPublic: false,
            description: 'findDuplicateItem("Tea", "Coffee", "Tea", "Water") should return "Tea"',
        },
        {
            input: ['Pen', 'Notebook', 'Pen', 'Marker'],
            expected: 'Pen',
            isPublic: false,
            description: 'findDuplicateItem("Pen", "Notebook", "Pen", "Marker") should return "Pen"',
        },
        {
            input: ['Red', 'Blue', 'Green', 'Red'],
            expected: 'Red',
            isPublic: false,
            description: 'findDuplicateItem("Red", "Blue", "Green", "Red") should return "Red"',
        },
        {
            input: ['Bread', 'Butter', 'Butter', 'Honey'],
            expected: 'Butter',
            isPublic: false,
            description: 'findDuplicateItem("Bread", "Butter", "Butter", "Honey") should return "Butter"',
        },
        {
            input: ['Cat', 'Dog', 'Dog', 'Fish'],
            expected: 'Dog',
            isPublic: false,
            description: 'findDuplicateItem("Cat", "Dog", "Dog", "Fish") should return "Dog"',
        },
        {
            input: ['Sun', 'Moon', 'Star', 'Moon'],
            expected: 'Moon',
            isPublic: false,
            description: 'findDuplicateItem("Sun", "Moon", "Star", "Moon") should return "Moon"',
        },
        {
            input: ['phone', 'tablet', 'laptop', 'tablet'],
            expected: 'tablet',
            isPublic: false,
            description: 'findDuplicateItem("phone", "tablet", "laptop", "tablet") should return "tablet"',
        },
        {
            input: ['Hello', 'World', 'World', 'HELLO'],
            expected: 'World',
            isPublic: false,
            description: 'findDuplicateItem("Hello", "World", "World", "HELLO") should return "World"',
        },
        {
            input: ['a', 'b', 'c', 'c'],
            expected: 'c',
            isPublic: false,
            description: 'findDuplicateItem("a", "b", "c", "c") should return "c"',
        },
        {
            input: ['Soap', 'Soap', 'Soap', 'Shampoo'],
            expected: 'Soap',
            isPublic: false,
            description: 'findDuplicateItem("Soap", "Soap", "Soap", "Shampoo") should return "Soap"',
        },
        {
            input: ['Long', 'Long', 'Medium', 'Long'],
            expected: 'Long',
            isPublic: false,
            description: 'findDuplicateItem("Long", "Long", "Medium", "Long") should return "Long"',
        },
        {
            input: ['Short', 'Short', 'Wide', 'Short'],
            expected: 'Short',
            isPublic: false,
            description: 'findDuplicateItem("Short", "Short", "Wide", "Short") should return "Short"',
        },
        {
            input: ['Zero', 'One', 'One', 'One'],
            expected: 'One',
            isPublic: false,
            description: 'findDuplicateItem("Zero", "One", "One", "One") should return "One"',
        },
        {
            input: ['North', 'East', 'East', 'East'],
            expected: 'East',
            isPublic: false,
            description: 'findDuplicateItem("North", "East", "East", "East") should return "East"',
        },
        {
            input: ['Milk', 'Bread', 'Eggs', 'Butter'],
            expected: 'No duplicates found',
            isPublic: false,
            description: 'findDuplicateItem("Milk", "Bread", "Eggs", "Butter") should return "No duplicates found"',
        },
    ],
    options: {
        type: undefined,
    },
};
