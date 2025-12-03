// Elements
const amountInput = document.getElementById("amount");
const tipSelect = document.getElementById("select");
const peopleInput = document.querySelector(".inpt input");
const calculateBtn = document.querySelector(".calculator");

// Function to calculate tip
function calculateTip() {
    let billAmount = parseFloat(amountInput.value);
    let tipValue = tipSelect.value;
    let numberOfPeople = parseInt(peopleInput.value);

    // Validation
    if (isNaN(billAmount) || billAmount <= 0) {
        alert("Please enter a valid bill amount");
        return;
    }
    if (isNaN(numberOfPeople) || numberOfPeople <= 0) {
        alert("Please enter valid number of people");
        return;
    }

    let tipPercent = 0;
    if (tipValue !== "no-tip") {
        tipPercent = parseInt(tipValue);
    }

    let totalTip = (billAmount * tipPercent) / 100;
    let tipPerPerson = totalTip / numberOfPeople;
    let totalPerPerson = (billAmount + totalTip) / numberOfPeople;

    // Show results
    alert(`Tip per person: ${tipPerPerson.toFixed(2)}\nTotal per person: ${totalPerPerson.toFixed(2)}`);
}

// Event listener
calculateBtn.addEventListener("click", calculateTip);
