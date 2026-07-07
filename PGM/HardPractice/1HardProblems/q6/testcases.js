// bodmas(a, b, c) = a + b * c - a ** 2 % b   (no extra parentheses)
// Precedence in JS: ** > * and % > + and -
// Step by step for (2,3,4): 2**2=4, 4%3=1, 3*4=12, 2+12-1 = 13
// For (3,4,3): 3**2=9, 9%4=1, 4*3=12, 3+12-1 = 14
module.exports = {
  testcases: [
    { input: [2, 3, 4], expected: 13, isPublic: true,  description: "2 + 3*4 - 2**2%3 = 13" },
    { input: [3, 5, 2], expected: 9,  isPublic: true,  description: "3 + 5*2 - 3**2%5 = 9" },
    { input: [1, 2, 3], expected: 6,  isPublic: true,  description: "1 + 2*3 - 1**2%2 = 6" },
    { input: [4, 7, 1], expected: 9,  isPublic: false, description: "4 + 7*1 - 4**2%7 = 9" },
    { input: [5, 2, 6], expected: 16, isPublic: false, description: "5 + 2*6 - 5**2%2 = 16" },
    { input: [2, 6, 5], expected: 28, isPublic: false, description: "2 + 6*5 - 2**2%6 = 28" },
    { input: [3, 4, 3], expected: 14, isPublic: false, description: "3 + 4*3 - 3**2%4 = 14" },
  ],
  options: {}
};
