module.exports = {
  testcases: [
    { input: [1234],  expected: 10, isPublic: true,  description: "basic 4-digit number" },
    { input: [9999],  expected: 36, isPublic: true,  description: "all nines" },
    { input: [100],   expected: 1,  isPublic: true,  description: "trailing zeros" },
    { input: [-456],  expected: 15, isPublic: false, description: "negative number uses absolute value" },
    { input: [0],     expected: 0,  isPublic: false, description: "zero" },
    { input: [99999], expected: 45, isPublic: false, description: "five-digit number" },
    { input: [10],    expected: 1,  isPublic: false, description: "ten" },
    { input: [5],     expected: 5,  isPublic: false, description: "single digit" },
    { input: [-1000], expected: 1,  isPublic: false, description: "negative with trailing zeros" },
  ],
  options: {}
};
