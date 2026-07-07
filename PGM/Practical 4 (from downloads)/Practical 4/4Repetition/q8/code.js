function repeat(string, n) {
    // your code here
    let s = ""
    for (i = 0;i < n; i ++)
        s += string
return s 
}

module.exports = repeat;

// examples

console.log(repeat('hello', 3)); // Expected output: "hellohellohello"
console.log(repeat('*#', 4)); // Expected output: "*#*#*#*#"
