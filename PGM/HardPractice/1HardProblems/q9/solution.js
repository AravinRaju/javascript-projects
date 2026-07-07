function arithmetic(a, b) {
  return {
    sum: a + b,
    diff: a - b,
    product: a * b,
    quotient: Math.floor(a / b),
    remainder: a % b,
    power: a ** b
  };
}
module.exports = arithmetic;
