module.exports = {
    testcases: [
        // Public test cases (first 3)
        {
            input: [10],
            expected: 20,
            isPublic: true,
            description: '10 overdue days should not include processing fee and return 20',
        },
        {
            input: [20],
            expected: 50,
            isPublic: true,
            description: '20 overdue days should include processing fee and return 50',
        },
        {
            input: [14],
            expected: 28,
            isPublic: true,
            description: '14 overdue days should not include processing fee and return 28',
        },
        // Hidden test cases
        {
            input: [0],
            expected: 0,
            isPublic: false,
            description: '0 overdue days should return 0',
        },
        {
            input: [1],
            expected: 2,
            isPublic: false,
            description: '1 overdue day should return 2',
        },
        {
            input: [2],
            expected: 4,
            isPublic: false,
            description: '2 overdue days should return 4',
        },
        {
            input: [5],
            expected: 10,
            isPublic: false,
            description: '5 overdue days should return 10',
        },
        {
            input: [7],
            expected: 14,
            isPublic: false,
            description: '7 overdue days should return 14',
        },
        {
            input: [13],
            expected: 26,
            isPublic: false,
            description: '13 overdue days should return 26',
        },
        {
            input: [15],
            expected: 40,
            isPublic: false,
            description: '15 overdue days should include processing fee and return 40',
        },
        {
            input: [16],
            expected: 42,
            isPublic: false,
            description: '16 overdue days should include processing fee and return 42',
        },
        {
            input: [17],
            expected: 44,
            isPublic: false,
            description: '17 overdue days should include processing fee and return 44',
        },
        {
            input: [21],
            expected: 52,
            isPublic: false,
            description: '21 overdue days should include processing fee and return 52',
        },
        {
            input: [25],
            expected: 60,
            isPublic: false,
            description: '25 overdue days should include processing fee and return 60',
        },
        {
            input: [30],
            expected: 70,
            isPublic: false,
            description: '30 overdue days should include processing fee and return 70',
        },
        {
            input: [45],
            expected: 100,
            isPublic: false,
            description: '45 overdue days should include processing fee and return 100',
        },
        {
            input: [60],
            expected: 130,
            isPublic: false,
            description: '60 overdue days should include processing fee and return 130',
        },
        {
            input: [99],
            expected: 208,
            isPublic: false,
            description: '99 overdue days should include processing fee and return 208',
        },
        {
            input: [100],
            expected: 210,
            isPublic: false,
            description: '100 overdue days should include processing fee and return 210',
        },
        {
            input: [365],
            expected: 740,
            isPublic: false,
            description: '365 overdue days should include processing fee and return 740',
        },
    ],
};
