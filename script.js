const currDisplay = document.querySelector(".curr-display");
const prevDisplay = document.querySelector(".pre-display");
const numbers = document.querySelectorAll(".number");
const operands = document.querySelectorAll(".operation");
const clearBtn = document.querySelector(".clear");
const delBtn = document.querySelector(".delete");
const equalBtn = document.querySelector(".equal");
let operation;

function appendNumber(number) {
  if (number === "." && currDisplay.innerText.includes(".")) return;
  currDisplay.innerText += number;
}

function chooseOperation(selectedOperation) {
  if (currDisplay.innerText === "") return;
  if (prevDisplay.innerText !== "") {
    compute();
  }
  operation = selectedOperation;
  prevDisplay.innerText = currDisplay.innerText;
  currDisplay.innerText = "";
}

function clearDisplay() {
  currDisplay.innerText = "";
  prevDisplay.innerText = "";
  operation = undefined;
}

function compute() {
  let result;
  const previousValue = parseFloat(prevDisplay.innerText);
  const currentValue = parseFloat(currDisplay.innerText);

  if (isNaN(previousValue) || isNaN(currentValue)) return;

  switch (operation) {
    case "+":
      result = previousValue + currentValue;
      break;
    case "-":
      result = previousValue - currentValue;
      break;
    case "*":
      result = previousValue * currentValue;
      break;
    case "/":
      result = previousValue / currentValue;
      break;
    default:
      return;
  }
  currDisplay.innerText = result;
  prevDisplay.innerText = "";
  operation = undefined;
}

numbers.forEach((numberBtn) => {
  numberBtn.addEventListener("click", () => {
    appendNumber(numberBtn.innerText);
  });
});

operands.forEach((operandBtn) => {
  operandBtn.addEventListener("click", () => {
    chooseOperation(operandBtn.innerText);
  });
});

clearBtn.addEventListener("click", clearDisplay);

equalBtn.addEventListener("click", () => {
  compute();
});

delBtn.addEventListener("click", () => {
  currDisplay.innerText = currDisplay.innerText.slice(0, -1);
});
