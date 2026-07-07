// countPrimePairs(n): pairs (i,j) with 1<=i<j<=n and (i+j) prime
//
// n=2: (1,2)=>3✓                                                      => 1
// n=3: (1,2)=>3✓, (2,3)=>5✓                                           => 2
// n=4: (1,2)=>3✓,(1,4)=>5✓,(2,3)=>5✓,(3,4)=>7✓                       => 4
// n=5: (1,2),(1,4),(2,3),(2,5),(3,4) all prime sums                    => 5
// n=6: (1,2),(1,4),(1,6),(2,3),(2,5),(3,4),(5,6) prime sums            => 7
// n=10: sums 3,5,7,11,13,17,19 => 1+2+3+5+4+2+1                       => 18
module.exports = {
  testcases: [
    { input: [1],  expected: 0,  isPublic: true,  description: "n=1, no pairs possible" },
    { input: [3],  expected: 2,  isPublic: true,  description: "n=3: (1,2)and(2,3)" },
    { input: [5],  expected: 5,  isPublic: true,  description: "n=5" },
    { input: [2],  expected: 1,  isPublic: false, description: "n=2: only (1,2)=>3" },
    { input: [4],  expected: 4,  isPublic: false, description: "n=4: (1,2),(1,4),(2,3),(3,4)" },
    { input: [6],  expected: 7,  isPublic: false, description: "n=6" },
    { input: [10], expected: 18, isPublic: false, description: "n=10" },
  ],
  options: {}
};
