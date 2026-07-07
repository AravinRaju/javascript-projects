function sumRange(start, end, step) {
  let sum = 0;
  for (let i = start; i <= end; i += step) {
    sum += i;
  }
  return sum;
}
module.exports = sumRange;
