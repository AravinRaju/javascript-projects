function computeTax(income) {
  let tax = 0;
  if (income > 80000) {
    tax = 10000 + (income - 80000) * 0.3;
  } else if (income > 40000) {
    tax = 2000 + (income - 40000) * 0.2;
  } else if (income > 20000) {
    tax = (income - 20000) * 0.1;
  }
  return Math.round(tax * 100) / 100;
}
module.exports = computeTax;
