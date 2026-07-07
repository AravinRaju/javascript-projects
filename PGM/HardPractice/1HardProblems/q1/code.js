function digitSum(n) {
  // Given integer n, return the sum of all digits of Math.abs(n).
  // Example: digitSum(1234) => 10, digitSum(-456) => 15
  let s = 0
  if (n == 0) return 0
  if (n < 0) n = -n
  while (n > 0) {
    s += Math.floor(n % 10)
    n = Math.floor(n / 10)
  }
  return s
}
module.exports = digitSum;
