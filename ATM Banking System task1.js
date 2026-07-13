// ATM Banking System

let userPin = "1234";
let enteredPin = "1234";

let balance = 5000;

let operation = "withdraw";
let amount = 1000;

let newPin = "5678";

if (enteredPin === userPin) {

    if (operation === "withdraw") {

        if (amount <= balance) {
            balance -= amount;
            console.log("Withdrawal successful.");
            console.log("Current Balance: " + balance);
        } else {
            console.log("Error: Insufficient balance.");
        }

    } else if (operation === "deposit") {

        if (amount > 0) {
            balance += amount;
            console.log("Deposit successful.");
            console.log("Current Balance: " + balance);
        } else {
            console.log("Error: Invalid deposit amount.");
        }

    } else if (operation === "checkBalance") {

        console.log("Current Balance: " + balance);

    } else if (operation === "changePin") {

        if (newPin.length === 4) {
            userPin = newPin;
            console.log("PIN changed successfully.");
        } else {
            console.log("Error: PIN must be exactly 4 digits.");
        }

    } else {

        console.log("Invalid operation.");

    }

} else {

    console.log("Incorrect PIN.");

}