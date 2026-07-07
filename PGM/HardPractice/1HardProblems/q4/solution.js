function hypotenuse(a, b) {
  return Math.round(Math.sqrt(a * a + b * b) * 10000) / 10000;
}
module.exports = hypotenuse;
