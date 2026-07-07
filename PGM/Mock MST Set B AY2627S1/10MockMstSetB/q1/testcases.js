module.exports = {
    testcases: [
        // Public test cases (first 3)
        {
            input: [[1, 2, 4, 3, 5]],
            expected: 3,
            isPublic: true,
            description: 'Odd one out in [1, 2, 4, 3, 5] is 3',
        },
        {
            input: [[10, 20, 11, 12]],
            expected: 11,
            isPublic: true,
            description: 'Odd one out in [10, 20, 11, 12] is 11',
        },
        {
            input: [[3, 4, 5, 2, 6]],
            expected: 2,
            isPublic: true,
            description: 'Odd one out in [3, 4, 5, 2, 6] is 2',
        },
        // Hidden test cases
        {
            input: [[1, 3, 5, 7, 6, 8]],
            expected: 6,
            isPublic: false,
            description: 'Drop near the end should return 6',
        },
        {
            input: [[2, 1, 3, 4]],
            expected: 1,
            isPublic: false,
            description: 'Drop at second element should return 1',
        },
        {
            input: [[-5, -4, -3, -10, -2]],
            expected: -10,
            isPublic: false,
            description: 'Negative sequence break should return -10',
        },
        {
            input: [[0, 1, 2, 3, -1, 4]],
            expected: -1,
            isPublic: false,
            description: 'Zero-based sequence break should return -1',
        },
        {
            input: [[1.1, 1.2, 1.3, 1.25, 1.4]],
            expected: 1.25,
            isPublic: false,
            description: 'Decimal decrease should return 1.25',
        },
        {
            input: [[100, 200, 300, 250, 400]],
            expected: 250,
            isPublic: false,
            description: 'Large number break should return 250',
        },
        {
            input: [[5, 6, 7, 8, 9, 4, 10]],
            expected: 4,
            isPublic: false,
            description: 'Late sharp drop should return 4',
        },
        {
            input: [[9, 10, 11, 11, 12]],
            expected: 11,
            isPublic: false,
            description: 'Equal value is not greater, odd one out is 11',
        },
        {
            input: [[-10, -9, -8, -7, -8, -6]],
            expected: -8,
            isPublic: false,
            description: 'Repeated negative after increase should return -8',
        },
        {
            input: [[1, 2, 3, 0]],
            expected: 0,
            isPublic: false,
            description: 'Final element break should return 0',
        },
        {
            input: [[50, 60, 55, 70]],
            expected: 55,
            isPublic: false,
            description: 'Middle decrease should return 55',
        },
        {
            input: [[7, 8, 9, 6, 10, 11]],
            expected: 6,
            isPublic: false,
            description: 'Single low outlier should return 6',
        },
        {
            input: [[0.5, 1.5, 2.5, 2.4, 3.5]],
            expected: 2.4,
            isPublic: false,
            description: 'Floating point drop should return 2.4',
        },
        {
            input: [[1000, 2000, 1500, 3000]],
            expected: 1500,
            isPublic: false,
            description: 'Large gap decrease should return 1500',
        },
        {
            input: [[-3, -2, -1, -1, 0]],
            expected: -1,
            isPublic: false,
            description: 'Equality break in negatives should return -1',
        },
        {
            input: [[4, 5, 6, 7, 8, 3, 9]],
            expected: 3,
            isPublic: false,
            description: 'Odd one out after long increase should return 3',
        },
        {
            input: [[2, 3, 4, 5, 6, 7, 1, 8]],
            expected: 1,
            isPublic: false,
            description: 'Near-end drop should return 1',
        },
    ],
};
