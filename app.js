const BASE_URL =
    "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";


// Get HTML elements
const dropdowns = document.querySelectorAll(".dropdown select");
const button = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const message = document.querySelector(".message");

// Add currencies to dropdowns
for (let select of dropdowns) {

    for (let currCode in countryList) {

        let option = document.createElement("option");
        option.innerText = currCode;
        option.value = currCode;

        // Default From = USD
        if (select.name === "from" && currCode === "USD") {
            option.selected = true;
        }
        // Default To = PKR
        if (select.name === "to" && currCode === "PKR") {
            option.selected = true;
        }
        select.append(option);
    }
    // Change flag when currency changes
    select.addEventListener("change", function () {

        updateFlag(select);

    });
}
// Update country flag
function updateFlag(select) {
    let currCode = select.value;
    let countryCode = countryList[currCode];
    let img = select.parentElement.querySelector("img");
    img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
}
// Get exchange rate
async function updateExchangeRate() {
    let amount = document.querySelector(".amount input");
    let amountValue = Number(amount.value);
    // Check amount
    if (amountValue <= 0 || isNaN(amountValue)) {
        amountValue = 1;
        amount.value = 1;
    }
    // Get selected currencies
    let from = fromCurr.value.toLowerCase();
    let to = toCurr.value.toLowerCase();
    // Same currency
    if (from === to) {
        message.innerText =
            `${amountValue} ${fromCurr.value} = ${amountValue} ${toCurr.value}`;
        return;
    }
    // New API URL
    let url = `${BASE_URL}/${from}.json`;
    try {

        message.innerText = "Getting exchange rate...";
        // API request
        let response = await fetch(url);
        // Check response
        if (!response.ok) {

            throw new Error("Unable to fetch exchange rate");
        }
        // Convert response to JSON
        let data = await response.json();
        console.log(data);
        // Get exchange rate
        let rate = data[from][to];
        console.log("Rate:", rate);
        // Calculate result
        let result = amountValue * rate;
        // Display result
        message.innerText =
            `${amountValue} ${fromCurr.value} = ${result.toFixed(2)} ${toCurr.value}`;

    }
    catch (error) {

        console.log("Error:", error);
        message.innerText =
            "Unable to get exchange rate.";

    }
}
// Button click
button.addEventListener("click", function(event) {
    event.preventDefault();

    updateExchangeRate();

});
// Run when page opens
window.addEventListener("load", function() {
    updateExchangeRate();

});