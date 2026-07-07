module.exports = {
    testcases: [
        // Public test cases (first 3)
        {
            input: [3, 1],
            expected: 4,
            isPublic: true,
            description: 'x=3, y=1 should return 4',
        },
        {
            input: [5, 2],
            expected: 9,
            isPublic: true,
            description: 'x=5, y=2 should return 9',
        },
        {
            input: [4, 4],
            expected: 0,
            isPublic: true,
            description: 'x=4, y=4 should return 0',
        },
        // Hidden test cases
        {
            input: [-3, 1],
            expected: 16,
            isPublic: false,
            description: 'x=-3, y=1 should return 16',
        },
        {
            input: [-3, -1],
            expected: 4,
            isPublic: false,
            description: 'x=-3, y=-1 should return 4',
        },
        {
            input: [-5, -2],
            expected: 9,
            isPublic: false,
            description: 'x=-5, y=-2 should return 9',
        },
        {
            input: [3, -1],
            expected: 16,
            isPublic: false,
            description: 'x=3, y=-1 should return 16',
        },
        {
            input: [0, 5],
            expected: 25,
            isPublic: false,
            description: 'x=0, y=5 should return 25',
        },
        {
            input: [5, 0],
            expected: 25,
            isPublic: false,
            description: 'x=5, y=0 should return 25',
        },
        {
            input: [0, 0],
            expected: 0,
            isPublic: false,
            description: 'x=0, y=0 should return 0',
        },
        {
            input: [2, 5],
            expected: 9,
            isPublic: false,
            description: 'x=2, y=5 should return 9',
        },
        {
            input: [1, 4],
            expected: 9,
            isPublic: false,
            description: 'x=1, y=4 should return 9',
        },
        {
            input: [10, 3],
            expected: 49,
            isPublic: false,
            description: 'x=10, y=3 should return 49',
        },
        {
            input: [8, 2],
            expected: 36,
            isPublic: false,
            description: 'x=8, y=2 should return 36',
        },
        {
            input: [1, 1],
            expected: 0,
            isPublic: false,
            description: 'x=1, y=1 should return 0',
        },
        {
            input: [7, 7],
            expected: 0,
            isPublic: false,
            description: 'x=7, y=7 should return 0',
        },
        {
            input: [100, 50],
            expected: 2500,
            isPublic: false,
            description: 'x=100, y=50 should return 2500',
        },
        {
            input: [20, 10],
            expected: 100,
            isPublic: false,
            description: 'x=20, y=10 should return 100',
        },
        {
            input: [50, 1],
            expected: 2401,
            isPublic: false,
            description: 'x=50, y=1 should return 2401',
        },
        {
            input: [1, 50],
            expected: 2401,
            isPublic: false,
            description: 'x=1, y=50 should return 2401',
        },
    ],
    options: {
        type: 'floating point',
        precision: 6,
    },
};
