module.exports = {
    testcases: [
        // Public test cases (first 3)
        {
            input: [22, 35, false],
            expected: 'certified',
            isPublic: true,
            description: 'Age 22 and no heart condition should return certified',
        },
        {
            input: [19, 25, true],
            expected: 'not certified',
            isPublic: true,
            description: 'Heart condition true should return not certified',
        },
        {
            input: [17, 15, false],
            expected: 'certified',
            isPublic: true,
            description: 'Age 17 with no heart condition should return certified',
        },
        // Hidden test cases
        {
            input: [16, 0, false],
            expected: 'certified',
            isPublic: false,
            description: 'Age exactly 16 with no heart condition should return certified',
        },
        {
            input: [15, 20, false],
            expected: 'certified',
            isPublic: false,
            description: 'Swimming hours exactly 20 and no heart condition should return certified',
        },
        {
            input: [15, 19, false],
            expected: 'not certified',
            isPublic: false,
            description: 'Age below 16 and swimming below 20 should return not certified',
        },
        {
            input: [16, 20, true],
            expected: 'not certified',
            isPublic: false,
            description: 'Meeting age and hours with heart condition true should return not certified',
        },
        {
            input: [30, 1, false],
            expected: 'certified',
            isPublic: false,
            description: 'High age with no heart condition should return certified',
        },
        {
            input: [12, 30, false],
            expected: 'certified',
            isPublic: false,
            description: 'High swimming hours with no heart condition should return certified',
        },
        {
            input: [12, 30, true],
            expected: 'not certified',
            isPublic: false,
            description: 'High swimming hours with heart condition true should return not certified',
        },
        {
            input: [50, 50, false],
            expected: 'certified',
            isPublic: false,
            description: 'High age and hours with no heart condition should return certified',
        },
        {
            input: [50, 50, true],
            expected: 'not certified',
            isPublic: false,
            description: 'High age and hours with heart condition true should return not certified',
        },
        {
            input: [0, 0, false],
            expected: 'not certified',
            isPublic: false,
            description: 'Zero age and zero swimming hours should return not certified',
        },
        {
            input: [0, 25, false],
            expected: 'certified',
            isPublic: false,
            description: 'Zero age but sufficient swimming hours should return certified',
        },
        {
            input: [14, 20, true],
            expected: 'not certified',
            isPublic: false,
            description: 'Swimming hours 20 with heart condition true should return not certified',
        },
        {
            input: [16, 19, true],
            expected: 'not certified',
            isPublic: false,
            description: 'Age 16 with heart condition true should return not certified',
        },
        {
            input: [15, 21, false],
            expected: 'certified',
            isPublic: false,
            description: 'Swimming hours above 20 and no heart condition should return certified',
        },
        {
            input: [15, 21, true],
            expected: 'not certified',
            isPublic: false,
            description: 'Swimming hours above 20 with heart condition true should return not certified',
        },
        {
            input: [100, 0, true],
            expected: 'not certified',
            isPublic: false,
            description: 'Very high age with heart condition true should return not certified',
        },
        {
            input: [100, 0, false],
            expected: 'certified',
            isPublic: false,
            description: 'Very high age with no heart condition should return certified',
        },
    ],
};
