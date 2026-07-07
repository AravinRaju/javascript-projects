/*
Hard Practice Questions - Topics 1 to 4

Syllabus boundary:
- Numbers and variables
- Operators
- Boolean expressions and selection
- Repetition using for-loops

Rules:
- Do not use arrays, objects, while-loops, recursion, built-in string methods,
  or advanced library functions.
- Complete each function so that all tests pass.
- Run with: node hard_practice_questions_with_tests.js
*/

// Q1. Count how many integers from 1 to n are divisible by a or b, but not both.
// If n is less than 1, return 0.
function exclusiveDivisibleCount(n, a, b) {
  // TODO
  let t = 0
  for (let i = 1; i <= n; i++){
    if ((((i / a) % 1 == 0) && ((i / b) % 1 == 0)) == false) {
      if ((i / a) % 1 == 0)
            t++
      else if ((i / b) % 1 == 0)
        t++
  }
    
   
  }
  return t
}

// Q2. Return true if n is a "hill number".
// A hill number's digits strictly increase up to one peak, then strictly decrease.
// The number must have at least 3 digits and must use both sides of the peak.
// Examples: 12951 -> true, 123 -> false, 321 -> false, 1221 -> false.
function isHillNumber(n) {
  // TODO
}

// Q3. Return the largest digit in n that appears exactly once.
// If no digit appears exactly once, return -1.
// Example: 99234143 has unique digits 2 and 1, so return 2.
function largestUniqueDigit(n) {
  // TODO
}

// Q4. Return true if n is a nearly perfect number.
// Add all proper factors of n, meaning positive factors smaller than n.
// Return true if the factor sum is n - 1, n, or n + 1.
// Examples: 6 -> true because 1+2+3 = 6.
// 8 -> true because 1+2+4 = 7.
// 10 -> false because 1+2+5 = 8.
function isNearlyPerfect(n) {
  // TODO
}

// Q5. Given a start value and a number of days, simulate a saving pattern.
// On odd-numbered days, add $3 more than the previous day's deposit.
// On even-numbered days, double the previous day's deposit.
// Day 1 deposit is start.
// Return the total saved after days days.
// Example: start=2, days=4 deposits are 2,4,7,14, total=27.
function savingPatternTotal(start, days) {
  // TODO
}

// Q6. Return the number from 1 to limit with the highest digit sum.
// If there is a tie, return the smaller number.
// Example: limit=25 returns 19 because digit sum 10 is highest.
function highestDigitSumNumber(limit) {
  // TODO
}

// Q7. Return true if every digit from left to right alternates parity.
// Adjacent digits must switch odd/even each time.
// Single-digit positive numbers return true.
// Examples: 2705 -> true, 2725 -> false.
function hasAlternatingDigitParity(n) {
  // TODO
}

// Q8. A "guarded sum" adds numbers from 1 to n, but:
// - skip numbers divisible by 4
// - subtract numbers divisible by 7
// - stop before adding/subtracting the first number whose digit sum is target
// Return the final total.
function guardedSum(n, target) {
  // TODO
}

// Q9. Return the smallest positive integer k such that:
// 1 + 2 + 3 + ... + k is greater than n
// and the sum is not divisible by forbidden.
// If forbidden is 0, only use the "greater than n" condition.
function firstTriangleAbove(n, forbidden) {
  // TODO
}

// Q10. Return true if n is a "near multiple chain" for step.
// Starting from the leftmost digit, each next digit must differ from the previous
// digit by exactly step OR by exactly step + 1.
// Examples: n=1358, step=2 -> true because differences are 2,2,3.
// n=8641, step=2 -> false because differences are 2,2,3? Actually 8-6=2,
// 6-4=2, 4-1=3, so true. n=8611, step=2 -> false.
function isNearMultipleChain(n, step) {
  // TODO
}

// -------------------------- Test runner below --------------------------

let passed = 0;
let failed = 0;

function assertEqual(actual, expected, label) {
  if (actual === expected) {
    passed = passed + 1;
    console.log("PASS:", label);
  } else {
    failed = failed + 1;
    console.log("FAIL:", label);
    console.log("  expected:", expected);
    console.log("  actual:  ", actual);
  }
}

