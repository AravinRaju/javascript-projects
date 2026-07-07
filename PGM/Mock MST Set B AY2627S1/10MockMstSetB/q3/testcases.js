module.exports = {
    testcases: [
        // Public test cases (first 3)
        {
            input: [['R', 'R', 'R']],
            expected: 'West',
            isPublic: true,
            description: 'Three right turns from North ends at West',
        },
        {
            input: [['L', 'R', 'L', 'L']],
            expected: 'South',
            isPublic: true,
            description: 'Sequence L, R, L, L from North ends at South',
        },
        {
            input: [['L', 'L', 'R', 'L', 'R']],
            expected: 'West',
            isPublic: true,
            description: 'Sequence L, L, R, L, R from North ends at West',
        },
        // Hidden test cases
        {
            input: [[]],
            expected: 'North',
            isPublic: false,
            description: 'No turns should keep direction North',
        },
        {
            input: [['R']],
            expected: 'East',
            isPublic: false,
            description: 'Single right turn from North gives East',
        },
        {
            input: [['L']],
            expected: 'West',
            isPublic: false,
            description: 'Single left turn from North gives West',
        },
        {
            input: [['R', 'R']],
            expected: 'South',
            isPublic: false,
            description: 'Two right turns from North gives South',
        },
        {
            input: [['L', 'L']],
            expected: 'South',
            isPublic: false,
            description: 'Two left turns from North gives South',
        },
        {
            input: [['R', 'L']],
            expected: 'North',
            isPublic: false,
            description: 'Right then left should return to North',
        },
        {
            input: [['L', 'R']],
            expected: 'North',
            isPublic: false,
            description: 'Left then right should return to North',
        },
        {
            input: [['R', 'R', 'R', 'R']],
            expected: 'North',
            isPublic: false,
            description: 'Four right turns complete a full cycle to North',
        },
        {
            input: [['L', 'L', 'L', 'L']],
            expected: 'North',
            isPublic: false,
            description: 'Four left turns complete a full cycle to North',
        },
        {
            input: [['R', 'R', 'R', 'R', 'R']],
            expected: 'East',
            isPublic: false,
            description: 'Five right turns equivalent to one right turn',
        },
        {
            input: [['L', 'L', 'L', 'L', 'L']],
            expected: 'West',
            isPublic: false,
            description: 'Five left turns equivalent to one left turn',
        },
        {
            input: [['R', 'R', 'L']],
            expected: 'East',
            isPublic: false,
            description: 'R, R, L from North ends at East',
        },
        {
            input: [['L', 'L', 'R']],
            expected: 'West',
            isPublic: false,
            description: 'L, L, R from North ends at West',
        },
        {
            input: [['R', 'L', 'R', 'L', 'R', 'L']],
            expected: 'North',
            isPublic: false,
            description: 'Alternating right and left turns end at North',
        },
        {
            input: [['R', 'R', 'L', 'L', 'R', 'L']],
            expected: 'North',
            isPublic: false,
            description: 'Balanced rotations end back at North',
        },
        {
            input: [['L', 'R', 'R', 'R', 'L']],
            expected: 'East',
            isPublic: false,
            description: 'Mixed turns sequence should end at East',
        },
        {
            input: [['R', 'L', 'L', 'R', 'R', 'R']],
            expected: 'South',
            isPublic: false,
            description: 'Mixed turns sequence should end at South',
        },
    ],
};
