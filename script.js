const display = document.getElementById("display");

const buttons = document.querySelector(".buttons");

let currentInput = "0";
let previousInput = "";
let operator = null;
let shouldReset = false;

// Update calculator display 
function updateDisplay(){
    display.value = currentInput;
}

// CLear everything
function clearCalculator(){
    currentInput = "0";
    previousInput = "";
    operator = null;
    shouldReset = false;
    updateDisplay();
}

//Delete last digit
function deleteNumber(){
    if(shouldReset){
        currentInput = "0";
        shouldReset = false;
    } else{
        currentInput = currentInput.slice(0, -1);
        if(currentInput === "" || currentInput === "-"){
            currentInput = "0";
        }
    }

    updateDisplay();
}

// Add number or decimal
function appendNumber(value){

    if(shouldReset){
        currentInput = "0";
        shouldReset = false;
    }

    if(value === "." && currentInput.includes(".")) {
        return;
    }

    if(value === "." && currentInput === "0"){
        currentInput = "0. ";
    } else if(currentInput === "0" && value !== "."){
        currentInput = value;
    } else{
        currentInput += value;
    }

    updateDisplay();
}

    //Select mathematical operator
    function chooseOperator(selectedOperator){
        if(operator !== null && !shouldReset){
            calculate();
        }

        previousInput = currentInput;
        operator = selectedOperator;
        shouldReset = true;
    }

    // Perform calculation
    function calculate(){
        if(operator == null || shouldReset){
            return;
        }

        const firstNumber = parseFloat(previousInput);
        const secondNumber = parseFloat(currentInput);

        let result;
        switch(operator){
            case "+":
            result = firstNumber + secondNumber;
            break;

            case "-":
                result = firstNumber - secondNumber;
                break;

            case "*":
                result = firstNumber * secondNumber;
                break;

            case "/":
                if(secondNumber === 0){
                    currentInput = "Error";
                    operator = null;
                    previousInput = "";
                    shouldReset = true;
                    updateDisplay();
                    return;
                }

                result = firstNumber/secondNumber;
                break;
        }

        currentInput = String(Number(result.toPrecision(12)));

        operator = null;
        previousInput = "";
        shouldReset = true;

        updateDisplay();
    }

    // Percentage
    function calculatePercentage(){
        currentInput = String(parseFloat(currentInput)/100);

        updateDisplay();
        shouldReset = true;
    }

    // change positive to negative and vice versa 
    function changeSign(){
        if(currentInput == "0"){
            return;
        }

        currentInput = String(parseFloat(currentInput) * -1);
        updateDisplay();
    }

    // Handle button clicks 
    buttons.addEventListener("click", function(event){
        const button = event.target;

        if(button.tagName !== "BUTTON"){
            return;
        }

        const value = button.dataset.value;
        const action = button.dataset.action;
        if(value !== undefined){
            if(["+", "-", "*", "/"].includes(value)){
                chooseOperator(value);
            } else{
                appendNumber(value);
            }
        } else{
            switch(action){

                case "clear":
                    clearCalculator();
                    break;

                case "delete":
                    deleteNumber();
                    break;
                
                case "calculate":
                    calculate();
                    break;

                case "percent":
                    calculatePercentage();
                    break;

                case "sign":
                    changeSign();
                    break;
            }
        }
    });

    // Keyboard support 
    document.addEventListener("keydown", function(event){
        const key = event.key;

        if(key >= "0" && key <= "9" || key === "."){
            appendNumber(key);
        }

        else if(["+", "-", "*", "/"].includes(key)){
            chooseOperator(key);
        }
        else if(key === "Enter" || key === "="){
            calculate();
        }
        else if(key === "Backspace"){
            deleteNumber();
        }
        else if(key === "Escape"){
            clearCalculator();
        }
    });

    // initial display 
    updateDisplay();