// lastDigitPower(n) = (n ** n) % 10  for n in 1..9
// 1^1=1, 2^2=4, 3^3=27, 4^4=256, 5^5=3125, 6^6=46656, 7^7=823543, 8^8=16777216, 9^9=387420489
module.exports = {
  testcases: [
    { input: [2], expected: 4, isPublic: true,  description: "2^2 = 4" },
    { input: [7], expected: 3, isPublic: true,  description: "7^7 = 823543, last digit 3" },
    { input: [5], expected: 5, isPublic: true,  description: "5^5 = 3125, last digit 5" },
    { input: [1], expected: 1, isPublic: false, description: "1^1 = 1" },
    { input: [3], expected: 7, isPublic: false, description: "3^3 = 27, last digit 7" },
    { input: [4], expected: 6, isPublic: false, description: "4^4 = 256, last digit 6" },
    { input: [6], expected: 6, isPublic: false, description: "6^6 = 46656, last digit 6" },
    { input: [8], expected: 6, isPublic: false, description: "8^8 = 16777216, last digit 6" },
    { input: [9], expected: 9, isPublic: false, description: "9^9 = 387420489, last digit 9" },
  ],
  options: {}
};
