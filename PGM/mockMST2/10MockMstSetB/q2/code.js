function basketballGame(scores) {
    // your code here
    let scoreA = 0
    let scoreB = 0 
    for (let i = 0; i < scores.length; i++){
        if (scores[i] == 'A')
            scoreA++
        else if (scores[i] == 'B') 
            scoreB++
    }
    if ((scoreA >= 11) && (scoreB >= 11)) {
        if (scoreA >= scoreB + 2)
            return "A"
        else if (scoreB >= scoreA + 2) 
            return "B"
        
    }

    else if ((scoreA >= 11) || (scoreA >= scoreB + 2))
        return "A"
    else if ((scoreB >= 11) || (scoreB >=scoreA + 2))
        return "B"
}

module.exports = basketballGame;

// examples

console.log(basketballGame(['A', 'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A', 'A'])); // A
console.log(basketballGame(['A', 'A', 'B', 'A', 'B', 'A', 'A', 'B', 'B', 'B', 'A', 'A', 'A', 'A', 'A', 'B', 'A'])); // A
console.log(
    basketballGame([
        'A',
        'B',
        'A',
        'B',
        'A',
        'B',
        'A',
        'B',
        'A',
        'B',
        'A',
        'B',
        'A',
        'B',
        'A',
        'B',
        'A',
        'B',
        'A',
        'B',
        'A',
        'A',
    ]),
); // A
