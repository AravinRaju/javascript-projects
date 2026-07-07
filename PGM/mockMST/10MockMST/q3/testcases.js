module.exports = {
    testcases: [
        // Public test cases (first 3)
        {
            input: ['Rock', 'Paper', 'Scissors'],
            expected: ['Paper', 'Scissors', 'Rock'],
            isPublic: true,
            description: 'rockPaperScissors("Rock", "Paper", "Scissors") should return ["Paper", "Scissors", "Rock"]',
        },
        {
            input: ['Paper', 'Scissors', 'Rock'],
            expected: ['Scissors', 'Rock', 'Paper'],
            isPublic: true,
            description: 'rockPaperScissors("Paper", "Scissors", "Rock") should return ["Scissors", "Rock", "Paper"]',
        },
        {
            input: ['Rock', 'Rock', 'Rock'],
            expected: ['Paper', 'Paper', 'Paper'],
            isPublic: true,
            description: 'All Rock inputs should map to all Paper outputs',
        },
        // Hidden test cases
        {
            input: ['Paper', 'Paper', 'Paper'],
            expected: ['Scissors', 'Scissors', 'Scissors'],
            isPublic: false,
            description: 'All Paper inputs should map to all Scissors outputs',
        },
        {
            input: ['Scissors', 'Scissors', 'Scissors'],
            expected: ['Rock', 'Rock', 'Rock'],
            isPublic: false,
            description: 'All Scissors inputs should map to all Rock outputs',
        },
        {
            input: ['Rock', 'Paper', 'Rock'],
            expected: ['Paper', 'Scissors', 'Paper'],
            isPublic: false,
            description: 'Mixed pattern Rock, Paper, Rock should map correctly',
        },
        {
            input: ['Paper', 'Rock', 'Paper'],
            expected: ['Scissors', 'Paper', 'Scissors'],
            isPublic: false,
            description: 'Mixed pattern Paper, Rock, Paper should map correctly',
        },
        {
            input: ['Scissors', 'Rock', 'Scissors'],
            expected: ['Rock', 'Paper', 'Rock'],
            isPublic: false,
            description: 'Mixed pattern Scissors, Rock, Scissors should map correctly',
        },
        {
            input: ['Rock', 'Scissors', 'Paper'],
            expected: ['Paper', 'Rock', 'Scissors'],
            isPublic: false,
            description: 'Rock, Scissors, Paper should map to Paper, Rock, Scissors',
        },
        {
            input: ['Scissors', 'Paper', 'Rock'],
            expected: ['Rock', 'Scissors', 'Paper'],
            isPublic: false,
            description: 'Scissors, Paper, Rock should map to Rock, Scissors, Paper',
        },
        {
            input: ['Paper', 'Rock', 'Scissors'],
            expected: ['Scissors', 'Paper', 'Rock'],
            isPublic: false,
            description: 'Paper, Rock, Scissors should map to Scissors, Paper, Rock',
        },
        {
            input: ['Scissors', 'Rock', 'Paper'],
            expected: ['Rock', 'Paper', 'Scissors'],
            isPublic: false,
            description: 'Scissors, Rock, Paper should map to Rock, Paper, Scissors',
        },
        {
            input: ['Rock', 'Scissors', 'Rock'],
            expected: ['Paper', 'Rock', 'Paper'],
            isPublic: false,
            description: 'Rock, Scissors, Rock should map correctly',
        },
        {
            input: ['Paper', 'Scissors', 'Paper'],
            expected: ['Scissors', 'Rock', 'Scissors'],
            isPublic: false,
            description: 'Paper, Scissors, Paper should map correctly',
        },
        {
            input: ['Scissors', 'Paper', 'Scissors'],
            expected: ['Rock', 'Scissors', 'Rock'],
            isPublic: false,
            description: 'Scissors, Paper, Scissors should map correctly',
        },
        {
            input: ['Rock', 'Rock', 'Paper'],
            expected: ['Paper', 'Paper', 'Scissors'],
            isPublic: false,
            description: 'Rock, Rock, Paper should map to Paper, Paper, Scissors',
        },
        {
            input: ['Paper', 'Paper', 'Scissors'],
            expected: ['Scissors', 'Scissors', 'Rock'],
            isPublic: false,
            description: 'Paper, Paper, Scissors should map to Scissors, Scissors, Rock',
        },
        {
            input: ['Scissors', 'Scissors', 'Rock'],
            expected: ['Rock', 'Rock', 'Paper'],
            isPublic: false,
            description: 'Scissors, Scissors, Rock should map to Rock, Rock, Paper',
        },
        {
            input: ['Rock', 'Paper', 'Paper'],
            expected: ['Paper', 'Scissors', 'Scissors'],
            isPublic: false,
            description: 'Rock, Paper, Paper should map to Paper, Scissors, Scissors',
        },
        {
            input: ['Scissors', 'Rock', 'Rock'],
            expected: ['Rock', 'Paper', 'Paper'],
            isPublic: false,
            description: 'Scissors, Rock, Rock should map to Rock, Paper, Paper',
        },
    ],
    options: {
        type: 'JSON',
    },
};
