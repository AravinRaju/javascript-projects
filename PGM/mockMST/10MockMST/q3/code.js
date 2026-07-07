function rockPaperScissors(str1, str2, str3) {
    // your code here
    let arr = [str1, str2, str3]
    for (let i = 0; i < 3; i++){
        if (arr[i] == "Paper")
            arr[i] = "Scissors"


        else if (arr[i] == "Rock")
            arr[i] = "Paper"


        else if (arr[i] == "Scissors")
            arr[i] = "Rock"

    }
return arr
}

module.exports = rockPaperScissors;

// examples

console.log(rockPaperScissors('Rock', 'Paper', 'Scissors')); // ["Paper", "Scissors", "Rock"]
console.log(rockPaperScissors('Paper', 'Scissors', 'Rock')); // ["Scissors", "Rock", "Paper"]
