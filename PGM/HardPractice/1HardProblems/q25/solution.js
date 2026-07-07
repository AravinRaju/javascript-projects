function countPrimePairs(n) {
  function isPrime(num) {
    if (num < 2) return false;
    for (let k = 2; k <= Math.sqrt(num); k++) {
      if (num % k === 0) return false;
    }
    return true;
  }
  let count = 0;
  for (let i = 1; i < n; i++) {
    for (let j = i + 1; j <= n; j++) {
      if (isPrime(i + j)) count++;
    }
  }
  return count;
}
module.exports = countPrimePairs;
