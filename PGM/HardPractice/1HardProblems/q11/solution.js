function logicalChain(a, b, c) {
  return (a > 0 && b > 0) || (c !== 0 && !(a === b)) && (a + b !== c);
}
module.exports = logicalChain;