function runTests() {
  console.log("Running hard practice tests...\n");

  assertEqual(exclusiveDivisibleCount(10, 2, 3), 5, "Q1 basic overlap");
  assertEqual(exclusiveDivisibleCount(30, 5, 10), 3, "Q1 one divisor contains another");
  assertEqual(exclusiveDivisibleCount(0, 2, 3), 0, "Q1 no positive range");
  assertEqual(exclusiveDivisibleCount(17, 4, 6), 5, "Q1 uneven range");

  assertEqual(isHillNumber(12951), true, "Q2 normal hill");
  assertEqual(isHillNumber(12321), true, "Q2 symmetric hill");
  assertEqual(isHillNumber(123), false, "Q2 no decreasing side");
  assertEqual(isHillNumber(321), false, "Q2 no increasing side");
  assertEqual(isHillNumber(1221), false, "Q2 repeated peak not strict");
  assertEqual(isHillNumber(10), false, "Q2 fewer than 3 digits");

  assertEqual(largestUniqueDigit(99234143), 2, "Q3 mixed repeated digits");
  assertEqual(largestUniqueDigit(111222333), -1, "Q3 no unique digit");
  assertEqual(largestUniqueDigit(9081726354), 9, "Q3 all unique digits");
  assertEqual(largestUniqueDigit(700707), -1, "Q3 zero repeats counted");
  assertEqual(largestUniqueDigit(5051231), 5, "Q3 largest unique after repeats");

  assertEqual(isNearlyPerfect(1), false, "Q4 one has no positive proper factor sum");
  assertEqual(isNearlyPerfect(6), true, "Q4 perfect number");
  assertEqual(isNearlyPerfect(8), true, "Q4 one below perfect");
  assertEqual(isNearlyPerfect(28), true, "Q4 larger perfect number");
  assertEqual(isNearlyPerfect(10), false, "Q4 not close enough");

  assertEqual(savingPatternTotal(2, 4), 27, "Q5 sample pattern");
  assertEqual(savingPatternTotal(5, 1), 5, "Q5 one day");
  assertEqual(savingPatternTotal(1, 6), 61, "Q5 longer pattern");
  assertEqual(savingPatternTotal(3, 0), 0, "Q5 zero days");

  assertEqual(highestDigitSumNumber(25), 19, "Q6 sample tie behavior");
  assertEqual(highestDigitSumNumber(9), 9, "Q6 single digit limit");
  assertEqual(highestDigitSumNumber(100), 99, "Q6 before power of ten");
  assertEqual(highestDigitSumNumber(998), 899, "Q6 tie returns smaller");
  assertEqual(highestDigitSumNumber(1), 1, "Q6 smallest valid limit");

  assertEqual(hasAlternatingDigitParity(2705), true, "Q7 alternating parity");
  assertEqual(hasAlternatingDigitParity(2725), false, "Q7 same parity adjacency");
  assertEqual(hasAlternatingDigitParity(8), true, "Q7 single digit");
  assertEqual(hasAlternatingDigitParity(1010), true, "Q7 zero treated as even");
  assertEqual(hasAlternatingDigitParity(1001), false, "Q7 repeated even zeros");

  assertEqual(guardedSum(10, 20), 29, "Q8 no stop before end");
  assertEqual(guardedSum(20, 5), 6, "Q8 stops at digit sum target");
  assertEqual(guardedSum(15, 6), 11, "Q8 stop after skipped number possibilities");
  assertEqual(guardedSum(7, 100), 10, "Q8 subtract seven");
  assertEqual(guardedSum(4, 100), 6, "Q8 skip four");

  assertEqual(firstTriangleAbove(10, 3), 7, "Q9 skips forbidden triangular sum");
  assertEqual(firstTriangleAbove(10, 0), 5, "Q9 forbidden zero ignored");
  assertEqual(firstTriangleAbove(0, 2), 1, "Q9 first sum above zero but not even");
  assertEqual(firstTriangleAbove(20, 7), 8, "Q9 greater than target");
  assertEqual(firstTriangleAbove(21, 7), 8, "Q9 skip sum divisible by forbidden");

  assertEqual(isNearMultipleChain(1358, 2), true, "Q10 sample increasing");
  assertEqual(isNearMultipleChain(8641, 2), true, "Q10 decreasing also allowed");
  assertEqual(isNearMultipleChain(8611, 2), false, "Q10 invalid final difference");
  assertEqual(isNearMultipleChain(7, 3), true, "Q10 single digit");
  assertEqual(isNearMultipleChain(1234, 0), true, "Q10 step zero allows difference one");
  assertEqual(isNearMultipleChain(1224, 0), false, "Q10 step zero rejects difference two");

  console.log("\nPassed:", passed);
  console.log("Failed:", failed);
}

runTests();
