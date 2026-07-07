function repeat(string, n) {
    // your code here
    let s = ""
    for (i = 0;i < n; i ++)
        s += string
return s 
}
function diamond(width) {
    if (width === 0) return '';
    let s = "";
    for (let i = 1; i <= width; i++) {
        let row = repeat(" ", width - i) + "*";
        for (let j = 2; j <= i; j++)
            row += " *";
        if (i > 1) s += "\n";
        s += row;
    }
    for (let i = width - 1; i >= 1; i--) {
        let row = repeat(" ", width - i) + "*";
        for (let j = 2; j <= i; j++)
            row += " *";
        s += "\n" + row;
    }
    return s;
}


module.exports = diamond;

// examples

console.log(diamond(3));
console.log(diamond(4));
