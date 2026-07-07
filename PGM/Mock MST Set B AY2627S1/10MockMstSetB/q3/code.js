function finalDirection(directions) {
    // your code here
}

module.exports = finalDirection;

// examples

console.log(finalDirection(['R', 'R', 'R'])); // West (start: ↑, R: →, R: ↓, R: ←)
console.log(finalDirection(['L', 'R', 'L', 'L'])); // South (start: ↑, L: ←, R: ↑, L: ←, L: ↓)
console.log(finalDirection(['L', 'L', 'R', 'L', 'R'])); // West (start: ↑, L: ←, L: ↓, R: ←, L: ↓, R: ←)
