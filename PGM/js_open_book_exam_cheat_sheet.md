# JavaScript Open Book Exam Cheat Sheet

Focus: numbers, variables, operators, Boolean logic, selection, `for` loops, functions, and common math syntax.

## Program Basics

```js
console.log("Hello");
console.log(123);
console.log("Answer:", answer);
```

Comments:

```js
// one-line comment

/*
multi-line
comment
*/
```

Semicolons are usually optional in JavaScript, but use them in exams:

```js
let x = 5;
console.log(x);
```

## Variables

Use `let` for values that can change.

```js
let age = 18;
age = age + 1;
```

Use `const` for values that should not change.

```js
const GST = 0.09;
const PI = 3.14159;
```

Avoid `var` unless your teacher specifically uses it.

Variable naming:

```js
let totalMarks = 85;
let numberOfStudents = 30;
let isPassed = true;
```

Rules:

- Names cannot start with a number.
- Names cannot contain spaces.
- Use camelCase: `totalAmount`, `finalAnswer`.
- Variable names are case-sensitive: `total` and `Total` are different.

## Data Types

```js
let n = 10;              // number
let price = 2.50;        // number
let name = "Ali";        // string
let isEven = true;       // boolean
let hasFailed = false;   // boolean
```

Check type:

```js
console.log(typeof n);       // "number"
console.log(typeof name);    // "string"
console.log(typeof isEven);  // "boolean"
```

## Arithmetic Operators

```js
let a = 10;
let b = 3;

console.log(a + b); // 13
console.log(a - b); // 7
console.log(a * b); // 30
console.log(a / b); // 3.333...
console.log(a % b); // 1 remainder
console.log(a ** b); // 1000, power
```

Important:

```js
10 % 2 === 0; // even
10 % 2 !== 0; // odd
15 % 5 === 0; // divisible by 5
```

Short forms:

```js
x = x + 1;
x += 1;
x++;

x = x - 1;
x -= 1;
x--;

x = x * 2;
x *= 2;

x = x / 2;
x /= 2;
```

## Operator Precedence

JavaScript follows normal math order:

1. Brackets `()`
2. Power `**`
3. Multiply/divide/remainder `* / %`
4. Add/subtract `+ -`
5. Comparisons `< > <= >= === !==`
6. Boolean AND `&&`
7. Boolean OR `||`

Use brackets when unsure:

```js
let average = (a + b + c) / 3;
let result = (x > 0) && (x < 100);
```

## Comparison Operators

```js
x > y    // greater than
x < y    // less than
x >= y   // greater than or equal
x <= y   // less than or equal
x === y  // equal value and type
x !== y  // not equal value or type
```

Prefer `===` and `!==`.

Avoid these unless taught:

```js
x == y
x != y
```

## Boolean Operators

```js
&& // AND, both must be true
|| // OR, at least one must be true
!  // NOT, reverses true/false
```

Examples:

```js
let isTeen = age >= 13 && age <= 19;
let canEnter = hasTicket || isStaff;
let isNotZero = !(x === 0);
```

Truth table:

```js
true && true   // true
true && false  // false
false && true  // false
false && false // false

true || true   // true
true || false  // true
false || true  // true
false || false // false

!true  // false
!false // true
```

## Selection: if, else if, else

Basic:

```js
if (condition) {
  // runs if condition is true
}
```

With `else`:

```js
if (marks >= 50) {
  console.log("Pass");
} else {
  console.log("Fail");
}
```

Multiple branches:

```js
if (marks >= 80) {
  grade = "A";
} else if (marks >= 70) {
  grade = "B";
} else if (marks >= 60) {
  grade = "C";
} else if (marks >= 50) {
  grade = "D";
} else {
  grade = "F";
}
```

Common mistake:

```js
// Wrong
if (x = 5) {
}

// Correct
if (x === 5) {
}
```

Nested selection:

```js
if (age >= 18) {
  if (hasLicense) {
    console.log("Can drive");
  } else {
    console.log("Need license");
  }
} else {
  console.log("Too young");
}
```

## Ternary Operator

Short `if else` expression:

```js
let result = marks >= 50 ? "Pass" : "Fail";
let max = a > b ? a : b;
```

Use only when simple.

## Math Functions

```js
Math.round(x)  // nearest integer
Math.floor(x)  // round down
Math.ceil(x)   // round up
Math.trunc(x)  // remove decimal part
Math.abs(x)    // positive distance from 0
Math.max(a, b) // larger value
Math.min(a, b) // smaller value
Math.pow(a, b) // a to the power b
Math.sqrt(x)   // square root
Math.random()  // random decimal from 0 up to but not including 1
```

Examples:

```js
Math.round(4.5);  // 5
Math.round(4.49); // 4
Math.floor(4.9);  // 4
Math.ceil(4.1);   // 5
Math.trunc(4.9);  // 4
Math.abs(-7);     // 7
Math.max(3, 8);   // 8
Math.min(3, 8);   // 3
Math.pow(2, 5);   // 32
2 ** 5;           // 32
Math.sqrt(49);    // 7
```

Rounding to 2 decimal places:

```js
let rounded = Math.round(value * 100) / 100;
```

