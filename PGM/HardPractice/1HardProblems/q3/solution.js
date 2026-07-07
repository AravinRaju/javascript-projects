function isPerfectSquare(n) {
  if (n < 0) return false;
  const root = Math.round(Math.sqrt(n));
  return root * root === n;
}
module.exports = isPerfectSquare;
