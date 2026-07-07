module.exports = {
  testcases: [
    { input: [5,   1,  10],  expected: true,  isPublic: true,  description: "within range" },
    { input: [0,   1,  10],  expected: false, isPublic: true,  description: "below lo" },
    { input: [11,  1,  10],  expected: false, isPublic: true,  description: "above hi" },
    { input: [1,   1,  10],  expected: true,  isPublic: false, description: "equals lo (boundary)" },
    { input: [10,  1,  10],  expected: true,  isPublic: false, description: "equals hi (boundary)" },
    { input: [0,   0,  0],   expected: true,  isPublic: false, description: "degenerate range, value equals both" },
    { input: [-3, -5, -1],   expected: true,  isPublic: false, description: "negative range, in range" },
    { input: [10, -5, -1],   expected: false, isPublic: false, description: "above negative range" },
    { input: [-10, -5, -1],  expected: false, isPublic: false, description: "below negative range" },
  ],
  options: {}
};
