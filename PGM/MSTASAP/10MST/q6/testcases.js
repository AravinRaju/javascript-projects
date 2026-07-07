module.exports = {
    testcases: [
        // Public test cases (first 3)
        {
            input: [[800, 1200, 950, 1500, 750]],
            expected: [40, 60, 47.5, 75, 37.5],
            isPublic: true,
            description: 'Mixed sales [800,1200,950,1500,750] should return [40,60,47.5,75,37.5]',
        },
        {
            input: [[200, 500, 600, 1100, 900]],
            expected: [10, 25, 30, 55, 45],
            isPublic: true,
            description: 'Sales [200,500,600,1100,900] should return [10,25,30,55,45]',
        },
        {
            input: [[150, 1800, 1200]],
            expected: [0, 90, 60],
            isPublic: true,
            description: 'Sales [150,1800,1200] should return [0,90,60]',
        },
        // Hidden test cases
        {
            input: [[]],
            expected: [],
            isPublic: false,
            description: 'Empty sales array should return empty commission array',
        },
        {
            input: [[0]],
            expected: [0],
            isPublic: false,
            description: 'Sales [0] should return [0]',
        },
        {
            input: [[199]],
            expected: [0],
            isPublic: false,
            description: 'Sales [199] with commission below 10 should return [0]',
        },
        {
            input: [[200]],
            expected: [10],
            isPublic: false,
            description: 'Sales [200] at threshold should return [10]',
        },
        {
            input: [[210]],
            expected: [10.5],
            isPublic: false,
            description: 'Sales [210] should return [10.5]',
        },
        {
            input: [[100, 200, 300, 400]],
            expected: [0, 10, 15, 20],
            isPublic: false,
            description: 'Sales [100,200,300,400] should apply threshold and 5 percent correctly',
        },
        {
            input: [[500, 500, 500]],
            expected: [25, 25, 25],
            isPublic: false,
            description: 'Repeated sales [500,500,500] should return [25,25,25]',
        },
        {
            input: [[190, 195, 199, 200]],
            expected: [0, 0, 0, 10],
            isPublic: false,
            description: 'Values around threshold should return [0,0,0,10]',
        },
        {
            input: [[1000, 1500, 2000]],
            expected: [50, 75, 100],
            isPublic: false,
            description: 'High sales [1000,1500,2000] should return [50,75,100]',
        },
        {
            input: [[250, 350, 450, 550]],
            expected: [12.5, 17.5, 22.5, 27.5],
            isPublic: false,
            description: 'Odd-hundred sales should return commissions ending in .5',
        },
        {
            input: [[120, 140, 160, 180]],
            expected: [0, 0, 0, 0],
            isPublic: false,
            description: 'All commissions below threshold should return zeros',
        },
        {
            input: [[220, 240, 260, 280]],
            expected: [11, 12, 13, 14],
            isPublic: false,
            description: 'Sales above threshold should return [11,12,13,14]',
        },
        {
            input: [[200, 200, 200, 200, 200]],
            expected: [10, 10, 10, 10, 10],
            isPublic: false,
            description: 'Repeated threshold sales should return all 10s',
        },
        {
            input: [[6000]],
            expected: [300],
            isPublic: false,
            description: 'Single large sale [6000] should return [300]',
        },
        {
            input: [[50, 150, 250, 350, 450]],
            expected: [0, 0, 12.5, 17.5, 22.5],
            isPublic: false,
            description: 'Mixed below-and-above threshold sales should return correct commissions',
        },
        {
            input: [[980, 990, 1000, 1010]],
            expected: [49, 49.5, 50, 50.5],
            isPublic: false,
            description: 'Near-1000 sales should return [49,49.5,50,50.5]',
        },
        {
            input: [[210, 220, 230]],
            expected: [10.5, 11, 11.5],
            isPublic: false,
            description: 'Small increments above threshold should return [10.5,11,11.5]',
        },
    ],
    options: {
        type: 'JSON',
    },
};
