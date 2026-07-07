// arithmetic(a, b) returns { sum, diff, product, quotient, remainder, power }
// quotient = Math.floor(a / b),  remainder = a % b,  power = a ** b
module.exports = {
  testcases: [
    {
      input: [10, 3],
      expected: { sum: 13, diff: 7, product: 30, quotient: 3, remainder: 1, power: 1000 },
      isPublic: true,
      description: "10 and 3"
    },
    {
      input: [8, 3],
      expected: { sum: 11, diff: 5, product: 24, quotient: 2, remainder: 2, power: 512 },
      isPublic: true,
      description: "8 and 3"
    },
    {
      input: [7, 2],
      expected: { sum: 9, diff: 5, product: 14, quotient: 3, remainder: 1, power: 49 },
      isPublic: false,
      description: "7 and 2"
    },
    {
      input: [15, 4],
      expected: { sum: 19, diff: 11, product: 60, quotient: 3, remainder: 3, power: 50625 },
      isPublic: false,
      description: "15 and 4"
    },
    {
      input: [20, 6],
      expected: { sum: 26, diff: 14, product: 120, quotient: 3, remainder: 2, power: 64000000 },
      isPublic: false,
      description: "20 and 6"
    },
  ],
  options: { type: 'JSON' }
};
