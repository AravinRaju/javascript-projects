module.exports = {
  testcases: [
    { input: [5,  1, 10], expected: 5,   isPublic: true,  description: "value within range" },
    { input: [-5, 1, 10], expected: 1,   isPublic: true,  description: "value below lo" },
    { input: [15, 1, 10], expected: 10,  isPublic: true,  description: "value above hi" },
    { input: [1,  1, 10], expected: 1,   isPublic: false, description: "value equals lo" },
    { input: [10, 1, 10], expected: 10,  isPublic: false, description: "value equals hi" },
    { input: [0,  0, 0],  expected: 0,   isPublic: false, description: "degenerate range" },
    { input: [-3, -5, -1], expected: -3, isPublic: false, description: "negative range, in range" },
    { input: [10, -5, -1], expected: -1, isPublic: false, description: "above negative range" },
    { input: [-10, -5, -1], expected: -5, isPublic: false, description: "below negative range" },
  ],
  options: {}
};
