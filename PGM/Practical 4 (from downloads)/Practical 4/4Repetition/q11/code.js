function repeat(string, n) {
    // your code here
    let s = ""
    for (i = 0;i < n; i ++)
        s += string
return s 
}
function rightAngledTriangle(height) {
    let s = "";
    for (let i = 1; i <= height; i++) {
        let row = "*";
        for (let j = 2; j <= i; j++)
            row += " *";
        if (i > 1) s += "\n";
        s += row;
    }
    return s;
}

module.exports = rightAngledTriangle;

// examples

console.log(rightAngledTriangle(3));
console.log(rightAngledTriangle(4));