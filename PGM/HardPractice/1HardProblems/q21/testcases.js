module.exports = {
  testcases: [
    { input: [2],   expected: true,  isPublic: true,  description: "2 is prime" },
    { input: [1],   expected: false, isPublic: true,  description: "1 is not prime" },
    { input: [17],  expected: true,  isPublic: true,  description: "17 is prime" },
    { input: [100], expected: false, isPublic: false, description: "100 is not prime" },
    { input: [0],   expected: false, isPublic: false, description: "0 is not prime" },
    { input: [-5],  expected: false, isPublic: false, description: "negative is not prime" },
    { input: [3],   expected: true,  isPublic: false, description: "3 is prime" },
    { input: [4],   expected: false, isPublic: false, description: "4 is divisible by 2" },
    { input: [97],  expected: true,  isPublic: false, description: "97 is prime" },
    { input: [99],  expected: false, isPublic: false, description: "99 = 9 * 11" },
    { input: [2],   expected: true,  isPublic: false, description: "smallest prime" },
  ],
  options: {}
};
