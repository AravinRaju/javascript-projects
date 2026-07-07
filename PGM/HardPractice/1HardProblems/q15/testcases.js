// Tax brackets:
//   0      - 20000 : 0%
//   20001  - 40000 : 10% on (income - 20000)
//   40001  - 80000 : 2000 + 20% on (income - 40000)
//   > 80000        : 10000 + 30% on (income - 80000)
module.exports = {
  testcases: [
    { input: [10000],  expected: 0,     isPublic: true,  description: "first bracket" },
    { input: [30000],  expected: 1000,  isPublic: true,  description: "second bracket: (30000-20000)*0.1" },
    { input: [60000],  expected: 6000,  isPublic: true,  description: "third bracket: 2000+(60000-40000)*0.2" },
    { input: [100000], expected: 16000, isPublic: true,  description: "fourth bracket: 10000+(100000-80000)*0.3" },
    { input: [0],      expected: 0,     isPublic: false, description: "zero income" },
    { input: [20000],  expected: 0,     isPublic: false, description: "exact bracket 1 ceiling" },
    { input: [40000],  expected: 2000,  isPublic: false, description: "exact bracket 2 ceiling" },
    { input: [80000],  expected: 10000, isPublic: false, description: "exact bracket 3 ceiling" },
    { input: [85000],  expected: 11500, isPublic: false, description: "10000+(85000-80000)*0.3" },
    { input: [50000],  expected: 4000,  isPublic: false, description: "2000+(50000-40000)*0.2" },
  ],
  options: {}
};
