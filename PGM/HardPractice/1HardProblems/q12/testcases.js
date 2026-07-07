// isPositiveInteger(s): Number(s) > 0 && Number(s) === parseInt(s, 10)
// "3.14" => Number=3.14, parseInt=3, not equal => false
// "1e2"  => Number=100,  parseInt=1, not equal => false (edge case!)
module.exports = {
  testcases: [
    { input: ["42"],   expected: true,  isPublic: true,  description: "plain positive integer" },
    { input: ["3.14"], expected: false, isPublic: true,  description: "float string" },
    { input: ["-5"],   expected: false, isPublic: true,  description: "negative string" },
    { input: ["0"],    expected: false, isPublic: false, description: "zero is not positive" },
    { input: ["100"],  expected: true,  isPublic: false, description: "three-digit positive" },
    { input: ["abc"],  expected: false, isPublic: false, description: "non-numeric" },
    { input: ["1e2"],  expected: false, isPublic: false, description: "scientific notation — parseInt gives 1, Number gives 100" },
    { input: ["1"],    expected: true,  isPublic: false, description: "single digit positive" },
    { input: ["-0"],   expected: false, isPublic: false, description: "negative zero" },
  ],
  options: {}
};
