module.exports = {
  testcases: [
    { input: [1],  expected: "Winter", isPublic: true,  description: "January" },
    { input: [7],  expected: "Summer", isPublic: true,  description: "July" },
    { input: [10], expected: "Autumn", isPublic: true,  description: "October" },
    { input: [0],  expected: "invalid",isPublic: true,  description: "below range" },
    { input: [2],  expected: "Winter", isPublic: false, description: "February" },
    { input: [12], expected: "Winter", isPublic: false, description: "December (winter, not end of autumn)" },
    { input: [3],  expected: "Spring", isPublic: false, description: "March" },
    { input: [5],  expected: "Spring", isPublic: false, description: "May" },
    { input: [6],  expected: "Summer", isPublic: false, description: "June" },
    { input: [8],  expected: "Summer", isPublic: false, description: "August" },
    { input: [9],  expected: "Autumn", isPublic: false, description: "September" },
    { input: [11], expected: "Autumn", isPublic: false, description: "November" },
    { input: [13], expected: "invalid",isPublic: false, description: "above range" },
    { input: [-1], expected: "invalid",isPublic: false, description: "negative" },
  ],
  options: {}
};
