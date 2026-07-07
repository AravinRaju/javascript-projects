module.exports = {
    testcases: [
        // Public test cases (first 3)
        {
            input: [5],
            expected: [1, 0, 1],
            isPublic: true,
            description: 'decimalToBinary(5) should return [1, 0, 1]',
        },
        {
            input: [10],
            expected: [1, 0, 1, 0],
            isPublic: true,
            description: 'decimalToBinary(10) should return [1, 0, 1, 0]',
        },
        {
            input: [0],
            expected: [0],
            isPublic: true,
            description: 'decimalToBinary(0) should return [0]',
        },
        // Hidden test cases
        {
            input: [1],
            expected: [1],
            isPublic: false,
            description: 'decimalToBinary(1) should return [1]',
        },
        {
            input: [2],
            expected: [1, 0],
            isPublic: false,
            description: 'decimalToBinary(2) should return [1, 0]',
        },
        {
            input: [3],
            expected: [1, 1],
            isPublic: false,
            description: 'decimalToBinary(3) should return [1, 1]',
        },
        {
            input: [4],
            expected: [1, 0, 0],
            isPublic: false,
            description: 'decimalToBinary(4) should return [1, 0, 0]',
        },
        {
            input: [6],
            expected: [1, 1, 0],
            isPublic: false,
            description: 'decimalToBinary(6) should return [1, 1, 0]',
        },
        {
            input: [7],
            expected: [1, 1, 1],
            isPublic: false,
            description: 'decimalToBinary(7) should return [1, 1, 1]',
        },
        {
            input: [8],
            expected: [1, 0, 0, 0],
            isPublic: false,
            description: 'decimalToBinary(8) should return [1, 0, 0, 0]',
        },
        {
            input: [9],
            expected: [1, 0, 0, 1],
            isPublic: false,
            description: 'decimalToBinary(9) should return [1, 0, 0, 1]',
        },
        {
            input: [12],
            expected: [1, 1, 0, 0],
            isPublic: false,
            description: 'decimalToBinary(12) should return [1, 1, 0, 0]',
        },
        {
            input: [15],
            expected: [1, 1, 1, 1],
            isPublic: false,
            description: 'decimalToBinary(15) should return [1, 1, 1, 1]',
        },
        {
            input: [16],
            expected: [1, 0, 0, 0, 0],
            isPublic: false,
            description: 'decimalToBinary(16) should return [1, 0, 0, 0, 0]',
        },
        {
            input: [18],
            expected: [1, 0, 0, 1, 0],
            isPublic: false,
            description: 'decimalToBinary(18) should return [1, 0, 0, 1, 0]',
        },
        {
            input: [31],
            expected: [1, 1, 1, 1, 1],
            isPublic: false,
            description: 'decimalToBinary(31) should return [1, 1, 1, 1, 1]',
        },
        {
            input: [32],
            expected: [1, 0, 0, 0, 0, 0],
            isPublic: false,
            description: 'decimalToBinary(32) should return [1, 0, 0, 0, 0, 0]',
        },
        {
            input: [45],
            expected: [1, 0, 1, 1, 0, 1],
            isPublic: false,
            description: 'decimalToBinary(45) should return [1, 0, 1, 1, 0, 1]',
        },
        {
            input: [63],
            expected: [1, 1, 1, 1, 1, 1],
            isPublic: false,
            description: 'decimalToBinary(63) should return [1, 1, 1, 1, 1, 1]',
        },
        {
            input: [64],
            expected: [1, 0, 0, 0, 0, 0, 0],
            isPublic: false,
            description: 'decimalToBinary(64) should return [1, 0, 0, 0, 0, 0, 0]',
        },
    ],
    options: {
        type: 'JSON',
    },
};
