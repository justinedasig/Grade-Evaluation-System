const inputBox = document.getElementById("inputBox");
const submitBtn = document.getElementById("submitBtn");
const resultElement = document.getElementById("resultElement");

let grade;

submitBtn.onclick = function (){
    grade = inputBox.value;
    if (grade === "") {
        resultElement.textContent = `Please Enter a number!`;
    } else if (grade < 0) {
        resultElement.textContent = `No negative numbers!`;
    } else if (grade > 100) {
        resultElement.textContent = `IMPOSSIBLE`;
    } else if (grade >= 90) {
        resultElement.textContent = `Excellent!`;
    } else if (grade >= 80) {
        resultElement.textContent = `Very Good!`;
    } else if (grade >= 70) {
        resultElement.textContent = `Good!`;
    } else if (grade >= 60) {
        resultElement.textContent = `Needs Improvement!`;
    } else if (grade < 60) {
        resultElement.textContent = `Failed!`;
    } else {
        resultElement.textContent = `Please Enter a valid number!`;
    }
}