function finalDirection(directions) {
    // your code here
    let t = 0
    const arr = ["North", "East", "South", "West"]
    for (let i = 0; i < directions.length; i++){
        if (directions[i] == "R")
            t++
        if (directions[i] == "L")
            t--
        
    }
    t = t % arr.length
    if (0 > t)
        t = arr.length + t
    return arr[t]  
}

module.exports = finalDirection;

// examples

console.log(finalDirection(['R', 'R', 'R'])); // West (start: ↑, R: →, R: ↓, R: ←)
console.log(finalDirection(['L', 'R', 'L', 'L'])); // South (start: ↑, L: ←, R: ↑, L: ←, L: ↓)
console.log(finalDirection(['L', 'L', 'R', 'L', 'R'])); // West (start: ↑, L: ←, L: ↓, R: ←, L: ↓, R: ←)
