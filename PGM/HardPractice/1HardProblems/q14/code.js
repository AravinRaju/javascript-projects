function classifyTriangle(a, b, c) {
  // Classify the triangle with sides a, b, c.
  // Return:
  //   "invalid"     — any side <= 0, or triangle inequality fails (sum of any two sides <= third)
  //   "equilateral" — all three sides equal
  //   "isosceles"   — exactly two sides equal (and valid)
  //   "scalene"     — all sides different (and valid)
  // Example: classifyTriangle(3, 3, 3) => "equilateral"
  //          classifyTriangle(1, 2, 3) => "invalid"
}
module.exports = classifyTriangle;
