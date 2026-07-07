module.exports = {
    testcases: [
        // Public test cases (first 3)
        {
            input: [5, 10],
            expected: 5,
            isPublic: true,
            description: 'absoluteDifference(5, 10) should return 5',
        },
        {
            input: [10, 5],
            expected: 5,
            isPublic: true,
            description: 'absoluteDifference(10, 5) should return 5',
        },
        {
            input: [-3, 4],
            expected: 7,
            isPublic: true,
            description: 'absoluteDifference(-3, 4) should return 7',
        },
        // Hidden test cases
        {
            input: [-10, -4],
            expected: 6,
            isPublic: false,
            description: 'absoluteDifference(-10, -4) should return 6',
        },
        {
            input: [0, 0],
            expected: 0,
            isPublic: false,
            description: 'absoluteDifference(0, 0) should return 0',
        },
        {
            input: [100, -100],
            expected: 200,
            isPublic: false,
            description: 'absoluteDifference(100, -100) should return 200',
        },
        {
            input: [7, 7],
            expected: 0,
            isPublic: false,
            description: 'absoluteDifference(7, 7) should return 0',
        },
        {
            input: [-8, -20],
            expected: 12,
            isPublic: false,
            description: 'absoluteDifference(-8, -20) should return 12',
        },
        {
            input: [2.5, 5.5],
            expected: 3,
            isPublic: false,
            description: 'absoluteDifference(2.5, 5.5) should return 3',
        },
        {
            input: [5.25, 2.25],
            expected: 3,
            isPublic: false,
            description: 'absoluteDifference(5.25, 2.25) should return 3',
        },
        {
            input: [-1.5, 1.5],
            expected: 3,
            isPublic: false,
            description: 'absoluteDifference(-1.5, 1.5) should return 3',
        },
        {
            input: [123456, 123455],
            expected: 1,
            isPublic: false,
            description: 'absoluteDifference(123456, 123455) should return 1',
        },
        {
            input: [99999, -1],
            expected: 100000,
            isPublic: false,
            description: 'absoluteDifference(99999, -1) should return 100000',
        },
        {
            input: [0.5, 0],
            expected: 0.5,
            isPublic: false,
            description: 'absoluteDifference(0.5, 0) should return 0.5',
        },
        {
            input: [-0.75, 0.25],
            expected: 1,
            isPublic: false,
            description: 'absoluteDifference(-0.75, 0.25) should return 1',
        },
        {
            input: [42, -42],
            expected: 84,
            isPublic: false,
            description: 'absoluteDifference(42, -42) should return 84',
        },
        {
            input: [1000, 1],
            expected: 999,
            isPublic: false,
            description: 'absoluteDifference(1000, 1) should return 999',
        },
        {
            input: [-1000, -1],
            expected: 999,
            isPublic: false,
            description: 'absoluteDifference(-1000, -1) should return 999',
        },
        {
            input: [8.75, 3.25],
            expected: 5.5,
            isPublic: false,
            description: 'absoluteDifference(8.75, 3.25) should return 5.5',
        },
        {
            input: [-12.5, -12.5],
            expected: 0,
            isPublic: false,
            description: 'absoluteDifference(-12.5, -12.5) should return 0',
        },
    ],
    options: {
        monkeyPatch: function (fn) {
            Math.abs = function () {
                throw new Error('Math.abs is not allowed to be used in this question');
            };
            return function (...args) {
                return fn(...args);
            };
        },
    },
};
