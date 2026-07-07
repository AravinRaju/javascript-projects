function logicalChain(a, b, c) {
  // Return the result of this exact expression — do NOT rearrange parentheses:
  //   (a > 0 && b > 0) || (c !== 0 && !(a === b)) && (a + b !== c)
  //
  // HINT: && binds tighter than ||, so the right side is evaluated before OR-ing.
  // Example: logicalChain(1, 2, 3) => true
  //          logicalChain(-1, -2, 0) => false
}
module.exports = logicalChain;
