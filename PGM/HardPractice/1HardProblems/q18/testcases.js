module.exports = {
  testcases: [
    { input: [5,  3],   expected: 2,  isPublic: true,  description: "a > b" },
    { input: [3,  5],   expected: 2,  isPublic: true,  description: "a < b" },
    { input: [-2, -5],  expected: 3,  isPublic: true,  description: "both negative" },
    { input: [0,  0],   expected: 0,  isPublic: false, description: "equal values" },
    { input: [-5, 5],   expected: 10, isPublic: false, description: "opposite signs" },
    { input: [100, 1],  expected: 99, isPublic: false, description: "large difference" },
    { input: [7,  7],   expected: 0,  isPublic: false, description: "same value" },
    { input: [0,  -3],  expected: 3,  isPublic: false, description: "zero and negative" },
  ],
  options: {}
};
