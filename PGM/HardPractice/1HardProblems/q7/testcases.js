// chainOps(n): x=n, x+=5, x-=2, x*=3, x/=2, x**=2 => return x
// chainOps(4):  4 -> 9 -> 7 -> 21 -> 10.5 -> 110.25
// chainOps(1):  1 -> 6 -> 4 -> 12 -> 6   -> 36
// chainOps(0):  0 -> 5 -> 3 -> 9  -> 4.5 -> 20.25
// chainOps(10): 10-> 15-> 13-> 39 -> 19.5-> 380.25
// chainOps(2):  2 -> 7 -> 5 -> 15 -> 7.5 -> 56.25
// chainOps(3):  3 -> 8 -> 6 -> 18 -> 9   -> 81
// chainOps(7):  7 -> 12-> 10-> 30 -> 15  -> 225
module.exports = {
  testcases: [
    { input: [4],  expected: 110.25, isPublic: true,  description: "chainOps(4)" },
    { input: [1],  expected: 36,     isPublic: true,  description: "chainOps(1)" },
    { input: [0],  expected: 20.25,  isPublic: true,  description: "chainOps(0)" },
    { input: [10], expected: 380.25, isPublic: false, description: "chainOps(10)" },
    { input: [2],  expected: 56.25,  isPublic: false, description: "chainOps(2)" },
    { input: [3],  expected: 81,     isPublic: false, description: "chainOps(3)" },
    { input: [7],  expected: 225,    isPublic: false, description: "chainOps(7)" },
  ],
  options: {}
};
