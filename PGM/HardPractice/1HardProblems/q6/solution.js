function bodmas(a, b, c) {
  return a + b * c - a ** 2 % b;
}
module.exports = bodmas;
