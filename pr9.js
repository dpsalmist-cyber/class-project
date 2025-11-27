function calculateFare(age) {
    if (age < 12) {
        console.log("Fare: 100");
    } else if (age >= 12 && age <= 17) {
        console.log("Fare: 200");
    } else if (age >= 18) {
        console.log("Fare: 300");
    } else {
        console.log("Invalid age.");
    }
}

const ageInput = prompt("Enter your age:");
const age = parseInt(ageInput);
calculateFare(age);
