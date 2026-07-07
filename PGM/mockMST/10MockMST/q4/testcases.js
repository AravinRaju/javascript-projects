module.exports = {
    testcases: [
        // Public test cases (first 3)
        {
            input: [[1, 1, 0, 1, 1, 1]],
            expected: 3,
            isPublic: true,
            description: 'longestConsecutiveOnes([1, 1, 0, 1, 1, 1]) should return 3',
        },
        {
            input: [[0, 1, 1, 0, 1]],
            expected: 2,
            isPublic: true,
            description: 'longestConsecutiveOnes([0, 1, 1, 0, 1]) should return 2',
        },
        {
            input: [[0, 0, 0]],
            expected: 0,
            isPublic: true,
            description: 'longestConsecutiveOnes([0, 0, 0]) should return 0',
        },
        // Hidden test cases
        {
            input: [[1]],
            expected: 1,
            isPublic: false,
            description: 'Single one should return 1',
        },
        {
            input: [[0]],
            expected: 0,
            isPublic: false,
            description: 'Single zero should return 0',
        },
        {
            input: [[]],
            expected: 0,
            isPublic: false,
            description: 'Empty array should return 0',
        },
        {
            input: [[1, 1, 1, 1]],
            expected: 4,
            isPublic: false,
            description: 'All ones should return full length',
        },
        {
            input: [[0, 0, 0, 0, 0]],
            expected: 0,
            isPublic: false,
            description: 'All zeros should return 0',
        },
        {
            input: [[1, 0, 1, 0, 1, 0, 1]],
            expected: 1,
            isPublic: false,
            description: 'Alternating bits should return 1',
        },
        {
            input: [[1, 1, 0, 0, 1, 1]],
            expected: 2,
            isPublic: false,
            description: 'Two equal streaks of two ones should return 2',
        },
        {
            input: [[0, 0, 1, 1, 1, 0, 1]],
            expected: 3,
            isPublic: false,
            description: 'Middle streak of three ones should be detected',
        },
        {
            input: [[1, 1, 1, 1, 1, 1, 0, 1]],
            expected: 6,
            isPublic: false,
            description: 'Leading streak of six ones should return 6',
        },
        {
            input: [[0, 1, 1, 1, 1, 1, 1, 1, 0]],
            expected: 7,
            isPublic: false,
            description: 'Single streak of seven ones should return 7',
        },
        {
            input: [[1, 1, 1, 1, 1, 1, 1, 1]],
            expected: 8,
            isPublic: false,
            description: 'All ones of length eight should return 8',
        },
        {
            input: [[0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1]],
            expected: 9,
            isPublic: false,
            description: 'Longest streak of nine ones should return 9',
        },
        {
            input: [[1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0]],
            expected: 10,
            isPublic: false,
            description: 'Longest streak of ten ones should return 10',
        },
        {
            input: [[0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]],
            expected: 11,
            isPublic: false,
            description: 'Trailing streak of eleven ones should return 11',
        },
        {
            input: [[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1]],
            expected: 12,
            isPublic: false,
            description: 'Leading streak of twelve ones should return 12',
        },
        {
            input: [[0, 1, 1, 1, 1, 1]],
            expected: 5,
            isPublic: false,
            description: 'Trailing streak of five ones should return 5',
        },
        {
            input: [[1, 1, 0, 1, 1, 1, 1, 0]],
            expected: 4,
            isPublic: false,
            description: 'Longest middle streak of four ones should return 4',
        },
    ],
    options: {
        type: undefined,
    },
};
