// sumPrimes(10) = 2+3+5+7 = 17
// sumPrimes(20) = 2+3+5+7+11+13+17+19 = 77
// sumPrimes(50) = 2+3+5+7+11+13+17+19+23+29+31+37+41+43+47 = 328
module.exports = {
  testcases: [
    { input: [10], expected: 17,  isPublic: true,  description: "sum of primes up to 10" },
    { input: [20], expected: 77,  isPublic: true,  description: "sum of primes up to 20" },
    { input: [1],  expected: 0,   isPublic: true,  description: "no primes up to 1" },
    { input: [2],  expected: 2,   isPublic: false, description: "only prime is 2" },
    { input: [3],  expected: 5,   isPublic: false, description: "2+3=5" },
    { input: [50], expected: 328, isPublic: false, description: "sum of primes up to 50" },
    { input: [5],  expected: 10,  isPublic: false, description: "2+3+5=10" },
    { input: [7],  expected: 17,  isPublic: false, description: "2+3+5+7=17" },
  ],
  options: {}
};
