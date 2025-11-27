function checkNumber(num) {
    if (num % 2 === 0) {
        console.log("Even");
    } else {
        console.log("Odd");
    }
}

const numberInput = prompt("Enter a number:");
const number = parseInt(numberInput);
checkNumber(number);
