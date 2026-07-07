module.exports = {
  testcases: [
    { input: [1234], expected: 4321, isPublic: true,  description: "basic 4-digit" },
    { input: [1000], expected: 1,    isPublic: true,  description: "trailing zeros become leading — dropped" },
    { input: [7],    expected: 7,    isPublic: true,  description: "single digit" },
    { input: [120],  expected: 21,   isPublic: false, description: "leading zero after reverse" },
    { input: [9],    expected: 9,    isPublic: false, description: "single digit 9" },
    { input: [100],  expected: 1,    isPublic: false, description: "100 reversed" },
    { input: [5678], expected: 8765, isPublic: false, description: "no zeros" },
    { input: [1001], expected: 1001, isPublic: false, description: "palindrome-ish" },
  ],
  options: {}
};
