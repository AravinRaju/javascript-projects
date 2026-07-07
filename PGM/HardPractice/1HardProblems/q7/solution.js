function chainOps(n) {
  let x = n;
  x += 5;
  x -= 2;
  x *= 3;
  x /= 2;
  x **= 2;
  return x;
}
module.exports = chainOps;
