module.exports = {
    testcases: [
        // Public test cases (first 3)
        {
            input: [['A', 'B', 'C'], ['A', 'B', 'C']],
            expected: 'A',
            isPublic: true,
            description: 'getLetterGrade([A, B, C], [A, B, C]) should return A',
        },
        {
            input: [['A', 'B', 'C', 'D'], ['A', 'B', 'D', 'D']],
            expected: 'B',
            isPublic: true,
            description: 'getLetterGrade([A, B, C, D], [A, B, D, D]) should return B',
        },
        {
            input: [['A', 'B', 'C', 'D', 'A'], ['A', 'C', 'C', 'D', 'B']],
            expected: 'C',
            isPublic: true,
            description: 'getLetterGrade([A, B, C, D, A], [A, C, C, D, B]) should return C',
        },
        // Hidden test cases
        {
            input: [['A', 'A', 'A', 'A', 'A'], ['A', 'A', 'A', 'A', 'B']],
            expected: 'A',
            isPublic: false,
            description: '4 out of 5 correct should return A',
        },
        {
            input: [['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'], ['A', 'X', 'C', 'X', 'E', 'X', 'G', 'X', 'I', 'J']],
            expected: 'C',
            isPublic: false,
            description: '6 out of 10 correct should return C',
        },
        {
            input: [['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'], ['A', 'B', 'X', 'D', 'E', 'X', 'G', 'H', 'X', 'J']],
            expected: 'B',
            isPublic: false,
            description: '7 out of 10 correct should return B',
        },
        {
            input: [['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'], ['A', 'B', 'X', 'D', 'E', 'X', 'G', 'H', 'I', 'J']],
            expected: 'A',
            isPublic: false,
            description: '8 out of 10 correct should return A',
        },
        {
            input: [['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'], ['X', 'B', 'X', 'D', 'X', 'F', 'X', 'H', 'X', 'J']],
            expected: 'D',
            isPublic: false,
            description: '5 out of 10 correct should return D',
        },
        {
            input: [['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'], ['X', 'B', 'X', 'D', 'X', 'F', 'X', 'H', 'X', 'X']],
            expected: 'F',
            isPublic: false,
            description: '4 out of 10 correct should return F',
        },
        {
            input: [['A', 'B'], ['A', 'B']],
            expected: 'A',
            isPublic: false,
            description: '2 out of 2 correct should return A',
        },
        {
            input: [['A', 'B'], ['A', 'X']],
            expected: 'D',
            isPublic: false,
            description: '1 out of 2 correct should return D',
        },
        {
            input: [['A', 'B', 'C', 'D'], ['A', 'X', 'C', 'X']],
            expected: 'D',
            isPublic: false,
            description: '2 out of 4 correct should return D',
        },
        {
            input: [['A', 'B', 'C', 'D'], ['X', 'X', 'X', 'X']],
            expected: 'F',
            isPublic: false,
            description: '0 out of 4 correct should return F',
        },
        {
            input: [['A', 'B', 'C', 'D', 'E'], ['A', 'B', 'X', 'D', 'X']],
            expected: 'C',
            isPublic: false,
            description: '3 out of 5 correct should return C',
        },
        {
            input: [['A', 'B', 'C', 'D', 'E'], ['A', 'B', 'C', 'X', 'X']],
            expected: 'C',
            isPublic: false,
            description: '3 out of 5 correct should return C',
        },
        {
            input: [['A', 'B', 'C', 'D', 'E'], ['A', 'X', 'C', 'D', 'E']],
            expected: 'A',
            isPublic: false,
            description: '4 out of 5 correct should return A',
        },
        {
            input: [['A', 'B', 'C', 'D', 'E'], ['X', 'B', 'X', 'D', 'X']],
            expected: 'F',
            isPublic: false,
            description: '2 out of 5 correct should return F by threshold (<50%)',
        },
        {
            input: [['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'], ['A', 'B', 'C', 'D', 'E', 'F', 'X', 'X', 'X', 'X']],
            expected: 'C',
            isPublic: false,
            description: '6 out of 10 correct should return C',
        },
        {
            input: [['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'], ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'X', 'X', 'X']],
            expected: 'B',
            isPublic: false,
            description: '7 out of 10 correct should return B',
        },
        {
            input: [['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'], ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'X', 'X']],
            expected: 'A',
            isPublic: false,
            description: '8 out of 10 correct should return A',
        },
    ],
    options: {
        type: undefined,
    },
};
