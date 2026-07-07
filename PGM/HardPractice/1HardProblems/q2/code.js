function reverseInt(n) {
  // Given a positive integer n, return the integer with its digits reversed.
  // Leading zeros are dropped: reverseInt(1000) => 1
  // Example: reverseInt(1234) => 4321
  let s = 0
  let t = 0
  if (n == 0) return 0
  while (n > 0) {
    s = Math.floor(n % 10)
    n = Math.floor(n / 10)
    t = t * 10
    t += s 
    
    
  }
  
  return t
}
module.exports = reverseInt;
