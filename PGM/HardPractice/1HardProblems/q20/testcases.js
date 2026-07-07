module.exports = {
  testcases: [
    { input: [0],  expected: 1,           isPublic: true,  description: "0! = 1 (by definition)" },
    { input: [1],  expected: 1,           isPublic: true,  description: "1! = 1" },
    { input: [5],  expected: 120,         isPublic: true,  description: "5! = 120" },
    { input: [10], expected: 3628800,     isPublic: false, description: "10!" },
    { input: [2],  expected: 2,           isPublic: false, description: "2! = 2" },
    { input: [3],  expected: 6,           isPublic: false, description: "3! = 6" },
    { input: [4],  expected: 24,          isPublic: false, description: "4! = 24" },
    { input: [12], expected: 479001600,   isPublic: false, description: "12!" },
    { input: [7],  expected: 5040,        isPublic: false, description: "7!" },
  ],
  options: {}
};
