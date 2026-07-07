// Triangle inequality (strict): a+b > c  AND  a+c > b  AND  b+c > a
module.exports = {
  testcases: [
    { input: [3, 3, 3], expected: "equilateral", isPublic: true,  description: "all equal" },
    { input: [3, 3, 4], expected: "isosceles",   isPublic: true,  description: "two equal" },
    { input: [3, 4, 5], expected: "scalene",     isPublic: true,  description: "all different, valid" },
    { input: [1, 2, 3], expected: "invalid",     isPublic: true,  description: "1+2=3, not strictly greater" },
    { input: [0, 3, 4], expected: "invalid",     isPublic: false, description: "zero side" },
    { input: [5, 3, 3], expected: "isosceles",   isPublic: false, description: "two equal, different order" },
    { input: [10, 3, 3],expected: "invalid",     isPublic: false, description: "fails triangle inequality" },
    { input: [7, 7, 7], expected: "equilateral", isPublic: false, description: "larger equilateral" },
    { input: [6, 8, 10],expected: "scalene",     isPublic: false, description: "right-triangle scalene" },
    { input: [-1, 2, 2],expected: "invalid",     isPublic: false, description: "negative side" },
  ],
  options: {}
};
