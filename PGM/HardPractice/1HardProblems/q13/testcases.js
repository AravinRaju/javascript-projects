module.exports = {
  testcases: [
    { input: [95],  expected: "A", isPublic: true,  description: "A range" },
    { input: [85],  expected: "B", isPublic: true,  description: "B range" },
    { input: [75],  expected: "C", isPublic: true,  description: "C range" },
    { input: [65],  expected: "D", isPublic: true,  description: "D range" },
    { input: [55],  expected: "F", isPublic: true,  description: "F range" },
    { input: [90],  expected: "A", isPublic: false, description: "exact A boundary (90)" },
    { input: [89],  expected: "B", isPublic: false, description: "exact B ceiling (89)" },
    { input: [80],  expected: "B", isPublic: false, description: "exact B boundary (80)" },
    { input: [79],  expected: "C", isPublic: false, description: "exact C ceiling (79)" },
    { input: [70],  expected: "C", isPublic: false, description: "exact C boundary (70)" },
    { input: [60],  expected: "D", isPublic: false, description: "exact D boundary (60)" },
    { input: [59],  expected: "F", isPublic: false, description: "one below D (59)" },
    { input: [100], expected: "A", isPublic: false, description: "perfect score" },
    { input: [0],   expected: "F", isPublic: false, description: "zero score" },
  ],
  options: {}
};
