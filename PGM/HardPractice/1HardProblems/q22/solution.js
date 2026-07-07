function sumPrimes(n) {
  let sum = 0;
  for (let i = 2; i <= n; i++) {
    let prime = true;
    for (let j = 2; j <= Math.sqrt(i); j++) {
      if (i % j === 0) { prime = false; break; }
    }
    if (prime) sum += i;
  }
  return sum;
}
module.exports = sumPrimes;
