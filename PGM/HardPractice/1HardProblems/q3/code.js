function isPerfectSquare(n) {
  // Return true if n is a non-negative perfect square, false otherwise.
  // A perfect square is a number whose square root is an integer.
  // Example: isPerfectSquare(16) => true, isPerfectSquare(15) => false
  let isSquare = false
  for (let i = 0; i <= n; i++){
    if (i ** 2 == n)
      isSquare = true

  }
  return isSquare
}
module.exports = isPerfectSquare;
