
const expression = document.querySelector(".expression");
const result = document.querySelector(".result");
const buttons = document.querySelectorAll(".buttons button");
const history = document.querySelector(".history");
const clearHistory = document.querySelector(".clear-history");
const themeButton = document.querySelector(".theme-button");

let currentInput = "";
let calculationHistory = [];
let justCalculated = false;

// Calculator buttons
buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.textContent.trim();

        if (value === "AC") {
            currentInput = "";
            expression.textContent = "0";
            result.textContent = "0";
            justCalculated = false;
        }

        else if (value === "⌫") {

            currentInput = currentInput.slice(0, -1);

            expression.textContent = currentInput || "0";
            result.textContent = currentInput || "0";

            justCalculated = false;
        }

        else if (value === "=") {
            calculate();
        }

        else if (value === "%") {

            if (currentInput !== "") {

                const number = Number(currentInput);

                if (Number.isFinite(number)) {

                    currentInput = String(number / 100);

                    expression.textContent = currentInput;
                    result.textContent = currentInput;
                }
            }

            justCalculated = false;
        }

        else {

            if (justCalculated && /[0-9.]/.test(value)) {
                currentInput = "";
            }

            justCalculated = false;

            const symbols = {
                "×": "*",
                "÷": "/",
                "−": "-"
            };

            currentInput += symbols[value] || value;

            expression.textContent = currentInput
                .replace(/\*/g, "×")
                .replace(/\//g, "÷")
                .replace(/-/g, "−");

            result.textContent = currentInput;
        }

    });

});


// Calculate result
function calculate() {

    try {

        if (currentInput === "") return;

        // Validate input
        if (!/^[0-9+\-*/.()\s]+$/.test(currentInput)) {
            throw new Error("Invalid input");
        }

        const answer = Function(
            '"use strict"; return (' + currentInput + ')'
        )();

        if (!Number.isFinite(answer)) {
            throw new Error("Invalid calculation");
        }

        const oldExpression = currentInput
            .replace(/\*/g, "×")
            .replace(/\//g, "÷")
            .replace(/-/g, "−");

        expression.textContent = oldExpression;

        result.textContent = Number(answer.toPrecision(12));

        // Add to history
        calculationHistory.unshift({
            expression: oldExpression,
            result: Number(answer.toPrecision(12))
        });

        updateHistory();

        currentInput = String(Number(answer.toPrecision(12)));

        justCalculated = true;

    }

    catch (error) {

        result.textContent = "Error";
        currentInput = "";
        justCalculated = false;

    }

}


// Update calculation history
function updateHistory() {

    document.querySelectorAll(".history-item").forEach(item => {
        item.remove();
    });

    calculationHistory.forEach(item => {

        const historyItem = document.createElement("div");
        historyItem.className = "history-item";

        const historyExpression = document.createElement("p");
        historyExpression.textContent = item.expression;

        const historyResult = document.createElement("h3");
        historyResult.textContent = item.result;

        historyItem.appendChild(historyExpression);
        historyItem.appendChild(historyResult);

        history.insertBefore(historyItem, clearHistory);

    });

}


// Clear history
clearHistory.addEventListener("click", () => {

    calculationHistory = [];

    updateHistory();

});


// Dark and light theme
themeButton.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        themeButton.textContent = "☾";

    }

    else {

        themeButton.textContent = "☀";

    }

});


