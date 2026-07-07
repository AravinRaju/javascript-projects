function computeTax(income) {
  // Progressive income tax with these brackets:
  //   $0       – $20,000 :  0%  on all
  //   $20,001  – $40,000 : 10%  on the amount above $20,000
  //   $40,001  – $80,000 : 20%  on the amount above $40,000  (+ tax from lower brackets)
  //   above $80,000      : 30%  on the amount above $80,000  (+ tax from lower brackets)
  //
  // Return the total tax, rounded to 2 decimal places.
  // Example: computeTax(30000) => 1000
  //          computeTax(100000) => 16000
}
module.exports = computeTax;
