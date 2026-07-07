function canGetScubaCertified(age, swimmingHours, hasHeartCondition) {
    // your code here
    if (((age >= 16) || (swimmingHours >= 20)) && hasHeartCondition == false)
        return "certified"
    else 
        return "not certified"
}

module.exports = canGetScubaCertified;

// examples

console.log(canGetScubaCertified(22, 35, false)); // certified
console.log(canGetScubaCertified(19, 25, true)); // not certified
console.log(canGetScubaCertified(17, 15, false)); // certified
