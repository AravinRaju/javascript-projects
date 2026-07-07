function getLetterGrade(studentAnswers, correctAnswers) {
    // your code here
    let s = 0
    let q = 0
    for (let i = 0; i < correctAnswers.length; i++){
        if (studentAnswers[i] == correctAnswers[i])
            s++
    }
    q = s/correctAnswers.length
    if (q >= 0.8) return "A"
    else if (q >= 0.7) return "B"
    else if (q >= 0.6) return "C"
    else if (q >= 0.5) return "D"
    else return "F"
}

module.exports = getLetterGrade;

// examples

console.log(getLetterGrade(['A', 'B', 'C'], ['A', 'B', 'C'])); // "A" (3/3 = 100%)
console.log(getLetterGrade(['A', 'B', 'C', 'D'], ['A', 'B', 'D', 'D'])); // "B" (3/4 = 75%)
console.log(getLetterGrade(['A', 'B', 'C', 'D', 'A'], ['A', 'C', 'C', 'D', 'B'])); // "C" (3/5 = 60%)
