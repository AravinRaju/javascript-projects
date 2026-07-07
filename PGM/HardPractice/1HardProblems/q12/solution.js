function isPositiveInteger(s) {
  return Number(s) > 0 && Number(s) === parseInt(s, 10);
}
module.exports = isPositiveInteger;
