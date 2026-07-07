// F(0)=0,F(1)=1,F(2)=1,F(3)=2,F(4)=3,F(5)=5,F(6)=8,F(7)=13,F(8)=21,F(9)=34,F(10)=55
// F(15)=610, F(20)=6765, F(30)=832040
module.exports = {
  testcases: [
    { input: [0],  expected: 0,      isPublic: true,  description: "F(0) = 0" },
    { input: [1],  expected: 1,      isPublic: true,  description: "F(1) = 1" },
    { input: [10], expected: 55,     isPublic: true,  description: "F(10) = 55" },
    { input: [2],  expected: 1,      isPublic: false, description: "F(2) = 1" },
    { input: [5],  expected: 5,      isPublic: false, description: "F(5) = 5" },
    { input: [15], expected: 610,    isPublic: false, description: "F(15) = 610" },
    { input: [20], expected: 6765,   isPublic: false, description: "F(20) = 6765" },
    { input: [30], expected: 832040, isPublic: false, description: "F(30) = 832040" },
  ],
  options: {}
};
