function withdrawal(amount) {
    const balance = 5000;
    if (amount > balance) {
        alert("Insufficient funds");
    } else {
        console.log("Take your cash");
    }
}

const amountInput = prompt("Enter the amount to withdrawal:");
const amount = parseFloat(amountInput);

withdrawal(amount);