Rounding to 1 decimal place:

```js
let rounded = Math.round(value * 10) / 10;
```

Random integer from 1 to 6:

```js
let dice = Math.floor(Math.random() * 6) + 1;
```

Random integer from min to max inclusive:

```js
let randomInt = Math.floor(Math.random() * (max - min + 1)) + min;
```

## for Loops

Basic pattern:

```js
for (let i = 1; i <= 5; i++) {
  console.log(i);
}
```

Parts:

```js
for (initial value; condition; update) {
  // repeated code
}
```

Counting up:

```js
for (let i = 1; i <= n; i++) {
  console.log(i);
}
```

Counting down:

```js
for (let i = n; i >= 1; i--) {
  console.log(i);
}
```

Step by 2:

```js
for (let i = 2; i <= n; i += 2) {
  console.log(i);
}
```

Loop from `start` to `end`:

```js
for (let i = start; i <= end; i++) {
  console.log(i);
}
```

## Accumulators and Counters

Sum numbers from 1 to n:

```js
let sum = 0;

for (let i = 1; i <= n; i++) {
  sum += i;
}
```

Count numbers that match a condition:

```js
let count = 0;

for (let i = 1; i <= n; i++) {
  if (i % 2 === 0) {
    count++;
  }
}
```

Find product:

```js
let product = 1;

for (let i = 1; i <= n; i++) {
  product *= i;
}
```

Find maximum:

```js
let max = firstValue;

for (let i = 1; i <= n; i++) {
  if (value > max) {
    max = value;
  }
}
```

## Functions

Basic:

```js
function add(a, b) {
  return a + b;
}

let result = add(3, 4);
console.log(result);
```

No parameter:

```js
function sayHello() {
  console.log("Hello");
}
```

Return boolean:

```js
function isEven(n) {
  return n % 2 === 0;
}
```

Important:

```js
return answer;
```

`return` sends the answer back and exits the function immediately.

```js
function example(x) {
  if (x < 0) {
    return 0;
  }

  return x * 2;
}
```

## Digit Questions

These are very common in loop exams.

Get last digit:

```js
let digit = n % 10;
```

Remove last digit:

```js
n = Math.floor(n / 10);
```

Count digits:

```js
function countDigits(n) {
  if (n === 0) {
    return 1;
  }

  let count = 0;
  n = Math.abs(n);

  for (; n > 0; n = Math.floor(n / 10)) {
    count++;
  }

  return count;
}
```

Sum digits:

```js
function sumDigits(n) {
  let sum = 0;
  n = Math.abs(n);

  for (; n > 0; n = Math.floor(n / 10)) {
    let digit = n % 10;
    sum += digit;
  }

  return sum;
}
```

Product of digits:

```js
function productDigits(n) {
  if (n === 0) {
    return 0;
  }

  let product = 1;
  n = Math.abs(n);

  for (; n > 0; n = Math.floor(n / 10)) {
    let digit = n % 10;
    product *= digit;
  }

  return product;
}
```

Reverse digits:

```js
function reverseNumber(n) {
  let reversed = 0;

  for (; n > 0; n = Math.floor(n / 10)) {
    let digit = n % 10;
    reversed = reversed * 10 + digit;
  }

  return reversed;
}
```

Check palindrome number:

```js
function isPalindrome(n) {
  let original = n;
  let reversed = 0;

  for (; n > 0; n = Math.floor(n / 10)) {
    let digit = n % 10;
    reversed = reversed * 10 + digit;
  }

  return original === reversed;
}
```

Count how many times a digit appears:

```js
function countDigit(n, target) {
  let count = 0;

  if (n === 0 && target === 0) {
    return 1;
  }

  n = Math.abs(n);

  for (; n > 0; n = Math.floor(n / 10)) {
    let digit = n % 10;

    if (digit === target) {
      count++;
    }
  }

  return count;
}
```

## Divisibility

```js
n % 2 === 0  // divisible by 2, even
n % 2 !== 0  // odd
n % 3 === 0  // divisible by 3
n % 5 === 0  // divisible by 5
n % 10 === 0 // ends with 0
```

Divisible by `a` or `b`:

```js
if (n % a === 0 || n % b === 0) {
}
```

Divisible by `a` and `b`:

```js
if (n % a === 0 && n % b === 0) {
}
```

Divisible by exactly one of `a` or `b`:

```js
if ((n % a === 0 && n % b !== 0) || (n % a !== 0 && n % b === 0)) {
}
```

## Factors

Print factors:

```js
for (let i = 1; i <= n; i++) {
  if (n % i === 0) {
    console.log(i);
  }
}
```

Count factors:

```js
function countFactors(n) {
  let count = 0;

  for (let i = 1; i <= n; i++) {
    if (n % i === 0) {
      count++;
    }
  }

  return count;
}
```

Sum proper factors:

```js
function sumProperFactors(n) {
  let sum = 0;

  for (let i = 1; i < n; i++) {
    if (n % i === 0) {
      sum += i;
    }
  }

  return sum;
}
```

Prime number:

```js
function isPrime(n) {
  if (n < 2) {
    return false;
  }

  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) {
      return false;
    }
  }

  return true;
}
```

