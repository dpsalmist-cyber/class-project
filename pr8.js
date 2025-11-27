function checkResult(score) {
    if (score < 0 || score > 100) {
        console.log("Invalid.");
    } else if (score >= 80) {
        console.log("Excellent.");
    } else if (score >= 60) {
        console.log("Good.");
    } else if (score >= 40) {
        console.log("Pass.");
    } else { 
        console.log("Fail.");
    }
}

const scoreInput = prompt("Enter the score:");
const score = parseInt(scoreInput);
checkResult(score);
