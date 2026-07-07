module.exports = {
  testcases: [
    { input: [16],  expected: true,  isPublic: true,  description: "4 squared" },
    { input: [15],  expected: false, isPublic: true,  description: "not a perfect square" },
    { input: [0],   expected: true,  isPublic: true,  description: "zero is perfect square" },
    { input: [-4],  expected: false, isPublic: false, description: "negative is never perfect square" },
    { input: [1],   expected: true,  isPublic: false, description: "1 is 1 squared" },
    { input: [100], expected: true,  isPublic: false, description: "10 squared" },
    { input: [2],   expected: false, isPublic: false, description: "2 is not a perfect square" },
    { input: [144], expected: true,  isPublic: false, description: "12 squared" },
    { input: [169], expected: true,  isPublic: false, description: "13 squared" },
    { input: [170], expected: false, isPublic: false, description: "just past 169" },
  ],
  options: {}
};
