module.exports = {
    testcases: [
        // Public test cases (first 3)
        {
            input: [10],
            expected: 6,
            isPublic: true,
            description: 'Initial volume 10 litres should return 6 days',
        },
        {
            input: [2],
            expected: 3,
            isPublic: true,
            description: 'Initial volume 2 litres should return 3 days',
        },
        {
            input: [5],
            expected: 5,
            isPublic: true,
            description: 'Initial volume 5 litres should return 5 days',
        },
        // Hidden test cases
        {
            input: [1],
            expected: 2,
            isPublic: false,
            description: 'Initial volume 1 litre should return 2 days',
        },
        {
            input: [3],
            expected: 4,
            isPublic: false,
            description: 'Initial volume 3 litres should return 4 days',
        },
        {
            input: [4],
            expected: 5,
            isPublic: false,
            description: 'Initial volume 4 litres should return 5 days',
        },
        {
            input: [6],
            expected: 5,
            isPublic: false,
            description: 'Initial volume 6 litres should return 5 days',
        },
        {
            input: [7],
            expected: 6,
            isPublic: false,
            description: 'Initial volume 7 litres should return 6 days',
        },
        {
            input: [8],
            expected: 6,
            isPublic: false,
            description: 'Initial volume 8 litres should return 6 days',
        },
        {
            input: [9],
            expected: 6,
            isPublic: false,
            description: 'Initial volume 9 litres should return 6 days',
        },
        {
            input: [12],
            expected: 7,
            isPublic: false,
            description: 'Initial volume 12 litres should return 7 days',
        },
        {
            input: [15],
            expected: 7,
            isPublic: false,
            description: 'Initial volume 15 litres should return 7 days',
        },
        {
            input: [20],
            expected: 8,
            isPublic: false,
            description: 'Initial volume 20 litres should return 8 days',
        },
        {
            input: [25],
            expected: 8,
            isPublic: false,
            description: 'Initial volume 25 litres should return 8 days',
        },
        {
            input: [30],
            expected: 9,
            isPublic: false,
            description: 'Initial volume 30 litres should return 9 days',
        },
        {
            input: [40],
            expected: 9,
            isPublic: false,
            description: 'Initial volume 40 litres should return 9 days',
        },
        {
            input: [50],
            expected: 10,
            isPublic: false,
            description: 'Initial volume 50 litres should return 10 days',
        },
        {
            input: [80],
            expected: 10,
            isPublic: false,
            description: 'Initial volume 80 litres should return 10 days',
        },
        {
            input: [100],
            expected: 11,
            isPublic: false,
            description: 'Initial volume 100 litres should return 11 days',
        },
        {
            input: [120],
            expected: 11,
            isPublic: false,
            description: 'Initial volume 120 litres should return 11 days',
        },
    ],
};
