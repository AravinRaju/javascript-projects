module.exports = {
    testcases: [
        // Public test cases (first 3)
        {
            input: [15],
            expected: 'seedling',
            isPublic: true,
            description: '15 days since planting should return seedling',
        },
        {
            input: [45],
            expected: 'vegetative',
            isPublic: true,
            description: '45 days since planting should return vegetative',
        },
        {
            input: [7],
            expected: 'germination',
            isPublic: true,
            description: '7 days since planting should return germination',
        },
        // Hidden test cases
        {
            input: [1],
            expected: 'germination',
            isPublic: false,
            description: '1 day since planting should return germination',
        },
        {
            input: [2],
            expected: 'germination',
            isPublic: false,
            description: '2 days since planting should return germination',
        },
        {
            input: [3],
            expected: 'germination',
            isPublic: false,
            description: '3 days since planting should return germination',
        },
        {
            input: [6],
            expected: 'germination',
            isPublic: false,
            description: '6 days since planting should return germination',
        },
        {
            input: [8],
            expected: 'seedling',
            isPublic: false,
            description: '8 days since planting should return seedling',
        },
        {
            input: [9],
            expected: 'seedling',
            isPublic: false,
            description: '9 days since planting should return seedling',
        },
        {
            input: [12],
            expected: 'seedling',
            isPublic: false,
            description: '12 days since planting should return seedling',
        },
        {
            input: [20],
            expected: 'seedling',
            isPublic: false,
            description: '20 days since planting should return seedling',
        },
        {
            input: [21],
            expected: 'seedling',
            isPublic: false,
            description: '21 days since planting should return seedling',
        },
        {
            input: [22],
            expected: 'vegetative',
            isPublic: false,
            description: '22 days since planting should return vegetative',
        },
        {
            input: [23],
            expected: 'vegetative',
            isPublic: false,
            description: '23 days since planting should return vegetative',
        },
        {
            input: [30],
            expected: 'vegetative',
            isPublic: false,
            description: '30 days since planting should return vegetative',
        },
        {
            input: [59],
            expected: 'vegetative',
            isPublic: false,
            description: '59 days since planting should return vegetative',
        },
        {
            input: [60],
            expected: 'vegetative',
            isPublic: false,
            description: '60 days since planting should return vegetative',
        },
        {
            input: [61],
            expected: 'flowering',
            isPublic: false,
            description: '61 days since planting should return flowering',
        },
        {
            input: [75],
            expected: 'flowering',
            isPublic: false,
            description: '75 days since planting should return flowering',
        },
        {
            input: [120],
            expected: 'flowering',
            isPublic: false,
            description: '120 days since planting should return flowering',
        },
    ],
};
