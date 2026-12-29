function calculate(operator) {

    const input1 = document.getElementById("num1").value;
    const input2 = document.getElementById("num2").value;

    const resultElement = document.getElementById("result");

    if (input1.trim() === "" || input2.trim() === "") {
        resultElement.textContent = "Please enter both numbers";
        return;
    }

    const num1 = Number(input1);
    const num2 = Number(input2);

    let result;

    if (operator === "+") {
        result = num1 + num2;
    }

    else if (operator === "-") {
        result = num1 - num2;
    }

    else if (operator === "*") {
        result = num1 * num2;
    }

    else if (operator === "/") {

        if (num2 === 0) {
            resultElement.textContent = "Cannot divide by zero";
            return;
        }

        result = num1 / num2;
    }

    resultElement.textContent = "Result: " + result;
}