Perfect number:

```js
function isPerfect(n) {
  let sum = 0;

  for (let i = 1; i < n; i++) {
    if (n % i === 0) {
      sum += i;
    }
  }

  return sum === n;
}
```

## Common Loop Patterns

Sum only even numbers from 1 to n:

```js
let sum = 0;

for (let i = 1; i <= n; i++) {
  if (i % 2 === 0) {
    sum += i;
  }
}
```

Count multiples of 3 or 5:

```js
let count = 0;

for (let i = 1; i <= n; i++) {
  if (i % 3 === 0 || i % 5 === 0) {
    count++;
  }
}
```

Find smallest number matching condition:

```js
let answer = -1;

for (let i = 1; i <= n; i++) {
  if (condition) {
    answer = i;
    break;
  }
}
```

Find largest number matching condition:

```js
let answer = -1;

for (let i = n; i >= 1; i--) {
  if (condition) {
    answer = i;
    break;
  }
}
```

Check if all numbers match condition:

```js
let allMatch = true;

for (let i = 1; i <= n; i++) {
  if (!condition) {
    allMatch = false;
  }
}
```

Check if at least one number matches condition:

```js
let found = false;

for (let i = 1; i <= n; i++) {
  if (condition) {
    found = true;
  }
}
```

## break and continue

`break` exits the loop immediately.

```js
for (let i = 1; i <= 10; i++) {
  if (i === 5) {
    break;
  }

  console.log(i); // 1, 2, 3, 4
}
```

`continue` skips the rest of the current loop cycle.

```js
for (let i = 1; i <= 5; i++) {
  if (i === 3) {
    continue;
  }

  console.log(i); // 1, 2, 4, 5
}
```

## Strings Basics

Only use these if they are in your syllabus or examples.

```js
let s = "hello";
console.log(s.length); // 5
console.log(s[0]);     // "h"
console.log(s[1]);     // "e"
```

Loop through characters:

```js
for (let i = 0; i < s.length; i++) {
  console.log(s[i]);
}
```

Convert string to number:

```js
let n = Number("123");
```

Convert number to string:

```js
let s = String(123);
```

## Number Formatting

```js
let price = 12.3456;
console.log(price.toFixed(2)); // "12.35" as a string
```

If you need a number after rounding:

```js
let rounded = Math.round(price * 100) / 100;
```

## Input Pattern If Using prompt

In browser JavaScript:

```js
let name = prompt("Enter your name");
let age = Number(prompt("Enter your age"));
```

In Node.js exams, input may be handled by a provided file. Follow the template your teacher gives.

## Testcase Style

Useful when checking functions:

```js
function assertEqual(actual, expected) {
  if (actual === expected) {
    console.log("PASS");
  } else {
    console.log("FAIL");
    console.log("expected:", expected);
    console.log("actual:", actual);
  }
}

assertEqual(add(2, 3), 5);
```

## Common Exam Mistakes

Assignment instead of comparison:

```js
// Wrong
if (x = 10) {
}

// Correct
if (x === 10) {
}
```

Wrong loop boundary:

```js
for (let i = 1; i < n; i++) {
  // stops at n - 1
}

for (let i = 1; i <= n; i++) {
  // includes n
}
```

Forgetting to initialize:

```js
let sum = 0;
let count = 0;
let product = 1;
```

Using decimal division when integer division is needed:

```js
n = Math.floor(n / 10);
```

Forgetting negative numbers:

```js
n = Math.abs(n);
```

Wrong Boolean grouping:

```js
// Ambiguous
if (age >= 13 && age <= 19 || hasPass) {
}

// Clear
if ((age >= 13 && age <= 19) || hasPass) {
}
```

## Quick Recipes

Even or odd:

```js
function isEven(n) {
  return n % 2 === 0;
}
```

Maximum of three numbers:

```js
function maxOfThree(a, b, c) {
  let max = a;

  if (b > max) {
    max = b;
  }

  if (c > max) {
    max = c;
  }

  return max;
}
```

Average:

```js
let average = (a + b + c) / 3;
```

Percentage:

```js
let percentage = score / total * 100;
```

Simple interest:

```js
let interest = principal * rate * time / 100;
```

Compound-style repeated growth:

```js
let amount = start;

for (let year = 1; year <= years; year++) {
  amount = amount * (1 + rate / 100);
}
```

Factorial:

```js
function factorial(n) {
  let result = 1;

  for (let i = 1; i <= n; i++) {
    result *= i;
  }

  return result;
}
```

Power without `Math.pow`:

```js
function power(base, exponent) {
  let result = 1;

  for (let i = 1; i <= exponent; i++) {
    result *= base;
  }

  return result;
}
```

## Before Submitting

Check these:

- Did every `{` have a matching `}`?
- Did every `(` have a matching `)`?
- Did you use `===` for comparison?
- Did you initialize `sum`, `count`, or `product` correctly?
- Did your loop include the final number if needed?
- Did your function `return` the answer?
- Did you handle `0`, `1`, negative values, and boundary values if relevant?
- Did you avoid using syntax outside the question's allowed topics?
