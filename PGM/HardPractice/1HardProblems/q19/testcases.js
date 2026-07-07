// sumRange(1,10,1)   = 1+2+...+10       = 55
// sumRange(2,10,2)   = 2+4+6+8+10       = 30
// sumRange(1,100,3)  = 1,4,7,...,100     = 1717  (34 terms)
// sumRange(0,100,5)  = 0,5,10,...,100    = 1050  (21 terms)
// sumRange(3,15,4)   = 3+7+11+15         = 36    (4 terms)
// sumRange(10,50,10) = 10+20+30+40+50    = 150   (5 terms)
module.exports = {
  testcases: [
    { input: [1,  10,  1],  expected: 55,   isPublic: true,  description: "1 to 10 step 1" },
    { input: [2,  10,  2],  expected: 30,   isPublic: true,  description: "even numbers 2 to 10" },
    { input: [1,  100, 3],  expected: 1717, isPublic: true,  description: "step 3 from 1 to 100" },
    { input: [0,  100, 5],  expected: 1050, isPublic: false, description: "multiples of 5 from 0 to 100" },
    { input: [5,  5,   1],  expected: 5,    isPublic: false, description: "single element" },
    { input: [1,  1,   1],  expected: 1,    isPublic: false, description: "only one term" },
    { input: [10, 50,  10], expected: 150,  isPublic: false, description: "10+20+30+40+50" },
    { input: [3,  15,  4],  expected: 36,   isPublic: false, description: "3+7+11+15 = 36" },
  ],
  options: {}
};
