module.exports = {
    testcases: [
        // Public test cases (first 3)
        {
            input: [[5, 4, 6, 3, 2, 8, 1, 4, 7, 2, 3, 9, 5, 6, 4, 2, 8, 3, 1, 7, 6, 4, 2, 8, 3, 5, 9, 2, 6, 4]],
            expected: 210,
            isPublic: true,
            description: 'Sample distance array should return 210',
        },
        {
            input: [[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]],
            expected: 42,
            isPublic: true,
            description: 'All ones for 30 days should return 42',
        },
        {
            input: [[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
            expected: 0,
            isPublic: true,
            description: 'All zeros for 30 days should return 0',
        },
        // Hidden test cases
        {
            input: [[5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5]],
            expected: 210,
            isPublic: false,
            description: 'All fives for 30 days should return 210',
        },
        {
            input: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30]],
            expected: 666,
            isPublic: false,
            description: 'Increasing distances 1 to 30 should return 666',
        },
        {
            input: [[30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1]],
            expected: 636,
            isPublic: false,
            description: 'Decreasing distances 30 to 1 should return 636',
        },
        {
            input: [[2, 4, 2, 4, 2, 4, 2, 4, 2, 4, 2, 4, 2, 4, 2, 4, 2, 4, 2, 4, 2, 4, 2, 4, 2, 4, 2, 4, 2, 4]],
            expected: 124,
            isPublic: false,
            description: 'Alternating 2 and 4 should return 124',
        },
        {
            input: [[0, 3, 0, 3, 0, 3, 0, 3, 0, 3, 0, 3, 0, 3, 0, 3, 0, 3, 0, 3, 0, 3, 0, 3, 0, 3, 0, 3, 0, 3]],
            expected: 60,
            isPublic: false,
            description: 'Alternating 0 and 3 should return 60',
        },
        {
            input: [[1, 2, 3, 1, 2, 3, 1, 2, 3, 1, 2, 3, 1, 2, 3, 1, 2, 3, 1, 2, 3, 1, 2, 3, 1, 2, 3, 1, 2, 3]],
            expected: 93,
            isPublic: false,
            description: 'Repeating pattern 1,2,3 should return 93',
        },
        {
            input: [[1, 2, 3, 4, 5, 1, 2, 3, 4, 5, 1, 2, 3, 4, 5, 1, 2, 3, 4, 5, 1, 2, 3, 4, 5, 1, 2, 3, 4, 5]],
            expected: 126,
            isPublic: false,
            description: 'Repeating pattern 1 to 5 should return 126',
        },
        {
            input: [[10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 2, 3]],
            expected: 220,
            isPublic: false,
            description: 'Mixed descending and ascending sequence should return 220',
        },
        {
            input: [[3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5, 8, 9, 7, 9, 3, 2, 3, 8, 4, 6, 2, 6, 4, 3, 3, 8, 3, 2, 7]],
            expected: 219,
            isPublic: false,
            description: 'Pi-like digit sequence should return 219',
        },
        {
            input: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0]],
            expected: 186,
            isPublic: false,
            description: 'Repeating digits with zeros should return 186',
        },
        {
            input: [[2, 3, 4, 5, 6, 7, 1, 2, 3, 4, 5, 6, 7, 1, 2, 3, 4, 5, 6, 7, 1, 2, 3, 4, 5, 6, 7, 1, 2, 3]],
            expected: 169,
            isPublic: false,
            description: 'Repeating 2 to 7 pattern should return 169',
        },
        {
            input: [[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 10]],
            expected: 60,
            isPublic: false,
            description: 'Large distance only on day 30 should return 60',
        },
        {
            input: [[10, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]],
            expected: 51,
            isPublic: false,
            description: 'Large distance only on day 1 should return 51',
        },
        {
            input: [[2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2]],
            expected: 84,
            isPublic: false,
            description: 'All twos for 30 days should return 84',
        },
        {
            input: [[9, 0, 9, 0, 9, 0, 9, 0, 9, 0, 9, 0, 9, 0, 9, 0, 9, 0, 9, 0, 9, 0, 9, 0, 9, 0, 9, 0, 9, 0]],
            expected: 198,
            isPublic: false,
            description: 'Alternating 9 and 0 starting with 9 should return 198',
        },
        {
            input: [[0, 9, 0, 9, 0, 9, 0, 9, 0, 9, 0, 9, 0, 9, 0, 9, 0, 9, 0, 9, 0, 9, 0, 9, 0, 9, 0, 9, 0, 9]],
            expected: 180,
            isPublic: false,
            description: 'Alternating 0 and 9 starting with 0 should return 180',
        },
        {
            input: [[7, 3, 5, 2, 6, 4, 8, 1, 9, 2, 5, 7, 3, 6, 4, 8, 2, 9, 1, 5, 7, 3, 6, 4, 8, 2, 9, 1, 5, 7]],
            expected: 223,
            isPublic: false,
            description: 'Mixed custom distances should return 223',
        },
    ],
};
