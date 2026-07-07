module.exports = {
  testcases: [
    { input: [3, 4],   expected: 5,      isPublic: true,  description: "3-4-5 triple" },
    { input: [1, 1],   expected: 1.4142, isPublic: true,  description: "unit legs" },
    { input: [5, 12],  expected: 13,     isPublic: true,  description: "5-12-13 triple" },
    { input: [2, 3],   expected: 3.6056, isPublic: false, description: "irrational hypotenuse" },
    { input: [8, 15],  expected: 17,     isPublic: false, description: "8-15-17 triple" },
    { input: [7, 24],  expected: 25,     isPublic: false, description: "7-24-25 triple" },
    { input: [1, 2],   expected: 2.2361, isPublic: false, description: "sqrt(5) rounded" },
    { input: [6, 8],   expected: 10,     isPublic: false, description: "scaled 3-4-5" },
  ],
  options: {}
};
